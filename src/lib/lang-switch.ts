// Changing the language on the centre site, from the header's language list. Lands on the same page in the other language:
// its own address where it has one (/zh/<slug>), else the same address in the other language.
import { ZH_TWIN_SLUGS } from '@/lib/zh-twins';

export type SiteLang = 'en' | 'zh';
/** The languages offered. Malay is added here when its pages are live. */
export const LANGS: { code: SiteLang; name: string; short: string; tag: string }[] = [
  { code: 'en', name: 'English', short: 'EN', tag: 'en' },
  { code: 'zh', name: '中文', short: '中文', tag: 'zh-Hans' },
];

/** Where the page lives in the other language, or null when it changes in place. */
export function langAddress(path: string, to: SiteLang): string | null {
  const isZh = path.startsWith('/zh/');
  if (to === 'en') return isZh ? path.slice(3) : null;
  return !isZh && (ZH_TWIN_SLUGS as readonly string[]).includes(path.replace(/^\/+|\/+$/g, '')) ? `/zh${path}` : null;
}

export function switchLang(to: SiteLang): void {
  try { localStorage.setItem('glc-lang', to); } catch { /* the page still changes */ }
  const address = langAddress(window.location.pathname, to);
  if (address) { window.location.assign(address + window.location.search + window.location.hash); return; }
  // A CMS page changes its own words when its (hidden) language button is pressed; the shared parts listen for the event.
  const button = document.querySelector<HTMLElement>('.cms-html-page .glc-lang-toggle');
  if (button && document.documentElement.lang.startsWith('zh') !== (to === 'zh')) button.click();
  window.dispatchEvent(new CustomEvent('glc-lang-change', { detail: to }));
}
