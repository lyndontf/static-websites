'use client';

import { useEffect, useState } from 'react';
import { whatsAppForPath, centreForPath, defaultWhatsAppMessage } from '@/lib/centre-whatsapp';
import { pageWhatsAppCode, withCampaignRef } from '@/lib/attribution';
import { CENTRE_CSS, HOME_CSS, LOOK_CSS } from '@/components/centreStyles';
import { heroPhotoCss, heroPhotoPreloads } from '@/lib/hero-photo';

// Care home site only: the Call / WhatsApp bar on phones, and a "care or a job?" question before WhatsApp.
//
// Why the question: many WhatsApp taps were job seekers, and each counted as a Google Ads conversion. The question is asked
// in a capture listener on window, so it runs before every click counter on document; only the "care" link, a normal link
// click, reaches them.

const WA_LINK = 'a[href*="wa.me/"],a[href*="api.whatsapp.com"]';
const WA_URL = /(wa\.me|api\.whatsapp\.com)\//;

const TEXT = {
  en: { title: 'How can we help?', care: 'Care for a family member', job: 'I am looking for a job', close: 'Close', call: 'Call us', wa: 'WhatsApp us' },
  zh: { title: '请问您需要什么帮助？', care: '为家人寻找照护', job: '我想找工作', close: '关闭', call: '致电我们', wa: 'WhatsApp联系我们' },
};

/** Visitors from the countries middleware.ts flags see no phone numbers or WhatsApp links (see the layout). */
const contactBlocked = () => document.cookie.split('; ').some((c) => c.startsWith('glc-contact-blocked=1'));

export default function CentreContact({ pathname }: { pathname: string }) {
  const [lang, setLang] = useState<'en' | 'zh'>(pathname === '/zh' || pathname.startsWith('/zh/') ? 'zh' : 'en');
  const [waHref, setWaHref] = useState<string | null>(null);
  const [ask, setAsk] = useState<string | null>(null);
  const t = TEXT[lang];
  const digits = whatsAppForPath(pathname);

  // The bar's links are built in the browser: the message carries the visit's campaign code, and a blocked visitor gets none.
  useEffect(() => {
    if (contactBlocked()) return;
    const zh = document.documentElement.lang.startsWith('zh');
    if (zh) setLang('zh');
    const typed = defaultWhatsAppMessage(zh ? 'zh' : 'en', centreForPath(pathname));
    const code = pageWhatsAppCode();
    const text = withCampaignRef(code ? `${typed} (Ref: ${code})` : typed);
    setWaHref(`https://wa.me/${digits}?text=${encodeURIComponent(text)}`);
  }, [pathname, digits]);

  useEffect(() => {
    const show = (href: string) => {
      setLang(document.documentElement.lang.startsWith('zh') ? 'zh' : 'en');
      setAsk(href);
    };
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>(WA_LINK);
      if (!link || link.hasAttribute('data-care') || contactBlocked()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      show(link.href);
    };
    // The chat card inside CMS pages opens WhatsApp with window.open, not a link.
    const open = window.open;
    window.open = function (url?: string | URL, target?: string, features?: string) {
      if (typeof url === 'string' && WA_URL.test(url) && !contactBlocked()) {
        show(url);
        return null;
      }
      return open.call(window, url, target, features);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAsk(null);
    };
    window.addEventListener('click', onClick, true);
    document.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', onClick, true);
      document.removeEventListener('keydown', onKey);
      window.open = open;
    };
  }, []);

  const button = 'flex items-center justify-center min-h-[52px] mt-2.5 rounded-xl font-bold text-base no-underline';

  return (
    <>
      {heroPhotoPreloads(pathname).map((p) => <link key={p.media} rel="preload" as="image" fetchPriority="high" {...p} />)}
      <style dangerouslySetInnerHTML={{ __html: CENTRE_CSS + LOOK_CSS + heroPhotoCss(pathname) + (pathname === '/' ? HOME_CSS : '') }} />
      {waHref && (
        <div id="lt-contact-bar">
          <a className="call" href={`tel:+${digits}`}>{t.call}</a>
          <a className="wa" href={waHref} target="_blank" rel="noopener noreferrer">{t.wa}</a>
        </div>
      )}
      {ask && (
        <div
          className="fixed inset-0 z-[100000] flex items-center justify-center bg-[rgba(23,48,57,0.55)] p-4"
          onClick={(e) => e.target === e.currentTarget && setAsk(null)}
        >
          <div role="dialog" aria-modal="true" aria-label={t.title} className="w-full max-w-[380px] rounded-[18px] bg-white p-5 text-center shadow-2xl">
            <div className="text-xl font-extrabold text-[#173039]">{t.title}</div>
            <a data-care="1" autoFocus href={ask} target="_blank" rel="noopener noreferrer" className={`${button} bg-[#1e9e5a] text-white`} onClick={() => setTimeout(() => setAsk(null), 0)}>
              {t.care}
            </a>
            <a href="/careers" className={`${button} bg-[#eaf3f6] text-[#0e5a72]`}>{t.job}</a>
            <button type="button" onClick={() => setAsk(null)} className="mx-auto mt-3 block bg-transparent px-3 py-1.5 text-sm text-[#7a8a92]">
              {t.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
