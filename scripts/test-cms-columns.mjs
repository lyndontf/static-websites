// The public key may read only some columns of cms_pages and cms_posts (internal notes, review notes and author ids are
// closed: lyndontf/lcs, 20280219093847_cms_public_columns). A request for any other column, or select('*'), fails with
// "permission denied" and takes the page down. This check reads every query in src/ and fails on such a request.
//   node scripts/test-cms-columns.mjs
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const lib = readFileSync('src/lib/supabase.ts', 'utf8');
const list = (name) => {
  const m = lib.match(new RegExp(`export const ${name} =\\s*'([^']+)'`));
  assert.ok(m, `${name} not found in src/lib/supabase.ts`);
  return m[1].split(',').map((c) => c.trim());
};
// The database's grant, written out. Changing a list here needs the matching migration in lyndontf/lcs first.
const GRANTED = {
  // meta_title_zh, meta_description_zh: lyndontf/lcs 20280415093000_cms_pages_zh_meta (applied 5 Dec 2026)
  cms_pages: 'id site_id slug locale status template title meta_title meta_description meta_title_zh meta_description_zh content content_zh featured_image_url sort_order published_at updated_at'.split(' '),
  cms_posts: 'id site_id slug status template title meta_title meta_description excerpt content featured_image_url category tags author_name published_at updated_at'.split(' '),
};
const NAMED = { cms_pages: 'CMS_PAGE_COLUMNS', cms_posts: 'CMS_POST_COLUMNS' };

/** Every problem in one file's text. */
export function problems(text, file) {
  const out = [];
  const queries = text.matchAll(/\.from\(\s*['"](cms_pages|cms_posts)['"]\s*\)/g);
  for (const q of queries) {
    const table = q[1];
    // the rest of this statement (and of the function around it, where filters are added later)
    const rest = text.slice(q.index + q[0].length).split(/\.from\(|\nexport |\nasync function /)[0];
    const sel = rest.match(/^\s*\.select\(\s*([^)]*?)\s*\)/);
    if (!sel) { out.push(`${file}: ${table} query without a select() straight after from()`); continue; }
    const arg = sel[1];
    if (arg !== NAMED[table]) {
      const lit = arg.match(/^['"]([^'"*]+)['"]$/);
      if (!lit) out.push(`${file}: ${table}.select(${arg}) - name the columns, or use ${NAMED[table]}`);
      else for (const c of lit[1].split(',').map((x) => x.trim())) {
        if (!GRANTED[table].includes(c)) out.push(`${file}: ${table} selects "${c}", which the public key may not read`);
      }
    }
    const statement = rest.split(/;\s*\n/).slice(0, 3).join(';');
    for (const f of statement.matchAll(/\.(?:eq|neq|in|is|gt|gte|lt|lte|like|ilike|order|contains)\(\s*['"]([a-z_]+)(?:->[^'"]*)?['"]/g)) {
      if (!GRANTED[table].includes(f[1])) out.push(`${file}: ${table} filters or sorts on "${f[1]}", which the public key may not read`);
    }
  }
  return out;
}

const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx|js|mjs)$/.test(name)) files.push(p);
  }
};
walk('src');

// control: the check can fail
assert.equal(problems(".from('cms_pages')\n    .select('*')", 'control').length, 1);
assert.equal(problems(".from('cms_posts').select('slug, ai_notes')", 'control').length, 1);
assert.equal(problems(".from('cms_pages').select(CMS_PAGE_COLUMNS).eq('created_by', x);", 'control').length, 1);
assert.equal(problems(".from('cms_pages').select(CMS_PAGE_COLUMNS).eq('content->0->>type', 'html');", 'control').length, 0);

for (const [table, name] of Object.entries(NAMED)) {
  assert.deepEqual([...list(name)].sort(), [...GRANTED[table]].sort(), `${name} differs from what the database grants`);
}
const found = files.flatMap((f) => problems(readFileSync(f, 'utf8'), f));
assert.deepEqual(found, []);
const queries = files.reduce((n, f) => n + [...readFileSync(f, 'utf8').matchAll(/\.from\(\s*['"]cms_(pages|posts)['"]/g)].length, 0);
assert.ok(queries >= 10, `only ${queries} CMS queries found: is this running from the repo root?`);
console.log(`cms columns OK: ${queries} queries ask only for public columns`);
