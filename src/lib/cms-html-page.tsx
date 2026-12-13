import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPageBySlug, getSiteSettings } from '@/lib/supabase';
import { getSiteIdBySlug, getSiteBaseUrlBySlug } from '@/lib/site-context';
import CmsHtmlRenderer from '@/components/CmsHtmlRenderer';
import JsonLd from '@/components/JsonLd';
import { withBreadcrumb } from '@/lib/breadcrumbs';
import { buildPageJsonLd } from '@/lib/page-schema';
import { getLanguageAlternates } from '@/lib/seo-alternates';
import { isNoindexSlug } from '@/lib/seo';
import { zhExtraLocales } from '@/lib/zh-urls';
import { ZH_TWIN_SLUGS } from '@/lib/zh-twins';

/** Whether `slug` has a hand-built Chinese twin at /zh/<slug> (genesiscare.com.my only, zh-twins.ts). */
export function isZhTwinSlug(slug: string): boolean {
  return (ZH_TWIN_SLUGS as readonly string[]).includes(slug);
}

export async function generateCmsMetadata(site: string, slug: string): Promise<Metadata> {
  const [siteId, baseUrl] = await Promise.all([getSiteIdBySlug(site), getSiteBaseUrlBySlug(site)]);
  const [page, settings] = await Promise.all([getPageBySlug(slug, siteId || undefined), getSiteSettings(siteId || undefined)]);
  if (!page) return {};
  const title = page.meta_title || page.title;
  const description = page.meta_description || undefined;
  const url = `${baseUrl}/${slug}`;
  // Link previews: this page's own title, description and address, not the layout's site-wide ones. Same image order as the
  // catch-all page route (the page's image, the site's share image, then the logo); genesiscare.com.my keeps its centre photo.
  const shareImageUrl = page.featured_image_url || settings?.og_image_url || (site === 'centre' ? '/images/kajang-centre.jpeg' : settings?.logo_url) || undefined;
  // A page with a Chinese version (its content_zh, or a hand-built twin such as /zh/blog) names it, so the hreflang is
  // two-way: the Chinese page always names this one.
  const languages = await getLanguageAlternates(siteId || undefined, baseUrl, slug, zhExtraLocales(site, slug, page.content_zh, isZhTwinSlug(slug)));
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages },
    ...(isNoindexSlug(site, slug) ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      siteName: settings?.site_name || undefined,
      title,
      description,
      url,
      type: 'website',
      images: shareImageUrl ? [{ url: shareImageUrl, width: 1200, height: 630, alt: title }] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description, images: shareImageUrl ? [shareImageUrl] : undefined },
  };
}

export async function CmsHtmlPage({ site, slug }: { site: string; slug: string }) {
  const [siteId, baseUrl] = await Promise.all([getSiteIdBySlug(site), getSiteBaseUrlBySlug(site)]);
  const page = await getPageBySlug(slug, siteId || undefined);
  if (!page || page.content?.length !== 1 || page.content[0].type !== 'html') {
    notFound();
  }
  // Pages with a trail (breadcrumbs.ts) show it under their header and carry the same trail as BreadcrumbList markup.
  const { blocks, jsonLd } = withBreadcrumb(site, 'en', slug, page.content, baseUrl);
  return (
    <>
      <JsonLd data={[...(jsonLd ? [jsonLd] : []), ...buildPageJsonLd({ site, locale: 'en', slug, title: page.meta_title || page.title, description: page.meta_description, baseUrl, hasTrail: !!jsonLd })]} />
      <CmsHtmlRenderer html={blocks[0].content || ''} />
    </>
  );
}
