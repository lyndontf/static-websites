// Fetches deployed pages and runs the same rules as CI, plus og:type against the page's type (run by hand after a release):
//   node scripts/check-live-jsonld.mjs https://lifecaresystems.com.my / /pricing /modules-care /ms/pricing /blog/pdpa-care-home-records-malaysia
import { checkPageJsonLd } from './lib/jsonld-checks.mjs';
const [base, ...paths] = process.argv.slice(2);
if (!base || !paths.length) { console.error('usage: node scripts/check-live-jsonld.mjs <base url> <path>...'); process.exit(2); }
let bad = 0;
for (const path of paths) {
  const html = await (await fetch(base + path)).text();
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
  const locale = path.startsWith('/ms') ? 'ms' : 'en';
  const problems = checkPageJsonLd(blocks, { base, locale });
  const og = html.match(/<meta property="og:type" content="([^"]+)"/)?.[1];
  const isPost = blocks.some((b) => b['@type'] === 'BlogPosting');
  if (og && og !== (isPost ? 'article' : 'website')) problems.push(`og:type is ${og}, expected ${isPost ? 'article' : 'website'}`);
  if (!og) problems.push('no og:type tag');
  console.log(problems.length ? 'FAIL' : 'ok  ', path, problems.length ? '\n   - ' + problems.join('\n   - ') : `(${blocks.length} blocks)`);
  if (problems.length) bad++;
}
process.exit(bad ? 1 : 0);
