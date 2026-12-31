// Self-check for src/lib/centre-only-paths.ts, the genesiscare.com.my pages that other domains send to genesiscare.com.my
// (run: node scripts/test-centre-only-paths.mjs)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import ts from 'typescript';

const load = (file, deps = {}) => {
  const js = ts.transpileModule(readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
  const mod = { exports: {} };
  new Function('module', 'exports', 'require', js)(mod, mod.exports, (name) => deps[name]);
  return mod.exports;
};
const twins = load('src/lib/zh-twins.ts');
const { CENTRE_ONLY_SLUGS, CENTRE_ONLY_PREFIXES, isCentreOnlyPath } = load('src/lib/centre-only-paths.ts', { './zh-twins': twins });

let bad = 0;
const ok = (n, c) => { console.log(c ? 'ok  ' : 'FAIL', n); if (!c) bad++; };

// 1. The matcher.
ok('english centre pages', ['/our-locations', '/our-services', '/dementia-care-in-kajang', '/old-folks-home-in-klang', '/stroke-rehabilitation-in-puchong', '/elderly-care-in-cheras', '/booking', '/cost-calculator', '/register-interest', '/nursing-home-vs-home-care-cost'].every(isCentreOnlyPath));
ok('nursing-home-guide areas', isCentreOnlyPath('/nursing-home-guide/kajang') && !isCentreOnlyPath('/nursing-home-guide') && !isCentreOnlyPath('/nursing-home-guide/kajang/x'));
ok('chinese twins', ['/zh/our-services', '/zh/our-locations', '/zh/old-folks-home-in-kajang', '/zh/cost-calculator', '/zh/blog', '/zh/booking'].every(isCentreOnlyPath));
ok('trailing slash still matches', isCentreOnlyPath('/our-locations/'));
ok('shared and site pages are not matched', ['/', '/blog', '/blog/x', '/contact', '/careers', '/careers/1', '/pricing', '/about-us', '/home-care', '/legal/privacy-policy', '/sitemap.xml', '/robots.txt', '/api/revalidate', '/biodata', '/for-workers', '/lp/x', '/zh', '/zh/faq/process', '/zh/hire-a-maid'].every((p) => !isCentreOnlyPath(p)));
ok('deeper paths go to the site CMS, not matched', !isCentreOnlyPath('/our-locations/x') && !isCentreOnlyPath('/zh/our-services/x'));
ok('case and near-misses not matched', !isCentreOnlyPath('/Our-Locations') && !isCentreOnlyPath('/our-locations-x') && !isCentreOnlyPath('/zhour-services'));

// 2. Every hand-built route folder is classified: centre-only (above) or shared (here). A new folder fails until decided.
const SHARED = [
  // render the requesting site's own CMS row (CmsHtmlPage) or 404
  'about-us', 'admissions', 'ai-powered-care', 'clinical-services', 'complex-care', 'dementia-care', 'elderly-day-care', 'family-app',
  'home-care', 'nursing-home-cost-malaysia', 'nursing-home-in-johor-bahru', 'nursing-home-in-klang', 'nursing-home-in-petaling-jaya',
  'nursing-home-in-puchong', 'nursing-home-kajang', 'our-ecosystem', 'our-gallery', 'our-team', 'palliative-care-malaysia',
  'post-op-care-malaysia', 'pricing', 'referrals', 'respite-care-in-malaysia', 'reviews', 'stroke-rehabilitation-centre',
  // generic per-site routes
  'blog', 'careers', 'contact', 'legal', 'lp', 'preview', 'sitemap.xml', 'robots.txt', 'llms.txt', 'zh', 'ms',
  // the agency's own hand-built pages (not centre pages)
  'biodata', 'for-workers',
];
const dir = 'src/app/sites/[site]';
const folders = readdirSync(dir).filter((f) => statSync(join(dir, f)).isDirectory() && !f.startsWith('['));
const centre = [...CENTRE_ONLY_SLUGS, ...CENTRE_ONLY_PREFIXES];
const unclassified = folders.filter((f) => !centre.includes(f) && !SHARED.includes(f));
ok('every route folder is classified' + (unclassified.length ? ': ' + unclassified.join(', ') : ''), unclassified.length === 0);
const both = centre.filter((f) => SHARED.includes(f));
ok('no folder is both centre-only and shared' + (both.length ? ': ' + both.join(', ') : ''), both.length === 0);
const missing = centre.filter((f) => !folders.includes(f));
ok('every centre-only entry has a route folder' + (missing.length ? ': ' + missing.join(', ') : ''), missing.length === 0);

// 3. middleware.ts uses the matcher on other sites' domains only, with a permanent redirect.
const mw = readFileSync('src/middleware.ts', 'utf8');
ok('middleware redirects centre-only paths 308 on non-centre domains', /domainSite && domainSite !== 'centre' && isCentreOnlyPath\(sitePath\)/.test(mw) && /CENTRE_ORIGIN \+ sitePath \+ request\.nextUrl\.search, 308/.test(mw));

if (bad) console.error(`${bad} check(s) failed`);
process.exit(bad ? 1 : 0);
