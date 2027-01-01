// Lists the English sentences on strokerehab.my and dementia.my that have no Bahasa Malaysia / Chinese entry yet
// (src/data/html-lang/<site>.<lang>.json, used by src/lib/html-i18n.ts). Read-only.
//   NEXT_PUBLIC_SUPABASE_URL=... NEXT_PUBLIC_SUPABASE_ANON_KEY=... node --experimental-strip-types scripts/check-html-lang.mts [site] [--strict]
// --strict exits 1 when anything is missing (an edit on the page that still needs wording); without it the list is only printed.
import { readFileSync } from 'node:fs';
import { translateHtml, untranslated, type HtmlLangDict } from '../src/lib/html-i18n.ts';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!url || !key) { console.error('Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY'); process.exit(2); }
const only = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : null;
const strict = process.argv.includes('--strict');

let total = 0;
for (const site of ['stroke', 'dementia']) {
  if (only && only !== site) continue;
  const r = await fetch(`${url}/rest/v1/cms_pages?select=content,cms_sites!inner(slug)&slug=eq.home&locale=eq.en&status=eq.published&cms_sites.slug=eq.${site}`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
  const rows = (await r.json()) as { content: { type: string; content: string }[] }[];
  const html = rows?.[0]?.content?.[0]?.content;
  if (!html) { console.error(`${site}: no published English home page`); process.exit(2); }
  for (const lang of ['ms', 'zh']) {
    const dict = JSON.parse(readFileSync(new URL(`../src/data/html-lang/${site}.${lang}.json`, import.meta.url), 'utf8')) as HtmlLangDict;
    const missing = untranslated(html, dict);
    const out = translateHtml(html, dict);
    console.log(`${site}.${lang}: ${missing.length} English text(s) without wording; ${Object.keys(dict.units).length} entries; output ${out.length} chars`);
    for (const m of missing) console.log('  - ' + m.slice(0, 160));
    total += missing.length;
  }
}
if (strict && total) process.exit(1);
