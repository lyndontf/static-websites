// Self-check for src/lib/llms-txt.ts (run: node scripts/test-llms-txt.mjs)
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const js = ts.transpileModule(readFileSync('src/lib/llms-txt.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const mod = { exports: {} }; new Function('module', 'exports', js)(mod, mod.exports);
const { buildLlmsTxt, titleWithoutBrand, LLMS_CONFIG } = mod.exports;
let bad = 0; const ok = (n, c) => { console.log(c ? 'ok  ' : 'FAIL', n); if (!c) bad++; };
const B = 'https://x.test';
const pg = (slug, t, d = 'D') => ({ slug, title: t, meta_title: t, meta_description: d });
const pages = [
  pg('home', 'Home | Life Care Systems'), pg('privacy', 'Privacy Policy'), pg('test-account-terms', 'Test Account Terms'), pg('start-free-test-account', 'Start a Free Test Account'),
  pg('website-privacy-notice', 'Website privacy notice'), pg('notis-privasi-laman-web', 'Notis'),
  pg('pricing', 'Pricing | Life Care Systems'), pg('modules', 'All Modules'), pg('bank-matching', 'Bank matching | Life Care Systems'), pg('about', 'About'),
  pg('manuals/family', 'Guide for families'), pg('manuals/family/07-medicines', 'Chapter 7'), pg('brand-new-page', 'Brand new'),
];
const posts = [{ slug: 'p1', title: 'Post one', meta_description: 'Desc' }];
const t = buildLlmsTxt({ site: 'lcs', name: 'Life Care Systems', summary: 'x', baseUrl: B, pages, posts });
const lines = t.split('\n');
ok('title line, then the definition as the first thing after it', lines[0] === '# Life Care Systems' && lines[2].startsWith('> Life Care Systems is nursing home and care home management software'));
ok('definition is two sentences', (lines[2].match(/\. /g) || []).length === 1 && lines[2].endsWith('.'));
ok('no legal or test-account pages, no home entry', !/privacy|test-account|test account|Notis|\(https:\/\/x\.test\)/i.test(t.replace(/Security and privacy/g, '')));
ok('no doubled brand in titles', !/\| Life Care Systems\]/.test(t) && t.includes('[Pricing](https://x.test/pricing)'));
ok('grouped: Product, What makes it different, Security and company, Help and guides', ['## Product', '## What makes it different', '## Security and company', '## Help and guides'].every((h) => t.includes(h)) && t.indexOf('## Product') < t.indexOf('## What makes it different'));
ok('pages land in their group', t.indexOf('[Pricing]') > t.indexOf('## Product') && t.indexOf('[Pricing]') < t.indexOf('## What makes it different') && t.indexOf('[Bank matching]') > t.indexOf('## What makes it different') && t.indexOf('[About]') > t.indexOf('## Security and company'));
ok('manual chapters are not listed, the family guide is', !t.includes('07-medicines') && t.includes('(https://x.test/manuals/family)'));
ok('an unlisted new page goes under More; posts under Guides', t.indexOf('[Brand new]') > t.indexOf('## More') && t.includes('## Guides') && t.includes('[Post one](https://x.test/blog/p1): Desc'));
ok('no llms-full reference, no "30-day"', !/llms-full|30-day/i.test(t));
ok('every link is an absolute address on the site', (t.match(/\]\((.*?)\)/g) || []).every((m) => m.startsWith(`](${B}`)));
const other = buildLlmsTxt({ site: 'gta', name: 'GTA', summary: 'S', baseUrl: B, pages: [pg('home', 'Home | GTA')], posts });
ok('other sites keep the plain Pages / Articles layout and their titles', other.includes('## Pages') && other.includes('## Articles') && other.includes('> S') && other.includes('[Home | GTA](https://x.test)'));
ok('titleWithoutBrand', titleWithoutBrand('Pricing | Life Care Systems', 'Life Care Systems') === 'Pricing' && titleWithoutBrand('Life Care Systems pricing', 'Life Care Systems') === 'Life Care Systems pricing' && titleWithoutBrand('A - Life Care Systems', 'Life Care Systems') === 'A');
ok('config excludes cover every legal and test-account slug the site hides from search', ['privacy', 'website-privacy-notice', 'notis-privasi-laman-web', 'test-account-terms', 'start-free-test-account'].every((s) => LLMS_CONFIG.lcs.exclude.includes(s)));
process.exit(bad ? 1 : 0);
