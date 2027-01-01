import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPageBySlug } from '@/lib/supabase';
import { getSiteBaseUrlBySlug, getSiteIdBySlug, type SiteParams } from '@/lib/site-context';
import { parseSiteParam } from '@/lib/zh-urls';
import { MS_PAGE_SLUGS, msEnabled, toMsPath } from '@/lib/ms-urls';
import { isHtmlLangSite } from '@/lib/html-lang';
import { MaidsMsPage, maidsMsMetadata, msSlugFromSegments } from '@/lib/maids-ms-page';
import { HtmlLangPage, htmlLangMetadata } from '@/lib/html-lang-page';
import { MS_META } from '@/data/ms/meta';
import CmsHtmlRenderer from '@/components/CmsHtmlRenderer';
import JsonLd from '@/components/JsonLd';
import { buildPageJsonLd } from '@/lib/page-schema';
import CatchAllPage, { generateMetadata as catchAllMetadata } from '../../[...slugPath]/page';

// Bahasa Malaysia pages of genesiscare.com.my: /ms (home) and /ms/<slug> (src/lib/ms-urls.ts). The page is the English CMS row, its words
// swapped for src/data/ms/strings.ts (src/lib/ms-translate.ts, applied inside CmsHtmlRenderer so the first paint is already Malay).
//
// /ms is also the locale prefix of the other CMS sites (gta, glc-hire, lcs have "ms" pages in the CMS), and this folder would hide their
// [...slugPath] route. So for every site but the centre's (middleware sends the centre here as "centre.ms") this file hands the request on
// to that catch-all page unchanged.

type Params = SiteParams & { rest?: string[] };

export const revalidate = 60;

const isCentreBm = (siteParam: string) => { const p = parseSiteParam(siteParam); return p.lang === 'ms' && p.site === 'centre'; };
// strokerehab.my and dementia.my: /ms is their English page with its words swapped (src/lib/html-lang.ts); there is no /ms/<slug>.
const htmlLangSite = (siteParam: string, rest?: string[]) => { const p = parseSiteParam(siteParam); return p.lang === 'ms' && isHtmlLangSite(p.site) && !(rest && rest.length) ? p.site : null; };
// maidsinmalaysia.com: /ms and /ms/<slug> (src/lib/maids-ms-urls.ts).
const isMaidsMs = (siteParam: string) => { const p = parseSiteParam(siteParam); return p.lang === 'ms' && p.site === 'maids'; };
const slugOf = (rest?: string[]) => (rest && rest.length ? rest.join('/') : 'home');

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { site: siteParam, rest } = await params;
  const hl = htmlLangSite(siteParam, rest);
  if (hl) return htmlLangMetadata(hl, 'ms');
  if (isMaidsMs(siteParam)) { const ms = msSlugFromSegments(rest); return ms ? maidsMsMetadata(ms) : { title: 'Halaman tidak ditemui' }; }
  if (!isCentreBm(siteParam)) {
    return catchAllMetadata({ params: Promise.resolve({ site: siteParam, slugPath: ['ms', ...(rest ?? [])] }) });
  }
  const slug = slugOf(rest);
  const meta = MS_META[slug];
  if (!msEnabled() || !MS_PAGE_SLUGS.includes(slug) || !meta) return { title: 'Page Not Found' };

  const baseUrl = await getSiteBaseUrlBySlug('centre');
  const enPath = slug === 'home' ? '/' : `/${slug}`;
  const url = `${baseUrl}${toMsPath(enPath)}`;
  const siteId = await getSiteIdBySlug('centre');
  const page = await getPageBySlug(slug, siteId || undefined, 'en');
  const image = page?.featured_image_url || `${baseUrl}/images/general/hero-main.jpeg`;
  return {
    title: { absolute: meta.title },
    description: meta.description,
    alternates: {
      canonical: url,
      // Two-way links with the English page; x-default is the English one.
      languages: { en: `${baseUrl}${enPath === '/' ? '/' : enPath}`, ms: url, 'x-default': `${baseUrl}${enPath === '/' ? '/' : enPath}` },
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url,
      siteName: 'Genesis Life Care',
      locale: 'ms_MY',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: meta.title }],
    },
    twitter: { card: 'summary_large_image', title: meta.title, description: meta.description, images: [image] },
  };
}

export default async function MsPage({ params }: { params: Promise<Params> }) {
  const { site: siteParam, rest } = await params;
  const hl = htmlLangSite(siteParam, rest);
  if (hl) return HtmlLangPage({ site: hl, lang: 'ms' });
  if (isMaidsMs(siteParam)) { const ms = msSlugFromSegments(rest); if (!ms) notFound(); return <MaidsMsPage slug={ms} />; }
  if (!isCentreBm(siteParam)) return CatchAllPage({ params: Promise.resolve({ site: siteParam, slugPath: ['ms', ...(rest ?? [])] }) });

  const slug = slugOf(rest);
  if (!msEnabled() || !MS_PAGE_SLUGS.includes(slug)) notFound();
  const siteId = await getSiteIdBySlug('centre');
  const page = await getPageBySlug(slug, siteId || undefined, 'en');
  const block = Array.isArray(page?.content) ? page!.content[0] : null;
  if (!page || !block || block.type !== 'html' || page.content.length !== 1) notFound();
  const baseUrl = await getSiteBaseUrlBySlug('centre');
  const meta = MS_META[slug];
  return (
    <>
      <JsonLd data={buildPageJsonLd({ site: 'centre', locale: 'ms', slug, title: meta.title, description: meta.description, baseUrl })} />
      <CmsHtmlRenderer html={block.content || ''} lang="ms" />
    </>
  );
}
