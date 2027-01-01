// Bahasa Malaysia addresses (/ms, /ms/<slug>) of maidsinmalaysia.com. No imports on purpose: middleware.ts (edge) and client
// components load this file on their own.
//
// A Malay page is the English CMS page with its text swapped for the wording in src/data/maids-ms/units.json (src/lib/maids-ms.ts),
// so an edit to the English page (the design thread edits these pages) reaches the Malay page too. A sentence that has no Malay
// wording yet shows in English, and scripts/check-maids-ms.mts lists it. Only the pages below have a /ms address; another /ms/<x>
// goes to the English page. Remove a slug here and its /ms address goes back to English (redirect) at once.
//
// Travel of a request: middleware.ts rewrites /ms/<slug> to /sites/maids.ms/ms/<slug>; the ".ms" on the site param lets the root
// layout write <html lang="ms"> and the Malay header and footer (same idea as /zh).

/** CMS slugs that have a Malay page ("home" is /ms). */
export const MAIDS_MS_SLUGS: readonly string[] = ["home", "hire-a-maid", "rules-and-fees", "contact", "licence", "replacement-guarantee", "transfer-a-maid", "elderly-caregiver", "official-links", "guides/how-to-hire-a-maid-malaysia", "guides/does-my-family-qualify-to-hire-a-maid", "guides/maid-faq", "guides/vdr-fomema-special-pass-explained", "guides/which-countries-can-maids-come-from-malaysia", "guides/when-is-maid-salary-due", "guides/maid-age-limit-malaysia", "guides/can-i-hire-more-than-one-maid", "guides/can-a-bankrupt-hire-a-maid", "guides/can-muslim-family-hire-non-muslim-maid", "faq/process", "faq/eligibility-and-rules", "faq/scams-and-pitfalls"];

export const hasMaidsMs = (slug: string) => MAIDS_MS_SLUGS.includes(slug);

const slugOf = (path: string) => {
  const p = path.replace(/^\/+|\/+$/g, '');
  return p === '' ? 'home' : p;
};

const toMs = (path: string) => (path === '/' || path === '' ? '/ms' : `/ms${path}`);

/** The Malay address of an internal link when that page has Malay text; otherwise the link unchanged (#fragment and ?query kept). */
export function localizeMsHref(href: string): string {
  const m = /^(\/[^?#]*)([?#].*)?$/.exec(href);
  if (!m || href.startsWith('//') || m[1] === '/ms' || m[1].startsWith('/ms/') || m[1] === '/zh' || m[1].startsWith('/zh/')) return href;
  const path = m[1].replace(/\/+$/, '') || '/';
  return hasMaidsMs(slugOf(path)) ? toMs(path) + (m[2] || '') : href;
}

/** Page content with its internal links pointed at the Malay pages that exist: every href="/..." and every `url` / `href` site path. */
export function localizeMsBlockLinks<T>(value: T): T {
  const walk = (v: any, key?: string): any => {
    if (typeof v === 'string') {
      if ((key === 'url' || key === 'href') && v.startsWith('/')) return localizeMsHref(v);
      return v.replace(/href=(["'])(\/[^"']*)\1/g, (_all, q: string, h: string) => `href=${q}${localizeMsHref(h)}${q}`);
    }
    if (Array.isArray(v)) return v.map((x) => walk(x));
    if (v && typeof v === 'object') {
      const out: Record<string, any> = {};
      for (const [k, x] of Object.entries(v)) out[k] = walk(x, k);
      return out;
    }
    return v;
  };
  return walk(value);
}
