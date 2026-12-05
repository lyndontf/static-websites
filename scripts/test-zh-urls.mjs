// Self-check for src/lib/zh-urls.ts, the /zh/<slug> addresses of content_zh pages (run: node scripts/test-zh-urls.mjs)
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const js = ts.transpileModule(readFileSync('src/lib/zh-urls.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const mod = { exports: {} }; new Function('module', 'exports', js)(mod, mod.exports);
const z = mod.exports;
let bad = 0; const ok = (n, c) => { console.log(c ? 'ok  ' : 'FAIL', n); if (!c) bad++; };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// site param
ok('maids has /zh/ addresses, centre and lcs do not', z.hasContentZhUrls('maids') && !z.hasContentZhUrls('centre') && !z.hasContentZhUrls('lcs'));
ok('/zh/ addresses are Chinese (lang zh-Hans) on maids and centre only', z.hasZhPaths('maids') && z.hasZhPaths('centre') && !z.hasZhPaths('lcs') && !z.hasZhPaths('glc-hire'));
ok('centre param round trip', same(z.parseSiteParam(z.zhSiteParam('centre')), { site: 'centre', lang: 'zh' }) && same(z.parseSiteParam('centre'), { site: 'centre', lang: 'en' }));
ok('param round trip', same(z.parseSiteParam(z.zhSiteParam('maids')), { site: 'maids', lang: 'zh' }));
ok('plain param is English', same(z.parseSiteParam('maids'), { site: 'maids', lang: 'en' }) && same(z.parseSiteParam('glc-hire'), { site: 'glc-hire', lang: 'en' }));
ok('a bare ".zh" is not a site', same(z.parseSiteParam('.zh'), { site: '.zh', lang: 'en' }));

// paths
ok('zh paths', z.isZhPath('/zh') && z.isZhPath('/zh/faq/process') && !z.isZhPath('/zhx') && !z.isZhPath('/') && !z.isZhPath('/guides/zh'));
ok('to zh', z.toZhPath('/') === '/zh' && z.toZhPath('/faq/process') === '/zh/faq/process');
ok('to en', z.toEnPath('/zh') === '/' && z.toEnPath('/zh/faq/process') === '/faq/process' && z.toEnPath('/contact') === '/contact');
ok('slug of path', z.slugOfPath('/') === 'home' && z.slugOfPath('/faq/process/') === 'faq/process');
ok('path of slug', z.pathOfSlug('home', 'zh') === '/zh' && z.pathOfSlug('home', 'en') === '/' && z.pathOfSlug('guides/x', 'zh') === '/zh/guides/x');

// links
const zh = new Set(['home', 'hire-a-maid', 'faq/process']);
ok('link to a page with Chinese', z.localizeHref('/hire-a-maid', zh) === '/zh/hire-a-maid');
ok('home link', z.localizeHref('/', zh) === '/zh');
ok('fragment and query kept', z.localizeHref('/faq/process#fees', zh) === '/zh/faq/process#fees' && z.localizeHref('/hire-a-maid?x=1', zh) === '/zh/hire-a-maid?x=1');
ok('page without Chinese stays English', z.localizeHref('/elderly-caregiver', zh) === '/elderly-caregiver');
ok('other links untouched', ['https://x.test/hire-a-maid', 'mailto:a@b.c', 'tel:+60', '#top', '//cdn.test/a', '/zh/hire-a-maid', '/docs/maids/a.pdf'].every((h) => z.localizeHref(h, zh) === h));
const blocks = [
  { type: 'paragraph', content: '看<a href="/hire-a-maid">从国外聘请女佣</a>和<a href=\'/elderly-caregiver\'>长者</a>，<a href="https://imi.gov.my/">JIM</a>' },
  { type: 'cta', label: '联系', url: '/faq/process' },
  { type: 'maids_faq', faq: [{ question: '？', blocks: [{ type: 'html', content: '<a href="/">首页</a>' }] }] },
];
const out = z.localizeBlockLinks(blocks, zh);
ok('html links in content', out[0].content === '看<a href="/zh/hire-a-maid">从国外聘请女佣</a>和<a href=\'/elderly-caregiver\'>长者</a>，<a href="https://imi.gov.my/">JIM</a>');
ok('cta url', out[1].url === '/zh/faq/process' && out[1].label === '联系');
ok('nested blocks', out[2].faq[0].blocks[0].content === '<a href="/zh">首页</a>');
ok('input not changed', blocks[1].url === '/faq/process');

// description
ok('short lead kept whole', z.zhDescription('<strong>短句。</strong>') === '短句。');
ok('no spaces around a link', z.zhDescription('请看<a href="/hire-a-maid">从国外聘请女佣</a>。') === '请看从国外聘请女佣。');
const long = '第一句话说明了很多内容，'.repeat(6) + '结束。' + '第二句'.repeat(30) + '。';
const d = z.zhDescription(long);
ok('long lead cut at a sentence end', d.endsWith('。') && d.length <= 120);
const noStop = '没有句号'.repeat(60);
ok('no sentence end: cut with an ellipsis', z.zhDescription(noStop).length === 120 && z.zhDescription(noStop).endsWith('…'));

// genesiscare.com.my CMS pages with a /zh/ address (zh/[...slugPath]/page.tsx and the sitemap)
ok('centre: one-segment CMS slugs have a /zh/ address', z.isCentreZhCmsSlug('contact') && z.isCentreZhCmsSlug('nursing-home-in-kuala-lumpur') && z.isCentreZhCmsSlug('top-10-nursing-homes-in-klang'));
ok('centre: the three privacy notices do, other deeper slugs do not', z.isCentreZhCmsSlug('legal/privacy-policy') && z.isCentreZhCmsSlug('legal/staff-privacy-notice') && !z.isCentreZhCmsSlug('legal/terms-of-service') && !z.isCentreZhCmsSlug('nursing-home-guide/kajang'));
ok('centre: home and odd slugs do not', !z.isCentreZhCmsSlug('') && !z.isCentreZhCmsSlug('Contact') && !z.isCentreZhCmsSlug('a/b/c'));
process.exit(bad ? 1 : 0);
