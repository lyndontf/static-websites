'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { captureAttribution, isAdVisit, pageWhatsAppCode, plainWhatsAppHrefWithText, whatsAppHrefWithCampaign, withCampaignRef } from '@/lib/attribution';
import { centreForPath, defaultWhatsAppMessage } from '@/lib/centre-whatsapp';

// Remembers the landing page's UTM tags / campaign code so the enquiry forms can send them (lcs#974).
//
// This used to also insert a row into page_visits (on every page) and page_sessions (when the tab was hidden) with the public key. Those inserts were
// never awaited, and a Supabase query only runs when it is awaited, so not one row was ever written (both tables were empty on 8 Nov 2026). The
// tables no longer accept anonymous inserts (lyndontf/lcs migration 20271108100000). If page tracking is wanted for real, it should post to the
// submit-website-form function (origin, rate limit and a consent decision), not write to the database from the browser.
export default function TrackingScript({ plainWhatsApp = false }: { plainWhatsApp?: boolean }) {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
  }, [pathname]);

  // static-websites#8 rebuilt: a WhatsApp link with pre-filled text gets the visit's utm_campaign as a short "Ref:" at the moment it is
  // tapped (so links written in CMS pages are covered too). Nothing is sent anywhere: the visitor sees the text in WhatsApp and sends it.
  // Capture phase, so the link already carries the ref when the browser follows it.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a');
      const href = link?.getAttribute('href');
      if (!link || !href) return;
      let next = whatsAppHrefWithCampaign(href);
      // Care site, visitor from an ad: a plain wa.me link (empty chat) gets the same sentence the bar uses, with the Ref, so the chat
      // can be matched to the ad click. Same wording as the bar, in the page's language; other visitors and other sites are untouched.
      if (!next && plainWhatsApp && isAdVisit()) {
        const typed = defaultWhatsAppMessage(document.documentElement.lang.startsWith('zh') ? 'zh' : 'en', centreForPath(window.location.pathname));
        const code = pageWhatsAppCode();
        next = plainWhatsAppHrefWithText(href, withCampaignRef(code ? `${typed} (Ref: ${code})` : typed));
      }
      if (next) link.setAttribute('href', next);
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [plainWhatsApp]);

  return null;
}
