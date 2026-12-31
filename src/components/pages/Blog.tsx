import { getPublishedPosts, getPageBySlug } from '@/lib/supabase';
import { getSiteIdBySlug, getSiteBaseUrlBySlug } from '@/lib/site-context';
import BlogClient from '@/app/sites/[site]/blog/BlogClient';
import Bilingual from '@/components/Bilingual';
import { getBlogChrome, parseBlogChrome } from '@/lib/blog-chrome';
import JsonLd from '@/components/JsonLd';
import { breadcrumbTrail, breadcrumbHtml, buildBreadcrumbJsonLd } from '@/lib/breadcrumbs';
import { buildPageJsonLd } from '@/lib/page-schema';

/* ─── Page Component ────────────────────────────────────────────────── */
// `locale` is accepted for consistency with the other extracted page
// components (this page has no JSON-LD to make locale-aware); the visible
// content still follows the site-wide language toggle (see Bilingual /
// useSiteLang), which the root layout forces to 'zh' for any /zh/* route.
// Lives outside src/app so both /blog/page.tsx and /zh/blog/page.tsx can
// import it — a Next.js route file (page.tsx) is only allowed to export the
// whitelisted route exports (default, metadata, revalidate, ...), so this
// can't live in either one. The site is the [site] route param, which the
// caller passes in; it is the same under the /zh path prefix, so this
// data-fetching logic behaves identically under both routes.

export async function BlogContent({ site: siteSlug, locale = 'en' }: { site: string; locale?: 'en' | 'zh' }) {
  void locale;
  const siteId = await getSiteIdBySlug(siteSlug);

  // For non-centre sites, serve CMS content from the database
  let chrome = null as Awaited<ReturnType<typeof getBlogChrome>>;
  let pageMeta: { title: string; description?: string | null } | null = null;
  if (siteSlug !== 'centre') {
    const page = await getPageBySlug('blog', siteId || undefined);
    // A "blog" page with header, list and footer markers wraps the live post list in the site's own chrome (see lib/blog-chrome.ts)
    pageMeta = page ? { title: page.meta_title || page.title, description: page.meta_description } : null;
    chrome = page?.content?.length === 1 && page.content[0].type === 'html' ? parseBlogChrome(page.content[0].content) : null;
    if (!chrome && page?.content?.length === 1 && page.content[0].type === 'html') {
      return (
        <div
          className="cms-html-page"
          dangerouslySetInnerHTML={{ __html: page.content[0].content || '' }}
        />
      );
    }
  }

  const posts = await getPublishedPosts(siteId || undefined);

  // Get unique categories
  const categories = Array.from(new Set(posts.map((p) => p.category).filter(Boolean))) as string[];

  if (chrome) {
    // Life Care Systems: the visible trail goes straight under the site header, with the matching markup (lib/breadcrumbs.ts).
    const trail = breadcrumbTrail(siteSlug, 'en', 'blog');
    const baseUrl = trail ? await getSiteBaseUrlBySlug(siteSlug) : '';
    return (
      <>
        {trail && (
          <JsonLd data={[
            buildBreadcrumbJsonLd(trail, baseUrl),
            ...buildPageJsonLd({ site: siteSlug, locale: 'en', slug: 'blog', title: pageMeta?.title || 'Blog', description: pageMeta?.description, baseUrl, hasTrail: true }),
          ]} />
        )}
        <div className="cms-html-page" dangerouslySetInnerHTML={{ __html: chrome.header + (trail ? breadcrumbHtml(trail) : '') }} />
        <div className="py-10 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div dangerouslySetInnerHTML={{ __html: chrome.intro }} />
            <BlogClient posts={posts} categories={categories} />
          </div>
        </div>
        <div className="cms-html-page" dangerouslySetInnerHTML={{ __html: chrome.footer }} />
      </>
    );
  }

  return (
    <div className="py-10 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lt-hero lt-bleed">
        <div className="text-xs font-bold uppercase tracking-[0.14em] text-bloom-700 mb-3">Genesis Life Care</div>
        <h1 className="text-4xl font-extrabold text-bloom-ink mb-2 tracking-tight"><Bilingual en="Blog" zh="部落格" /></h1>
        <p className="text-lg text-bloom-muted mb-8"><Bilingual en="News, insights, and updates" zh="新闻、洞见与最新消息" /></p>
        </div>

        <BlogClient posts={posts} categories={categories} />
      </div>
    </div>
  );
}
