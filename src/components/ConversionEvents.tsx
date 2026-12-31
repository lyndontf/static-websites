'use client';

import { useEffect } from 'react';
import { linkEventFor } from '@/lib/link-events';
import type { AdsConversions } from '@/lib/ads-conversions';

// Sends four GA4 events from every group site that has Google Analytics, so they can be marked as key events:
//   generate_lead   a form was sent and the server accepted it (lead_type: contact | booking | application)
//   click_to_call   someone tapped a tel: link
//   whatsapp_click  someone tapped a wa.me / api.whatsapp.com link
//   email_click     someone tapped a mailto: link (page_path only, never the address)
//
// A site with Google Ads conversion actions (src/lib/ads-conversions.ts) also reports the actions listed for it there (accepted forms, WhatsApp or phone taps) to Google Ads.
//
// Why one watcher instead of a call in each form: the Training Academy, Project Deo and similar forms are written inside CMS pages and post
// straight to the submit-website-form function, so there is no shared code to call trackLead from. This watches the browser's own requests and
// reads only the kind of form from the request, never a name, email, phone or message. It does not touch the response and returns it unchanged.
// Where the watcher is running it also turns off trackLead() (src/lib/track.ts) so a form built in the site's own code is not counted twice.
// Nothing here sets a cookie of ours; where gtag is not loaded (no GA4 id, an ad blocker) it does nothing.

type Gtag = (...args: unknown[]) => void;
type Win = Window & { gtag?: Gtag; __gaLeadWatcher?: boolean };

const FORM_ENDPOINT = '/functions/v1/submit-website-form';

// form_type the server accepts -> lead_type sent to GA4. applicant_upload is step one of the biodata/careers forms (a file ticket): not a lead.
const LEAD_TYPE: Record<string, 'contact' | 'booking' | 'application'> = {
  contact: 'contact',
  demo: 'contact',
  message: 'contact',
  waitlist: 'application',
  test_account: 'application',
  training_application: 'application',
  biodata_application: 'application',
  job_application: 'application',
  booking: 'booking',
};

export default function ConversionEvents({ ads }: { ads?: AdsConversions }) {
  useEffect(() => {
    const w = window as Win;
    if (w.__gaLeadWatcher) return;
    w.__gaLeadWatcher = true;

    const send = (name: string, params: Record<string, unknown>) => {
      try {
        if (typeof w.gtag === 'function') w.gtag('event', name, params);
      } catch {
        // measurement must never break the page
      }
    };

    const originalFetch = w.fetch.bind(w);
    w.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const response = await originalFetch(input, init);
      try {
        const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
        const isPost = (init?.method || 'GET').toUpperCase() === 'POST';
        if (response.ok && isPost && url.includes(FORM_ENDPOINT) && typeof init?.body === 'string') {
          const formType = JSON.parse(init.body)?.form_type;
          const leadType = typeof formType === 'string' ? LEAD_TYPE[formType] : undefined;
          // A call-back request is not a lead or a conversion until staff have called: its own event, never a key event.
          if (formType === 'callback') send('callback_request', {});
          if (leadType) {
            send('generate_lead', { lead_type: leadType, form_type: formType });
            const sendTo = ads?.forms[formType];
            if (sendTo) send('conversion', { send_to: sendTo });
          }
        }
      } catch {
        // an unreadable request is simply not counted
      }
      return response;
    };

    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      const link = target?.closest?.('a');
      const href = link?.getAttribute('href') || '';
      const eventName = linkEventFor(href);
      if (eventName) send(eventName, { page_path: location.pathname });
      if (ads?.contactClick && (eventName === 'whatsapp_click' || eventName === 'click_to_call')) send('conversion', { send_to: ads.contactClick });
      if (ads?.whatsappClick && eventName === 'whatsapp_click') send('conversion', { send_to: ads.whatsappClick });
      if (ads?.phoneClick && eventName === 'click_to_call') send('conversion', { send_to: ads.phoneClick });
    };
    document.addEventListener('click', onClick, true);
  }, [ads]);

  return null;
}
