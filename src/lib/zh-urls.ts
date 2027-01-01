// Chinese addresses (/zh/<slug>) for sites whose Chinese text is the `content_zh` of their CMS pages (no separate
// zh row, no hand-built twin). Each such page gets its own crawlable Chinese URL, rendered in Chinese on the server.
// No imports on purpose: middleware.ts (edge) and scripts/test-zh-urls.mjs load this file on its own.
//
// How a request travels (maidsinmalaysia.com/zh/faq/process):
//   middleware.ts  ->  rewrite to /sites/maids.zh/zh/faq/process
//   [site] = "maids.zh": the root layout reads the ".zh" to write <html lang="zh-Hans"> (a layout cannot see the
//   path), and every page strips it again with parseSiteParam() before looking the site up.
//   genesiscare.com.my's /zh/ pages travel the same way (/sites/centre.zh/zh/our-services): see ZH_PATH_SITES.
//   src/app/sites/[site]/zh/page.tsx (home) and zh/[...slugPath]/page.tsx (every other page) render the page.

/** Sites whose pages with `content_zh` are served at /zh/<slug>. The centre site uses hand-built twins instead (zh-twins.ts). */
export const CONTENT_ZH_SITES: readonly string[] = ['maids'];

const ZH_PARAM_SUFFIX = '.zh';

export function hasContentZhUrls(site: string): boolean {
  return CONTENT_ZH_SITES.includes(site);
}

/**
 * Sites whose /zh and /zh/... addresses are Chinese pages, so they render <html lang="zh-Hans">: the CONTENT_ZH_SITES, plus
 * genesiscare.com.my (centre), whose /zh/ pages are its hand-built twins (zh-twins.ts) and its CMS pages' content_zh.
 */
export const ZH_PATH_SITES: readonly string[] = [...CONTENT_ZH_SITES, 'centre'];

export function hasZhPaths(site: string): boolean {
  return ZH_PATH_SITES.includes(site);
}

/**
 * genesiscare.com.my's two-segment CMS pages that also have a /zh/ address (zh/[...slugPath]/page.tsx). Their content_zh
 * is one 'html' block (the privacy notices published 5 Dec 2026).
 */
export const CENTRE_ZH_LEGAL_SLUGS: readonly string[] = ['legal/privacy-policy', 'legal/resident-family-privacy-notice', 'legal/staff-privacy-notice'];

/**
 * Whether a genesiscare.com.my CMS page with content_zh is served at /zh/<slug> by zh/[...slugPath]/page.tsx: one-segment
 * slugs, plus CENTRE_ZH_LEGAL_SLUGS. (A slug that is also a hand-built twin, zh-twins.ts, is served by the twin at the same
 * address.) Deeper pages have no Chinese address.
 */
export function isCentreZhCmsSlug(slug: string): boolean {
  return /^[a-z0-9-]+$/.test(slug) || CENTRE_ZH_LEGAL_SLUGS.includes(slug);
}

/**
 * The languages an English page has besides its own rows, for getLanguageAlternates() (seo-alternates.ts): ['zh'] when
 * the page also has a /zh/<slug> address, else []. Every English page with a Chinese version must name it in hreflang,
 * because the Chinese page always names the English one (the links must be two-way). The Chinese address exists when:
 * - CONTENT_ZH_SITES (maids): the page has content_zh (zh/[...slugPath] and zh/page.tsx via content-zh-page.tsx);
 * - centre (genesiscare.com.my): the slug is a hand-built twin (`isCentreTwin`, ZH_TWIN_SLUGS in zh-twins.ts), or the
 *   page has content_zh and zh/[...slugPath]/page.tsx serves its slug (isCentreZhCmsSlug; never 'home': /zh is not a page
 *   there).
 * A page with no Chinese version gets no zh alternate.
 */
export function zhExtraLocales(site: string, slug: string, contentZh: unknown, isCentreTwin = false): string[] {
  const hasContentZh = Array.isArray(contentZh) && contentZh.length > 0;
  if (hasContentZhUrls(site)) return hasContentZh ? ['zh'] : [];
  if (site === 'centre') return isCentreTwin || (hasContentZh && slug !== 'home' && isCentreZhCmsSlug(slug)) ? ['zh'] : [];
  return [];
}

/** The internal [site] route param of a Chinese address: "maids" -> "maids.zh". Set only by middleware.ts. */
export function zhSiteParam(site: string): string {
  return site + ZH_PARAM_SUFFIX;
}

/** The site slug and page language carried by the [site] route param ("maids.zh" -> maids, zh). */
export function parseSiteParam(param: string): { site: string; lang: 'en' | 'zh' | 'ms' } {
  // Bahasa Malaysia (src/lib/ms-urls.ts): "centre.ms"
  if (param.endsWith('.ms') && param.length > 3) return { site: param.slice(0, -3), lang: 'ms' };
  if (param.endsWith(ZH_PARAM_SUFFIX) && param.length > ZH_PARAM_SUFFIX.length) {
    return { site: param.slice(0, -ZH_PARAM_SUFFIX.length), lang: 'zh' };
  }
  return { site: param, lang: 'en' };
}

export function isZhPath(path: string): boolean {
  return path === '/zh' || path.startsWith('/zh/');
}

/** "/faq/process" -> "/zh/faq/process", "/" -> "/zh". */
export function toZhPath(path: string): string {
  return path === '/' || path === '' ? '/zh' : `/zh${path}`;
}

/** "/zh/faq/process" -> "/faq/process", "/zh" -> "/". Any other path is returned unchanged. */
export function toEnPath(path: string): string {
  if (path === '/zh') return '/';
  return path.startsWith('/zh/') ? path.slice(3) : path;
}

/** The CMS slug of a public path: "/" -> "home", "/faq/process" -> "faq/process". */
export function slugOfPath(path: string): string {
  const p = path.replace(/^\/+|\/+$/g, '');
  return p === '' ? 'home' : p;
}

/** The public path of a CMS slug in one language: ("home", "zh") -> "/zh", ("faq/process", "en") -> "/faq/process". */
export function pathOfSlug(slug: string, lang: 'en' | 'zh'): string {
  const en = slug === 'home' ? '/' : `/${slug}`;
  return lang === 'zh' ? toZhPath(en) : en;
}

/**
 * The Chinese address of an internal link, when that page has Chinese text (`zhSlugs`); otherwise the link unchanged.
 * Keeps a #fragment or ?query. Links that are not plain site paths (https:, mailto:, tel:, /docs/...pdf) are left alone.
 */
export function localizeHref(href: string, zhSlugs: ReadonlySet<string>): string {
  const m = /^(\/[^?#]*)([?#].*)?$/.exec(href);
  if (!m || href.startsWith('//') || isZhPath(m[1])) return href;
  const path = m[1].replace(/\/+$/, '') || '/';
  return zhSlugs.has(slugOfPath(path)) ? toZhPath(path) + (m[2] || '') : href;
}

/**
 * Chinese page content with its internal links pointed at the Chinese pages: every href="/..." inside a string, and
 * every `url` / `href` field that is a site path. Returns new objects; the input is not changed.
 */
export function localizeBlockLinks<T>(value: T, zhSlugs: ReadonlySet<string>): T {
  const walk = (v: any, key?: string): any => {
    if (typeof v === 'string') {
      if ((key === 'url' || key === 'href') && v.startsWith('/')) return localizeHref(v, zhSlugs);
      return v.replace(/href=(["'])(\/[^"']*)\1/g, (_all, q: string, h: string) => `href=${q}${localizeHref(h, zhSlugs)}${q}`);
    }
    if (Array.isArray(v)) return v.map((x) => walk(x));
    if (v && typeof v === 'object') {
      const out: Record<string, any> = {};
      for (const [k, x] of Object.entries(v)) out[k] = walk(x, k);
      return out;
    }
    return v;
  };
  return walk(value);
}

/** Plain text of a Chinese block's HTML: tags removed without adding spaces (Chinese has none around a link), spaces collapsed. */
export function plainText(html: string): string {
  return html.replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
}

/**
 * A meta description from the Chinese lead paragraph: whole sentences up to `max` characters, or the first `max - 1`
 * characters and an ellipsis when the first sentence alone is longer.
 */
export function zhDescription(text: string, max = 120): string {
  const t = plainText(text);
  if (t.length <= max) return t;
  const cut = t.slice(0, max);
  const end = Math.max(cut.lastIndexOf('。'), cut.lastIndexOf('！'), cut.lastIndexOf('？'), cut.lastIndexOf('；'));
  return end >= 40 ? cut.slice(0, end + 1) : `${t.slice(0, max - 1)}…`;
}
