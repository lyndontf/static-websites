import type { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { getContentZhSlugs, getPageBySlug, getSiteSettings } from '@/lib/supabase';
import { getSiteBaseUrlBySlug, getSiteIdBySlug } from '@/lib/site-context';
import { buildLanguageMap, pageUrl } from '@/lib/seo';
import { transformMaidsBlocks } from '@/lib/maids-blocks';
import { hasMaidsMs } from '@/lib/maids-ms-urls';
import { maidsMsMeta } from '@/lib/maids-ms';
import MaidsPage, { MaidsHome } from '@/components/MaidsPage';
import { MaidsPageSchema } from '@/components/MaidsSchema';

// The Malay address of a maidsinmalaysia.com page: /ms (home) and /ms/<slug> (src/lib/maids-ms-urls.ts). The page is the English CMS row with its
// text swapped for src/data/maids-ms/units.json, so an edit to the English page reaches the Malay one. Title and description are the Malay ones written
// for the page (meta in the same file). Used by src/app/sites/[site]/ms/[[...rest]]/page.tsx.

/** The CMS slug of a Malay path below /ms: "x", "guides/x" or "faq/x". Anything else is not a page (null). */
export function msSlugFromSegments(segments: string[] | undefined): string | null {
  const s = segments || [];
  if (s.length === 0) return 'home';
  if (!s.every((x) => /^[a-z0-9-]+$/.test(x))) return null;
  if (s.length === 1) return s[0];
  if (s.length === 2 && (s[0] === 'guides' || s[0] === 'faq')) return `${s[0]}/${s[1]}`;
  return null;
}

export async function maidsMsMetadata(slug: string): Promise<Metadata> {
  const meta = maidsMsMeta(slug);
  if (!hasMaidsMs(slug) || !meta) return { title: 'Halaman tidak ditemui' };
  const siteId = (await getSiteIdBySlug('maids')) || undefined;
  const [baseUrl, settings, page, zhSlugs] = await Promise.all([
    getSiteBaseUrlBySlug('maids'),
    getSiteSettings(siteId),
    getPageBySlug(slug, siteId, 'en'),
    getContentZhSlugs(siteId),
  ]);
  const url = pageUrl(baseUrl, 'ms', slug);
  const languages = buildLanguageMap(baseUrl, slug, ['en', 'ms', ...(zhSlugs.includes(slug) ? ['zh'] : [])]);
  const shareImageUrl = page?.featured_image_url || settings?.og_image_url || settings?.logo_url || undefined;
  return {
    // The title on its own: the site's titles never get a " | site name" suffix.
    title: { absolute: meta.title },
    description: meta.description,
    alternates: { canonical: url, languages },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      locale: 'ms_MY',
      images: shareImageUrl ? [{ url: shareImageUrl, width: 1200, height: 630, alt: meta.title }] : undefined,
      type: 'website',
    },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description, images: shareImageUrl ? [shareImageUrl] : undefined },
  };
}

/** The page in Malay. A page with no Malay wording goes to its English address; an unknown page is a 404. */
export async function MaidsMsPage({ slug }: { slug: string }) {
  const siteId = (await getSiteIdBySlug('maids')) || undefined;
  const page = await getPageBySlug(slug, siteId, 'en');
  if (!page) notFound();
  const meta = maidsMsMeta(slug);
  if (!hasMaidsMs(slug) || !meta) redirect(slug === 'home' ? '/' : `/${slug}`);
  const blocks = transformMaidsBlocks(slug, page.content as any) as any;
  // The hero's lead line is the page's description: the Malay one.
  const pageMs = { ...page, title: meta.title, meta_description: meta.description };
  if (slug === 'home') return <MaidsHome page={pageMs} blocks={blocks} ms />;
  return (
    <>
      <MaidsPageSchema page={{ ...pageMs, content: page.content }} />
      <MaidsPage page={pageMs} blocks={blocks} ms />
    </>
  );
}
