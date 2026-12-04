import { Metadata } from 'next';
import { generateCmsMetadata, CmsHtmlPage } from '@/lib/cms-html-page';
import type { SiteParams } from '@/lib/site-context';

// Privacy notice for staff (published 5 Dec 2026). Chinese at /zh/legal/staff-privacy-notice, Malay at
// /notis-privasi-kakitangan. A site with no cms_pages row answers 404.
const SLUG = 'legal/staff-privacy-notice';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<SiteParams> }): Promise<Metadata> {
  const { site } = await params;
  return generateCmsMetadata(site, SLUG);
}

export default async function Page({ params }: { params: Promise<SiteParams> }) {
  const { site } = await params;
  return <CmsHtmlPage site={site} slug={SLUG} />;
}
