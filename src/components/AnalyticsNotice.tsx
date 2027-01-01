'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

// Cookie consent for the group sites. Measurement and advertising tags are loaded from here: Google Analytics (gtag.js), the Google Ads
// tags that share it, and a Meta Pixel if a site ever gets one. On most sites they load ONLY after the visitor presses Accept: until then
// the page makes no request to Google or Meta, sets none of their cookies, and has no window.gtag / dataLayer / fbq.
//
// The ad-counting sites (adsByDefault: genesiscare.com.my and the agency, Lyndon 11 Dec 2026) differ in one thing: the Google Ads tag
// also loads for a visitor who has not chosen, to count which adverts lead to contact (ad_storage granted; ad_personalization and
// analytics_storage denied, so no advert audiences and no Google Analytics; once a form field is touched, nothing typed goes either). "No thanks" turns it off. Analytics and Meta still wait
// for Accept. A stored "no" loads nothing at all.
//
// Refusing keeps the site fully working: forms, the WhatsApp widget, phone links and the language toggle do not depend on these tags.
// (layout.tsx used to put gtag.js in <head> on every page, so the old notice was decoration. This supersedes static-websites#93.)
//
// Google Consent Mode v2: when the tags load, they first get a "default" of everything denied and then an "update" to what applies, so
// Google receives the visitor's consent state with every hit.
//
// The choice: 'yes' / 'no' in localStorage under lcs_analytics_choice (the key the Life Care Systems pages already use).
// Nothing stored, or storage blocked = no choice yet: the bar shows and nothing loads. The old informational bar's "OK"
// (group-analytics-notice-ok) was not consent, so it is not carried over.
// Changing it later: any element with data-cookie-settings, or a link to #cookie-settings, reopens the bar. A page that has no such
// element gets a small "Cookie settings" link added to its footer, so every site and every page (privacy pages included) has one.
//
// The Life Care Systems CMS pages may carry their own notice (#lcs2-cookie) with the same key, values, link and window.__lcsGaLoaded
// flag; where it is on the page this bar stays hidden and does not handle the link, and whichever runs first loads the tags, once.
//
// Layout: a bar across the full width of the bottom of the screen. While it shows, the page gets that much extra space at the end and
// the floating WhatsApp button / chat card sits above it, so neither is hidden underneath.
//
// Wording: English is the site's own; Malay and Chinese follow the earlier notice and still need a native check.

type Lang = 'en' | 'ms' | 'zh';

type Text = {
  label: string; ga: string; ads: string; more: string; accept: string; necessary: string; settings: string;
  // the ad-counting sites' bar
  counting: string; acceptAll: string; refuse: string;
};

const TEXT: Record<Lang, Text> = {
  en: {
    label: 'Cookie notice',
    ga: 'May we use Google Analytics to understand how visitors use this site? It sets cookies and shares usage data with Google. It stays off unless you accept; the site works fully either way.',
    ads: 'May we use Google Analytics and Google Ads to understand how visitors use this site and to measure our adverts? They set cookies and share usage data with Google. They stay off unless you accept; the site works fully either way.',
    more: 'Privacy Policy',
    accept: 'Accept',
    necessary: 'Necessary only',
    settings: 'Cookie settings',
    counting: 'We use Google Ads cookies to count which of our adverts lead people to contact us. They are on unless you choose “No thanks”. If you accept all, we also use Google Analytics to see how the site is used, and may show you our adverts again.',
    acceptAll: 'Accept all',
    refuse: 'No thanks',
  },
  ms: {
    label: 'Notis kuki',
    ga: 'Bolehkah kami menggunakan Google Analytics untuk memahami cara pelawat menggunakan laman ini? Ia menetapkan kuki dan berkongsi data penggunaan dengan Google. Ia kekal tidak aktif melainkan anda bersetuju; laman ini berfungsi sepenuhnya dalam kedua-dua keadaan.',
    ads: 'Bolehkah kami menggunakan Google Analytics dan Google Ads untuk memahami cara pelawat menggunakan laman ini dan mengukur iklan kami? Ia menetapkan kuki dan berkongsi data penggunaan dengan Google. Ia kekal tidak aktif melainkan anda bersetuju; laman ini berfungsi sepenuhnya dalam kedua-dua keadaan.',
    more: 'Dasar Privasi',
    accept: 'Terima',
    necessary: 'Yang perlu sahaja',
    settings: 'Tetapan kuki',
    counting: 'Kami menggunakan kuki Google Ads untuk mengira iklan kami yang mana membawa orang menghubungi kami. Kuki ini aktif melainkan anda memilih “Tidak, terima kasih”. Jika anda terima semua, kami juga menggunakan Google Analytics untuk melihat cara laman ini digunakan, dan mungkin menunjukkan iklan kami kepada anda semula.',
    acceptAll: 'Terima semua',
    refuse: 'Tidak, terima kasih',
  },
  zh: {
    label: 'Cookie 通知',
    ga: '我们可以使用 Google Analytics 了解访客如何使用本网站吗？它会设置 cookie，并与 Google 共享使用数据。除非您接受，否则不会启用；无论您如何选择，网站都能正常使用。',
    ads: '我们可以使用 Google Analytics 和 Google Ads 了解访客如何使用本网站并衡量我们的广告吗？它们会设置 cookie，并与 Google 共享使用数据。除非您接受，否则不会启用；无论您如何选择，网站都能正常使用。',
    more: '隐私政策',
    accept: '接受',
    necessary: '仅限必要',
    settings: 'Cookie 设置',
    counting: '我们使用 Google Ads 的 Cookie，统计哪些广告让访客联系我们。除非您选择“不用了”，否则会启用。如果您选择全部接受，我们还会使用 Google Analytics 了解网站的使用情况，并可能再次向您展示我们的广告。',
    acceptAll: '全部接受',
    refuse: '不用了',
  },
};

const STORAGE_KEY = 'lcs_analytics_choice';
const OWN_NOTICE_ID = 'lcs2-cookie';
const SETTINGS_SELECTOR = '[data-cookie-settings], a[href="#cookie-settings"]';
// The bar's height, set on <html> while it shows. !important because the chat cards' own styles live in CMS page content.
const HEIGHT_VAR = '--lcs-notice-height';
// On phones (lcs#3229) the bar is compacted so it covers about a fifth of the screen instead of a quarter or more, with the two buttons
// side by side, and the chat card on the CMS pages stays folded to its button while the bar is up (it comes back once the visitor
// has answered). This <style> is only rendered while the bar shows, so these rules end with it.
// Never hide WhatsAppWidget's card (.glc-wa-card) here: it has no folded button while it is open, and on the care landing pages it is
// the only WhatsApp control, so hiding it leaves a phone visitor with none.
const PHONE_CSS =
  '@media(max-width:640px){' +
  '[data-analytics-notice]{padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px)) !important;font-size:12px !important;line-height:1.3 !important}' +
  '[data-analytics-notice]>div{gap:6px !important}' +
  '[data-analytics-notice] p{flex:1 1 100% !important}' +
  '[data-analytics-notice]>div>div{flex:1 1 100% !important}' +
  '[data-analytics-notice] button{flex:1 1 0 !important;padding:6px 8px !important;font-size:13px !important}' +
  '.glc-wa-preview{display:none !important}' +
  '}';
// Wider screens (1 Jan 2027): a slim bar. The text runs nearly the full width so it sits on one or two short lines; the choices are unchanged.
const DESKTOP_CSS =
  '@media(min-width:641px){' +
  '[data-analytics-notice]{padding:7px 20px calc(7px + env(safe-area-inset-bottom,0px)) !important;font-size:13px !important;line-height:1.35 !important}' +
  '[data-analytics-notice]>div{max-width:1480px !important;gap:6px 20px !important}' +
  '[data-analytics-notice] button{padding:6px 16px !important;font-size:13px !important}' +
  '}';
const ROOM_CSS = `body{padding-bottom:var(${HEIGHT_VAR},0px)}.glc-wa-fab-wrap{bottom:calc(var(${HEIGHT_VAR},0px) + 12px) !important}${PHONE_CSS}${DESKTOP_CSS}`;

type Choice = 'yes' | 'no';
type Gtag = (...args: unknown[]) => void;
type Win = Window & {
  dataLayer?: unknown[];
  gtag?: Gtag;
  fbq?: ((...args: unknown[]) => void) & { loaded?: boolean; version?: string; push?: unknown };
  _fbq?: unknown;
  __lcsGaLoaded?: boolean;
  __lcsGtag?: Gtag; // the real gtag, kept while "No thanks" has it switched off
  __lcsGaPending?: boolean; // loaded for ad counting only: Google Analytics not configured yet
  __glcPixelLoaded?: boolean;
};

const DENIED = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };
const GRANTED = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' };
// A Google tag can also report to Analytics properties added in Google's own tag settings. They must be listed here, or "Analytics
// off" misses them: the care site's tag G-B4CY0P1C9M reports to G-L2C1YNHWE0.
const ALSO_REPORTS_TO: Record<string, string[]> = { 'G-B4CY0P1C9M': ['G-L2C1YNHWE0'] };
const analyticsIds = (gaId: string) => [gaId, ...(ALSO_REPORTS_TO[gaId] || [])];
// No choice yet, ad-counting sites: results of our adverts only.
const COUNT_ONLY = { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'denied', analytics_storage: 'denied' };

// The page's language: <html lang> (set by the CMS pages' and the Maids/agency toggles), else a /zh address, else the shared
// site toggle (localStorage 'glc-lang', see src/lib/useSiteLang.ts), which the code-built centre pages use without changing <html lang>.
function langFromDocument(): Lang {
  const l = (document.documentElement.lang || 'en').toLowerCase();
  if (l.startsWith('zh')) return 'zh';
  if (l.startsWith('ms')) return 'ms';
  if (location.pathname === '/zh' || location.pathname.startsWith('/zh/')) return 'zh';
  try {
    if (localStorage.getItem('glc-lang') === 'zh') return 'zh';
  } catch {
    // storage blocked: English
  }
  return 'en';
}

function readChoice(): Choice | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'yes' || v === 'no' ? v : null;
  } catch {
    return null; // blocked storage: nothing remembered, so the tags stay off and the bar is shown
  }
}

function saveChoice(v: Choice) {
  try {
    localStorage.setItem(STORAGE_KEY, v);
  } catch {
    // Not remembered; the bar returns on the next page and the tags stay off.
  }
}

// Google's own switch: with window['ga-disable-<id>'] true, gtag.js sends nothing for that id.
function setGoogleDisabled(ids: string[], disabled: boolean) {
  for (const id of ids) (window as unknown as Record<string, unknown>)[`ga-disable-${id}`] = disabled;
}

// Ad counting only: with ad_user_data granted the tag sends Google a scrambled copy of any email or phone typed into a form, so it is
// switched to denied as soon as a field is touched. Denied from the start, the tag would not keep the advert click in a cookie either.
let typedDetailsHeld = false;
function holdTypedDetails(e: Event) {
  if (typedDetailsHeld || !(e.target as Element | null)?.matches?.('input,textarea')) return;
  typedDetailsHeld = true;
  (window as Win).gtag?.('consent', 'update', { ad_user_data: 'denied' });
}

// full = the visitor accepted. Not full = ad counting only (ad-counting sites, no choice yet).
function loadGoogle(gaId: string, adsIds: string[], full: boolean) {
  const w = window as Win;
  const consent = full ? GRANTED : COUNT_ONLY;
  setGoogleDisabled(adsIds, false); // accepting again after refusing in the same visit
  typedDetailsHeld = false;
  for (const type of ['focusin', 'input']) {
    if (full) window.removeEventListener(type, holdTypedDetails, true);
    else window.addEventListener(type, holdTypedDetails, true);
  }
  setGoogleDisabled(analyticsIds(gaId), !full); // Analytics stays off until Accept
  if (w.__lcsGaLoaded) {
    if (w.__lcsGtag) w.gtag = w.__lcsGtag;
    w.gtag?.('consent', 'update', consent);
    if (full && w.__lcsGaPending) {
      w.__lcsGaPending = false;
      // Analytics was off when the tag was set up, and "config" does not send the missed page view: name each property and send it.
      for (const id of analyticsIds(gaId)) {
        w.gtag?.('config', id);
        w.gtag?.('event', 'page_view', { send_to: id });
      }
    }
    return;
  }
  w.__lcsGaLoaded = true;
  w.__lcsGaPending = !full;
  w.dataLayer = w.dataLayer || [];
  // gtag.js reads the arguments object itself, so this must not be written with rest parameters.
  w.gtag = function () {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.__lcsGtag = w.gtag;
  // Consent Mode v2: the default must come before any config; the update records what applies to this visitor.
  w.gtag('consent', 'default', { ...DENIED, wait_for_update: 500 });
  w.gtag('consent', 'update', consent);
  w.gtag('js', new Date());
  // Configured even when only counting: the Ads tag is part of the same Google tag and does not start without it. Analytics is off above.
  w.gtag('config', gaId);
  for (const id of adsIds) w.gtag('config', id);
  const s = document.createElement('script');
  s.async = true;
  // Always fetched with the Analytics ID: Google serves no script for the Ads ID (404).
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  document.head.appendChild(s);
}

function loadMetaPixel(pixelId: string) {
  const w = window as Win;
  if (w.__glcPixelLoaded) {
    w.fbq?.('consent', 'grant');
    return;
  }
  w.__glcPixelLoaded = true;
  // Meta's standard base code, written out so it runs only here, after Accept.
  type Fbq = NonNullable<Win['fbq']> & { callMethod?: (...a: unknown[]) => void; queue: unknown[] };
  const n = function (...args: unknown[]) {
    if (n.callMethod) n.callMethod(...args);
    else n.queue.push(args);
  } as Fbq;
  if (!w._fbq) w._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = '2.0';
  n.queue = [];
  w.fbq = n;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(s);
  n('consent', 'grant');
  n('init', pixelId);
  n('track', 'PageView');
}

function stopTracking(gaId: string, adsIds: string[]) {
  const w = window as Win;
  setGoogleDisabled([...analyticsIds(gaId), ...adsIds], true); // a reload clears the loaded scripts completely
  w.gtag?.('consent', 'update', DENIED);
  if (w.__lcsGtag) w.gtag = () => {}; // later taps on this page send nothing
  w.fbq?.('consent', 'revoke');
  // Remove the cookies the Google and Meta tags set, on this host and each parent domain.
  const names = document.cookie
    .split('; ')
    .map((c) => c.split('=')[0])
    .filter((n) => /^(_ga|_gid|_gat|_gcl_|_fbp|_fbc)/.test(n));
  const parts = location.hostname.split('.');
  const gone = 'expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/';
  for (const name of names) {
    document.cookie = `${name}=; ${gone}`;
    for (let i = 0; i < parts.length - 1; i++) document.cookie = `${name}=; ${gone}; domain=${parts.slice(i).join('.')}`;
  }
}

// Every page needs a way back to the choice. Pages without a "Cookie settings" element get one at the end of their footer.
function ensureSettingsLink(label: string) {
  if (document.querySelector(SETTINGS_SELECTOR)) return;
  const footers = document.querySelectorAll('footer');
  const footer = footers[footers.length - 1];
  if (!footer) return;
  const p = document.createElement('p');
  p.setAttribute('data-cookie-settings-added', '');
  p.style.cssText = 'margin:12px 0 0;text-align:center;font-size:12px;opacity:.85';
  const a = document.createElement('a');
  a.href = '#cookie-settings';
  a.setAttribute('data-cookie-settings', '');
  a.style.cssText = 'color:inherit;text-decoration:underline';
  a.textContent = label;
  p.appendChild(a);
  footer.appendChild(p);
}

export default function AnalyticsNotice({
  gaId,
  adsIds = [],
  metaPixelId,
  privacyHref,
  adsByDefault = false,
}: {
  gaId: string;
  adsIds?: string[];
  metaPixelId?: string;
  privacyHref?: string;
  adsByDefault?: boolean;
}) {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [lang, setLang] = useState<Lang>('en');
  const [ownNotice, setOwnNotice] = useState(false);
  const adsKey = adsIds.join(',');
  const counting = adsByDefault && adsIds.length > 0;
  const bar = useRef<HTMLDivElement>(null);

  const apply = (choice: Choice) => {
    if (choice === 'yes') {
      loadGoogle(gaId, adsIds, true);
      if (metaPixelId) loadMetaPixel(metaPixelId);
    } else {
      stopTracking(gaId, adsIds);
    }
  };

  useEffect(() => {
    const choice = readChoice();
    if (choice === 'yes') apply('yes');
    else if (choice === null && counting) loadGoogle(gaId, adsIds, false);
    setShow(choice === null);
    setLang(langFromDocument());
    // The Maids, agency and centre language toggles change <html lang> after the page loads.
    const update = () => setLang(langFromDocument());
    const observer = new MutationObserver(update);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    window.addEventListener('glc-lang-change', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('glc-lang-change', update);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gaId, adsKey, metaPixelId, counting]);

  // Checked again on every page change: a page with its own notice, and a footer without a "Cookie settings" link.
  useEffect(() => {
    setOwnNotice(!!document.getElementById(OWN_NOTICE_ID));
    setLang(langFromDocument());
    const t = window.setTimeout(() => ensureSettingsLink(TEXT[langFromDocument()].settings), 0);
    return () => window.clearTimeout(t);
  }, [pathname]);

  // Keep the added footer link in the page's language.
  useEffect(() => {
    document.querySelectorAll('[data-cookie-settings-added] a').forEach((a) => {
      a.textContent = TEXT[lang].settings;
    });
  }, [lang]);

  // "Cookie settings" links reopen the choice.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.(SETTINGS_SELECTOR);
      if (!link || document.getElementById(OWN_NOTICE_ID)) return;
      e.preventDefault();
      setShow(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  // The height changes with the screen width and the language.
  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const root = document.documentElement;
    const measure = () => root.style.setProperty(HEIGHT_VAR, `${el.offsetHeight}px`);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty(HEIGHT_VAR);
    };
  }, [show, ownNotice]);

  if (!show || ownNotice) return null;
  const t = TEXT[lang];

  const choose = (choice: Choice) => {
    saveChoice(choice);
    apply(choice);
    setShow(false);
  };

  return (
    <div
      ref={bar}
      role="region"
      data-analytics-notice
      aria-label={t.label}
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 10000,
        padding: '14px 18px calc(14px + env(safe-area-inset-bottom, 0px))',
        background: '#ffffff',
        color: '#1f2937',
        borderTop: '1px solid #d9e2ec',
        boxShadow: '0 -4px 24px rgba(15,23,42,.14)',
        font: '14px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif',
      }}
    >
      <style dangerouslySetInnerHTML={{ __html: ROOM_CSS }} />
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '10px 24px', maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ margin: 0, flex: '1 1 260px' }}>
          {counting ? t.counting : adsIds.length ? t.ads : t.ga}{' '}
          {privacyHref && (
            <a href={privacyHref} style={{ color: '#1d4ed8', textDecoration: 'underline', whiteSpace: 'nowrap' }}>
              {t.more}
            </a>
          )}
        </p>
        <div style={{ display: 'flex', flex: 'none', gap: 10 }}>
          <button
            type="button"
            onClick={() => choose('no')}
            style={{
              padding: '9px 16px',
              border: '1px solid #cbd5e1',
              borderRadius: 8,
              background: '#ffffff',
              color: '#1f2937',
              font: '600 14px system-ui, sans-serif',
              cursor: 'pointer',
            }}
          >
            {counting ? t.refuse : t.necessary}
          </button>
          <button
            type="button"
            onClick={() => choose('yes')}
            style={{
              padding: '9px 22px',
              border: 0,
              borderRadius: 8,
              background: '#1f2937',
              color: '#ffffff',
              font: '600 14px system-ui, sans-serif',
              cursor: 'pointer',
            }}
          >
            {counting ? t.acceptAll : t.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
