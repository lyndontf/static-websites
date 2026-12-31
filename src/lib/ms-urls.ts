// Bahasa Malaysia addresses (/ms, /ms/<slug>) of genesiscare.com.my. No imports on purpose: middleware.ts (edge) loads this file.
//
// The BM pages are the English CMS pages with their text swapped for src/data/ms/strings.ts (src/lib/ms-translate.ts), so a page
// change in the CMS reaches the BM page too, and a new English sentence shows up in scripts/check-ms-coverage.mjs until it is
// translated. A request travels like a /zh one: middleware.ts rewrites /ms/<slug> to /sites/centre.ms/ms/<slug>; the ".ms" on the
// site param lets the root layout write <html lang="ms">.

/** CMS slugs that have a BM page. "home" is /ms. Add a slug here only when its text is in src/data/ms/strings.ts. */
export const MS_PAGE_SLUGS: readonly string[] = ['home', 'nursing-home-in-klang', 'nursing-home-kajang', 'nursing-home-in-petaling-jaya', 'nursing-home-in-puchong', 'nursing-home-in-johor-bahru'];

/**
 * Whether the BM pages exist for visitors. NOT live yet (LT, 31 Dec 2026: nothing goes live until LT says yes): they work on Vercel
 * preview deployments and on a developer's machine, and answer 404 on production until MS_LIVE=1 is set in the Vercel project
 * (or this is changed once LT has approved the wording).
 */
export function msEnabled(): boolean {
  return process.env.MS_LIVE === '1' || process.env.VERCEL_ENV !== 'production';
}

export const MS_SITE_PARAM_SUFFIX = '.ms';

export function isMsPath(path: string): boolean {
  return path === '/ms' || path.startsWith('/ms/');
}

/** "/nursing-home-in-klang" -> "/ms/nursing-home-in-klang", "/" -> "/ms". */
export function toMsPath(path: string): string {
  return path === '/' || path === '' ? '/ms' : `/ms${path}`;
}

/** "/ms/nursing-home-in-klang" -> "/nursing-home-in-klang", "/ms" -> "/". Any other path is returned unchanged. */
export function fromMsPath(path: string): string {
  if (path === '/ms') return '/';
  return path.startsWith('/ms/') ? path.slice(3) : path;
}

/** The CMS slug of an English path: "/" -> "home", "/nursing-home-in-klang" -> "nursing-home-in-klang". */
export function msSlugOfPath(path: string): string {
  const p = path.split(/[?#]/)[0].replace(/^\/+|\/+$/g, '');
  return p === '' ? 'home' : p;
}

/** The BM address of an English path when that page has one (and the BM pages are on), else null. */
export function msAddressOf(path: string): string | null {
  return msEnabled() && MS_PAGE_SLUGS.includes(msSlugOfPath(path)) ? toMsPath(path === '' ? '/' : path.replace(/\/+$/, '') || '/') : null;
}
