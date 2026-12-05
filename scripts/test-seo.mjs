// Self-check for src/lib/seo.ts (run: node scripts/test-seo.mjs)
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const js = ts.transpileModule(readFileSync('src/lib/seo.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const mod = { exports: {} }; new Function('module', 'exports', js)(mod, mod.exports);
const { NOINDEX_SLUGS, isNoindexSlug, REDIRECTED_SLUGS, isRedirectedSlug, pageUrl, buildLanguageMap, titleWithBrandOnce, articleTimes } = mod.exports;
let bad = 0; const ok = (n, c) => { console.log(c ? 'ok  ' : 'FAIL', n); if (!c) bad++; };
const B = 'https://x.test';

// 1. brand once
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
ok('brand at the end: absolute', same(titleWithBrandOnce('Pricing | Life Care Systems', 'Life Care Systems'), { absolute: 'Pricing | Life Care Systems' }));
ok('brand in the middle: absolute (was doubled before)', same(titleWithBrandOnce('About Life Care Systems: who we are', 'Life Care Systems'), { absolute: 'About Life Care Systems: who we are' }));
ok('brand in other case: absolute', same(titleWithBrandOnce('life care systems pricing', 'Life Care Systems'), { absolute: 'life care systems pricing' }));
ok('no brand: plain string (layout adds it)', titleWithBrandOnce('Pricing', 'Life Care Systems') === 'Pricing');
ok('no site name: plain string', titleWithBrandOnce('Pricing', null) === 'Pricing' && titleWithBrandOnce('Pricing', '  ') === 'Pricing');

// 3. hreflang
ok('urls', pageUrl(B, 'en', 'home') === B && pageUrl(B, 'en', 'pricing') === B + '/pricing' && pageUrl(B, 'ms', 'home') === B + '/ms' && pageUrl(B, 'ms', 'pricing') === B + '/ms/pricing');
const en = buildLanguageMap(B, 'pricing', ['en', 'ms']);
ok('two-way with x-default', same(en, { en: B + '/pricing', ms: B + '/ms/pricing', 'x-default': B + '/pricing' }));
ok('same map seen from the Malay page (both ways)', same(buildLanguageMap(B, 'pricing', ['ms', 'en']), en) || same(Object.entries(buildLanguageMap(B, 'pricing', ['ms', 'en'])).sort(), Object.entries(en).sort()));
ok('home: en is the bare base url', buildLanguageMap(B, 'home', ['en', 'ms'])['x-default'] === B && buildLanguageMap(B, 'home', ['en', 'ms']).ms === B + '/ms');
ok('single language: nothing emitted', buildLanguageMap(B, 'about', ['en']) === undefined && buildLanguageMap(B, 'about', ['en', 'en']) === undefined);
ok('no English version: no x-default', !('x-default' in buildLanguageMap(B, 'a', ['ms', 'zh'])));

// 4. noindex list
ok('lcs list is the decided four', same(NOINDEX_SLUGS.lcs, ['test-account-terms', 'privacy', 'website-privacy-notice', 'notis-privasi-laman-web']));
ok('listed slug is noindex on lcs', ['test-account-terms', 'privacy', 'website-privacy-notice', 'notis-privasi-laman-web'].every((s) => isNoindexSlug('lcs', s)));
ok('other lcs pages stay indexed', !isNoindexSlug('lcs', 'pricing') && !isNoindexSlug('lcs', 'home') && !isNoindexSlug('lcs', 'security-and-privacy'));
ok('other sites are not affected', !isNoindexSlug('centre', 'privacy') && !isNoindexSlug('gta', 'privacy') && !isNoindexSlug('nosuchsite', 'privacy'));

// 5. redirected CMS pages stay out of the sitemap, and each one really has a redirect in next.config.js
ok('centre: /website-privacy-notice is redirected', isRedirectedSlug('centre', 'website-privacy-notice'));
ok('centre: its target and other pages are not', !isRedirectedSlug('centre', 'legal/privacy-policy') && !isRedirectedSlug('centre', 'home'));
ok('other sites are not affected (lcs keeps its own /website-privacy-notice)', !isRedirectedSlug('lcs', 'website-privacy-notice') && !isRedirectedSlug('nosuchsite', 'x'));
const nextConfig = readFileSync('next.config.js', 'utf8');
ok('every redirected slug has a redirect source', Object.values(REDIRECTED_SLUGS).flat().every((s) => nextConfig.includes(`'/${s}'`)));

// 6. article times
const t = articleTimes({ published_at: '2026-01-02T00:00:00Z', updated_at: '2026-02-03T04:05:06+08:00' });
ok('article times are ISO', t.publishedTime === '2026-01-02T00:00:00.000Z' && t.modifiedTime === '2026-02-02T20:05:06.000Z');
ok('missing or bad dates are omitted', same(articleTimes({ published_at: null, updated_at: 'nope' }), {}) && same(articleTimes({}), {}));
// 7. hreflang is two-way: every English page with a Chinese version names it, since the Chinese page always names the
// English one (5 Dec 2026: 13 genesiscare.com.my pages were one-way). Rule: zhExtraLocales() in src/lib/zh-urls.ts.
const zjs = ts.transpileModule(readFileSync('src/lib/zh-urls.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const zmod = { exports: {} }; new Function('module', 'exports', zjs)(zmod, zmod.exports);
const { zhExtraLocales, pathOfSlug } = zmod.exports;
const zhBlocks = [{ type: 'paragraph', content: '中文' }];
const enMap = (site, slug, contentZh, twin) => buildLanguageMap(B, slug, ['en', ...zhExtraLocales(site, slug, contentZh, twin)]);
// What the Chinese side emits, as written in zh/[...slugPath]/page.tsx (centre) and content-zh-page.tsx (maids): its en link.
const zhSideEn = (slug) => pageUrl(B, 'en', slug);
const twoWay = (site, slug, contentZh, twin) => {
  const m = enMap(site, slug, contentZh, twin);
  return !!m && m.zh === B + pathOfSlug(slug, 'zh') && m.en === zhSideEn(slug) && m['x-default'] === pageUrl(B, 'en', slug);
};
ok('centre CMS page with content_zh: en, zh and x-default (nursing-home-in-kuala-lumpur)', twoWay('centre', 'nursing-home-in-kuala-lumpur', zhBlocks, false));
ok('centre two-level legal page with content_zh: two-way', ['legal/privacy-policy', 'legal/resident-family-privacy-notice', 'legal/staff-privacy-notice'].every((s) => twoWay('centre', s, [{ type: 'html', content: '<h1>私隐</h1>' }], false)));
ok('centre hand-built twin (blog, no content_zh): two-way', twoWay('centre', 'blog', null, true));
ok('maids page with content_zh: two-way (unchanged)', twoWay('maids', 'hire-a-maid', zhBlocks, false) && twoWay('maids', 'faq/process', zhBlocks, false));
ok('no Chinese version: no zh alternate', zhExtraLocales('centre', 'about-us', null, false).length === 0 && zhExtraLocales('centre', 'about-us', [], false).length === 0 && zhExtraLocales('maids', 'x', null, false).length === 0 && enMap('centre', 'about-us', null, false) === undefined);
ok('centre content_zh on a path /zh/ does not serve: no zh alternate', zhExtraLocales('centre', 'guides/x', zhBlocks, false).length === 0 && zhExtraLocales('centre', 'home', zhBlocks, false).length === 0);
ok('sites without /zh/ pages never get one', ['lcs', 'gta', 'glc-hire', 'project-deo'].every((s) => zhExtraLocales(s, 'about-us', zhBlocks, true).length === 0));
// Hand-built twins: the English route of every slug in ZH_TWIN_SLUGS names its /zh/ page, and the Chinese route names it back.
const twinsSrc = readFileSync('src/lib/zh-twins.ts', 'utf8');
const twins = [...twinsSrc.matchAll(/^\s+'([a-z0-9-]+)',$/gm)].map((m) => m[1]);
const names = (src, path) => src.includes(`'https://genesiscare.com.my${path}'`) || src.includes('${baseUrl}' + path + '`');
const oneWay = twins.filter((slug) => {
  const en = readFileSync(`src/app/sites/[site]/${slug}/page.tsx`, 'utf8');
  const zh = readFileSync(`src/app/sites/[site]/zh/${slug}/page.tsx`, 'utf8');
  // An English route that takes its metadata from generateCmsMetadata (blog) gets zh from isZhTwinSlug().
  const enNamesZh = names(en, `/zh/${slug}`) || (en.includes('generateCmsMetadata') && en.includes('isZhTwinSlug'));
  return !enNamesZh || !names(zh, `/${slug}`);
});
ok(`every hand-built twin is two-way (${twins.length} twins)${oneWay.length ? ': one-way ' + oneWay.join(', ') : ''}`, twins.length > 0 && oneWay.length === 0);
const cmsHtml = readFileSync('src/lib/cms-html-page.tsx', 'utf8');
ok('generateCmsMetadata passes the zh rule to getLanguageAlternates', /getLanguageAlternates\([^)]*zhExtraLocales\(site, slug, page\.content_zh, isZhTwinSlug\(slug\)\)/.test(cmsHtml));
const catchAll = readFileSync('src/app/sites/[site]/[...slugPath]/page.tsx', 'utf8');
ok('the CMS catch-all passes the zh rule to getLanguageAlternates', catchAll.includes('zhExtraLocales(siteSlug, route.slug, page.content_zh)') && /getLanguageAlternates\([^)]*zhExtra\)/.test(catchAll));
process.exit(bad ? 1 : 0);
