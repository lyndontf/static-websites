import type { Metadata } from 'next';
import { Inter, Hanken_Grotesk, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import TrackingScript from '@/components/TrackingScript';
import AnalyticsNotice from '@/components/AnalyticsNotice';
import ConversionEvents from '@/components/ConversionEvents';
import { ADS_CONVERSIONS } from '@/lib/ads-conversions';
import { PRIVACY_PATH } from '@/lib/privacy-path';
import PageTransitionLoader from '@/components/PageTransitionLoader';
import GtaOrgSchema from '@/components/GtaOrgSchema';
import { MaidsSiteSchema } from '@/components/MaidsSchema';
import { MaidsHeader, MaidsFooter } from '@/components/MaidsChrome';
import MaidsWhatsAppWidget from '@/components/MaidsWhatsAppWidget';
import { GOOGLE_GROUP } from '@/data/centres';
import SiteShell from '@/components/SiteShell';
import JsonLd from '@/components/JsonLd';
import { buildSiteJsonLd } from '@/lib/site-schema';
import Script from 'next/script';
import { getSiteSettings, getContentZhSlugs } from '@/lib/supabase';
import { getSiteIdBySlug, getSiteBaseUrlBySlug, type SiteParams } from '@/lib/site-context';
import { getFullHtmlSlugs } from '@/lib/full-html';
import { parseSiteParam, hasContentZhUrls } from '@/lib/zh-urls';

// This is the ONLY root layout, and it sits under the [site] route segment: middleware rewrites every
// request to /sites/<slug>/<path>, so the site is a route param and not a request header. That is what
// lets Next render each page once and serve it from the cache. Nothing in this file or below it may
// call headers() or cookies(), or the page stops being cacheable again (scripts/check-no-dynamic-apis
// is the guard; CI runs it).
//
// No page is built ahead of time: the first request to each page renders it, every request after that
// is a cache hit until the page is revalidated (60 s, or at once via /api/revalidate).
export const revalidate = 60;
export const dynamicParams = true;

// The WhatsApp-click conversion below belongs to one Google Ads conversion action of the Genesis Life Care account
// (a family asking a care centre). Only the sites whose visitors that action describes may report it; the agency site
// shares the Ads and Analytics ids but its WhatsApp clicks (workers and employers) are not that conversion, so it
// reports its own action instead (src/lib/ads-conversions.ts). Never list a site in both places.
const ADS_WHATSAPP_CONVERSION_SITES = ['centre'];

// Sites whose Google Ads tag counts advert results before the visitor chooses, until they say "No thanks" (AnalyticsNotice.tsx).
const ADS_COUNTING_BY_DEFAULT_SITES = ['centre', 'glc-hire'];

// Sites advertised from another company's Google Ads account: they load only their own Ads tag, never the Genesis Life Care one.
const OWN_ADS_ACCOUNT_SITES = ['lcs'];

// The Google Ads tags a site configures once the visitor accepts: its own Ads id, plus the Genesis Life Care account's tag
// (AW-837607499) unless the site is advertised from another company's account. Same ids the <head> script used to configure.
function adsTagIds(adsId: string | null | undefined, siteSlug: string): string[] {
  if (!adsId) return [];
  return adsId !== 'AW-837607499' && !OWN_ADS_ACCOUNT_SITES.includes(siteSlug) ? [adsId, 'AW-837607499'] : [adsId];
}

// Sites whose CMS CSS uses the Sora font (the @font-face is in globals.css): they preload the self-hosted file from <head> so it
// arrives before first paint. Do not add a site that does not use Sora: a preloaded font nobody uses is a wasted request.
const SORA_SITES = ['lcs'];


// Sites that had no structured data at all get Organization + WebSite generated from their CMS settings. The centre, Genesis
// Training Academy, Maids in Malaysia and dementia.my already carry their own markup and are left alone.
const GENERATED_ORG_SCHEMA_SITES = ['lcs', 'glc-hire', 'project-deo', 'stroke'];
// The logo the site's own header already shows, for a site whose cms_site_settings.logo_url is empty: it becomes the Organization's image.
const SITE_LOGO_FALLBACK: Record<string, string> = {
  lcs: 'https://hztfeqfnvwzkaeiwldmd.supabase.co/storage/v1/object/public/sites/lcs/v2/logo-transparent.png',
};
export function generateStaticParams() {
  return [];
}

const inter = Inter({ subsets: ['latin'] });
const hanken = Hanken_Grotesk({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-hanken' });

// Maids in Malaysia: Hanken Grotesk for text (the genesiscare.com.my font) and Plus Jakarta Sans 800 for the logo wordmark only (logo guide), both self-hosted by next/font.
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['800'], display: 'swap', variable: '--font-jakarta' });

export async function generateMetadata({ params }: { params: Promise<SiteParams> }): Promise<Metadata> {
  const { site: siteSlug } = parseSiteParam((await params).site);
  const siteId = await getSiteIdBySlug(siteSlug);
  const settings = await getSiteSettings(siteId || undefined);
  const defaults = settings?.seo_defaults || {};

  const siteName = settings?.site_name || 'Genesis Life Care';
  // Relative share-image paths (e.g. /images/kajang-centre.jpeg) are turned into full addresses against this base. Without it
  // Next.js falls back to a Vercel environment default, which put maidsinmalaysia.com on the centre's og:image tags.
  const baseUrl = await getSiteBaseUrlBySlug(siteSlug);
  const description = defaults.default_description || 'Quality healthcare and aged care services in Malaysia';

  // og_image_url is a dedicated 1200x630 social-preview asset. logo_url is the
  // small header wordmark (often a wide ~4:1 crop) — falls back to it only
  // when a site hasn't had a proper share image made yet, since a link
  // preview is still better with something than nothing.
  // The centre site (genesiscare.com.my) falls back to its Kajang centre photo, never the wordmark.
  const shareImageUrl =
    settings?.og_image_url ||
    (siteSlug === 'centre' ? '/images/kajang-centre.jpeg' : settings?.logo_url) ||
    undefined;
  const shareImage = shareImageUrl
    ? [{ url: shareImageUrl, width: 1200, height: 630, alt: siteName }]
    : undefined;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: siteName,
      template: `%s | ${siteName}`,
    },
    description,
    // Genesis: the clover fills the tab icon (the uploaded one sits small inside a white tile). A different icon
    // chosen in the CMS still wins. Rename the files when the picture changes: browsers keep old icons by address.
    icons: siteSlug === 'centre' && (!settings?.favicon_url || settings.favicon_url.endsWith('/centre/favicon.png'))
      ? {
          icon: [
            { url: '/images/logos/glc-tab-icon-v2-48.png', sizes: '48x48', type: 'image/png' },
            { url: '/images/logos/glc-tab-icon-v2-192.png', sizes: '192x192', type: 'image/png' },
            { url: '/images/logos/glc-tab-icon-v2.svg', sizes: 'any', type: 'image/svg+xml' },
          ],
          apple: [{ url: '/images/logos/glc-apple-touch-v2-180.png', sizes: '180x180' }],
        }
      : settings?.favicon_url
      ? settings.favicon_url.includes('/images/maids/')
        ? { icon: [{ url: settings.favicon_url }], apple: [{ url: '/images/maids/apple-touch-icon.png', sizes: '180x180' }] }
        : [{ url: settings.favicon_url }]
      : undefined,
    openGraph: {
      siteName,
      title: siteName,
      description,
      type: 'website',
      images: shareImage,
    },
    twitter: {
      card: 'summary_large_image',
      title: siteName,
      description,
      images: shareImageUrl ? [shareImageUrl] : undefined,
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<SiteParams>;
}) {
  // A Chinese address (/zh/... on a site in CONTENT_ZH_SITES) arrives as "<slug>.zh": see src/lib/zh-urls.ts.
  const { site: siteSlug, lang: pageLang } = parseSiteParam((await params).site);
  // Maids has Malay pages (/ms, src/lib/maids-ms-urls.ts): its header and footer follow the address. The centre site's BM pages read the language from the address themselves.
  const lang = pageLang === 'ms' && siteSlug !== 'maids' ? 'en' : pageLang;
  const siteId = await getSiteIdBySlug(siteSlug);
  const sid = siteId || undefined;
  const [settings, fullHtmlSlugs, zhSlugs] = await Promise.all([
    getSiteSettings(sid),
    getFullHtmlSlugs(sid, siteSlug),
    hasContentZhUrls(siteSlug) ? getContentZhSlugs(sid) : Promise.resolve([] as string[]),
  ]);
  const orgSchema = GENERATED_ORG_SCHEMA_SITES.includes(siteSlug) ? buildSiteJsonLd(settings, await getSiteBaseUrlBySlug(siteSlug), SITE_LOGO_FALLBACK[siteSlug]) : [];

  // Only the centre site's font depends on the page (see SiteShell); every other site sets it here, once.
  const bodyClass =
    siteSlug === 'maids'
      ? `mim ${hanken.variable} ${jakarta.variable} flex flex-col min-h-screen`
      : siteSlug === 'centre'
        ? 'flex flex-col min-h-screen'
        : `${inter.className} flex flex-col min-h-screen`;

  return (
    <html lang={pageLang === 'zh' ? 'zh-Hans' : pageLang === 'ms' ? 'ms' : 'en'} suppressHydrationWarning {...(siteSlug === 'maids' ? { 'data-theme': 'bloom' } : {})}>
      <head suppressHydrationWarning>
        {SORA_SITES.includes(siteSlug) && (
          <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/sora-latin-var.woff2" />
        )}
        {siteSlug === 'maids' && (
          <>
            {/* Maids in Malaysia: Teal and Sand site template (public/images/maids/maids.css). Change the colours by editing data-theme on <html> above. */}
            <link rel="stylesheet" href="/images/maids/maids.css?v=44" />
          </>
        )}
        {/* custom_head_html is injected from <body> below — placing this inline script in <head> via the App Router renders it as visible text */}
        {/* Google Analytics / Google Ads are not added here: AnalyticsNotice loads them according to the visitor's cookie choice. */}
      </head>
      <body className={bodyClass}>
        {siteSlug === 'gta' && <GtaOrgSchema />}
        {siteSlug === 'maids' && <MaidsSiteSchema />}
        <JsonLd data={orgSchema} />
        <SiteShell
          siteSlug={siteSlug}
          settings={settings}
          rating={GOOGLE_GROUP}
          fullHtmlSlugs={fullHtmlSlugs}
          fontBloom={hanken.className}
          fontBase={inter.className}
          maidsHeader={siteSlug === 'maids' ? <MaidsHeader siteName={settings?.site_name} lang={lang} zhSlugs={zhSlugs} /> : undefined}
          maidsFooter={
            siteSlug === 'maids' ? (
              <MaidsFooter siteName={settings?.site_name} footerText={settings?.footer_text} email={settings?.contact_email} lang={lang} zhSlugs={zhSlugs} />
            ) : undefined
          }
          maidsWhatsApp={siteSlug === 'maids' ? <MaidsWhatsAppWidget phone="60192240457" /> : undefined}
        >
          {children}
        </SiteShell>
        <PageTransitionLoader />
        {settings?.google_analytics_id && (
          <AnalyticsNotice
            gaId={settings.google_analytics_id}
            adsIds={adsTagIds(settings.google_ads_id, siteSlug)}
            metaPixelId={settings.seo_defaults?.meta_pixel_id || undefined}
            privacyHref={PRIVACY_PATH[siteSlug]}
            adsByDefault={ADS_COUNTING_BY_DEFAULT_SITES.includes(siteSlug)}
          />
        )}
        {settings?.google_analytics_id && <ConversionEvents ads={settings.google_ads_id ? ADS_CONVERSIONS[siteSlug] : undefined} />}
        <TrackingScript plainWhatsApp={siteSlug === 'centre'} />
        {/* Hides phone numbers, email addresses, and the WhatsApp widget for
            visitors from countries flagged in middleware.ts (scam-call-origin
            advisories), via the glc-contact-blocked cookie it sets. Runs on
            every page — covers both shared React components (Footer, Header,
            GlcHireNav, WhatsAppWidget, etc.) and every page's own embedded
            raw-HTML copy (Bloom/GLC-Hire full-HTML-override pages), so this
            never needs per-page edits. tel:/mailto:/wa.me elements are hidden
            outright (their parent too, when the parent has no other text —
            e.g. an <li> whose only content is an icon + the link) rather than
            just click-blocked, since the ask is to hide the info, not just
            make it inert. A MutationObserver re-applies this to anything
            rendered after the initial pass (e.g. client-hydrated widgets). */}
        <Script
          id="contact-region-gate"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(){function blocked(){return document.cookie.split('; ').some(function(c){return c.indexOf('glc-contact-blocked=1')===0;});}if(!blocked())return;var SEL='a[href*="wa.me/"],a[href*="api.whatsapp.com"],a[href^="tel:"],a[href^="mailto:"]';var WIDGET_SEL='.glc-wa-fab-wrap';function hide(a){var p=a.parentElement;if(p&&p!==document.body&&p.innerText.trim()===a.innerText.trim()){p.style.display='none';}else{a.style.display='none';}}function sweep(root){(root||document).querySelectorAll(WIDGET_SEL).forEach(function(w){w.style.display='none';});(root||document).querySelectorAll(SEL).forEach(hide);}sweep();document.addEventListener('click',function(e){var l=e.target.closest(SEL);if(l){e.preventDefault();e.stopPropagation();}},true);var o=window.open;window.open=function(u){if(typeof u==='string'&&(u.indexOf('wa.me/')!==-1||u.indexOf('api.whatsapp.com')!==-1||u.indexOf('tel:')===0||u.indexOf('mailto:')===0))return null;return o.apply(window,arguments);};new MutationObserver(function(muts){muts.forEach(function(m){m.addedNodes.forEach(function(n){if(n.nodeType!==1)return;if(n.matches&&n.matches(WIDGET_SEL)){n.style.display='none';return;}if(n.matches&&n.matches(SEL))hide(n);if(n.querySelectorAll)sweep(n);});});}).observe(document.body,{childList:true,subtree:true});})();`,
          }}
        />
        {settings?.custom_head_html && (
          <Script
            id="custom-head-inject"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(){document.head.querySelectorAll('[data-custom-head]').forEach(function(e){e.remove()});var t=document.createElement('template');t.innerHTML=${JSON.stringify(settings.custom_head_html)};Array.from(t.content.children).forEach(function(el){el.setAttribute('data-custom-head','');document.head.appendChild(el)});})();`,
            }}
          />
        )}
        {settings?.google_ads_id && ADS_WHATSAPP_CONVERSION_SITES.includes(siteSlug) && (
          <Script
            id="wa-conversion"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(){document.addEventListener('click',function(e){var a=e.target;while(a&&a.tagName!=='A')a=a.parentElement;if(!a)return;var h=a.href||'';if(h.indexOf('wa.me')!==-1||h.indexOf('api.whatsapp.com')!==-1){if(typeof gtag==='function'){gtag('event','conversion',{'send_to':'AW-837607499/slQQCOGn7ZscEMvAs48D','value':1.0,'currency':'MYR'});}}});})();`,
            }}
          />
        )}
      </body>
    </html>
  );
}
