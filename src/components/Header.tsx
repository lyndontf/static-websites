'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useSitePathname } from '@/lib/useSitePathname';
import { MenuItem, SiteSettings } from '@/lib/supabase';
import { useLangToggle } from '@/lib/useSiteLang';
import { BOOK, LABELS } from '@/lib/nav';
import { MENU_CSS, isOn } from '@/lib/centre-menu';

interface HeaderProps {
  settings: SiteSettings | null;
  menuItems: MenuItem[];
}

export function tr(label: string, lang: 'en' | 'zh'): string {
  return lang === 'zh' ? LABELS[label]?.zh || label : label;
}

const Chevron = () => (
  <svg className="lt-menu__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 9l-7 7-7-7" />
  </svg>
);

export default function Header({ settings, menuItems }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  // Shared with every other language-aware component (Bilingual, ContentRenderer,
  // WhatsAppWidget, etc.) — see src/lib/useSiteLang.ts. Also picks up a route-forced
  // initial language from <LangProvider> (e.g. on /zh/<slug> pages) so the header's
  // own nav labels match the page body's language on first paint, not just after
  // a client-side toggle.
  const [lang, toggleLangTo] = useLangToggle();
  const pathname = useSitePathname();

  const toggleLang = () => toggleLangTo(lang === 'en' ? 'zh' : 'en');

  const phone = settings?.contact_phone || '+6019-325 0457';
  const phoneHref = `tel:${phone.replace(/[^+\d]/g, '')}`;

  const LangToggle = ({ className = '' }: { className?: string }) => (
    <button
      type="button"
      onClick={toggleLang}
      className={`inline-flex items-center gap-1.5 text-[13px] font-bold text-white bg-bloom-700 hover:bg-bloom-900 border border-bloom-700 hover:border-bloom-900 rounded-full px-4 py-2 transition-colors ${className}`}
      aria-label="Toggle language"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      <span>{lang === 'zh' ? 'EN' : '中文'}</span>
    </button>
  );

  return (
    <header id="site-header" className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-bloom-line">
      <style dangerouslySetInnerHTML={{ __html: MENU_CSS }} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 sm:h-24 gap-6">
          {/* Logo / Site Name */}
          <Link href="/" className="lt-menu-logo flex items-center gap-2.5 flex-shrink-0">
            {settings?.logo_url ? (
              <img
                src={settings.logo_url}
                alt={settings?.site_name || 'Home'}
                className="h-12 sm:h-14 w-auto"
              />
            ) : (
              <>
                <svg viewBox="0 0 120 120" className="w-9 h-9 sm:w-10 sm:h-10 flex-shrink-0" aria-hidden="true">
                  <g transform="translate(60 60) rotate(0) translate(-20 -36)"><path d="M20,36 C8,24 0,16 0,10 C0,4 4,0 10,0 C15,0 18,3 20,6 C22,3 25,0 30,0 C36,0 40,4 40,10 C40,16 32,24 20,36 Z" fill="#0e5a72" /></g>
                  <g transform="translate(60 60) rotate(90) translate(-20 -36)"><path d="M20,36 C8,24 0,16 0,10 C0,4 4,0 10,0 C15,0 18,3 20,6 C22,3 25,0 30,0 C36,0 40,4 40,10 C40,16 32,24 20,36 Z" fill="#2c88a2" /></g>
                  <g transform="translate(60 60) rotate(180) translate(-20 -36)"><path d="M20,36 C8,24 0,16 0,10 C0,4 4,0 10,0 C15,0 18,3 20,6 C22,3 25,0 30,0 C36,0 40,4 40,10 C40,16 32,24 20,36 Z" fill="#5faec1" /></g>
                  <g transform="translate(60 60) rotate(270) translate(-20 -36)"><path d="M20,36 C8,24 0,16 0,10 C0,4 4,0 10,0 C15,0 18,3 20,6 C22,3 25,0 30,0 C36,0 40,4 40,10 C40,16 32,24 20,36 Z" fill="#9bcfda" /></g>
                </svg>
                <span className="flex flex-col leading-none">
                  <span className="text-base sm:text-lg font-extrabold text-bloom-700 whitespace-nowrap tracking-tight">
                    {settings?.site_name || 'Genesis Life Care'}
                  </span>
                  <span className="text-[9px] sm:text-[10px] font-semibold text-bloom-muted uppercase tracking-[0.25em] mt-1">
                    For better care
                  </span>
                </span>
              </>
            )}
          </Link>

          <nav className="lt-menu" aria-label="Main">
            {menuItems.map((item) => (
              <div key={item.label} className="lt-menu__item">
                <Link href={item.url} className={isOn(item, pathname) ? 'is-on' : undefined}>
                  {tr(item.label, lang)}
                  {item.children && <Chevron />}
                </Link>
                {item.children && (
                  <div className="lt-menu__drop">
                    {item.children.map((child) => (
                      <Link key={child.label} href={child.url}>{tr(child.label, lang)}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <LangToggle />
            <Link href={BOOK.url} className="lt-menu__book">{tr(BOOK.label, lang)}</Link>
          </nav>

          <div className="lt-menu-phone">
            <Link href={BOOK.url} className="lt-menu__book">{tr(BOOK.label, lang)}</Link>
            <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="lt-menu__burger" aria-label="Menu" aria-expanded={mobileOpen}>
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" viewBox="0 0 24 24" aria-hidden="true">
                <path d={mobileOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        // Any link closes the menu, also one that only moves down the same page.
        <div className="lt-menu-list is-open" onClick={(e) => (e.target as HTMLElement).closest('a') && setMobileOpen(false)}>
          {menuItems.map((item) =>
            item.children ? (
              <details key={item.label}>
                <summary>{tr(item.label, lang)}<Chevron /></summary>
                {item.children.map((child) => (
                  <Link key={child.label} href={child.url}>{tr(child.label, lang)}</Link>
                ))}
              </details>
            ) : (
              <Link key={item.label} href={item.url}>{tr(item.label, lang)}</Link>
            ),
          )}
          <a href={phoneHref}>{tr('Call', lang)} {phone}</a>
          <Link href={BOOK.url} className="lt-menu__book">{tr(BOOK.label, lang)}</Link>
          <LangToggle className="justify-center" />
        </div>
      )}
    </header>
  );
}
