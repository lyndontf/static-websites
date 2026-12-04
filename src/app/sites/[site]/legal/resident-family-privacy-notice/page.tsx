import { Metadata } from 'next';
import { generateCmsMetadata, CmsHtmlPage } from '@/lib/cms-html-page';
import type { SiteParams } from '@/lib/site-context';

// Privacy notice for residents, day-care and home-care clients and their families (published 5 Dec 2026). Chinese at
// /zh/legal/resident-family-privacy-notice, Malay at /notis-privasi-penghuni-keluarga. A site with no cms_pages row answers 404.
const SLUG = 'legal/resident-family-privacy-notice';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<SiteParams> }): Promise<Metadata> {
  const { site } = await params;
  return generateCmsMetadata(site, SLUG);
}

export default async function Page({ params }: { params: Promise<SiteParams> }) {
  const { site } = await params;
  return <CmsHtmlPage site={site} slug={SLUG} />;
}
