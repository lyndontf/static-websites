'use client';

import DementiaActions from '@/components/DementiaActions';
import { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import AgencyQuickForm from '@/components/AgencyQuickForm';
import AgencyPhoneBar from '@/components/AgencyPhoneBar';
import AgencyLook from '@/components/AgencyLook';
import CentreContact from '@/components/CentreContact';
import LayoutWrapper from '@/components/LayoutWrapper';
import { centreNavEN } from '@/lib/nav';
import { LangProvider } from '@/lib/LangContext';
import { useSitePathname } from '@/lib/useSitePathname';
import { fromMsPath, isMsPath, msSlugOfPath } from '@/lib/ms-urls';
import type { SiteSettings } from '@/lib/supabase';
import { PRIVACY_PATH } from '@/lib/privacy-path';
import { centreForPath } from '@/lib/centre-whatsapp';
import GtaContactBar from '@/components/GtaContactBar';

interface SiteShellProps {
  siteSlug: string;
  settings: SiteSettings | null;
  /** All centres' Google rating together, for the footer. */
  rating: { rating: string; reviews: number };
  /** Slugs of centre pages that carry their own header/footer (see lib/full-html.ts). */
  fullHtmlSlugs: string[];
  /** next/font class names for the centre site, whose font depends on the page. */
  fontBloom: string;
  fontBase: string;
  maidsHeader?: ReactNode;
  maidsFooter?: ReactNode;
  maidsWhatsApp?: ReactNode;
  children: ReactNode;
}

// The page chrome (header, footer, WhatsApp widget, font) used to be chosen by the root layout from the
// request path. A layout shared by cached pages cannot know the path on the server, so the choice lives
// here, in the one place that does: useSitePathname() gives the public path on the server render and in
// the browser alike, so what is cached is what hydrates.
export default function SiteShell({
  siteSlug,
  settings,
  rating,
  fullHtmlSlugs,
  fontBloom,
  fontBase,
  maidsHeader,
  maidsFooter,
  maidsWhatsApp,
  children,
}: SiteShellProps) {
  const pathname = useSitePathname();
  const isCmsSite = siteSlug !== 'centre';

  // Agency-branded pages render their own GlcHireNav: suppress the site header so visitors don't see
  // two stacked menu bars.
  const isAgencyPage =
    pathname === '/for-workers' || pathname.startsWith('/for-workers/') || pathname === '/biodata' || pathname.startsWith('/biodata/');

  // Bahasa Malaysia addresses (/ms/<slug>) are the same CMS pages as their English slugs (src/lib/ms-urls.ts).
  const isMsRoute = isMsPath(pathname);
  const slug = msSlugOfPath(fromMsPath(pathname));
  const isFullHtmlPage = !isAgencyPage && !isCmsSite && slug !== '' && fullHtmlSlugs.includes(slug);

  // Header/Footer/WhatsApp widget use the Bloom rebrand (Hanken Grotesk, glc-* palette): only the centre
  // site's own-chrome pages get it.
  const isBloom = !isCmsSite && !isAgencyPage && !isFullHtmlPage;

  // /zh/* routes (centre site only) render the same shared components as their English counterparts but
  // need the header and every page body to default to Chinese on first paint.
  const isZhRoute = pathname === '/zh' || pathname.startsWith('/zh/');

  const shell = (
    <>
      {/* Centre site: an English address forces nothing, so the visitor's saved choice applies. */}
      <LangProvider initialLang={isZhRoute ? 'zh' : isMsRoute ? 'en' : siteSlug === 'centre' ? null : 'en'}>
        {!isCmsSite && !isAgencyPage && !isFullHtmlPage && <Header settings={settings} menuItems={centreNavEN} />}
        {maidsHeader}
        <LayoutWrapper
          isCmsSite={isCmsSite}
          // Agency-branded pages render their own GLC Hire footer: suppress the site footer so visitors
          // don't see two stacked footers.
          footer={isAgencyPage ? <></> : <Footer settings={settings} privacyHref={PRIVACY_PATH[siteSlug]} rating={rating} />}
        >
          {children}
        </LayoutWrapper>
        {maidsFooter}
        {maidsWhatsApp}
        {!isCmsSite && !isFullHtmlPage && (
          // A centre's own page chats with that centre's own WhatsApp; every other page with the central line.
          <WhatsAppWidget
            phone={(settings?.contact_phone || '60193250457').replace(/[^\d]/g, '')}
            centre={centreForPath(pathname)}
          />
        )}
        {/* Sites without a chat card of their own turn the plain button on with seo_defaults.whatsapp_fab_phone. */}
        {isCmsSite && siteSlug !== 'maids' && settings?.seo_defaults?.whatsapp_fab_phone && (
          <FloatingWhatsApp phone={settings.seo_defaults.whatsapp_fab_phone} message={settings.seo_defaults.whatsapp_fab_message} />
        )}
        {/* Genesis Training Academy: call / WhatsApp / apply bar and tap-to-call links (no reply time is promised). */}
        {siteSlug === 'gta' && <GtaContactBar phone={settings?.contact_phone || '+60 19-726 0457'} />}
        {siteSlug === 'dementia' && <DementiaActions phone={settings?.contact_phone || '+60193250457'} lang={isMsRoute ? 'ms' : isZhRoute ? 'zh' : 'en'} />}
        {siteSlug === 'glc-hire' && (<><AgencyLook /><AgencyPhoneBar /><AgencyQuickForm /></>)}
        {/* Not on the agency-branded pages: their WhatsApp is for workers, not families. */}
        {!isCmsSite && !isAgencyPage && <CentreContact pathname={pathname} />}
      </LangProvider>
      {settings?.custom_css && !isFullHtmlPage && !isBloom && (
        <style dangerouslySetInnerHTML={{ __html: settings.custom_css }} />
      )}
    </>
  );

  // Only the centre site's font varies by page; every other site sets its font once, on <body>.
  // display:contents keeps the wrapper out of the flex layout of <body>.
  if (isCmsSite) return shell;
  const font = isFullHtmlPage ? '' : isBloom ? fontBloom : fontBase;
  return <div className={`${font} contents`.trim()}>{shell}</div>;
}
