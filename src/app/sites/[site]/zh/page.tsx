import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import type { SiteParams } from '@/lib/site-context';
import { hasContentZhUrls, parseSiteParam } from '@/lib/zh-urls';
import { ContentZhPage, contentZhMetadata } from '@/lib/content-zh-page';

// /zh: the Chinese home page of a site whose Chinese text is the content_zh of its CMS pages (maidsinmalaysia.com).
// Every other site has no /zh home page.

export async function generateMetadata({ params }: { params: Promise<SiteParams> }): Promise<Metadata> {
  const { site } = parseSiteParam((await params).site);
  if (!hasContentZhUrls(site)) return { title: 'Page Not Found' };
  return contentZhMetadata(site, 'home');
}

export const revalidate = 60;

export default async function ZhHomePage({ params }: { params: Promise<SiteParams> }) {
  const { site } = parseSiteParam((await params).site);
  if (!hasContentZhUrls(site)) notFound();
  return <ContentZhPage site={site} slug="home" />;
}
