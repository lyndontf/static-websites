import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPageBySlug } from '@/lib/supabase';
import { getSiteIdBySlug, getSiteBaseUrlBySlug, type SiteParams } from '@/lib/site-context';
import CmsContentPage from '@/components/CmsContentPage';
import CmsHtmlRenderer from '@/components/CmsHtmlRenderer';
import ContactFormClient from '../../contact/ContactFormClient';
import CentreContactDirectory from '@/components/CentreContactDirectory';
import { hasContentZhUrls, isCentreZhCmsSlug, parseSiteParam } from '@/lib/zh-urls';
import { ContentZhPage, contentZhMetadata, zhSlugFromSegments } from '@/lib/content-zh-page';
import { UrgentBar } from '@/components/DecisionBlocks';

// Real, crawlable /zh/<slug> URLs for CMS-driven centre pages (e.g.
// old-folks-home-in-klang, old-folks-home-in-puchong) — these are NOT the
// hardcoded /app/<slug>/page.tsx pages (which each get their own /app/zh/<slug>
// route reusing a shared content component); they're rows in cms_pages, and
// their Chinese text lives in that same row's content_zh column (see
// src/app/[...slugPath]/page.tsx's comment for why there's no separate
// zh-locale row). CmsContentPage already derives both languages from one
// `page` object — reusing it here means the toggle still works after landing
// on this URL, it just starts on 'zh' instead of 'en' (root layout forces
// that for any /zh/* path — see isZhRoute in src/app/layout.tsx).
//
// Only single-segment slugs are supported, plus the two-segment legal pages listed in ZH_LEGAL_SLUGS; other deeper paths
// notFound() rather than guessing.
//
// Sites in CONTENT_ZH_SITES (maidsinmalaysia.com, src/lib/zh-urls.ts) are served here too, through
// src/lib/content-zh-page.tsx: their slugs may be one level deep (/zh/guides/<x>, /zh/faq/<x>), and the
// site param arrives as "<slug>.zh" so that the root layout writes <html lang="zh-Hans">.
//
// Which centre pages have a /zh/ address is isCentreZhCmsSlug() in src/lib/zh-urls.ts (the sitemap lists the same ones).
// A legal page whose content_zh is one 'html' block (the privacy notices published 5 Dec 2026) is a body fragment:
// it is rendered as it is, inside the site's shared header and footer (which start in Chinese on /zh routes). Its English
// row is a full HTML page with its own header and footer, served by the hand-built /legal/<page> route.
// The HTML of a content_zh that is exactly one 'html' block, else null.
function htmlFragment(blocks: unknown): string | null {
  if (!Array.isArray(blocks) || blocks.length !== 1 || blocks[0]?.type !== 'html') return null;
  return typeof blocks[0].content === 'string' ? blocks[0].content : '';
}

function zhHtmlTitle(html: string): string | null {
  const m = /<h1[^>]*>([\s\S]*?)<\/h1>/i.exec(html);
  return m ? m[1].replace(/<[^>]+>/g, '').trim() || null : null;
}

// The centre site's /contact is a code page (form, centres, next steps), so its Chinese address is the same page in Chinese,
// not the CMS row's old content_zh.
const CENTRE_CONTACT_META: Metadata = {
  title: '联系我们：5间老人院电话与地址',
  description: 'Genesis Life Care 联系方式：八打灵再也、巴生、加影、蒲种及新山5间老人院的电话、地址与路线。欢迎填写表格或致电联系我们，预约参观。',
  alternates: {
    canonical: 'https://genesiscare.com.my/zh/contact',
    languages: {
      en: 'https://genesiscare.com.my/contact',
      zh: 'https://genesiscare.com.my/zh/contact',
      'x-default': 'https://genesiscare.com.my/contact',
    },
  },
};
const isCentreContact = (site: string, slugPath: string[] | undefined) => site === 'centre' && (slugPath || []).join('/') === 'contact';

interface PageProps {
  params: Promise<SiteParams & { slugPath: string[] }>;
}

async function resolvePage(siteSlug: string, slugPath: string[] | undefined) {
  const segments = slugPath || [];
  const joined = segments.join('/');
  if (!isCentreZhCmsSlug(joined)) return null;

  if (siteSlug !== 'centre') return null;

  const siteId = await getSiteIdBySlug(siteSlug);
  const page = await getPageBySlug(joined, siteId || undefined, 'en');
  if (!page || !page.content_zh) return null; // no real translation — don't fake a zh URL

  return page;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slugPath, site: siteParam } = await params;
  const { site } = parseSiteParam(siteParam);
  if (hasContentZhUrls(site)) {
    const slug = zhSlugFromSegments(slugPath);
    return slug ? contentZhMetadata(site, slug) : { title: 'Page Not Found' };
  }
  if (isCentreContact(site, slugPath)) return CENTRE_CONTACT_META;
  const page = await resolvePage(site, slugPath);
  if (!page) return { title: 'Page Not Found' };

  const baseUrl = await getSiteBaseUrlBySlug(site);
  const slug = slugPath.join('/');

  // meta_title_zh / meta_description_zh: the page's own Chinese search title and description, when the CMS has them.
  const metaTitleZh = page.meta_title_zh?.trim() || null;
  const metaDescriptionZh = page.meta_description_zh?.trim() || null;

  const zhHtml = htmlFragment(page.content_zh);
  if (zhHtml !== null) {
    const title = metaTitleZh || zhHtmlTitle(zhHtml) || page.meta_title || page.title;
    return {
      title: { absolute: `${title} | Genesis Life Care` },
      ...(metaDescriptionZh ? { description: metaDescriptionZh } : {}),
      alternates: {
        canonical: `${baseUrl}/zh/${slug}`,
        languages: { en: `${baseUrl}/${slug}`, zh: `${baseUrl}/zh/${slug}`, 'x-default': `${baseUrl}/${slug}` },
      },
    };
  }

  const headingZh = page.content_zh?.find((b: any) => b.type === 'heading' && (b.level === 1 || !b.level));
  const paragraphZh = page.content_zh?.find((b: any) => b.type === 'paragraph');
  const title = metaTitleZh || headingZh?.content || headingZh?.text || page.meta_title || page.title;
  const description = metaDescriptionZh || paragraphZh?.content || paragraphZh?.text || page.meta_description || undefined;

  return {
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/zh/${slug}`,
      languages: {
        en: `${baseUrl}/${slug}`,
        zh: `${baseUrl}/zh/${slug}`,
        'x-default': `${baseUrl}/${slug}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${baseUrl}/zh/${slug}`,
      images: page.featured_image_url ? [{ url: page.featured_image_url, width: 1200, height: 630, alt: title }] : undefined,
      type: 'website',
    },
  };
}

// Cached (ISR), rendered on first request. See ../[...slugPath]/page.tsx.
export const revalidate = 60;

// Nothing is built ahead of time; each page is rendered on its first request, then served from the cache.
// (Declaring this is what opts a dynamic route into caching at all.)
export function generateStaticParams() {
  return [];
}

export default async function ZhDynamicPage({ params }: PageProps) {
  const { slugPath, site: siteParam } = await params;
  const { site } = parseSiteParam(siteParam);
  if (hasContentZhUrls(site)) {
    const slug = zhSlugFromSegments(slugPath);
    if (!slug || slug === 'home') notFound();
    return <ContentZhPage site={site} slug={slug} />;
  }
  if (isCentreContact(site, slugPath)) {
    return (
      <>
        <UrgentBar path="/contact" />
        <ContactFormClient />
        <CentreContactDirectory />
      </>
    );
  }
  const page = await resolvePage(site, slugPath);
  if (!page) notFound();

  const zhHtml = htmlFragment(page.content_zh);
  if (zhHtml !== null) return <CmsHtmlRenderer html={zhHtml} />;
  return <CmsContentPage page={page} />;
}
