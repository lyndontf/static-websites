import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPageBySlug, getPublishedPosts, getSiteSettings, getSupportedLocales } from '@/lib/supabase';
import { getLanguageAlternates } from '@/lib/seo-alternates';
import { isNoindexSlug, titleWithBrandOnce } from '@/lib/seo';
import { getSiteIdBySlug, getSiteBaseUrlBySlug, type SiteParams } from '@/lib/site-context';
import ContentRenderer from '@/components/ContentRenderer';
import CmsHtmlRenderer from '@/components/CmsHtmlRenderer';
import { CmsRawBlocks } from '@/components/CmsHtmlPage';
import { isRawBlockSequence } from '@/lib/cms-blocks';
import JsonLd from '@/components/JsonLd';
import { withBreadcrumb } from '@/lib/breadcrumbs';
import { buildPageJsonLd } from '@/lib/page-schema';
import CmsContentPage from '@/components/CmsContentPage';
import MaidsPage from '@/components/MaidsPage';
import { transformMaidsBlocks } from '@/lib/maids-blocks';
import { MaidsPageSchema } from '@/components/MaidsSchema';
import { zhExtraLocales } from '@/lib/zh-urls';
import { hasMaidsMs } from '@/lib/maids-ms-urls';
import { MS_PAGE_SLUGS, msAddressOf, msEnabled } from '@/lib/ms-urls';

// This REQUIRED catch-all (note: [...slugPath], not the optional [[...slugPath]]) merges
// what used to be single-segment CMS page routes ([slug]/page.tsx) with locale-prefixed
// variants (e.g. /ms and /ms/about-us).
//
// Next.js does not allow two differently-named dynamic segments ([slug] vs [locale]) to
// coexist as siblings at the same route depth — `next build` fails with:
//   "You cannot use different slug names for the same dynamic path ('locale' !== 'slug')"
// So both cases are handled here and disambiguated by inspecting the path segments: if the
// first segment matches one of the current site's supported_locales (and isn't 'en'), it's
// treated as a locale prefix; otherwise the whole path is a plain page slug.
//
// This MUST be a required catch-all, not optional: an optional catch-all ([[...slugPath]])
// also matches zero segments (i.e. '/'), which collides with the existing static
// /app/page.tsx at the same specificity ("You cannot define a route with the same
// specificity as a optional catch-all route"). The required form never matches '/', so
// /app/page.tsx remains the sole handler for the site root.
//
// Case coverage:
//   '/'                    → NOT handled here — the static /app/page.tsx serves it
//   '/about-us'            → default-locale ('en') slug page
//   '/ms'                  → non-default-locale home ('ms' matches supported_locales)
//   '/ms/about-us'         → non-default-locale slug page
//   '/zh', '/zh/...'       → NOT handled here for the 'centre' site. The 'centre' site's
//                            real /zh URLs are served by the separate, static /app/zh/
//                            route tree (a literal 'zh' folder), which Next.js always
//                            matches before falling back to this catch-all — so
//                            /zh/about-us on 'centre' never reaches this file. As a
//                            defensive backstop (e.g. if 'centre' ever gained 'zh' in
//                            supported_locales, or during future refactors), this route
//                            also explicitly notFound()s whenever siteSlug is 'centre'
//                            and the resolved locale isn't 'en'.

interface PageProps {
  params: Promise<SiteParams & { slugPath: string[] }>;
}

interface ResolvedRoute {
  locale: string;
  slug: string;
}

const MANUAL_NAMES = new Set(['family', 'caregiver', 'ops-admin', 'finance-admin', 'hr-payroll', 'tenant-owner']);

async function resolveRoute(slugPath: string[] | undefined, siteId: string | undefined): Promise<ResolvedRoute | null> {
  const segments = slugPath || [];

  if (segments.length === 0) {
    // Should be unreachable for a required catch-all, but keep the guard for safety.
    return null;
  }

  const supportedLocales = await getSupportedLocales(siteId);
  const [first, second, ...rest] = segments;

  if (supportedLocales.includes(first) && first !== 'en') {
    // Locale-prefixed route: /<locale> (home) or /<locale>/<slug>
    if (rest.length > 0) return null; // no deeper nesting supported
    if (second === undefined) {
      return { locale: first, slug: 'home' };
    }
    return { locale: first, slug: second };
  }

  // Guides live one level down, e.g. /guides/maid-faq (Maids in Malaysia, lcs#1840): the page's slug is
  // 'guides/maid-faq'. Only this one prefix is allowed, so scanner paths like /a/b never reach the database.
  if (first === 'guides' && second !== undefined && rest.length === 0) {
    return { locale: 'en', slug: `guides/${second}` };
  }
  // FAQ topic pages (Maids in Malaysia guide), e.g. /faq/process: same one-level rule, one extra allowed prefix.
  if (first === 'faq' && second !== undefined && rest.length === 0) {
    return { locale: 'en', slug: `faq/${second}` };
  }

  // Published manuals (lcs): /manuals/<manual> and /manuals/<manual>/<chapter>. Only the manuals named here can resolve, and a manual
  // that is not published as CMS pages simply returns "not found", so a manual that must stay private is protected by not being published.
  if (first === 'manuals' && second !== undefined && MANUAL_NAMES.has(second) && rest.length <= 1 && (rest.length === 0 || /^[a-z0-9-]+$/.test(rest[0]))) {
    return { locale: 'en', slug: segments.join('/') };
  }

  // Plain English (default-locale) page slug, e.g. /about-us
  if (segments.length > 1) return null; // no deeper nesting supported for plain slugs
  return { locale: 'en', slug: first };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slugPath, site: siteSlug } = await params;
  const [siteId, baseUrl] = await Promise.all([
    getSiteIdBySlug(siteSlug),
    getSiteBaseUrlBySlug(siteSlug),
  ]);

  const route = await resolveRoute(slugPath, siteId || undefined);
  if (!route) return { title: 'Page Not Found' };

  // The 'centre' site's real localized URLs live under /zh (hardcoded), not this catch-all.
  if (siteSlug === 'centre' && route.locale !== 'en') {
    return { title: 'Page Not Found' };
  }

  // These two depend only on siteId/route, both already resolved above, so they are fetched concurrently.
  const [page, settings] = await Promise.all([
    getPageBySlug(route.slug, siteId || undefined, route.locale),
    getSiteSettings(siteId || undefined),
  ]);
  if (!page) return { title: 'Page Not Found' };

  const title = page.meta_title || page.title;
  const description = page.meta_description || undefined;
  const isHome = route.slug === 'home';

  // Falls back to the site's dedicated share image (or its logo) when this
  // page has no featured image of its own, so link previews never go bare.
  const shareImageUrl = page.featured_image_url || settings?.og_image_url || settings?.logo_url || undefined;
  const url =
    route.locale === 'en'
      ? isHome ? baseUrl : `${baseUrl}/${route.slug}`
      : isHome ? `${baseUrl}/${route.locale}` : `${baseUrl}/${route.locale}/${route.slug}`;

  // A page whose Chinese is its content_zh also has a /zh/<slug> address (maids, and genesiscare.com.my's CMS pages,
  // src/lib/zh-urls.ts): link both ways, as the Chinese page already does.
  // The same goes for the Bahasa Malaysia page of the care home's pages that have one (src/lib/ms-urls.ts): only when those pages are on.
  const msExtra = (siteSlug === 'centre' && route.locale === 'en' && msEnabled() && MS_PAGE_SLUGS.includes(route.slug)) || (siteSlug === 'maids' && route.locale === 'en' && hasMaidsMs(route.slug)) ? ['ms'] : [];
  const zhExtra = route.locale === 'en' ? [...zhExtraLocales(siteSlug, route.slug, page.content_zh), ...msExtra] : [];
  const languages = await getLanguageAlternates(siteId || undefined, baseUrl, route.slug, zhExtra);

  // A meta title that already names the site (anywhere in it) must not get the layout's " | Site name"
  // template added a second time.
  const siteName = settings?.site_name?.trim();
  // Maids in Malaysia: titles are written to fit 60 characters on their own, so the layout never adds a suffix.
  const titleMeta = siteSlug === 'maids' ? { absolute: title } : titleWithBrandOnce(title, siteName);

  return {
    title: titleMeta,
    description,
    alternates: {
      canonical: url,
      languages,
    },
    ...(isNoindexSlug(siteSlug, route.slug) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url,
      images: shareImageUrl ? [{ url: shareImageUrl, width: 1200, height: 630, alt: title }] : undefined,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: shareImageUrl ? [shareImageUrl] : undefined,
    },
  };
}

// Cached (ISR). The site comes from the [site] route param, not from request headers, so a path nobody
// published (scanner probes, dead /zh links, not-yet-published pages) simply renders the 404 page; it
// can no longer crash with DYNAMIC_SERVER_USAGE the way the old header-based version did. Pages are
// rendered on first request and served from the cache until revalidated.
export const revalidate = 60;

// Nothing is built ahead of time; each page is rendered on its first request, then served from the cache.
// (Declaring this is what opts a dynamic route into caching at all.)
export function generateStaticParams() {
  return [];
}

async function renderPage({ params }: PageProps) {
  const { slugPath, site: siteSlug } = await params;
  const siteId = await getSiteIdBySlug(siteSlug);

  const route = await resolveRoute(slugPath, siteId || undefined);
  if (!route) {
    notFound();
  }

  if (siteSlug === 'centre' && route.locale !== 'en') {
    notFound();
  }

  const page = await getPageBySlug(route.slug, siteId || undefined, route.locale);

  if (!page) {
    notFound();
  }

  // If page content is entirely raw 'html' / 'job_listings' blocks (a full-page
  // HTML build like LCS/GLC Hire, or an html+job_listings+html mix like GTA's
  // careers page), render each block in sequence without the generic hero wrapper.
  if (isRawBlockSequence(page.content)) {
    // A page with a trail (lib/breadcrumbs.ts) shows it under its header and carries the same trail as BreadcrumbList markup.
    const baseUrl = await getSiteBaseUrlBySlug(siteSlug);
    const { blocks, jsonLd } = withBreadcrumb(siteSlug, route.locale, route.slug, page.content, baseUrl);
    return (
      <>
        <JsonLd data={[...(jsonLd ? [jsonLd] : []), ...buildPageJsonLd({ site: siteSlug, locale: route.locale, slug: route.slug, title: page.meta_title || page.title, description: page.meta_description, baseUrl, hasTrail: !!jsonLd })]} />
        {/* The care home's one-block pages get the same banner, logo and photo steps as its other pages. */}
        {siteSlug === 'centre' && blocks.length === 1 && blocks[0].type === 'html'
          ? <CmsHtmlRenderer html={blocks[0].content || ''} msHref={msAddressOf(`/${route.slug}`)} />
          : <CmsRawBlocks blocks={blocks} />}
      </>
    );
  }

  // Locale-prefixed home page (e.g. /ms) — mirrors the non-centre branch of /app/page.tsx,
  // including the recent-posts section, since this is the only route that serves a
  // translated home page (English home is served by the static /app/page.tsx, and zero
  // path segments never reach this catch-all at all).
  if (route.slug === 'home') {
    const recentPosts = await getPublishedPosts(siteId || undefined);
    return (
      <>
        <article>
          <section className="cms-hero relative bg-gradient-to-br from-primary via-primary-400 to-secondary overflow-hidden">
            {page.featured_image_url && (
              <img
                src={page.featured_image_url}
                alt=""
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-800/90 via-primary/85 to-secondary/80" />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center" style={{ color: '#ffffff' }}>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight mb-6" style={{ color: '#ffffff' }}>
                {page.meta_title || page.title}
              </h1>
              {page.meta_description && (
                <p className="text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto" style={{ color: '#ffffff' }}>
                  {page.meta_description}
                </p>
              )}
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
            <ContentRenderer blocks={page.content} />
          </div>
        </article>

        {recentPosts.length > 0 && (
          <section className="bg-white py-14 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <span className="inline-block text-xs font-bold tracking-[.14em] uppercase text-primary mb-3">Latest</span>
                <h2 className="text-3xl font-bold text-gray-900">Recent Posts</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {recentPosts.slice(0, 3).map((post) => (
                  <a
                    key={post.id}
                    href={`/blog/${post.slug}`}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all overflow-hidden group"
                  >
                    {post.featured_image_url && (
                      <div className="aspect-video bg-gray-100 overflow-hidden">
                        <img
                          src={post.featured_image_url}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    )}
                    <div className="p-5">
                      {post.category && (
                        <span className="text-xs font-bold text-primary uppercase tracking-wider">
                          {post.category}
                        </span>
                      )}
                      <h3 className="text-base font-bold text-gray-900 mt-1 mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      {post.excerpt && (
                        <p className="text-sm text-gray-500 line-clamp-2">{post.excerpt}</p>
                      )}
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </>
    );
  }

  if (siteSlug === 'maids') {
    // Maids in Malaysia (lcs#1842): structured data per page, and a hero that keeps the page's direct answer
    // in the body and shows no stock photo.
    return (
      <>
        <MaidsPageSchema page={page} />
        <MaidsPage page={page} blocks={transformMaidsBlocks(page.slug, page.content as any) as any} blocksZh={Array.isArray((page as any).content_zh) && (page as any).content_zh.length ? (transformMaidsBlocks(page.slug, (page as any).content_zh) as any) : undefined} />
      </>
    );
  }

  return <CmsContentPage page={page} />;
}

export default async function DynamicPage({ params }: PageProps) {
  const { slugPath, site } = await params;
  const siteId = await getSiteIdBySlug(site);
  const [content, route] = await Promise.all([renderPage({ params }), resolveRoute(slugPath, siteId || undefined)]);
  if (!route || route.locale === 'en') return content;
  return (
    <div lang={route.locale} className="contents">
      {content}
    </div>
  );
}
