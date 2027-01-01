// Every care-home page must be listed in src/data/page-coverage.json: either it shows the price and review banner,
// or the list says why not. `node scripts/test-page-coverage.mjs` checks the code (runs in CI);
// `--live` also checks the live sitemap and pages (runs in the monitor workflow).
import fs from 'node:fs';

const cover = JSON.parse(fs.readFileSync('src/data/page-coverage.json', 'utf8'));
const listed = (p) => p in cover.banner || p in cover.none || Object.keys(cover.nonePrefixes).some((x) => p.startsWith(x));
const problems = [];

// Folders under sites/[site] that are not pages of the care-home site.
const OTHER = new Set(['zh', 'ms', 'for-workers', 'biodata', 'lp', 'preview', 'nursing-home-guide', 'llms.txt', 'robots.txt', 'sitemap.xml', 'legal', 'blog', 'careers']);
const root = 'src/app/sites/[site]';
for (const d of fs.readdirSync(root, { withFileTypes: true })) {
  if (!d.isDirectory() || d.name.startsWith('[') || OTHER.has(d.name)) continue;
  const path = `/${d.name}`;
  if (!listed(path)) problems.push(`${path}: new page, not listed in page-coverage.json`);
  if (!(path in cover.banner)) continue;
  const page = fs.readFileSync(`${root}/${d.name}/page.tsx`, 'utf8');
  const component = page.match(/from '@\/components\/pages\/(\w+)'/);
  if (component && !fs.readFileSync(`src/components/pages/${component[1]}.tsx`, 'utf8').includes(`<HeroReview path="${path}"`)) {
    problems.push(`${path}: listed for the banner, but ${component[1]}.tsx does not show it`);
  }
}
for (const [path, e] of Object.entries(cover.banner)) {
  if (!cover.reviews[e.review]) problems.push(`${path}: unknown review "${e.review}"`);
}

// Every listed page has a hero background photo, and the file is there. The Chinese twin uses the same one.
for (const path of [...Object.keys(cover.banner), ...Object.keys(cover.none)]) {
  const file = cover.photos[path] || Object.entries(cover.photoPrefixes).find(([x]) => path.startsWith(x))?.[1];
  if (!file) problems.push(`${path}: no hero photo in page-coverage.json`);
  else if (!fs.existsSync(`public/images/${file}`)) problems.push(`${path}: hero photo ${file} is missing`);
}

if (process.argv.includes('--live')) {
  const base = 'https://genesiscare.com.my';
  const get = (url) => fetch(url, { headers: { 'user-agent': 'page-coverage-check' } });
  const map = await get(`${base}/sitemap.xml`);
  if (!map.ok) problems.push(`sitemap.xml: HTTP ${map.status}`);
  const paths = [...(await map.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  for (const p of paths) {
    const en = p.replace(/^\/zh(?=\/|$)/, '') || '/';
    if (!listed(en)) problems.push(`${p}: on the sitemap, not listed in page-coverage.json`);
    else if (!cover.photos[en] && !Object.keys(cover.photoPrefixes).some((x) => en.startsWith(x))) problems.push(`${p}: no hero photo`);
  }
  let skipped = 0;
  for (const path of Object.keys(cover.banner)) {
    const res = await get(base + path);
    // Vercel's bot protection answers 403 to quick scripted requests: that page is reported as not checked.
    if (res.status === 403) skipped++;
    else if (!res.ok) problems.push(`${path}: HTTP ${res.status}`);
    else if (!(await res.text()).includes('class="lt-hero-review"')) problems.push(`${path}: banner missing on the live page`);
    await new Promise((r) => setTimeout(r, 10000));
  }
  console.log(`live: ${paths.length} sitemap addresses, ${Object.keys(cover.banner).length} banner pages (${skipped} blocked, not checked)`);
}

// Page code never carries its own blue: colours come from the palette (docs/STYLE-WEB.md).
for (const dir of ['src/components/pages', 'src/app/sites/[site]']) {
  for (const file of fs.readdirSync(dir, { recursive: true })) {
    if (!/\.tsx$/.test(file)) continue;
    const hit = fs.readFileSync(`${dir}/${file}`, 'utf8').match(/#229CD0|#09B7D3|\b(?:bg|text|border|from|via|to)-blue-\d+/i);
    if (hit) problems.push(`${dir}/${file}: off-palette colour ${hit[0]}, use primary / secondary`);
  }
}

if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log('page coverage ok');
