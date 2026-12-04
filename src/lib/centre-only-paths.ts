// Hand-built pages that belong to genesiscare.com.my (site `centre`) only.
//
// Every site on this deployment shares one route tree (src/app/sites/[site]/...), so a hand-built route such as
// /our-locations answers on every domain: lifecaresystems.com.my/our-locations showed the LCS name around the care
// centres' content and phone numbers. middleware.ts sends these paths, on any other site's own domain, permanently (308)
// to the same address on genesiscare.com.my (owner decision, 5 Dec 2026). genesiscare.com.my, Vercel preview hosts and
// localhost are not affected.
//
// Not listed, because they are shared or render the requesting site's own content: the CMS catch-alls ([...slugPath],
// zh/[...slugPath]), the CmsHtmlPage routes (about-us, pricing, home-care, ...: each renders that site's own CMS row or
// 404s), /blog, /legal/*, /contact, /careers, /lp, /preview, sitemap, robots, llms.txt and /api. The agency's own
// hand-built pages (/biodata, /for-workers) are not centre pages either.
// scripts/test-centre-only-paths.mjs fails if a route folder is added without being classified here or there.
//
// Never list a path that another site serves from its own CMS (cms_pages.slug for that site): checked 5 Dec 2026, no
// other site has a cms_pages row with any of these slugs.
import { ZH_TWIN_SLUGS } from './zh-twins';

/** English addresses: /<slug>, exactly one segment. */
export const CENTRE_ONLY_SLUGS = [
  'booking',
  'cost-calculator',
  'dementia-care-in-johor-bahru',
  'dementia-care-in-kajang',
  'dementia-care-in-klang',
  'dementia-care-in-petaling-jaya',
  'dementia-care-in-puchong',
  'elderly-care-in-bangsar',
  'elderly-care-in-bukit-jalil',
  'elderly-care-in-cheras',
  'elderly-care-in-damansara',
  'elderly-care-in-johor',
  'elderly-care-in-selangor',
  'elderly-care-in-shah-alam',
  'elderly-care-in-subang-jaya',
  'nursing-home-vs-home-care-cost',
  'old-folks-home-in-johor-bahru',
  'old-folks-home-in-kajang',
  'old-folks-home-in-klang',
  'old-folks-home-in-petaling-jaya',
  'old-folks-home-in-puchong',
  'our-locations',
  'our-services',
  'register-interest',
  'stroke-rehabilitation-in-johor-bahru',
  'stroke-rehabilitation-in-kajang',
  'stroke-rehabilitation-in-klang',
  'stroke-rehabilitation-in-petaling-jaya',
  'stroke-rehabilitation-in-puchong',
] as const;

/** Addresses one level below a centre-only folder: /<prefix>/<one segment> (nursing-home-guide/[area]). */
export const CENTRE_ONLY_PREFIXES = ['nursing-home-guide'] as const;

/**
 * True when `path` (the site path, without any /<site> preview prefix) is a centre-only hand-built page:
 * /<slug>, /<prefix>/<x>, or the Chinese twin /zh/<twin> (src/lib/zh-twins.ts, which includes /zh/blog: the
 * Chinese blog twin carries the Genesis Life Care name and no other site has Chinese blog pages).
 */
export function isCentreOnlyPath(path: string): boolean {
  const parts = path.split('/').filter(Boolean);
  if (parts.length === 1) return (CENTRE_ONLY_SLUGS as readonly string[]).includes(parts[0]);
  if (parts.length === 2) {
    if (parts[0] === 'zh') return (ZH_TWIN_SLUGS as readonly string[]).includes(parts[1]);
    return (CENTRE_ONLY_PREFIXES as readonly string[]).includes(parts[0]);
  }
  return false;
}
