// Google's own "G" (the official file, unchanged) beside every Google review and rating (LT, 31 Dec 2026).
// Only where the words themselves say Google: a review from anywhere else never gets it.
export const GOOGLE_G = '/images/google-g.png';
export const googleLogoHtml = `<img class="lt-g" src="${GOOGLE_G}" alt="" width="18" height="18">`;

const LABEL = /^(?:Google (?:rating|Rating|Review)s?\b|Google\s?评[分价]|(?:Total|Verified) Google Reviews$|[\d.]+ from \d+ Google reviews$|Words from Google reviews)/;
const SECOND = / · (?=Google (?:rating|Review))/;

/** Puts the logo in front of each short label in a CMS page. Sentences, legal text, scripts and styles are left alone. */
export function addGoogleLogos(html: string): string {
  if (!html.includes('Google')) return html;
  const halves: [string, string][] = [];
  const out = html
    .split(/(<(script|style|option|title)\b[\s\S]*?<\/\2>)/)
    // split() also returns the tag name captured inside the pattern: drop it
    .filter((_, i) => i % 3 !== 2)
    .map((part) => /^<(script|style|option|title)\b/.test(part) ? part : part.replace(/>([^<>]*Google[^<>]*)</g, (whole, raw: string) => {
      const label = raw.trim();
      if (label.length > 70) return whole;
      if (LABEL.test(label)) return `>${raw.replace(label, () => googleLogoHtml + label)}<`;
      const at = label.search(SECOND);
      if (at < 0) return whole;
      const [first, second] = [label.slice(0, at), label.slice(at + 3)];
      // The page's Chinese dictionary is keyed by the whole text, so each half gets its own entry.
      const zh = html.match(new RegExp(`['"]${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}['"]:\\s*['"]([^'"]+)['"]`))?.[1];
      const cut = zh ? zh.indexOf(' · ') : -1;
      if (zh && cut > 0) halves.push([first, zh.slice(0, cut)], [second, zh.slice(cut + 3)]);
      return `>${raw.replace(label, () => `<b class="lt-g-pair"><b class="lt-g-pair">${first}</b> · <b class="lt-g-pair lt-g-whole">${googleLogoHtml}<b class="lt-g-pair">${second}</b></b></b>`)}<`;
    }))
    .join('');
  if (out.includes('Google Review')) halves.push(['Google Review', 'Google 评价']);
  const dict = halves.map(([en, zh]) => `\n    ${JSON.stringify(en)}: ${JSON.stringify(zh)},`).join('');
  return dict ? out.replace('var DICT = {', () => 'var DICT = {' + dict) : out;
}
