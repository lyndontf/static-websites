// Page-level structured data for lifecaresystems.com.my: one SoftwareApplication (the product) and a WebPage for each page.
// No imports on purpose: scripts/test-page-schema.mjs loads this file on its own (run: node scripts/test-page-schema.mjs).
//
// Rules (lyndontf/lcs#3026): no prices (pricing is placeholder until final), no ratings or reviews, no FAQPage. The product
// is described in the words the home page already shows; if that text changes, change the lists below with it.
type Json = Record<string, unknown>;

/** Sites that get this markup. */
export const PAGE_SCHEMA_SITES: readonly string[] = ['lcs'];

/** What the home page's "What it does" section lists, in its own words. */
const SOFTWARE_FEATURES = [
  'Client records, vital signs, care plans, notes, incidents, appointments and handovers',
  'Drug charts and an electronic medication administration record (eMAR)',
  'Family updates, appointments and bills in an app and on the web',
  'Rosters, clock in and out, leave, claims, payslips and training records',
  'Invoices, receipts, supplier bills and full accounting on higher plans',
  'Purchasing, housekeeping, kitchen sheets, maintenance, vehicles and visit bookings',
  'AI assistants that answer, read and draft; a person decides',
];
const SOFTWARE_DESCRIPTION = 'Nursing home and care home management software for Malaysia. Client records, medicines, care plans, staff rosters, billing and family updates in one system, on the web and on the phone.';

const pageUrl = (baseUrl: string, locale: string, slug: string) => {
  const prefix = locale === 'en' ? '' : `/${locale}`;
  return slug === 'home' ? `${baseUrl}${prefix}` || baseUrl : `${baseUrl}${prefix}/${slug}`;
};
const clean = (v: string | null | undefined) => (v ?? '').replace(/\s+/g, ' ').trim();
const compact = (o: Json): Json => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== ''));

/** The one product entity. Defined on the English home page; other pages point at its @id. */
export function buildSoftwareJsonLd(baseUrl: string): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${baseUrl}/#software`,
    name: 'Life Care Systems',
    url: baseUrl,
    description: SOFTWARE_DESCRIPTION,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'Care home management software',
    operatingSystem: 'Web, iOS, Android',
    featureList: SOFTWARE_FEATURES,
    areaServed: { '@type': 'Country', name: 'Malaysia' },
    provider: { '@id': `${baseUrl}/#organization` },
    publisher: { '@id': `${baseUrl}/#organization` },
  };
}

interface PageInfo { site: string; locale: string; slug: string; title: string; description?: string | null; baseUrl: string; hasTrail?: boolean }

/**
 * WebPage for one page, in its own language and part of the site; module, solution, pricing and home pages are also
 * about the product (pages with a breadcrumb trail, and home). The English home page also carries the product itself.
 */
export function buildPageJsonLd(p: PageInfo): Json[] {
  if (!PAGE_SCHEMA_SITES.includes(p.site)) return [];
  const url = pageUrl(p.baseUrl, p.locale, p.slug);
  const out: Json[] = [compact({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': p.slug === 'home' && p.locale === 'en' ? `${p.baseUrl}/#webpage` : `${url}#webpage`,
    url,
    name: clean(p.title),
    description: clean(p.description),
    inLanguage: p.locale,
    isPartOf: { '@id': `${p.baseUrl}/#website` },
    about: p.hasTrail || p.slug === 'home' ? { '@id': `${p.baseUrl}/#software` } : undefined,
    breadcrumb: p.hasTrail ? { '@id': `${url}#breadcrumb` } : undefined,
  })];
  if (p.slug === 'home' && p.locale === 'en') out.push(buildSoftwareJsonLd(p.baseUrl));
  return out;
}
