import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getContentZhSlugs, getPageBySlug, getSiteSettings } from '@/lib/supabase';
import { getSiteBaseUrlBySlug, getSiteIdBySlug } from '@/lib/site-context';
import { getLanguageAlternates } from '@/lib/seo-alternates';
import { localizeBlockLinks, pathOfSlug, plainText, zhDescription } from '@/lib/zh-urls';
import { transformMaidsBlocks } from '@/lib/maids-blocks';
import MaidsPage, { MaidsHome } from '@/components/MaidsPage';
import { MaidsPageSchema } from '@/components/MaidsSchema';
import { hasMaidsMs } from '@/lib/maids-ms-urls';

// The Chinese address of a CMS page whose Chinese text is its content_zh (sites in CONTENT_ZH_SITES, src/lib/zh-urls.ts):
// /zh (home) and /zh/<slug>, rendered in Chinese on the server. Used by src/app/sites/[site]/zh/page.tsx and
// zh/[...slugPath]/page.tsx. The title and description are the page's meta_title_zh / meta_description_zh when the CMS
// has them (search-led, written and checked for the page); otherwise they come from the signed Chinese text itself (its
// H1 and first paragraph). Nothing is written here.

type Block = { type: string; content?: string; text?: string; level?: number; [k: string]: any };

/** The CMS slug of a Chinese path below /zh: "x", "guides/x" or "faq/x". Anything else is not a page (null). */
export function zhSlugFromSegments(segments: string[] | undefined): string | null {
  const s = segments || [];
  if (!s.every((x) => /^[a-z0-9-]+$/.test(x))) return null;
  if (s.length === 1) return s[0];
  if (s.length === 2 && (s[0] === 'guides' || s[0] === 'faq')) return `${s[0]}/${s[1]}`;
  return null;
}

async function load(site: string, slug: string) {
  const siteId = (await getSiteIdBySlug(site)) || undefined;
  const page = await getPageBySlug(slug, siteId, 'en');
  const zhBlocks = Array.isArray(page?.content_zh) ? (page!.content_zh as Block[]) : [];
  return { siteId, page, zhBlocks };
}

/** Chinese H1 and first paragraph of a page (plain text). */
function zhHeadline(blocks: Block[]) {
  const h1 = blocks.find((b) => b.type === 'heading' && (b.level === 1 || !b.level));
  const para = blocks.find((b) => b.type === 'paragraph');
  return {
    title: plainText(String(h1?.content ?? h1?.text ?? '')),
    lead: String(para?.content ?? para?.text ?? ''),
  };
}

export async function contentZhMetadata(site: string, slug: string): Promise<Metadata> {
  const { siteId, page, zhBlocks } = await load(site, slug);
  if (!page || !zhBlocks.length) return { title: 'Page Not Found' };

  const [baseUrl, settings] = await Promise.all([getSiteBaseUrlBySlug(site), getSiteSettings(siteId)]);
  const { title: h1, lead } = zhHeadline(zhBlocks);
  const title = page.meta_title_zh?.trim() || h1 || page.title;
  const description = page.meta_description_zh?.trim() || (lead ? zhDescription(lead) : undefined);
  const url = `${baseUrl}${pathOfSlug(slug, 'zh')}`;
  const languages = await getLanguageAlternates(siteId, baseUrl, slug, hasMaidsMs(slug) ? ['zh', 'ms'] : ['zh']);
  const shareImageUrl = page.featured_image_url || settings?.og_image_url || settings?.logo_url || undefined;

  return {
    // The title on its own: the site's titles never get a " | site name" suffix (catch-all page).
    title: { absolute: title },
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      locale: 'zh_MY',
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

/** The page in Chinese. A page with no Chinese text sends the visitor to its English address; an unknown page is a 404. */
export async function ContentZhPage({ site, slug }: { site: string; slug: string }) {
  const { siteId, page, zhBlocks } = await load(site, slug);
  if (!page) notFound();
  if (!zhBlocks.length) redirect(pathOfSlug(slug, 'en'));

  const zhSlugs = await getContentZhSlugs(siteId);
  const linkSet = new Set(zhSlugs);
  const blocks = transformMaidsBlocks(slug, page.content as any) as any;
  const blocksZh = localizeBlockLinks(transformMaidsBlocks(slug, zhBlocks as any), linkSet) as any;

  if (slug === 'home') {
    return <MaidsHome page={page} blocks={blocks} blocksZh={blocksZh} zhOnly zhSlugs={zhSlugs} />;
  }
  const { title, lead } = zhHeadline(zhBlocks);
  const zhForSchema = { ...page, title: title || page.title, meta_description: lead ? zhDescription(lead) : null, content: zhBlocks };
  return (
    <>
      <MaidsPageSchema page={zhForSchema} lang="zh" />
      <MaidsPage page={page} blocks={blocks} blocksZh={blocksZh} zhOnly zhSlugs={zhSlugs} />
    </>
  );
}
