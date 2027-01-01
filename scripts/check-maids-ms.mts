// Lists the English texts on maidsinmalaysia.com's pages that have no Malay wording yet (src/data/maids-ms/units.json). Read-only.
//   NEXT_PUBLIC_SUPABASE_URL=... NEXT_PUBLIC_SUPABASE_ANON_KEY=... node --experimental-strip-types scripts/check-maids-ms.mts [slug ...] [--all] [--strict] [--dump file.json]
// Without a slug it checks the pages in MAIDS_MS_SLUGS (src/lib/maids-ms-urls.ts); --all checks every published page. --strict exits 1 when anything is missing.
// --dump writes the missing texts (in page order, once each) as {"english": ""} to fill in.
import { readFileSync, writeFileSync } from 'node:fs';
import { translateBlocks, type HtmlLangDict } from '../src/lib/html-i18n.ts';
import { MAIDS_MS_SLUGS } from '../src/lib/maids-ms-urls.ts';

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
if (!url || !key) { console.error('Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY'); process.exit(2); }
const args = process.argv.slice(2);
const strict = args.includes('--strict');
const all = args.includes('--all');
const di = args.indexOf('--dump');
const dump = di >= 0 ? args[di + 1] : null;
const slugs = args.filter((a, i) => !a.startsWith('--') && i !== di + 1);

const r = await fetch(`${url}/rest/v1/cms_pages?select=slug,content,meta_title,meta_description,cms_sites!inner(slug)&locale=eq.en&status=eq.published&cms_sites.slug=eq.maids&order=slug`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
const rows = (await r.json()) as { slug: string; content: any[]; meta_title: string; meta_description: string }[];
const D = JSON.parse(readFileSync(new URL('../src/data/maids-ms/units.json', import.meta.url), 'utf8')) as { units: Record<string, string>; meta: Record<string, unknown> };
const dict: HtmlLangDict = { title: '', description: '', units: D.units, ld: {}, replace: [] };
const want = slugs.length ? slugs : all ? rows.map((x) => x.slug) : [...MAIDS_MS_SLUGS];
const seen = new Set<string>();
const out: Record<string, string> = {};
let total = 0;
for (const slug of want) {
  const row = rows.find((x) => x.slug === slug);
  if (!row) { console.log(`${slug}: no published page`); total++; continue; }
  const missed = new Set<string>();
  translateBlocks(row.content, dict, missed);
  for (const m of [...missed]) if (/^\[\[.*\]\]$/.test(m)) missed.delete(m);
  const fresh = [...missed].filter((m) => !seen.has(m));
  const metaMissing = D.meta[slug] ? 0 : 1;
  console.log(`${slug}: ${missed.size} text(s) without wording${metaMissing ? ', no title/description' : ''}`);
  for (const m of missed) { seen.add(m); if (!(m in out)) out[m] = ''; }
  if (!dump) for (const m of fresh) console.log('  - ' + m.slice(0, 140));
  total += missed.size + metaMissing;
}
if (dump) { writeFileSync(dump, JSON.stringify(out, null, 1)); console.log(`${Object.keys(out).length} distinct texts written to ${dump}`); }
if (strict && total) process.exit(1);
