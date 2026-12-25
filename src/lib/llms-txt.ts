// The text of /llms.txt, built from CMS rows. No imports on purpose: scripts/test-llms-txt.mjs loads this file on its own
// (run: node scripts/test-llms-txt.mjs). The route (app/sites/[site]/llms.txt/route.ts) fetches the rows.
//
// llms.txt is a plain map of the site for AI assistants (https://llmstxt.org). Google says it is not needed and no major
// search engine documents using it; it costs nothing, so it is kept, short and correct. Rules (lyndontf/lcs#3026): a
// two-sentence definition first, pages grouped, no legal or test-account pages, no doubled brand in titles, no llms-full.txt.

export interface LlmsPage { slug: string; title?: string | null; meta_title?: string | null; meta_description?: string | null }
export interface LlmsPost { slug: string; title?: string | null; meta_description?: string | null; excerpt?: string | null }
export interface LlmsGroup { heading: string; slugs: readonly string[] }
export interface LlmsConfig {
  /** Two plain sentences saying what the product is and who makes it. Taken from what the home page says. */
  definition: string;
  /** Pages listed under these headings, in this order; any other published page goes under "More". */
  groups: readonly LlmsGroup[];
  /** Pages never listed: legal pages and the test-account pages. */
  exclude: readonly string[];
  /** Pages under these paths are never listed (the 18 chapters of the family manual: the guide's own page is listed). */
  excludePrefixes: readonly string[];
  /** Heading for blog posts. */
  postsHeading: string;
}

const oneLine = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

/** A title without the brand tacked on again: "Pricing | Life Care Systems" -> "Pricing". */
export function titleWithoutBrand(title: string, siteName: string): string {
  const t = oneLine(title);
  const brand = oneLine(siteName);
  if (!brand) return t;
  const m = t.match(new RegExp(`^(.*?)\\s*[|\\u2013\\u2014-]\\s*${brand.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*$`, 'i'));
  return m && m[1] ? m[1] : t;
}

/** Per-site settings. Sites with no entry keep the plain "Pages / Articles" layout. */
export const LLMS_CONFIG: Record<string, LlmsConfig> = {
  lcs: {
    definition:
      'Life Care Systems is nursing home and care home management software for Malaysia, made by Genesis Flex Sdn Bhd. It covers client records, medicines, care plans, staff rosters, billing and family updates in one system, on the web and on the phone.',
    groups: [
      { heading: 'Product', slugs: ['modules', 'modules-care', 'modules-family', 'modules-people', 'modules-operations', 'modules-finance', 'modules-front-desk', 'modules-reports-and-control', 'ai-assistants', 'pricing'] },
      { heading: 'What makes it different', slugs: ['solutions', 'medication-safety', 'bank-matching', 'intercompany-billing', 'finance-inbox-and-bills', 'payroll-several-companies', 'family-online-payments', 'sst-and-credit-notes', 'kitchen-master-menu', 'agent-assisted-finance-and-hr'] },
      { heading: 'Security and company', slugs: ['security-and-privacy', 'about', 'contact'] },
      { heading: 'Help and guides', slugs: ['manuals-and-help', 'manuals/family', 'blog'] },
    ],
    exclude: ['home', 'privacy', 'website-privacy-notice', 'notis-privasi-laman-web', 'test-account-terms', 'start-free-test-account'],
    excludePrefixes: ['manuals/family/'],
    postsHeading: 'Guides',
  },
};

export function buildLlmsTxt(input: { site: string; name: string; summary: string; baseUrl: string; pages: LlmsPage[]; posts: LlmsPost[]; maxPosts?: number }): string {
  const cfg = LLMS_CONFIG[input.site];
  const urlOf = (slug: string) => (slug === 'home' ? input.baseUrl : `${input.baseUrl}/${slug}`);
  const line = (title: string, url: string, desc: string) => `- [${oneLine(title)}](${url})${desc ? `: ${oneLine(desc)}` : ''}`;
  // Sites with their own layout drop a brand already named in the title; the others keep their titles as they were.
  const shown = (t: string) => (cfg ? titleWithoutBrand(t, input.name) : oneLine(t));
  const pageLine = (p: LlmsPage) => line(shown(p.meta_title || p.title || p.slug), urlOf(p.slug), oneLine(p.meta_description));
  const postLine = (p: LlmsPost) => line(shown(p.title || p.slug), `${input.baseUrl}/blog/${p.slug}`, oneLine(p.meta_description || p.excerpt));
  const posts = input.posts.slice(0, input.maxPosts ?? 15);

  const out: string[] = [`# ${oneLine(input.name)}`, ''];

  if (!cfg) {
    // Unchanged layout for the other sites.
    if (input.summary) out.push(`> ${oneLine(input.summary)}`, '');
    out.push(`Website: ${input.baseUrl}`, '');
    if (input.pages.length) out.push('## Pages', '', ...input.pages.map(pageLine), '');
    if (posts.length) out.push('## Articles', '', ...posts.map(postLine), '');
    return out.join('\n');
  }

  out.push(`> ${cfg.definition}`, '', `Website: ${input.baseUrl}`, '');
  const excluded = new Set(cfg.exclude);
  const bySlug = new Map(input.pages.filter((p) => !excluded.has(p.slug) && !cfg.excludePrefixes.some((x) => p.slug.startsWith(x))).map((p) => [p.slug, p] as const));
  const used = new Set<string>();
  for (const g of cfg.groups) {
    const items = g.slugs.map((s) => bySlug.get(s)).filter((p): p is LlmsPage => !!p);
    items.forEach((p) => used.add(p.slug));
    if (items.length) out.push(`## ${g.heading}`, '', ...items.map(pageLine), '');
  }
  const rest = Array.from(bySlug.values()).filter((p) => !used.has(p.slug));
  if (rest.length) out.push('## More', '', ...rest.map(pageLine), '');
  if (posts.length) out.push(`## ${cfg.postsHeading}`, '', ...posts.map(postLine), '');
  return out.join('\n');
}
