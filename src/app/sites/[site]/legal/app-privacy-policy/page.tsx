import { Metadata } from 'next';
import { generateCmsMetadata, CmsHtmlPage } from '@/lib/cms-html-page';
import type { SiteParams } from '@/lib/site-context';

// The family app's privacy policy. On genesiscare.com.my it lived at /legal/privacy-policy until 5 Dec 2026, when that address
// became the website and WhatsApp notice (owner decision). A site with no cms_pages row for this slug answers 404.
const SLUG = 'legal/app-privacy-policy';

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<SiteParams> }): Promise<Metadata> {
  const { site } = await params;
  return generateCmsMetadata(site, SLUG);
}

export default async function Page({ params }: { params: Promise<SiteParams> }) {
  const { site } = await params;
  return <CmsHtmlPage site={site} slug={SLUG} />;
}
