// Breadcrumbs for pages whose whole body is CMS HTML (lifecaresystems.com.my). One trail table drives both the visible
// trail and the BreadcrumbList markup, so the two cannot disagree. No imports on purpose: the self-check in
// scripts/test-breadcrumbs.mjs loads this file on its own (run: node scripts/test-breadcrumbs.mjs).

export interface Crumb { name: string; path: string }
type Json = Record<string, unknown>;

const MODULES: Crumb = { name: 'Modules', path: '/modules' };
const SOLUTIONS: Crumb = { name: 'Solutions', path: '/solutions' };

/** English trails per page slug, after "Home". The last entry is the page itself. */
const LCS_EN: Record<string, Crumb[]> = {
  modules: [MODULES],
  'modules-care': [MODULES, { name: 'Client care', path: '/modules-care' }],
  'modules-family': [MODULES, { name: 'Family app and web', path: '/modules-family' }],
  'modules-finance': [MODULES, { name: 'Billing and accounting', path: '/modules-finance' }],
  'modules-front-desk': [MODULES, { name: 'Enquiries and visit booking', path: '/modules-front-desk' }],
  'modules-operations': [MODULES, { name: 'Operations and kitchen', path: '/modules-operations' }],
  'modules-people': [MODULES, { name: 'Staff roster and payroll', path: '/modules-people' }],
  'modules-reports-and-control': [MODULES, { name: 'Reports, roles and audit log', path: '/modules-reports-and-control' }],
  solutions: [SOLUTIONS],
  'bank-matching': [SOLUTIONS, { name: 'Bank matching', path: '/bank-matching' }],
  'intercompany-billing': [SOLUTIONS, { name: 'Intercompany billing', path: '/intercompany-billing' }],
  'medication-safety': [SOLUTIONS, { name: 'Medication safety', path: '/medication-safety' }],
  'family-online-payments': [SOLUTIONS, { name: 'Family online payments', path: '/family-online-payments' }],
  'finance-inbox-and-bills': [SOLUTIONS, { name: 'Finance inbox and bills', path: '/finance-inbox-and-bills' }],
  'payroll-several-companies': [SOLUTIONS, { name: 'Payroll for several employers', path: '/payroll-several-companies' }],
  'sst-and-credit-notes': [SOLUTIONS, { name: 'SST and credit notes', path: '/sst-and-credit-notes' }],
  'kitchen-master-menu': [SOLUTIONS, { name: 'Kitchen master menu', path: '/kitchen-master-menu' }],
  'agent-assisted-finance-and-hr': [SOLUTIONS, { name: 'Agent-assisted finance and HR', path: '/agent-assisted-finance-and-hr' }],
  'security-and-privacy': [SOLUTIONS, { name: 'Security and privacy', path: '/security-and-privacy' }],
  'ai-assistants': [{ name: 'AI assistants', path: '/ai-assistants' }],
  pricing: [{ name: 'Pricing', path: '/pricing' }],
  'manuals-and-help': [{ name: 'Manuals and help', path: '/manuals-and-help' }],
  blog: [{ name: 'Blog', path: '/blog' }],
};

/** Malay trails (pages that exist in Malay), paths without the /ms prefix. */
const LCS_MS: Record<string, Crumb[]> = {
  pricing: [{ name: 'Harga', path: '/pricing' }],
  'security-and-privacy': [{ name: 'Keselamatan dan privasi', path: '/security-and-privacy' }],
};

/** The trail for a page, starting at the home page; undefined when the page has none (home, legal pages, other sites). */
export function breadcrumbTrail(site: string, locale: string, slug: string): Crumb[] | undefined {
  if (site !== 'lcs') return undefined;
  const ms = locale === 'ms';
  const rest = (ms ? LCS_MS : LCS_EN)[slug];
  if (!rest) return undefined;
  return [{ name: ms ? 'Laman Utama' : 'Home', path: '/' }, ...rest];
}

const withBase = (baseUrl: string, locale: string, path: string) => {
  const prefix = locale === 'en' ? '' : `/${locale}`;
  if (path === '/') return `${baseUrl}${prefix}` || baseUrl;
  return `${baseUrl}${prefix}${path}`;
};

/** BreadcrumbList markup. Every item has an absolute address except the last, the page itself. */
export function buildBreadcrumbJsonLd(trail: Crumb[], baseUrl: string, locale = 'en'): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    // Last item is the page itself: the id the page's WebPage points at.
    '@id': `${withBase(baseUrl, locale, trail[trail.length - 1]?.path || '/')}#breadcrumb`,
    itemListElement: trail.map((c, i) => {
      const last = i === trail.length - 1;
      const item: Json = { '@type': 'ListItem', position: i + 1, name: c.name };
      if (!last) item.item = withBase(baseUrl, locale, c.path);
      return item;
    }),
  };
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** The visible trail: the same names and order as the markup. */
export function breadcrumbHtml(trail: Crumb[], locale = 'en'): string {
  const prefix = locale === 'en' ? '' : `/${locale}`;
  const items = trail.map((c, i) => {
    const last = i === trail.length - 1;
    const href = c.path === '/' ? (prefix || '/') : `${prefix}${c.path}`;
    const inner = last ? `<span aria-current="page">${esc(c.name)}</span>` : `<a href="${esc(href)}" style="color:inherit;text-decoration:underline;text-underline-offset:2px">${esc(c.name)}</a>`;
    return `<li style="display:inline">${inner}${last ? '' : '<span aria-hidden="true" style="margin:0 8px;opacity:.6">/</span>'}</li>`;
  }).join('');
  const label = locale === 'ms' ? 'Laluan halaman' : 'Breadcrumb';
  return `<nav class="lcs2-container lcs2-breadcrumb" aria-label="${label}" style="padding-top:16px;font-size:14px;line-height:1.5"><ol style="list-style:none;margin:0;padding:0">${items}</ol></nav>`;
}

interface HtmlBlock { type: string; content?: string | null }

/**
 * Puts the visible trail straight after the page's own site header (the first </header> of the first html block).
 * `shown` is false when the page has no header to hang it on; the markup is then left out too, so it never describes
 * something the page does not show.
 */
export function withBreadcrumb<T extends HtmlBlock>(site: string, locale: string, slug: string, blocks: T[], baseUrl: string): { blocks: T[]; jsonLd?: Json } {
  const trail = breadcrumbTrail(site, locale, slug);
  if (!trail) return { blocks };
  const html = breadcrumbHtml(trail, locale);
  let done = false;
  const out = blocks.map((b) => {
    if (done || b.type !== 'html' || !b.content) return b;
    const i = b.content.indexOf('</header>');
    if (i < 0) return b;
    done = true;
    const at = i + '</header>'.length;
    return { ...b, content: b.content.slice(0, at) + html + b.content.slice(at) };
  });
  return done ? { blocks: out, jsonLd: buildBreadcrumbJsonLd(trail, baseUrl, locale) } : { blocks };
}
