// The menu for the centre pages that carry their own header (CMS pages): swaps the menu typed into each page for the one in
// lib/nav.ts, so a change there reaches every page. Header.tsx draws the same menu, with the same CSS, on the other pages.
import type { MenuItem } from '@/lib/supabase';
import { BOOK, LABELS, centreNavEN } from '@/lib/nav';

/** Whether a tab is the page being read, or holds it. */
export function isOn(item: MenuItem, pathname: string): boolean {
  const path = pathname.replace(/^\/zh(?=\/)/, '');
  return [item, ...(item.children || [])].some((i) => i.url === path);
}

const esc = (s: string) => s.replace(/&/g, '&amp;');
const CHEV = '<svg class="lt-menu__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 9l-7 7-7-7"/></svg>';
const link = (i: { label: string; url: string }, cls = '') => `<a href="${i.url}"${cls && ` class="${cls}"`}>${esc(i.label)}</a>`;
const book = link(BOOK, 'lt-menu__book');

// Works by text node (the page's own language script swaps whole text nodes), so every label stands alone in its tag.
export function addCentreMenu(html: string, pathname: string): string {
  const header = html.match(/<header class="glc-header">[\s\S]*?<\/header>/)?.[0];
  const lang = header?.match(/<button type="button" class="glc-nav__lang glc-lang-toggle">[\s\S]*?<\/button>/)?.[0];
  if (!header || !lang || !header.includes('id="glc-mobile-menu"')) return html;

  const tabs = centreNavEN.map((i) => `<div class="lt-menu__item"><a href="${i.url}"${isOn(i, pathname) ? ' class="is-on"' : ''}>${esc(i.label)}${i.children ? CHEV : ''}</a>${
    i.children ? `<div class="lt-menu__drop">${i.children.map((c) => link(c)).join('')}</div>` : ''}</div>`).join('');
  const list = centreNavEN.map((i) => (i.children
    ? `<details><summary>${esc(i.label)}${CHEV}</summary>${i.children.map((c) => link(c)).join('')}</details>`
    : link(i))).join('');
  const call = header.match(/<a href="tel:[^"]*">[^<]*<\/a>/)?.[0] || '';

  const next = header
    .replace(/<div class="glc-header__right">[\s\S]*$/, () => `<nav class="lt-menu" aria-label="Main">${tabs}${lang}${book}</nav>
    <div class="lt-menu-phone">${book}<button type="button" class="lt-menu__burger" id="glc-burger" aria-label="Menu" aria-expanded="false"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button></div>
  </div>
  <div class="lt-menu-list" id="glc-mobile-menu">${list}${call}${book}${lang}</div>
</header>`)
    .replace('<header class="glc-header">', () => `<header class="glc-header"><style>${MENU_CSS}</style>`)
    .replace('class="glc-logo"', 'class="glc-logo lt-menu-logo"');

  const words = [BOOK, ...centreNavEN.flatMap((i) => [i, ...(i.children || [])])]
    .map(({ label }) => `\n    ${JSON.stringify(label)}: ${JSON.stringify(LABELS[label].zh)},`).join('');
  return html.replace(header, () => next).replace('var DICT = {', () => 'var DICT = {' + words);
}

// Below 1024px the tabs move into the menu button; the gold button stays in view at every width.
export const MENU_CSS = `
.lt-menu,.lt-menu-phone,.lt-menu-list{font-family:"Hanken Grotesk",system-ui,-apple-system,"Segoe UI",sans-serif}
.lt-menu{display:flex;align-items:center;gap:4px;margin-left:auto}
.lt-menu a{text-decoration:none}
.lt-menu__item{position:relative}
.lt-menu__item>a{display:inline-flex;align-items:center;gap:5px;min-height:44px;padding:0 11px;border-radius:10px;font-size:16px;font-weight:600;color:#33424a;white-space:nowrap}
.lt-menu__item>a:hover,.lt-menu__item:focus-within>a{color:#0e5a72;background:#eaf3f6}
.lt-menu__item>a.is-on{color:#0e5a72;box-shadow:inset 0 -2px 0 #f5b942;border-radius:10px 10px 0 0}
.lt-menu__chev{width:14px;height:14px;flex:none;transition:transform .2s}
.lt-menu__item:hover .lt-menu__chev,.lt-menu__item:focus-within .lt-menu__chev,.lt-menu-list details[open] .lt-menu__chev{transform:rotate(180deg)}
.lt-menu__drop{position:absolute;left:0;top:100%;z-index:70;min-width:250px;padding:8px;background:#fff;border:1px solid #e4eaed;border-top:3px solid #2c88a2;border-radius:0 0 16px 16px;box-shadow:0 20px 44px -20px rgba(20,64,90,.4);opacity:0;visibility:hidden;transform:translateY(-4px);transition:opacity .15s,transform .15s,visibility .15s}
.lt-menu__item:hover .lt-menu__drop,.lt-menu__item:focus-within .lt-menu__drop{opacity:1;visibility:visible;transform:none}
.lt-menu__drop a{display:block;padding:10px 12px;border-radius:9px;font-size:15px;font-weight:500;color:#33424a;white-space:nowrap}
.lt-menu__drop a:hover,.lt-menu__drop a:focus-visible{background:#eaf3f6;color:#0e5a72}
.lt-menu__drop a[href="/our-services"],.lt-menu__drop a[href="/our-locations"]{margin-top:6px;border-top:1px solid #e4eaed;border-radius:0 0 9px 9px;font-weight:700;color:#0e5a72}
.lt-menu .glc-lang-toggle,.lt-menu>button{margin:0 8px;min-height:40px}
.lt-menu__book{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:999px;background:linear-gradient(180deg,#f9c04a 0%,#f5b942 55%,#eaa728 100%);color:#173039!important;font-size:16px;font-weight:800;text-decoration:none;white-space:nowrap;box-shadow:0 6px 16px -6px rgba(234,167,40,.7),inset 0 1px 0 rgba(255,255,255,.45);transition:transform .15s}
.lt-menu__book:hover{transform:translateY(-1px)}
.lt-menu-phone{display:none;align-items:center;gap:4px;margin-left:auto}
.lt-menu__burger{display:flex;align-items:center;justify-content:center;width:44px;height:44px;margin-right:-8px;padding:0;border:0;background:none;color:#173039;cursor:pointer}
.lt-menu-list{display:none}
.glc-header__row:has(.lt-menu){gap:20px}
@media (max-width:1140px){.lt-menu__item>a{padding:0 8px;font-size:15px}.lt-menu__book{padding:0 16px;font-size:15px}.lt-menu .glc-lang-toggle,.lt-menu>button{margin:0 4px;padding-left:12px;padding-right:12px}}
@media (max-width:1023px){
 .lt-menu{display:none}
 .lt-menu-phone{display:flex}
 .lt-menu-list.is-open{display:block;max-height:calc(100vh - 80px);max-height:calc(100dvh - 80px);overflow-y:auto;overscroll-behavior:contain;padding:6px 20px 92px;background:#fff;border-top:1px solid #e4eaed}
 .lt-menu-list>a:not(.lt-menu__book),.lt-menu-list summary{display:flex;align-items:center;justify-content:space-between;min-height:52px;border-bottom:1px solid #e4eaed;font-size:17px;font-weight:700;color:#173039;text-decoration:none;cursor:pointer;list-style:none}
 .lt-menu-list summary::-webkit-details-marker{display:none}
 .lt-menu-list details[open] summary{color:#0e5a72;border-bottom-color:#f5b942}
 .lt-menu-list details a{display:flex;align-items:center;min-height:46px;padding:0 0 0 14px;font-size:16px;font-weight:500;color:#33424a;text-decoration:none}
 .lt-menu-list details a+a{border-top:1px solid #f0f4f6}
 .lt-menu-list .lt-menu__book{display:flex;margin:16px 0 10px;min-height:50px}
 .lt-menu-list button{display:flex;width:100%;margin:0;min-height:46px;align-items:center;justify-content:center}
}
@media (max-width:640px){
 .glc-header__row:has(.lt-menu){gap:8px;padding-top:10px;padding-bottom:10px}
 .lt-menu-logo{gap:8px!important}
 .lt-menu-logo svg{width:38px;height:38px}
 .lt-menu-logo .glc-logo__name{font-size:16px}
 .lt-menu-logo .glc-logo__tag{font-size:8px;margin-top:2px}
 .lt-menu-phone .lt-menu__book{min-height:40px;padding:0 13px;font-size:14px}
}
@media (max-width:399px){
 .lt-menu-logo .glc-logo__name,.lt-menu-logo span span:first-child{max-width:92px;white-space:normal!important;font-size:15px;line-height:1.1}
 .lt-menu-logo .glc-logo__tag,.lt-menu-logo span span:nth-child(2){display:none}
}
`;
