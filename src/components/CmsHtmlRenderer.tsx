'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import WelcomeVoucher from '@/components/WelcomeVoucher';
import CallBack from '@/components/CallBack';
import { CENTRES } from '@/components/QuickEnquiryCard';
import { lazyLoadImages } from '@/lib/lazy-images';
import { smallerCardPhotos } from '@/lib/small-photo';
import { dropGoogleSora } from '@/lib/self-hosted-fonts';
import { addGoogleLogos } from '@/lib/google-logo';
import { addHeroReview, addHomeRating } from '@/lib/hero-review';
import { addReplyPromise } from '@/lib/reply-promise';
import { addFamilyLinks } from '@/lib/family-links';
import { addCentreMenu } from '@/lib/centre-menu';
import { addTeamFaces } from '@/lib/team-faces';
import { addDecisionBlocks } from '@/lib/decision-blocks';
import { noteWhenRun } from '@/lib/note-when-run';
import { useSitePathname } from '@/lib/useSitePathname';
import { fromMsPath, msSlugOfPath } from '@/lib/ms-urls';
import { addMsSwitch, translateToMs } from '@/lib/ms-translate';

// Browsers never execute <script> tags that arrive via innerHTML (which is what
// dangerouslySetInnerHTML does under the hood) — only tags parsed directly by
// the browser's own HTML parser run. Since React's hydration occasionally
// detects a mismatch elsewhere on the page and "repairs" this subtree by
// re-setting its innerHTML client-side, every embedded <script> (mobile menu,
// tab switches, the WhatsApp widget, tour modals, the cost calculator, etc.)
// can silently stop working. Re-creating and re-appending each <script> node
// after mount forces it to execute, regardless of how hydration went.
// lang "ms": the Bahasa Malaysia page (/ms/<slug>, src/lib/ms-translate.ts); msHref: on an English page, the address of its BM version (null: none).
export default function CmsHtmlRenderer({ html, lang = 'en', msHref = null }: { html: string; lang?: 'en' | 'ms'; msHref?: string | null }) {
  const ref = useRef<HTMLDivElement>(null);
  // The page's own address without /ms: the blocks added below look at which page this is.
  const sitePath = useSitePathname();
  const pathname = lang === 'ms' ? fromMsPath(sitePath) : sitePath;
  // Where the call-back row goes in a CMS enquiry card, and the centre picked there.
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  const [picked, setPicked] = useState<string>();
  // The welcome-voucher ribbon goes across the top of the homepage hero (the centre hero ends in #top).
  const [ribbonSlot, setRibbonSlot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    function runScripts() {
      if (!container) return;
      const scripts = Array.from(container.querySelectorAll('script:not([data-executed])'));
      scripts.forEach((oldScript) => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach((attr) => {
          newScript.setAttribute(attr.name, attr.value);
        });
        newScript.setAttribute('data-executed', 'true');
        newScript.textContent = oldScript.textContent;
        oldScript.parentNode?.replaceChild(newScript, oldScript);
      });
    }

    function addRibbonSlot() {
      if (!container || !(pathname === '/' || pathname === '/zh')) return;
      const hero = container.querySelector<HTMLElement>('section.glc-hero');
      if (!hero) return;
      let el = hero.querySelector<HTMLElement>(':scope > .lt-rib-slot');
      if (!el) {
        el = document.createElement('div');
        el.className = 'lt-rib-slot';
        hero.prepend(el);
      }
      setRibbonSlot(el);
    }

    function addCallBackSlot() {
      const whatsapp = container?.querySelector('#glc-cc-whatsapp');
      if (!container || !whatsapp) return;
      let el = container.querySelector<HTMLElement>('.lt-cb-slot');
      if (!el) {
        el = document.createElement('div');
        el.className = 'lt-cb-slot';
        whatsapp.after(el);
      }
      setSlot(el);
      setPicked(container.querySelector<HTMLSelectElement>('#glc-enquiry-centre')?.value);
    }

    // The enquiry card in CMS pages: picking a centre changes the Call and WhatsApp rows.
    function pickCentre(e: Event) {
      const select = e.target as HTMLSelectElement;
      if (select.id !== 'glc-enquiry-centre') return;
      const centre = CENTRES.find((c) => c.name === select.value);
      setPicked(centre?.name);
      if (!centre) return;
      container!.querySelector('#glc-cc-call')?.setAttribute('href', `tel:+${centre.wa}`);
      container!.querySelector('#glc-cc-whatsapp')?.setAttribute('href', `https://wa.me/${centre.wa}`);
      for (const id of ['#glc-cc-call-value', '#glc-cc-whatsapp-value']) {
        const el = container!.querySelector(id);
        if (el) el.textContent = centre.phoneCTA;
      }
    }
    container.addEventListener('change', pickCentre);

    runScripts();
    addCallBackSlot();
    addRibbonSlot();

    // If a hydration mismatch fires elsewhere on the page, React "repairs" this
    // subtree by wholesale-replacing its innerHTML with the original (unexecuted)
    // server HTML — silently killing every listener the scripts above attached.
    // Since the effect's [html] dependency never changes, it won't re-fire on its
    // own, so watch the subtree directly and re-run against any fresh script tags.
    const observer = new MutationObserver(() => { runScripts(); addCallBackSlot(); addRibbonSlot(); });
    observer.observe(container, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      container.removeEventListener('change', pickCentre);
    };
  }, [html, pathname]);

  // The page's own language button sets <html lang>; the call-back row follows it.
  const [chinese, setChinese] = useState(false);
  useEffect(() => {
    const read = () => setChinese(document.documentElement.lang.startsWith('zh'));
    read();
    const observer = new MutationObserver(read);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    return () => observer.disconnect();
  }, []);

  // The replace() drops a typed "\n" left between two blocks, which showed as text above the banner.
  // One object per page: a new one on each render would rewrite the HTML and wipe the call-back row.
  const markup = useMemo(() => {
    const page = dropGoogleSora(addGoogleLogos(smallerCardPhotos(lazyLoadImages(addDecisionBlocks(addTeamFaces(addHomeRating(addHeroReview(addReplyPromise(addCentreMenu(html, pathname)).replace(/(<\/header>|-->)(?:\\n)+/g, '$1'), pathname), pathname), pathname), pathname)))));
    return { __html: noteWhenRun(addFamilyLinks(lang === 'ms' ? translateToMs(page, msSlugOfPath(pathname), pathname) : addMsSwitch(page, msHref), pathname)) };
  }, [html, pathname, lang, msHref]);

  return (
    <>
      <div
        ref={ref}
        className="cms-html-page"
        suppressHydrationWarning
        dangerouslySetInnerHTML={markup}
      />
      {slot && createPortal(
        <>
          <CallBack lang={lang === 'ms' ? 'ms' : chinese || pathname.startsWith('/zh') ? 'zh' : 'en'} centre={CENTRES.find((c) => c.name === picked)?.name} />
          <WelcomeVoucher lang={chinese || pathname.startsWith('/zh') ? 'zh' : 'en'} centre={CENTRES.find((c) => c.name === picked)?.name} />
        </>,
        slot,
      )}
      {ribbonSlot && createPortal(
        <WelcomeVoucher variant="ribbon" lang={chinese || pathname.startsWith('/zh') ? 'zh' : 'en'} centre={CENTRES.find((c) => c.name === picked)?.name} />,
        ribbonSlot,
      )}
    </>
  );
}
