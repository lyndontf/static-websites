// Builds the structured data of each LCS page type from the real builders and checks the rules in lib/jsonld-checks.mjs
// (run: node scripts/test-jsonld-consistency.mjs). A change that breaks an id, a type or a rule fails CI.
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { checkPageJsonLd } from './lib/jsonld-checks.mjs';
const load = (f) => { const js = ts.transpileModule(readFileSync(f, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText; const m = { exports: {} }; new Function('module', 'exports', js)(m, m.exports); return m.exports; };
const schema = load('src/lib/site-schema.ts'), crumbs = load('src/lib/breadcrumbs.ts'), pages = load('src/lib/page-schema.ts');
let bad = 0; const ok = (n, c, why = '') => { console.log(c ? 'ok  ' : 'FAIL', n, c ? '' : why); if (!c) bad++; };
const B = 'https://lifecaresystems.com.my';
const settings = { site_name: 'Life Care Systems', tagline: 'Care Home Management Software', logo_url: null, contact_phone: '+6010 221 0457', contact_email: 'hello@lifecaresystems.com.my', contact_address: '3, Jalan Istana, Kawasan 1, 41000 Klang, Selangor', social_links: {}, seo_defaults: { default_description: 'D' } };
const post = { slug: 'pdpa', title: 'PDPA guide', meta_title: 'PDPA | Life Care Systems', meta_description: 'D', excerpt: null, featured_image_url: 'https://x.test/i.webp', category: 'Guides', tags: [], author_name: 'Life Care Systems Team', published_at: '2026-11-21 02:00:00+00', updated_at: '2026-11-21 03:43:29.80042+00' };
// what the layout, the page route and the blog route print together, as the real code does
const page = (locale, slug, title) => {
  const trail = crumbs.breadcrumbTrail('lcs', locale, slug);
  const { jsonLd } = trail ? crumbs.withBreadcrumb('lcs', locale, slug, [{ type: 'html', content: '<header></header>' }], B) : {};
  return [...schema.buildSiteJsonLd(settings, B), ...(jsonLd ? [jsonLd] : []), ...pages.buildPageJsonLd({ site: 'lcs', locale, slug, title, baseUrl: B, hasTrail: !!jsonLd })];
};
const cases = {
  'English home': ['en', page('en', 'home', 'Home')],
  'Malay home': ['ms', page('ms', 'home', 'Utama')],
  'module page': ['en', page('en', 'modules-care', 'Client care')],
  'feature page': ['en', page('en', 'bank-matching', 'Bank matching')],
  'pricing': ['en', page('en', 'pricing', 'Pricing')],
  'Malay pricing': ['ms', page('ms', 'pricing', 'Harga')],
  'blog index': ['en', page('en', 'blog', 'Care Home Software Guides and Advice')],
  'contact (no trail)': ['en', page('en', 'contact', 'Contact')],
  'blog post': ['en', [...schema.buildSiteJsonLd(settings, B), schema.buildBlogWebPageJsonLd(post, B), schema.buildBlogPostingJsonLd(post, settings, B), crumbs.buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog' }, { name: 'PDPA guide', path: '/blog/pdpa' }], B)]],
};
for (const [name, [locale, blocks]] of Object.entries(cases)) {
  const parsed = blocks.map((b) => JSON.parse(schema.jsonLdString(b)));
  const problems = checkPageJsonLd(parsed, { base: B, locale });
  ok(name, problems.length === 0, '\n   - ' + problems.join('\n   - '));
}
// the checker itself must be able to fail
const broken = [{ '@type': 'Organization', '@id': `${B}/#organization` }, { '@type': 'Organization', '@id': `${B}/#organization` }, { '@type': 'WebPage', '@id': 'a', about: { '@id': 'nowhere' } }, { '@type': 'FAQPage' }];
const found = checkPageJsonLd(broken, { base: B });
ok('checker catches two Organizations, a duplicate id, a dangling reference and FAQ markup', found.length >= 4, found.join('; '));
const blogBlocks = cases['blog post'][1].map((b) => JSON.parse(schema.jsonLdString(b)));
ok('blog post has a WebPage, a BlogPosting and a BreadcrumbList, once each', ['WebPage', 'BlogPosting', 'BreadcrumbList'].every((t) => blogBlocks.filter((b) => b['@type'] === t).length === 1));
process.exit(bad ? 1 : 0);
