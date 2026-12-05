import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPageBySlug } from '@/lib/supabase';
import { getSiteIdBySlug, getSiteBaseUrlBySlug } from '@/lib/site-context';
import CmsHtmlRenderer from '@/components/CmsHtmlRenderer';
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
  const page = await getPageBySlug(slug, siteId || undefined);
  if (!page) return {};
  // A page with a Chinese version (its content_zh, or a hand-built twin such as /zh/blog) names it, so the hreflang is
  // two-way: the Chinese page always names this one.
  const languages = await getLanguageAlternates(siteId || undefined, baseUrl, slug, zhExtraLocales(site, slug, page.content_zh, isZhTwinSlug(slug)));
  return {
    title: { absolute: page.meta_title || page.title },
    description: page.meta_description || undefined,
    alternates: { canonical: `${baseUrl}/${slug}`, languages },
    ...(isNoindexSlug(site, slug) ? { robots: { index: false, follow: true } } : {}),
  };
}

export async function CmsHtmlPage({ site, slug }: { site: string; slug: string }) {
  const siteId = await getSiteIdBySlug(site);
  const page = await getPageBySlug(slug, siteId || undefined);
  if (!page || page.content?.length !== 1 || page.content[0].type !== 'html') {
    notFound();
  }
  return <CmsHtmlRenderer html={page.content[0].content || ''} />;
}
