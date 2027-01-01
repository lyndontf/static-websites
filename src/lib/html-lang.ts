// The sites in HTML_LANG_SITES (strokerehab.my, dementia.my) each have ONE self-contained English HTML page in the CMS (cms_pages, slug
// "home"). Their Bahasa Malaysia (/ms) and Chinese (/zh) pages are that same row, its text swapped on the server for the wording in
// src/data/html-lang/<site>.<lang>.json (see src/lib/html-i18n.ts). So a design or layout edit in the CMS reaches all three languages
// at once; a sentence that was edited or added shows in English on /ms and /zh until it has an entry (node scripts/check-html-lang.mts
// lists them). No imports on purpose: middleware.ts (edge) loads this file.

export const HTML_LANG_SITES: readonly string[] = ['stroke', 'dementia'];
export type HtmlLang = 'ms' | 'zh';

export const isHtmlLangSite = (site: string) => HTML_LANG_SITES.includes(site);

/** "/ms" or "/zh" (a trailing slash is allowed) -> the language, else null. Only the home page exists in each language. */
export function htmlLangOfPath(path: string): HtmlLang | null {
  const p = path.replace(/\/+$/, '');
  return p === '/ms' ? 'ms' : p === '/zh' ? 'zh' : null;
}
