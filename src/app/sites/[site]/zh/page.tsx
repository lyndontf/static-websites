import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { SiteParams } from '@/lib/site-context';
import { hasContentZhUrls, parseSiteParam } from '@/lib/zh-urls';
import { isHtmlLangSite } from '@/lib/html-lang';
import { HtmlLangPage, htmlLangMetadata } from '@/lib/html-lang-page';
import { ContentZhPage, contentZhMetadata } from '@/lib/content-zh-page';

// /zh: the Chinese home page of a site whose Chinese text is the content_zh of its CMS pages (maidsinmalaysia.com).
// Every other site has no /zh home page.

export async function generateMetadata({ params }: { params: Promise<SiteParams> }): Promise<Metadata> {
  const { site } = parseSiteParam((await params).site);
  // strokerehab.my and dementia.my: /zh is their English page with its words swapped (src/lib/html-lang.ts).
  if (isHtmlLangSite(site)) return htmlLangMetadata(site, 'zh');
  if (!hasContentZhUrls(site)) return { title: 'Page Not Found' };
  return contentZhMetadata(site, 'home');
}

export const revalidate = 60;

export default async function ZhHomePage({ params }: { params: Promise<SiteParams> }) {
  const { site } = parseSiteParam((await params).site);
  if (isHtmlLangSite(site)) return HtmlLangPage({ site, lang: 'zh' });
  if (!hasContentZhUrls(site)) notFound();
  return <ContentZhPage site={site} slug="home" />;
}
