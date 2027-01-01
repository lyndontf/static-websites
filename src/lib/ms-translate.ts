// Turns an English CMS page (after the site's own blocks are added, see CmsHtmlRenderer) into its Bahasa Malaysia version.
// Pure string work, so the server renders the BM text on the first paint (crawlable, no flash of English) and nothing here needs the DOM.
//
// What is swapped: text nodes and the alt / title / placeholder / aria-label attributes whose whole text is a key of
// src/data/ms/strings.ts (or matches one of its PATTERNS); the page's script texts that show words (the WhatsApp preview, bed counts,
// the distance button); the EN / 中文 button, which on a BM page becomes three links. Everything else is left alone.

import { COMMON, HOME, KLANG, PATTERNS } from '@/data/ms/strings';
import { KAJANG, PJ, PUCHONG, JB } from '@/data/ms/strings-centres';
import { LABELS } from '@/lib/nav';

/** The menu and footer words (src/lib/nav.ts), by their English text. */
const MENU_MS: Record<string, string> = Object.fromEntries(Object.entries(LABELS).filter(([, v]) => v.ms).map(([k, v]) => [k, v.ms as string]));
MENU_MS.Main = 'Utama';
MENU_MS['Language / 语言'] = 'Bahasa / Language';
import { MS_PAGE_SLUGS, fromMsPath, toMsPath } from '@/lib/ms-urls';

const PAGE_STRINGS: Record<string, Record<string, string>> = { home: HOME, 'nursing-home-in-klang': KLANG, 'nursing-home-kajang': KAJANG, 'nursing-home-in-petaling-jaya': PJ, 'nursing-home-in-puchong': PUCHONG, 'nursing-home-in-johor-bahru': JB };

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', middot: '·', copy: '©' };
export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e: string) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : all;
    }
    return ENTITIES[e.toLowerCase()] ?? all;
  });
}
const escapeText = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeAttr = (s: string) => escapeText(s).replace(/"/g, '&quot;');
/** The text of a node as a visitor reads it: entities decoded, runs of spaces made one, ends trimmed. */
export const nodeKey = (raw: string) => decodeEntities(raw).replace(/\s+/g, ' ').trim();

export function lookupMs(key: string, slug: string): string | undefined {
  // A page's own text first, then the wording shared by every page, then the home page's (its sections reappear on the centre pages).
  const own = PAGE_STRINGS[slug]?.[key] ?? COMMON[key] ?? HOME[key] ?? MENU_MS[key];
  if (own !== undefined) return own;
  for (const [re, fn] of PATTERNS) {
    const m = re.exec(key);
    if (m) return fn(m);
  }
  return undefined;
}

// ── words inside the page's own scripts ──
const WA_MESSAGES: Record<string, string[]> = {
  home: [
    'Hai, ini pasukan Genesis Life Care — pembantu kami akan membalas dahulu, kemudian seorang ahli pasukan akan menyusul.',
    'Adakah anda ingin menjadualkan lawatan tanpa komitmen?',
    'Tahukah anda doktor kami mengadakan konsultasi mingguan di setiap pusat?',
    'Yuran bermula RM2,500 sebulan — harga telus, tiada caj tersembunyi.',
    'Pusat Klang dan Kajang kami berdaftar dengan JKM dan kami ahli AGECOPE. Mahu tahu lebih lanjut?',
    'Kes mendesak selalunya boleh diterima masuk dalam tempoh 24–48 jam.',
  ],
  'nursing-home-in-klang': [
    'Hai, ini pasukan Genesis Life Care Centre Klang.',
    'Adakah anda ingin menjadualkan lawatan tanpa komitmen?',
    'Tahukah anda doktor kami mengadakan konsultasi mingguan di setiap pusat?',
    'Yuran bermula RM2,500 sebulan — harga telus, tiada caj tersembunyi.',
    'Pusat Klang kami berdaftar dengan JKM dan kami ahli AGECOPE. Mahu tahu lebih lanjut?',
    'Kes mendesak selalunya boleh diterima masuk dalam tempoh 24–48 jam.',
  ],
  'nursing-home-kajang': [
    'Hai, ini pasukan Genesis Life Care Centre Kajang.',
    'Adakah anda ingin menjadualkan lawatan tanpa komitmen?',
    'Tahukah anda doktor kami mengadakan konsultasi mingguan di setiap pusat?',
    'Yuran bermula RM2,500 sebulan — harga telus, tiada caj tersembunyi.',
    'Pusat Kajang kami berdaftar dengan JKM dan kami ahli AGECOPE. Mahu tahu lebih lanjut?',
    'Kes mendesak selalunya boleh diterima masuk dalam tempoh 24–48 jam.',
  ],
  'nursing-home-in-petaling-jaya': [
    'Hai, ini pasukan Genesis Life Care Centre Petaling Jaya.',
    'Adakah anda ingin menjadualkan lawatan tanpa komitmen?',
    'Tahukah anda doktor kami mengadakan konsultasi mingguan di setiap pusat?',
    'Yuran bermula RM2,500 sebulan — harga telus, tiada caj tersembunyi.',
    'Kami ahli AGECOPE; pusat Klang dan Kajang berdaftar dengan JKM, dan permohonan bagi pusat lain sedang diproses. Mahu tahu lebih lanjut?',
    'Kes mendesak selalunya boleh diterima masuk dalam tempoh 24–48 jam.',
  ],
  'nursing-home-in-puchong': [
    'Hai, ini pasukan Genesis Life Care Centre Puchong.',
    'Adakah anda ingin menjadualkan lawatan tanpa komitmen?',
    'Tahukah anda doktor kami mengadakan konsultasi mingguan di setiap pusat?',
    'Yuran bermula RM2,500 sebulan — harga telus, tiada caj tersembunyi.',
    'Kami ahli AGECOPE; pusat Klang dan Kajang berdaftar dengan JKM, dan permohonan bagi pusat lain sedang diproses. Mahu tahu lebih lanjut?',
    'Kes mendesak selalunya boleh diterima masuk dalam tempoh 24–48 jam.',
  ],
  'nursing-home-in-johor-bahru': [
    'Hai, ini pasukan Genesis Life Care Centre Johor Bahru.',
    'Adakah anda ingin menjadualkan lawatan tanpa komitmen?',
    'Tahukah anda doktor kami mengadakan konsultasi mingguan di setiap pusat?',
    'Yuran bermula RM2,500 sebulan — harga telus, tiada caj tersembunyi.',
    'Kami ahli AGECOPE; pusat Klang dan Kajang berdaftar dengan JKM, dan permohonan bagi pusat lain sedang diproses. Mahu tahu lebih lanjut?',
    'Kes mendesak selalunya boleh diterima masuk dalam tempoh 24–48 jam.',
  ],
};
const WA_NAME: Record<string, string> = { home: 'Pasukan Genesis Life Care', 'nursing-home-in-klang': 'Genesis Life Care Centre Klang', 'nursing-home-kajang': 'Genesis Life Care Centre Kajang', 'nursing-home-in-petaling-jaya': 'Genesis Life Care Centre Petaling Jaya', 'nursing-home-in-puchong': 'Genesis Life Care Centre Puchong', 'nursing-home-in-johor-bahru': 'Genesis Life Care Centre Johor Bahru' };

/** [English word as the script writes it, BM]. Applied to every script on the page; each is a whole quoted word or phrase. */
const SCRIPT_WORDS: [string, string][] = [
  ["'Hello, I have a question about Genesis Life Care.'", "'Helo, saya ada pertanyaan tentang Genesis Life Care.'"],
  ["'Type a message'", "'Taip mesej'"],
  ["'Fully booked'", "'Penuh'"],
  ["' beds available'", "' katil kosong'"],
  ["' bed'", "' katil'"],
  ["' beds'", "' katil'"],
  ["'Finding you…'", "'Mencari lokasi anda…'"],
  ["'Could not get your location'", "'Lokasi anda tidak dapat diperoleh'"],
  ["'Show distance'", "'Tunjuk jarak'"],
  ["' km away'", "' km dari anda'"],
  ["'Virtual tour — '", "'Lawatan maya — '"],
  ["'No assistance needed'", "'Tidak perlu bantuan'"],
  ["'Select meal type'", "'Pilih jenis hidangan'"],
  ["'Select option'", "'Pilih pilihan'"],
  ["'Select bed type'", "'Pilih jenis katil'"],
  ["'Select room type'", "'Pilih jenis bilik'"],
  ["'No wounds'", "'Tiada luka'"],
  ["'None'", "'Tiada'"],
  ["'Load More'", "'Muat Lagi'"],
  ["'Verified'", "'Disahkan'"],
  ["'Maid'", "'Pembantu rumah'"],
  ["'Caregiver'", "'Penjaga'"],
  ["' / session'", "' / sesi'"],
  ["'RM 0.00'", "'RM 0.00'"],
];

/** Longer pieces of script code whose English is built from parts (plurals and the like). Applied before SCRIPT_WORDS. */
const SCRIPT_SNIPPETS: [string, string][] = [
  ["n + ' bed' + (n !== 1 ? 's' : '') + ' available'", "n + ' katil kosong'"],
  ["function cardWord(w){ return cardIsZh() ? (CARD_ZH[w] || w) : w; }",
    "var CARD_MS = {Single:'Bujang',Married:'Berkahwin',Divorced:'Bercerai',Widowed:'Balu',English:'Inggeris',Malay:'Melayu',Indonesian:'Indonesia',Chinese:'Cina',Cantonese:'Kantonis',Arabic:'Arab',Filipino:'Filipina'}; function cardWord(w){ if (document.documentElement.lang === 'ms') return CARD_MS[w] || w; return cardIsZh() ? (CARD_ZH[w] || w) : w; }"],
  ["'Age: '", "'Umur: '"],
  ["'Marital status: '", "'Taraf perkahwinan: '"],
  ["'Not specified'", "'Tidak dinyatakan'"],
  ["'Languages: '", "'Bahasa: '"],
  ["c.years_experience + ' years experience'", "c.years_experience + ' tahun pengalaman'"],
  ["(cardIsZh() ? '月' : 'month')", "(cardIsZh() ? '月' : 'bulan')"],
  ["(cardIsZh() ? '小时' : 'hour')", "(cardIsZh() ? '小时' : 'jam')"],
  ["shownTotal + ' registered caregiver' + (shownTotal !== 1 ? 's' : '') + ' and maid' + (shownTotal !== 1 ? 's' : '') + ' currently available — from the caregiversmalaysia.com directory.'",
    "shownTotal + ' penjaga berdaftar dan pembantu rumah tersedia sekarang — daripada direktori caregiversmalaysia.com.'"],
  ["(zh ? '/月' : '/mo')", "(zh ? '/月' : '/bulan')"],
  ["exp + ' experience'", "exp.replace(/ years?$/, ' tahun').replace(/ months?$/, ' bulan') + ' pengalaman'"],
  ["titleCase(c.name) || 'Candidate'", "titleCase(c.name) || 'Calon'"],
  ["'No candidates currently published — check back soon or submit your requirements below.'", "'Tiada calon diterbitkan buat masa ini — sila semak semula nanti atau hantar keperluan anda di bawah.'"],
];
const HELPER_INTRO = /helperShown \+ ' trained ' \+ \(nationalities\.length \? nationalities\.join\(' & '\) \+ ' ' : ''\) \+\s*'helper' \+ \(helperShown !== 1 \? 's' : ''\) \+ ' currently available' \+\s*' — sourced & trained by Agensi Pekerjaan Genesis Life Care\.'/;

function patchScript(script: string, slug: string): string {
  // The page's own EN / 中文 button script: BM pages have links instead (see switchHtml), and its saved choice must never set the language.
  if (/var DICT = \{/.test(script) && /glc-lang-toggle/.test(script)) return '<script>/* language links: see ms-translate.ts */</script>';
  let out = script;
  // The WhatsApp preview card follows <html lang>: add a BM set and make "ms" count as a language.
  if (out.includes('var WA_MESSAGES = {')) {
    const msgs = JSON.stringify(WA_MESSAGES[slug] ?? WA_MESSAGES.home);
    out = out.replace('var WA_MESSAGES = {', `var WA_MESSAGES = { ms: ${msgs},`);
    out = out.replace('var WA_NAME = {', `var WA_NAME = { ms: ${JSON.stringify(WA_NAME[slug] ?? WA_NAME.home)},`);
    out = out.replace('var WA_STATUS = {', "var WA_STATUS = { ms: 'dalam talian',");
    out = out.replace("return document.documentElement.lang === 'zh-Hans' ? 'zh' : 'en';", "return document.documentElement.lang === 'zh-Hans' ? 'zh' : document.documentElement.lang === 'ms' ? 'ms' : 'en';");
    out = out.replace("waInput.placeholder = lang === 'zh' ? '输入信息' : 'Type a message'", "waInput.placeholder = lang === 'zh' ? '输入信息' : lang === 'ms' ? 'Taip mesej' : 'Type a message'");
  }
  for (const [en, ms] of SCRIPT_SNIPPETS) if (out.includes(en)) out = out.split(en).join(ms);
  out = out.replace(HELPER_INTRO, "helperShown + ' pembantu rumah terlatih' + (nationalities.length ? ' (' + nationalities.join(' & ') + ')' : '') + ' tersedia sekarang — dicari dan dilatih oleh Agensi Pekerjaan Genesis Life Care.'");
  for (const [en, ms] of SCRIPT_WORDS) if (out.includes(en)) out = out.split(en).join(ms);
  return out;
}

// ── the language links ──
const GLOBE =
  '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
const SWITCH_CSS =
  '<style>.glc-lang3{display:inline-flex;align-items:center;gap:4px;margin-left:8px}.glc-lang3 a,.glc-lang3 b{display:inline-block;padding:6px 11px;border-radius:999px;font:700 13px/1 var(--glc-font,sans-serif);text-decoration:none;border:1px solid var(--glc-accent,#2c88a2);color:var(--glc-accent,#2c88a2)}.glc-lang3 b{background:var(--glc-accent,#2c88a2);color:#fff}.glc-mobile-menu .glc-lang3{margin:10px 4px 0}</style>';

/** EN, 中文 and BM as three links (BM is the current one). 中文 opens the English address in Chinese: the page's own button saves that choice. */
function switchHtml(enPath: string): string {
  return `<span class="glc-lang3" role="group" aria-label="Bahasa">${GLOBE}<a href="${enPath}" hreflang="en" lang="en" data-set-lang="en">EN</a><a href="${enPath}" hreflang="zh-Hans" lang="zh-Hans" data-set-lang="zh">中文</a><b aria-current="true" lang="ms">BM</b></span>`;
}
const SWITCH_SCRIPT =
  "<script>document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-set-lang]');if(!a)return;try{localStorage.setItem('glc-lang',a.getAttribute('data-set-lang'))}catch(x){}},true);</script>";

/** On an English page: the BM link next to the page's own EN / 中文 button. msHref is null when the page has no BM version (or the BM pages are off). */
export function addMsSwitch(html: string, msHref: string | null): string {
  if (!msHref) return html;
  const link = `<a class="glc-nav__lang glc-ms-link" href="${msHref}" hreflang="ms" lang="ms" style="display:inline-flex;align-items:center;gap:6px;text-decoration:none">${GLOBE}<span>BM</span></a>`;
  const mobile = `<a class="glc-ms-link" href="${msHref}" hreflang="ms" lang="ms" style="display:inline-flex;align-items:center;gap:6px;border:1px solid var(--glc-accent);border-radius:999px;padding:8px 16px;margin:10px 4px 0 0;font-weight:700;font-size:14px;color:var(--glc-accent);text-decoration:none">${GLOBE}<span>BM</span></a>`;
  return html
    .replace(/(<button type="button" class="glc-nav__lang glc-lang-toggle">[\s\S]*?<\/button>)/, `$1${link}`)
    .replace(/(<button type="button" class="glc-lang-toggle" style="[^"]*">[\s\S]*?<\/button>)/, `$1${mobile}`);
}

/** Internal links to a page that has a BM version go to it; every other link stays where it is. */
function relink(href: string): string {
  const m = /^(\/[^?#]*)([?#].*)?$/.exec(href);
  if (!m || href.startsWith('//')) return href;
  const path = m[1].replace(/\/+$/, '') || '/';
  const slug = path === '/' ? 'home' : path.slice(1);
  return MS_PAGE_SLUGS.includes(slug) ? toMsPath(path) + (m[2] || '') : href;
}

const TOKEN = /(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<svg\b[\s\S]*?<\/svg>|<!--[\s\S]*?-->|<[a-zA-Z/!][^>]*>)|([^<]+)/gi;
const ATTR = /\b(alt|title|placeholder|aria-label|href)=("([^"]*)"|'([^']*)')/gi;

/** The BM version of a page's HTML. slug is the CMS slug ("home", "nursing-home-in-klang"); enPath its English address. */
export function translateToMs(html: string, slug: string, enPath: string): string {
  const out = html.replace(TOKEN, (all, tag: string | undefined, text: string | undefined) => {
    if (text !== undefined) {
      const key = nodeKey(text);
      if (!key) return all;
      const ms = lookupMs(key, slug);
      if (ms === undefined) return all;
      const lead = /^\s*/.exec(text)![0];
      const trail = /\s*$/.exec(text)![0];
      return lead + escapeText(ms) + trail;
    }
    const t = tag!;
    if (/^<script\b/i.test(t)) {
      if (/type=["']application\/ld\+json["']/i.test(t.slice(0, t.indexOf('>') + 1))) return t;
      const open = t.slice(0, t.indexOf('>') + 1);
      const body = t.slice(open.length, t.lastIndexOf('</script>'));
      const patched = patchScript(body, slug);
      return patched.startsWith('<script>') ? patched : `${open}${patched}</script>`;
    }
    if (/^<(style|svg|!--)/i.test(t) || t.startsWith('</')) return t;
    return t.replace(ATTR, (a, name: string, quoted: string, dq: string | undefined, sq: string | undefined) => {
      const raw = dq ?? sq ?? '';
      if (name.toLowerCase() === 'href') {
        const next = relink(raw);
        return next === raw ? a : `href="${next}"`;
      }
      const ms = lookupMs(nodeKey(raw), slug);
      return ms === undefined ? a : `${name}="${escapeAttr(ms)}"`;
    });
  });
  // The page's EN / 中文 buttons become links, and the saved-choice script goes with them.
  const links = switchHtml(enPath);
  return (
    SWITCH_CSS +
    SWITCH_SCRIPT +
    out
      .replace(/<button type="button" class="glc-nav__lang glc-lang-toggle">[\s\S]*?<\/button>/, links)
      .replace(/<button type="button" class="glc-lang-toggle" style="[^"]*">[\s\S]*?<\/button>/, links)
  );
}

/** Every English text on a page that has no BM entry: what scripts/check-ms-coverage.mjs reports. */
export function untranslatedTexts(html: string, slug: string): string[] {
  const seen = new Set<string>();
  html.replace(TOKEN, (all, tag: string | undefined, text: string | undefined) => {
    if (text !== undefined) {
      const key = nodeKey(text);
      if (key && /[A-Za-z]{3,}/.test(key) && lookupMs(key, slug) === undefined) seen.add(key);
    } else if (tag && !/^<(script|style|svg|!--)/i.test(tag) && !tag.startsWith('</')) {
      tag.replace(ATTR, (a, name: string, q: string, dq: string | undefined, sq: string | undefined) => {
        const key = nodeKey(dq ?? sq ?? '');
        if (name.toLowerCase() !== 'href' && key && /[A-Za-z]{3,}/.test(key) && lookupMs(key, slug) === undefined) seen.add(key);
        return a;
      });
    }
    return all;
  });
  return Array.from(seen);
}

export { fromMsPath };
