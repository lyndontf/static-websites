// Changing the language on the centre site, from the header's language list. Lands on the same page in the other language:
// its own address where it has one (/zh/<slug>), else the same address in the other language.
import { ZH_TWIN_SLUGS } from '@/lib/zh-twins';
import { fromMsPath, isMsPath, msAddressOf } from '@/lib/ms-urls';

export type SiteLang = 'en' | 'zh' | 'ms';
/** The languages the site has. Use langsFor(path) for the list a page offers. */
export const LANGS: { code: SiteLang; name: string; short: string; tag: string }[] = [
  { code: 'en', name: 'English', short: 'EN', tag: 'en' },
  { code: 'zh', name: '中文', short: '中文', tag: 'zh-Hans' },
  { code: 'ms', name: 'Bahasa Malaysia', short: 'BM', tag: 'ms' },
];

/** The languages a page offers: Malay only where the page has a Bahasa Malaysia version (or is one). */
export function langsFor(path: string) {
  const plain = path.replace(/^\/zh(?=\/|$)/, '') || '/';
  const hasMs = isMsPath(path) || msAddressOf(plain) !== null;
  return LANGS.filter((l) => l.code !== 'ms' || hasMs);
}

/** Where the page lives in the other language, or null when it changes in place. */
export function langAddress(path: string, to: SiteLang): string | null {
  // A Bahasa Malaysia page: English and Chinese are the English page (Chinese is that page's own toggle, set by switchLang).
  if (isMsPath(path)) return to === 'ms' ? null : fromMsPath(path);
  if (to === 'ms') return msAddressOf(path.replace(/^\/zh(?=\/|$)/, '') || '/');
  const isZh = path.startsWith('/zh/');
  if (to === 'en') return isZh ? path.slice(3) : null;
  return !isZh && (ZH_TWIN_SLUGS as readonly string[]).includes(path.replace(/^\/+|\/+$/g, '')) ? `/zh${path}` : null;
}

export function switchLang(to: SiteLang): void {
  try { localStorage.setItem('glc-lang', to); } catch { /* the page still changes */ }
  const address = langAddress(window.location.pathname, to);
  if (to === 'ms' && !address) return;
  if (address) { window.location.assign(address + window.location.search + window.location.hash); return; }
  // A CMS page changes its own words when its (hidden) language button is pressed; the shared parts listen for the event.
  const button = document.querySelector<HTMLElement>('.cms-html-page .glc-lang-toggle');
  if (button && document.documentElement.lang.startsWith('zh') !== (to === 'zh')) button.click();
  window.dispatchEvent(new CustomEvent('glc-lang-change', { detail: to }));
}
