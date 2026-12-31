// The menu for the centre pages that carry their own header (CMS pages): swaps the menu typed into each page for the one in
// lib/nav.ts, so a change there reaches every page. Header.tsx draws the same menu, with the same CSS, on the other pages.
import type { MenuItem } from '@/lib/supabase';
import { langsFor } from '@/lib/lang-switch';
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
const GLOBE = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M2.5 12h19M12 2.5c2.6 2.6 4 5.9 4 9.5s-1.4 6.9-4 9.5c-2.6-2.6-4-5.9-4-9.5s1.4-6.9 4-9.5z"/></svg>';
// CSS shows the current language's short name (<html lang>), so the list needs no script to be right on arrival.
const langList = (pathname: string) => {
  const langs = langsFor(pathname);
  return `<details class="lt-lang"><summary aria-label="Language / 语言">${GLOBE}${langs.map((l) => `<span data-is="${l.code}">${l.short}</span>`).join('')}${CHEV}</summary><div class="lt-lang__list">${
    langs.map((l) => `<button type="button" data-lang="${l.code}" lang="${l.tag}">${l.name}</button>`).join('')}</div></details>`;
};

const OWN_HEADER = /<header class="glc-header">[\s\S]*?GENESIS LIFE CARE<\/span>[\s\S]*?<\/header>/;

// Works by text node (the page's own language script swaps whole text nodes), so every label stands alone in its tag.
export function addCentreMenu(page: string, pathname: string): string {
  // The shared footer (Footer.tsx) replaces the one typed into the page. /careers keeps it in a block of its own.
  const html = page.replace(/<footer class="glc-footer">[\s\S]*?GENESIS LIFE CARE<\/span>[\s\S]*?<\/footer>/, '');
  const header = html.match(OWN_HEADER)?.[0];
  if (!header || !header.includes('id="glc-mobile-menu"')) return html;

  const tabs = centreNavEN.map((i) => `<div class="lt-menu__item"><a href="${i.url}"${isOn(i, pathname) ? ' class="is-on"' : ''}>${esc(i.label)}${i.children ? CHEV : ''}</a>${
    i.children ? `<div class="lt-menu__drop">${i.children.map((c) => link(c)).join('')}</div>` : ''}</div>`).join('');
  const list = centreNavEN.map((i) => (i.children
    ? `<details name="lt-menu"><summary>${esc(i.label)}${CHEV}</summary>${i.children.map((c) => link(c)).join('')}</details>`
    : link(i))).join('');

  const next = header
    .replace(/<div class="glc-header__right">[\s\S]*$/, () => `<nav class="lt-menu" aria-label="Main">${tabs}</nav>
    <div class="lt-tools">${langList(pathname)}${book}<button type="button" class="lt-menu__burger" id="glc-burger" aria-label="Menu" aria-expanded="false"><i></i></button></div>
  </div>
  <div class="lt-menu-list" id="glc-mobile-menu">${list}</div>
  <button type="button" class="glc-lang-toggle" hidden></button>
</header>`)
    .replace('<header class="glc-header">', () => `<header class="glc-header lt-head"><style>${MENU_CSS}</style>`)
    .replace('class="glc-header__row"', 'class="lt-head__row"')
    .replace('class="glc-logo"', 'class="glc-logo lt-head__logo"');

  const words = [BOOK, ...centreNavEN.flatMap((i) => [i, ...(i.children || [])])]
    .map(({ label }) => `\n    ${JSON.stringify(label)}: ${JSON.stringify(LABELS[label].zh)},`).join('');
  return html.replace(header, () => next).replace('var DICT = {', () => 'var DICT = {' + words);
}

// The bar, the tabs, the language list and the phone menu. Below 1024px the tabs move into the menu button; on phones "Book a visit"
// moves to the bar at the bottom of the screen (CentreContact.tsx).
export const MENU_CSS = `
.lt-head,.lt-head *{box-sizing:border-box}
.lt-head{position:sticky!important;top:0;z-index:60;font-family:"Hanken Grotesk",system-ui,-apple-system,"Segoe UI",sans-serif;background:rgba(255,255,255,.94)!important;border-bottom:1px solid rgba(14,90,114,.10)!important;box-shadow:0 1px 0 rgba(14,90,114,.03)!important;transition:background .2s,box-shadow .2s}
.lt-head__row{max-width:1240px;height:76px;margin:0 auto;padding:0 24px;display:flex;align-items:center;gap:18px;transition:height .2s,margin .2s}
.lt-head__logo{display:flex;align-items:center;gap:11px!important;flex:none;text-decoration:none}
.lt-head__logo svg{width:44px;height:44px;flex:none;transition:width .2s,height .2s}
.lt-head__logo>span{display:block;line-height:1}
.lt-head__logo>span>span:first-child{display:block;font-size:19px;font-weight:800;line-height:1.1;letter-spacing:-.02em;text-transform:uppercase;color:#1d7892;white-space:nowrap}
.lt-head__logo>span>span:last-child{display:block;margin-top:4px;font-size:10px;font-weight:600;line-height:1.2;letter-spacing:.28em;text-transform:uppercase;color:#647780;white-space:nowrap}
/* scrolled: slimmer, a little see-through, lifted. The margin keeps the page from jumping. */
.lt-scrolled .lt-head{background:rgba(255,255,255,.92)!important;-webkit-backdrop-filter:saturate(1.5) blur(14px);backdrop-filter:saturate(1.5) blur(14px);box-shadow:0 10px 30px -14px rgba(14,90,114,.45)!important;margin-bottom:16px}
.lt-scrolled .lt-head__row{height:60px}
.lt-scrolled .lt-head__logo svg{width:36px;height:36px}
.lt-menu{display:flex;align-items:center;gap:2px;margin-left:auto}
.lt-menu a{text-decoration:none}
.lt-menu__item{position:relative}
.lt-menu__item>a{position:relative;display:inline-flex;align-items:center;gap:5px;min-height:44px;padding:0 11px;border-radius:10px;font-size:16px;font-weight:600;color:#33424a;white-space:nowrap;transition:color .15s,background .15s}
.lt-menu__item>a:hover,.lt-menu__item:focus-within>a{color:#0e5a72;background:#eaf3f6}
.lt-menu__item>a.is-on{color:#0e5a72;font-weight:700}
.lt-menu__item>a.is-on::after{content:"";position:absolute;left:11px;right:11px;bottom:4px;height:3px;border-radius:3px;background:#f5b942}
.lt-menu__chev{width:14px;height:14px;flex:none;opacity:.7;transition:transform .2s}
.lt-menu__item:hover .lt-menu__chev,.lt-menu__item:focus-within .lt-menu__chev,.lt-head details[open]>summary .lt-menu__chev{transform:rotate(180deg)}
.lt-menu__drop,.lt-lang__list{position:absolute;top:100%;z-index:70;padding:8px;background:#fff;border:1px solid #dfecf0;border-radius:16px;box-shadow:0 24px 48px -20px rgba(14,90,114,.45)}
.lt-menu__drop{left:0;min-width:250px;opacity:0;visibility:hidden;transform:translateY(-4px);transition:opacity .15s,transform .15s,visibility .15s}
.lt-menu__item:hover .lt-menu__drop,.lt-menu__item:focus-within .lt-menu__drop{opacity:1;visibility:visible;transform:none}
.lt-menu__drop a{display:block;padding:10px 12px;border-radius:9px;font-size:15px;font-weight:500;line-height:1.35;color:#33424a;white-space:nowrap}
.lt-menu__drop a:hover,.lt-menu__drop a:focus-visible{background:#eaf3f6;color:#0e5a72}
.lt-menu__drop a[href="/our-services"],.lt-menu__drop a[href="/our-locations"]{margin-top:6px;border-top:1px solid #e4eaed;border-radius:0 0 9px 9px;font-weight:700;color:#0e5a72}
.lt-tools{display:flex;align-items:center;gap:10px;flex:none}
/* language: a quiet globe, so the gold button is the only strong one */
.lt-lang{position:relative}
.lt-lang summary{display:flex;align-items:center;gap:6px;min-height:44px;padding:0 10px;border-radius:999px;font-size:15px;font-weight:600;color:#33424a;cursor:pointer;list-style:none;white-space:nowrap}
.lt-lang summary::-webkit-details-marker{display:none}
.lt-lang summary:hover,.lt-lang[open] summary{background:#eaf3f6;color:#0e5a72}
.lt-lang__list{right:0;min-width:210px;margin-top:4px}
.lt-lang__list button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:46px;padding:0 12px;border:0;border-radius:9px;background:none;font:500 16px/1.3 inherit;font-family:inherit;color:#33424a;text-align:left;cursor:pointer}
.lt-lang__list button:hover{background:#eaf3f6}
.lt-lang [data-is]{display:none}
html:not(:lang(zh)):not(:lang(ms)) .lt-lang:not([data-cur]) [data-is="en"],html:lang(zh) .lt-lang:not([data-cur]) [data-is="zh"],html:lang(ms) .lt-lang:not([data-cur]) [data-is="ms"],.lt-lang[data-cur="en"] [data-is="en"],.lt-lang[data-cur="zh"] [data-is="zh"],.lt-lang[data-cur="ms"] [data-is="ms"]{display:inline}
html:not(:lang(zh)):not(:lang(ms)) .lt-lang:not([data-cur]) [data-lang="en"],html:lang(zh) .lt-lang:not([data-cur]) [data-lang="zh"],html:lang(ms) .lt-lang:not([data-cur]) [data-lang="ms"],.lt-lang[data-cur="en"] [data-lang="en"],.lt-lang[data-cur="zh"] [data-lang="zh"],.lt-lang[data-cur="ms"] [data-lang="ms"]{font-weight:700;color:#0e5a72;background:#eaf3f6}
html:not(:lang(zh)):not(:lang(ms)) .lt-lang:not([data-cur]) [data-lang="en"]::after,html:lang(zh) .lt-lang:not([data-cur]) [data-lang="zh"]::after,html:lang(ms) .lt-lang:not([data-cur]) [data-lang="ms"]::after,.lt-lang[data-cur="en"] [data-lang="en"]::after,.lt-lang[data-cur="zh"] [data-lang="zh"]::after,.lt-lang[data-cur="ms"] [data-lang="ms"]::after{content:"\\2713";color:#b97a0a}
.lt-menu__book{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:999px;background:linear-gradient(180deg,#f9c04a 0%,#f5b942 55%,#eaa728 100%);color:#173039!important;font-size:16px;font-weight:800;text-decoration:none;white-space:nowrap;box-shadow:0 6px 16px -6px rgba(234,167,40,.7),inset 0 1px 0 rgba(255,255,255,.45);transition:transform .15s}
.lt-menu__book:hover{transform:translateY(-1px)}
.lt-menu__burger{display:none;align-items:center;justify-content:center;width:46px;height:46px;margin-right:-8px;padding:0;border:0;border-radius:12px;background:none;cursor:pointer}
.lt-menu__burger i,.lt-menu__burger i::before,.lt-menu__burger i::after{content:"";display:block;width:22px;height:2.5px;border-radius:3px;background:#173039;transition:transform .2s,background .2s}
.lt-menu__burger i::before{transform:translateY(-7px)}
.lt-menu__burger i::after{transform:translateY(4.5px)}
.lt-menu__burger[aria-expanded="true"] i{background:transparent}
.lt-menu__burger[aria-expanded="true"] i::before{transform:translateY(2.5px) rotate(45deg)}
.lt-menu__burger[aria-expanded="true"] i::after{transform:rotate(-45deg)}
.lt-menu-list{display:none}
.lt-head details,.lt-foot details,.lt-head .lt-lang[open],.lt-head .lt-menu-list details[open],.lt-foot .lt-foot__links details[open]{margin:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;border-radius:0!important}
/* a CMS page's header sits inside the page's own box, which ends above the footer: fixed keeps it there to the end */
.glc-header.lt-head{position:fixed!important;left:0;right:0;margin:0!important}
:has(>.glc-header.lt-head){padding-top:77px}
.lt-head a:focus-visible,.lt-head summary:focus-visible,.lt-head button:focus-visible{outline:3px solid #f5b942;outline-offset:1px}
@media (max-width:1160px){.lt-head__row{gap:10px;padding:0 18px}.lt-menu__item>a{padding:0 8px;font-size:15px}.lt-menu__item>a.is-on::after{left:8px;right:8px}.lt-menu__book{padding:0 16px;font-size:15px}.lt-tools{gap:4px}}
@media (max-width:1023px){
 :has(>.glc-header.lt-head){padding-top:63px}
 .lt-menu{display:none}
 .lt-tools{margin-left:auto}
 .lt-menu__burger{display:flex}
 .lt-head__row{height:62px}
 .lt-scrolled .lt-head{margin-bottom:8px}.lt-scrolled .lt-head__row{height:54px}
 .lt-head__logo svg{width:38px;height:38px}
 .lt-scrolled .lt-head__logo svg{width:34px;height:34px}
 .lt-head__logo>span>span:first-child{font-size:16px}
 .lt-head__logo>span>span:last-child{font-size:8px;margin-top:3px}
 /* the open menu fills the screen under the header; the Call, WhatsApp and Book bar stays at the bottom, under the thumb */
 .lt-menu-list.is-open{display:block;position:absolute;left:0;right:0;top:100%;height:calc(100vh - 54px);height:calc(100dvh - 54px);overflow-y:auto;overscroll-behavior:contain;padding:8px 20px 110px;background:#fff}
 html:has(.lt-menu-list.is-open){overflow:hidden}
 .lt-menu-list>a,.lt-menu-list summary{display:flex;align-items:center;justify-content:space-between;min-height:56px;border-bottom:1px solid #e4eaed;font-size:18px;font-weight:700;color:#173039;text-decoration:none;cursor:pointer;list-style:none}
 .lt-menu-list summary::-webkit-details-marker{display:none}
 .lt-menu-list summary .lt-menu__chev{width:20px;height:20px;color:#2c88a2;opacity:1}
 .lt-menu-list details[open] summary{color:#0e5a72;border-bottom-color:#f5b942}
 .lt-menu-list details a{display:flex;align-items:center;min-height:48px;padding:0 0 0 14px;font-size:16px;font-weight:500;color:#33424a;text-decoration:none}
 .lt-menu-list details a+a{border-top:1px solid #f0f4f6}
}
/* small phones and large text: the name gives way first, so the menu button is never pushed off the screen */
@media (max-width:480px){
 .lt-head__row{gap:8px;padding:0 16px}
 .lt-head__logo{flex:0 1 auto;min-width:0}
 .lt-head__logo>span{min-width:0}
 .lt-head__logo>span>span:first-child{white-space:normal}
 .lt-menu__burger{flex:none}
}
@media (max-width:374px){
 .lt-head__row{gap:4px;padding:0 14px}
 .lt-head__logo{gap:8px!important}
 .lt-head__logo svg,.lt-scrolled .lt-head__logo svg{width:32px;height:32px}
 .lt-head__logo>span>span:first-child{font-size:14px}
 .lt-head__logo>span>span:last-child{font-size:7px}
 .lt-lang summary{padding:0 6px;gap:4px}
}
@media (max-width:768px){.lt-tools .lt-menu__book{display:none}.lt-head__row{padding:0 16px}.lt-tools{gap:0}.lt-lang .lt-menu__chev{display:none}}
`;
