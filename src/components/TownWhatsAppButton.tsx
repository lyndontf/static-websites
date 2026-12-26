'use client';

import { useEffect, useState } from 'react';
import { pageWhatsAppCode, withCampaignRef } from '@/lib/attribution';
import { CENTRE_WHATSAPP, defaultWhatsAppMessage, type CentreKey } from '@/lib/centre-whatsapp';
import { useSiteLang } from '@/lib/useSiteLang';

/** The WhatsApp button in a centre's town page: that centre's own number, with the message in the page's language. */
export default function TownWhatsAppButton({ centre }: { centre: CentreKey }) {
  const lang = useSiteLang();
  const link = (text: string) => `https://wa.me/${CENTRE_WHATSAPP[centre].digits}?text=${encodeURIComponent(text)}`;
  const withRef = () => {
    const text = defaultWhatsAppMessage(lang, centre);
    const code = pageWhatsAppCode();
    return link(withCampaignRef(code ? `${text} (Ref: ${code})` : text));
  };
  // The reference code is only known in the browser, so the server's copy of the link carries the message alone.
  const [href, setHref] = useState(link(defaultWhatsAppMessage(lang, centre)));
  useEffect(() => setHref(withRef()), [lang, centre]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => {
        e.currentTarget.href = withRef();
      }}
      className="whitespace-nowrap inline-flex items-center gap-2 bg-[#128C7E] hover:bg-[#075E54] text-white font-bold px-6 py-3.5 rounded-full transition shadow-lg"
    >
      <svg width="18" height="18" viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.4 0 222-99.6 222-222 0-59.3-23.1-115-65-157zM223.9 438.7c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6z" />
      </svg>
      {lang === 'zh' ? 'WhatsApp 咨询' : 'WhatsApp Us'}
    </a>
  );
}
