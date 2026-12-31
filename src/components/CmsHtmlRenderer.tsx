'use client';

import { useEffect, useRef } from 'react';
import { CENTRES } from '@/components/QuickEnquiryCard';
import { lazyLoadImages } from '@/lib/lazy-images';
import { dropGoogleSora } from '@/lib/self-hosted-fonts';
import { addHeroReview, addHomeRating } from '@/lib/hero-review';
import { useSitePathname } from '@/lib/useSitePathname';

// Browsers never execute <script> tags that arrive via innerHTML (which is what
// dangerouslySetInnerHTML does under the hood) — only tags parsed directly by
// the browser's own HTML parser run. Since React's hydration occasionally
// detects a mismatch elsewhere on the page and "repairs" this subtree by
// re-setting its innerHTML client-side, every embedded <script> (mobile menu,
// tab switches, the WhatsApp widget, tour modals, the cost calculator, etc.)
// can silently stop working. Re-creating and re-appending each <script> node
// after mount forces it to execute, regardless of how hydration went.
export default function CmsHtmlRenderer({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = useSitePathname();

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

    // The enquiry card in CMS pages: picking a centre changes the Call and WhatsApp rows.
    function pickCentre(e: Event) {
      const select = e.target as HTMLSelectElement;
      if (select.id !== 'glc-enquiry-centre') return;
      const centre = CENTRES.find((c) => c.name === select.value);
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

    // If a hydration mismatch fires elsewhere on the page, React "repairs" this
    // subtree by wholesale-replacing its innerHTML with the original (unexecuted)
    // server HTML — silently killing every listener the scripts above attached.
    // Since the effect's [html] dependency never changes, it won't re-fire on its
    // own, so watch the subtree directly and re-run against any fresh script tags.
    const observer = new MutationObserver(() => runScripts());
    observer.observe(container, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      container.removeEventListener('change', pickCentre);
    };
  }, [html]);

  return (
    <div
      ref={ref}
      className="cms-html-page"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: dropGoogleSora(lazyLoadImages(addHomeRating(addHeroReview(html, pathname), pathname))) }}
    />
  );
}
