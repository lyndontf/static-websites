'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useSitePathname } from '@/lib/useSitePathname';
import { MenuItem, SiteSettings } from '@/lib/supabase';
import { useSiteLang } from '@/lib/useSiteLang';
import { langsFor } from '@/lib/lang-switch';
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
  // Also picks up a route's own language (/zh/<slug>), so the menu matches the page on first paint.
  const lang = useSiteLang();
  const pathname = useSitePathname();

  return (
    <header id="site-header" className="lt-head">
      <style dangerouslySetInnerHTML={{ __html: MENU_CSS }} />
      <div className="lt-head__row">
          <Link href="/" className="lt-head__logo">
            {settings?.logo_url ? (
              <img
                src={settings.logo_url}
                alt={settings?.site_name || 'Home'}
                className="h-12 sm:h-14 w-auto"
              />
            ) : (
              <>
                <svg viewBox="0 0 120 120" aria-hidden="true">
                  <g transform="translate(60 60) rotate(0) translate(-20 -36)"><path d="M20,36 C8,24 0,16 0,10 C0,4 4,0 10,0 C15,0 18,3 20,6 C22,3 25,0 30,0 C36,0 40,4 40,10 C40,16 32,24 20,36 Z" fill="#0e5a72" /></g>
                  <g transform="translate(60 60) rotate(90) translate(-20 -36)"><path d="M20,36 C8,24 0,16 0,10 C0,4 4,0 10,0 C15,0 18,3 20,6 C22,3 25,0 30,0 C36,0 40,4 40,10 C40,16 32,24 20,36 Z" fill="#2c88a2" /></g>
                  <g transform="translate(60 60) rotate(180) translate(-20 -36)"><path d="M20,36 C8,24 0,16 0,10 C0,4 4,0 10,0 C15,0 18,3 20,6 C22,3 25,0 30,0 C36,0 40,4 40,10 C40,16 32,24 20,36 Z" fill="#5faec1" /></g>
                  <g transform="translate(60 60) rotate(270) translate(-20 -36)"><path d="M20,36 C8,24 0,16 0,10 C0,4 4,0 10,0 C15,0 18,3 20,6 C22,3 25,0 30,0 C36,0 40,4 40,10 C40,16 32,24 20,36 Z" fill="#9bcfda" /></g>
                </svg>
                <span>
                  <span>{settings?.site_name || 'Genesis Life Care'}</span>
                  <span>{tr('For better care', lang)}</span>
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
          </nav>

          <div className="lt-tools">
            <details className="lt-lang" data-cur={lang}>
              <summary aria-label="Language / 语言">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="9.5" />
                  <path d="M2.5 12h19M12 2.5c2.6 2.6 4 5.9 4 9.5s-1.4 6.9-4 9.5c-2.6-2.6-4-5.9-4-9.5s1.4-6.9 4-9.5z" />
                </svg>
                {langsFor(pathname).map((l) => <span key={l.code} data-is={l.code}>{l.short}</span>)}
                <Chevron />
              </summary>
              <div className="lt-lang__list">
                {langsFor(pathname).map((l) => <button key={l.code} type="button" data-lang={l.code} lang={l.tag}>{l.name}</button>)}
              </div>
            </details>
            <Link href={BOOK.url} className="lt-menu__book">{tr(BOOK.label, lang)}</Link>
            <button type="button" onClick={() => setMobileOpen(!mobileOpen)} className="lt-menu__burger" aria-label="Menu" aria-expanded={mobileOpen}><i /></button>
          </div>
      </div>

      {mobileOpen && (
        // Any link closes the menu, also one that only moves down the same page.
        <div className="lt-menu-list is-open" onClick={(e) => (e.target as HTMLElement).closest('a') && setMobileOpen(false)}>
          {menuItems.map((item) =>
            item.children ? (
              <details key={item.label} {...{ name: 'lt-menu' }}>
                <summary>{tr(item.label, lang)}<Chevron /></summary>
                {item.children.map((child) => (
                  <Link key={child.label} href={child.url}>{tr(child.label, lang)}</Link>
                ))}
              </details>
            ) : (
              <Link key={item.label} href={item.url}>{tr(item.label, lang)}</Link>
            ),
          )}
        </div>
      )}
    </header>
  );
}
