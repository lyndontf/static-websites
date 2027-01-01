'use client';

import type { MouseEvent } from 'react';
import type { SiteSettings } from '@/lib/supabase';
import { CENTRES } from '@/components/QuickEnquiryCard';
import { BOOK, LABELS, centreFooter } from '@/lib/nav';
import { googleLogoHtml } from '@/lib/google-logo';
import { REPLY } from '@/lib/reply-promise';
import { CENTRAL_WHATSAPP } from '@/lib/centre-whatsapp';
import { fromMsPath, isMsPath } from '@/lib/ms-urls';
import { useSiteLang } from '@/lib/useSiteLang';
import { useSitePathname } from '@/lib/useSitePathname';

interface FooterProps {
  settings: SiteSettings | null;
  /** The site's privacy page (see lib/privacy-path.ts). */
  privacyHref?: string;
  /** All centres' Google rating together (GOOGLE_GROUP in data/centres.ts). */
  rating: { rating: string; reviews: number };
}

const SOCIAL: [string, string, string][] = [
  ['facebook', 'Facebook', 'M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4z'],
  ['instagram', 'Instagram', 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z'],
  ['youtube', 'YouTube', 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z'],
  ['tiktok', 'TikTok', 'M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1.84-.1z'],
  ['xiaohongshu', '小红书 Xiaohongshu', ''], // its logo is its name
];

const PETALS = ['#5faec1', '#7fc1d0', '#a9d8e1', '#cde9ef'].map((c, i) =>
  `<g transform="translate(60 60) rotate(${i * 90}) translate(-20 -36)"><path d="M20,36 C8,24 0,16 0,10 C0,4 4,0 10,0 C15,0 18,3 20,6 C22,3 25,0 30,0 C36,0 40,4 40,10 C40,16 32,24 20,36 Z" fill="${c}"/></g>`).join('');

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** The one footer of every genesiscare.com.my page. Text, so the CMS pages' own language script cannot upset React. */
function footerHtml({ settings, privacyHref, rating, lang, home }: FooterProps & { lang: 'en' | 'zh' | 'ms'; home: boolean }): string {
  const t = (en: string) => esc(lang === 'zh' ? LABELS[en]?.zh || en : lang === 'ms' ? LABELS[en]?.ms || en : en);
  const link = (i: { label: string; url: string }) => `<a href="${i.url}">${t(i.label)}</a>`;
  const phone = settings?.contact_phone || '+6019-325 0457';
  const tel = phone.replace(/[^+\d]/g, '');
  const mail = settings?.contact_email || 'hello@genesiscare.com.my';
  const social = (settings?.social_links || {}) as Record<string, string>;
  const year = new Intl.DateTimeFormat('en', { timeZone: 'Asia/Kuala_Lumpur', year: 'numeric' }).format(new Date());

  const column = (c: (typeof centreFooter)[number]) => `<section class="lt-foot__col"><h2><button type="button" aria-expanded="false">${t(c.label)}</button></h2><div class="lt-foot__links">${
    c.label === 'Our Centres'
      ? CENTRES.map((x) => { const i = c.items.find((y) => y.label === x.name); return i ? `<div class="lt-foot__centre">${link(i)}<a href="tel:+${x.wa}">${x.phone}</a></div>` : ''; }).join('') + c.items.filter((i) => !CENTRES.some((x) => x.name === i.label)).map(link).join('')
      : c.items.map(link).join('')
  }${c.more ? `<details><summary>${t('More')}</summary>${c.more.map(link).join('')}</details>` : ''}</div></section>`;

  return `<div class="lt-foot__cta"><div><p><b>${t('Come and see a centre')}</b><span>${REPLY[lang].short}</span></p><a class="is-gold" href="${BOOK.url}">${t(BOOK.label)}</a><a class="is-line" href="tel:${tel}">${t('Call')} ${esc(phone)}</a><a class="is-line" href="https://wa.me/${CENTRAL_WHATSAPP}" target="_blank" rel="noopener noreferrer">${t('WhatsApp us')}</a></div></div>
<div class="lt-foot__main"><div class="lt-foot__brand"><a class="lt-foot__logo" href="/"><svg viewBox="0 0 120 120" aria-hidden="true">${PETALS}</svg><span><b>GENESIS LIFE CARE</b><i>${t('For better care')}</i></span></a>
<p>${t('Nursing home and senior care across Klang Valley and Johor Bahru.')}</p>
<a class="lt-foot__rating" href="/reviews">${googleLogoHtml}<b>${rating.rating}</b><span class="lt-foot__stars" aria-hidden="true">★</span><span>${lang === 'zh' ? `来自 ${rating.reviews} 则 Google 评价` : lang === 'ms' ? `daripada ${rating.reviews} ulasan Google` : `from ${rating.reviews} Google reviews`}</span></a>
<div class="lt-foot__social">${SOCIAL.filter(([k]) => social[k]).map(([k, name, d]) => `<a href="${esc(social[k])}" target="_blank" rel="noopener noreferrer" aria-label="${name}">${d ? `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${d}"/></svg>` : '<b lang="zh-Hans">小红书</b>'}</a>`).join('')}</div></div>
${centreFooter.map(column).join('')}</div>
<div class="lt-foot__base"><div><span>© ${year} Genesis Life Care Malaysia Sdn Bhd (202301020459). ${t('All rights reserved.')}</span><span><a href="${privacyHref}">${t('Privacy Policy')}</a><a href="/legal/terms-of-service">${t('Terms of Service')}</a><a href="mailto:${mail}">${mail}</a></span>${
    home ? `<span class="lt-foot__soft">${t('Our care records, medication and finance run on')} <a href="https://lifecaresystems.com.my">${t('Life Care Systems nursing home software')}</a></span>` : ''}</div></div>`;
}

export default function Footer({ settings, privacyHref = '/legal/privacy-policy', rating }: FooterProps) {
  const sitePath = useSitePathname();
  const isMs = isMsPath(sitePath);
  const siteLang = useSiteLang();
  const lang: 'en' | 'zh' | 'ms' = isMs ? 'ms' : siteLang;
  const home = fromMsPath(sitePath) === '/';
  // On phones each list opens and closes; on a wide screen all are open and the headings do nothing.
  const onClick = (e: MouseEvent) => {
    const button = (e.target as HTMLElement).closest('.lt-foot__col h2 button');
    if (!button) return;
    const open = button.closest('.lt-foot__col')!.classList.toggle('is-open');
    button.setAttribute('aria-expanded', String(open));
  };
  return (
    <footer
      className="lt-foot"
      onClick={onClick}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: footerHtml({ settings, privacyHref, rating, lang, home }) }}
    />
  );
}
