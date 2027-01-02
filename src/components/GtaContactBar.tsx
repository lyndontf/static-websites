'use client';

// Genesis Training Academy (gta) contact bar.
// - Phones: a bottom bar with Call, WhatsApp and Apply, on every page, in the page's own language.
// - Wider screens: the round WhatsApp button (same corner as the other group sites).
// - Every phone number and e-mail address written as plain text in a page becomes a tap-to-call / tap-to-mail link.
// No reply time is promised anywhere: the GTA team has no tracked reply time yet (see the GTA thread, 1 Jan 2027).
// Language comes from the first path segment (/ms, /id, /fil, /ta, /ur); no segment means English.

import { useEffect } from 'react';
import { useSitePathname } from '@/lib/useSitePathname';

type L = { call: string; wa: string; apply: string; aria: string };
const T: Record<string, L> = {
  en: { call: 'Call', wa: 'WhatsApp', apply: 'Apply now', aria: 'Contact Genesis Training Academy' },
  ms: { call: 'Telefon', wa: 'WhatsApp', apply: 'Mohon', aria: 'Hubungi Genesis Training Academy' },
  id: { call: 'Telepon', wa: 'WhatsApp', apply: 'Daftar', aria: 'Hubungi Genesis Training Academy' },
  fil: { call: 'Tumawag', wa: 'WhatsApp', apply: 'Mag-apply', aria: 'Makipag-ugnayan sa Genesis Training Academy' },
  ta: { call: 'அழைக்க', wa: 'WhatsApp', apply: 'விண்ணப்பிக்க', aria: 'Genesis Training Academy ஐத் தொடர்பு கொள்ள' },
  ur: { call: 'کال کریں', wa: 'WhatsApp', apply: 'درخواست دیں', aria: 'Genesis Training Academy سے رابطہ' },
};
const WA_TEXT: Record<string, string> = {
  en: 'Hello, I would like to know more about the courses at Genesis Training Academy.',
  ms: 'Helo, saya ingin tahu lebih lanjut tentang kursus di Genesis Training Academy.',
  id: 'Halo, saya ingin tahu lebih banyak tentang kursus di Genesis Training Academy.',
  fil: 'Kumusta, gusto kong malaman ang tungkol sa mga kurso sa Genesis Training Academy.',
  ta: 'வணக்கம், Genesis Training Academy பாடநெறிகள் பற்றி அறிய விரும்புகிறேன்.',
  ur: 'ہیلو، میں Genesis Training Academy کے کورسز کے بارے میں جاننا چاہتا ہوں۔',
};

const WA_ICON =
  'M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.4 0 222-99.6 222-222 0-59.3-23.1-115-65-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-5.5-2.8-23.4-8.6-44.6-27.5-16.5-14.7-27.6-32.9-30.8-38.5-3.2-5.6-.3-8.6 2.4-11.4 2.5-2.5 5.5-6.5 8.3-9.7 2.8-3.2 3.7-5.6 5.5-9.3 1.9-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3s19.9 53.7 22.6 57.4c2.8 3.7 39.1 59.7 94.8 83.8 13.3 5.7 23.6 9.1 31.7 11.7 13.3 4.2 25.4 3.6 35 2.2 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.3-5-3.7-10.5-6.5z';
const PHONE_ICON = 'M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z';

const CSS = `
.gtab{display:none}
.gtab-fab{position:fixed;right:20px;bottom:calc(20px + env(safe-area-inset-bottom,0px));z-index:50;display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:9999px;background:#25D366;box-shadow:0 6px 14px rgba(0,0,0,.3);transition:transform .15s}
.gtab-fab:hover{transform:scale(1.05)}
.gtab-fab:focus-visible,.gtab a:focus-visible{outline:3px solid #0E4A52;outline-offset:2px}
@media (max-width:768px){
  .gtab-fab{display:none}
  .gtab{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:40;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid #d9e6e8;box-shadow:0 -4px 14px rgba(14,74,82,.12)}
  .gtab a{flex:1 1 auto;display:flex;align-items:center;justify-content:center;gap:6px;min-height:48px;padding:0 8px;border-radius:12px;font:700 15px/1.1 inherit;text-decoration:none;white-space:nowrap}
  .gtab .gtab-call{background:#eaf6f6;color:#0E4A52}
  .gtab .gtab-wa{background:#25D366;color:#073b1d}
  .gtab .gtab-apply{background:#16B3B8;color:#fff;flex:1.3 1 auto}
  .gtab svg{flex:none}
  body{padding-bottom:72px}
}
@media (prefers-reduced-motion:reduce){.gtab-fab{transition:none}.gtab-fab:hover{transform:none}}

/* Genesis Training Academy look: soft gradients, teal-tinted shadows, light touch feedback. Colours are the site's own
   (#0E4A52 deep, #16B3B8 teal, #5FD3D6 light). No movement except a small lift on hover/press, off when motion is reduced. */
.gta-section--tint{background-image:linear-gradient(180deg,#fff 0,#eef8f8 14%,#e6f4f5 86%,#fff 100%),radial-gradient(60% 50% at 85% 20%,rgba(22,179,184,.10),transparent 70%)}
.gta-card{box-shadow:0 1px 2px rgba(14,74,82,.06),0 8px 22px -12px rgba(14,74,82,.22)}
.gta-card--raised{box-shadow:0 2px 4px rgba(14,74,82,.08),0 18px 40px -16px rgba(14,74,82,.35);border-top:3px solid #16B3B8}
.gta-btn--primary{background-image:linear-gradient(135deg,#1cc3c8,#16B3B8 55%,#0f9aa0);box-shadow:0 6px 16px -6px rgba(22,179,184,.65)}
.gta-section--dark,.gta-cta{background-image:radial-gradient(70% 90% at 15% 0,rgba(95,211,214,.16),transparent 65%),radial-gradient(60% 80% at 100% 100%,rgba(22,179,184,.18),transparent 60%)}
/* 2 Jan 2027 (LT: sections too dark, standardise): the mid-page statistics band is a pale teal with dark text; the closing call to action and footer keep the deep teal. */
.gta-section--dark{background:#e7f3f6!important;background-image:none!important;color:#33464c!important}
.gta-section--dark :is(h1,h2,h3,h4){color:#0a3a45!important}
.gta-section--dark :is(p,li,.l,.gta-container){color:#3a4e55!important}
.gta-section--dark .n{color:#0B6F82!important}
.gta-section--dark a:not([class*=btn]){color:#0B6F82!important}
/* 2 Jan 2027: faint dot texture and soft edges on the pale band; cards fade up as they scroll into view (no script; only where the browser supports it; off for reduced motion). */
.gta-section--dark{background-image:radial-gradient(rgba(11,111,130,.08) 1px,transparent 1.3px),linear-gradient(180deg,#ecf6f9 0%,#e1eff3 100%)!important;background-size:22px 22px,auto!important;box-shadow:inset 0 26px 26px -26px rgba(10,58,69,.10),inset 0 -26px 26px -26px rgba(10,58,69,.10)}
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
@keyframes lcs-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.gta-section [class*=card]{animation:lcs-rise linear both;animation-timeline:view();animation-range:entry 0% entry 40%}
}}
.gta-hero:not(.gta-hero--photo){background-image:radial-gradient(55% 70% at 8% 10%,rgba(95,211,214,.22),transparent 65%),linear-gradient(180deg,#f4fbfb,#fff)}
/* Below 1080px the site's stylesheet drops the hero portrait; show it as a small picture under the text (same 67 KB file). */
@media (max-width:1080px){.gta-hero--photo{padding-bottom:0;flex-direction:column;align-items:stretch;justify-content:center}.gta-hero--photo::after{content:"";display:block;width:100%;flex:none;height:clamp(200px,52vw,320px);margin-top:20px;background:url(https://hztfeqfnvwzkaeiwldmd.supabase.co/storage/v1/object/public/sites/gta/hero/hero-caregiver.webp) no-repeat right bottom/contain}}
/* 1 Jan 2027: the stats row had its own copy of the band light (a visible box inside the band) and sat at the left with two figures;
   it is centred now. Five programme cards: the last row is centred instead of leaving a gap at the right. */
.gta-stats{display:flex;flex-wrap:wrap;justify-content:center;gap:24px clamp(40px,9vw,140px);text-align:center}
@media (min-width:900px){.gta-grid-3:has(.gta-programme){display:flex;flex-wrap:wrap;justify-content:center}.gta-grid-3:has(.gta-programme)>.gta-programme{flex:0 1 calc((100% - 48px)/3)}}
/* Bolder home page (1 Jan 2027), scoped to the page that has the photo hero. Photos are GTA's own published ones. Study / work-and-study cards get a
   photo on top; the closing section sits on a deep teal band over the facility photo. */
.cms-html-page:has(.gta-hero--photo) .gta-grid-2:has(.gta-card--raised)>.gta-card{overflow:hidden}
.cms-html-page:has(.gta-hero--photo) .gta-grid-2:has(.gta-card--raised)>.gta-card::before{content:"";display:block;height:190px;margin:-24px -24px 20px;background:center/cover no-repeat}
.cms-html-page:has(.gta-hero--photo) .gta-grid-2:has(.gta-card--raised)>.gta-card:nth-child(1)::before{background-image:url(https://hztfeqfnvwzkaeiwldmd.supabase.co/storage/v1/render/image/public/sites/gta/photos/programme-caregiver.jpg?width=800&quality=70)}
.cms-html-page:has(.gta-hero--photo) .gta-grid-2:has(.gta-card--raised)>.gta-card:nth-child(2)::before{background-image:url(https://hztfeqfnvwzkaeiwldmd.supabase.co/storage/v1/render/image/public/sites/gta/photos/work-study.jpg?width=800&quality=70)}
.cms-html-page:has(.gta-hero--photo)>section:last-of-type{background:linear-gradient(100deg,rgba(9,58,65,.95),rgba(14,74,82,.80)),url(https://hztfeqfnvwzkaeiwldmd.supabase.co/storage/v1/render/image/public/sites/gta/photos/about-facility.jpg?width=1600&quality=70) center/cover}
.cms-html-page:has(.gta-hero--photo)>section:last-of-type :is(h2,p,h3){color:#fff!important}
@media (prefers-reduced-motion:no-preference){
  .gta-card--hover,.gta-btn{transition:transform .18s ease,box-shadow .18s ease}
  .gta-card--hover:hover{transform:translateY(-3px);box-shadow:0 2px 4px rgba(14,74,82,.08),0 20px 36px -14px rgba(14,74,82,.38)}
  .gta-btn--primary:hover{transform:translateY(-1px)}
  .gta-btn:active{transform:scale(.98)}
}
`;

const PHONE_RE = /\+?60[\s-]?1\d[\s-]?\d{3,4}[\s-]?\d{4}/g;
const MAIL_RE = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;

function linkify(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const hits: Text[] = [];
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const el = (n as Text).parentElement;
    if (!el || el.closest('a,script,style,textarea,select,option,button,#gta-contact-bar')) continue;
    if (/\d{2}[\s-]?\d{3,4}[\s-]?\d{4}|@/.test(n.nodeValue || '')) hits.push(n as Text);
  }
  for (const t of hits) {
    const text = t.nodeValue || '';
    const re = new RegExp(`${PHONE_RE.source}|${MAIL_RE.source}`, 'g');
    let last = 0;
    let m: RegExpExecArray | null;
    const frag = document.createDocumentFragment();
    let any = false;
    while ((m = re.exec(text))) {
      any = true;
      if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
      const a = document.createElement('a');
      a.textContent = m[0];
      a.href = m[0].includes('@') ? `mailto:${m[0]}` : `tel:+${m[0].replace(/\D/g, '')}`;
      a.style.color = 'inherit';
      a.style.textDecoration = 'underline';
      // Numbers and addresses stay left-to-right inside right-to-left (Urdu) pages.
      a.dir = 'ltr';
      a.style.unicodeBidi = 'isolate';
      frag.appendChild(a);
      last = m.index + m[0].length;
    }
    if (!any) continue;
    if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
    t.parentNode?.replaceChild(frag, t);
  }
}

export default function GtaContactBar({ phone }: { phone: string }) {
  const pathname = useSitePathname();
  const first = pathname.split('/')[1] || '';
  const lang = T[first] ? first : 'en';
  const l = T[lang];
  const digits = phone.replace(/\D/g, '');

  useEffect(() => {
    const main = document.getElementById('main');
    if (!main) return;
    linkify(main);
    // Pages can finish loading their content after this runs (and a late re-render can undo the links): look again, briefly.
    let timer: ReturnType<typeof setTimeout> | undefined;
    const mo = new MutationObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => { mo.disconnect(); linkify(main); mo.observe(main, { childList: true, subtree: true }); }, 300);
    });
    mo.observe(main, { childList: true, subtree: true });
    const stop = setTimeout(() => mo.disconnect(), 6000);
    return () => { clearTimeout(timer); clearTimeout(stop); mo.disconnect(); };
  }, [pathname]);

  if (!digits) return null;
  const prefix = lang === 'en' ? '' : `/${lang}`;
  const wa = `https://wa.me/${digits}?text=${encodeURIComponent(WA_TEXT[lang])}`;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <nav id="gta-contact-bar" className="gtab" aria-label={l.aria}>
        <a className="gtab-call" href={`tel:+${digits}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={PHONE_ICON} /></svg>
          {l.call}
        </a>
        <a className="gtab-wa glc-wa-fab-wrap" href={wa} target="_blank" rel="noopener noreferrer">
          <svg width="18" height="18" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true"><path d={WA_ICON} /></svg>
          {l.wa}
        </a>
        <a className="gtab-apply" href={`${prefix}/apply`}>{l.apply}</a>
      </nav>
      <a className="gtab-fab glc-wa-fab-wrap" href={wa} target="_blank" rel="noopener noreferrer" aria-label={`${l.wa} (new tab)`}>
        <svg viewBox="0 0 448 512" width="30" height="30" fill="#fff" aria-hidden="true"><path d={WA_ICON} /></svg>
      </a>
    </>
  );
}
