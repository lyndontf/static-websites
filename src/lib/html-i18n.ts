// Swaps the text of a one-block CMS HTML page for its Bahasa Malaysia / Chinese wording (src/lib/html-lang.ts says which sites and why).
// Pure string work on the server, so the first paint and search engines already read the other language. Nothing here needs the DOM.
//
// A "unit" is an element that has text of its own (a heading, a paragraph, a list item, a link, a button, a table cell ...). Its inner
// HTML is the key: text as a visitor reads it (entities decoded, spaces collapsed), inline tags without attributes kept as they are
// (<strong>, </a>, <br/>), and every tag that has attributes, or an <svg>, replaced by [1], [2] ... in order of appearance. The
// translation is written with the same [n] marks, so a link keeps its address and the words can change order around it.
// Also swapped: the alt / title / aria-label / placeholder attributes, the words of the page's JSON-LD, and a few exact strings
// (the prefilled WhatsApp message).

export type HtmlLangDict = {
  title: string;
  description: string;
  /** unit key (English) -> translation */
  units: Record<string, string>;
  /** plain English sentence in the page's JSON-LD -> translation */
  ld: Record<string, string>;
  /** exact strings to replace in the finished page: [from, to] */
  replace: [string, string][];
};

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', hellip: '…', mdash: '—', ndash: '–', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', middot: '·', copy: '©', times: '×', rarr: '→' };
export function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (all, e: string) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : all;
    }
    return ENTITIES[e.toLowerCase()] ?? all;
  });
}
const escText = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s: string) => escText(s).replace(/"/g, '&quot;');
const norm = (s: string) => s.replace(/\s+/g, ' ').trim();

// ── a small HTML tree that keeps every source character, so an untouched page comes back byte for byte ──
type El = { name: string; open: string; close: string; kids: Node[] };
type Node = El | string | { raw: string };
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const ATTRS = '(?:\\s+[^\\s"\'>/=]+(?:\\s*=\\s*(?:"[^"]*"|\'[^\']*\'|[^\\s"\'>]+))?)*';
const TOKEN = new RegExp(`<!--[\\s\\S]*?-->|<(script|style|svg|textarea)\\b[\\s\\S]*?<\\/\\1\\s*>|<\\/?[a-zA-Z][a-zA-Z0-9-]*${ATTRS}\\s*\\/?>|[^<]+|<`, 'gi');
const isRaw = (n: Node): n is { raw: string } => typeof n === 'object' && 'raw' in n;

function parse(html: string): El {
  const root: El = { name: '', open: '', close: '', kids: [] };
  const stack: El[] = [root];
  const top = () => stack[stack.length - 1];
  for (const m of Array.from(html.matchAll(TOKEN))) {
    const t = m[0];
    if (t.startsWith('<!--') || /^<(script|style|svg|textarea)\b/i.test(t)) { top().kids.push({ raw: t }); continue; }
    if (t[0] !== '<' || t === '<') { top().kids.push(t); continue; }
    const closing = t[1] === '/';
    const name = /^<\/?([a-zA-Z][a-zA-Z0-9-]*)/.exec(t)![1].toLowerCase();
    if (closing) {
      let i = stack.length - 1;
      while (i > 0 && stack[i].name !== name) i--;
      if (i > 0) { stack[i].close = t; stack.length = i; } else top().kids.push({ raw: t });
      continue;
    }
    const el: El = { name, open: t, close: '', kids: [] };
    top().kids.push(el);
    if (!VOID.has(name) && !t.endsWith('/>')) stack.push(el);
  }
  return root;
}
const serialize = (n: Node): string => (typeof n === 'string' ? n : isRaw(n) ? n.raw : n.open + n.kids.map(serialize).join('') + n.close);

// ── units and their keys ──
const textOf = (s: string) => norm(decodeEntities(s));
const hasOwnText = (el: El) => el.kids.some((k) => typeof k === 'string' && textOf(k) !== '');
const bareTag = /^<\/?[a-zA-Z][a-zA-Z0-9-]*\s*\/?>$/;

/** The key of a unit: its inner HTML with attributed tags and svgs as [n]; tokens are those tags, as written in the page. */
function unitKey(el: El): { key: string; tokens: string[] } {
  const tokens: string[] = [];
  const tok = (raw: string) => { tokens.push(raw); return `[${tokens.length}]`; };
  const tag = (open: string, name: string) => (bareTag.test(open) ? (VOID.has(name) ? `<${name}/>` : `<${name}>`) : tok(open));
  const walk = (n: Node): string => {
    if (typeof n === 'string') return escText(decodeEntities(n));
    if (isRaw(n)) return /^<svg\b/i.test(n.raw) ? tok(n.raw) : '';
    return tag(n.open, n.name) + n.kids.map(walk).join('') + (n.close ? `</${n.name}>` : '');
  };
  return { key: norm(el.kids.map(walk).join('')), tokens };
}

function translateAttrs(open: string, dict: Record<string, string>, missed?: Set<string>): string {
  return open.replace(/(\s)(alt|title|aria-label|placeholder)=("([^"]*)"|'([^']*)')/gi, (all, sp: string, name: string, _q: string, dq?: string, sq?: string) => {
    const v = norm(decodeEntities(dq ?? sq ?? ''));
    if (!v) return all;
    const t = dict[v];
    if (t === undefined) { if (/[A-Za-z]{3}/.test(v)) missed?.add(`attr: ${v}`); return all; }
    return `${sp}${name}="${escAttr(t)}"`;
  });
}

function unitsWalk(el: El, visit: (u: El) => void, attr: (e: El) => void) {
  for (const k of el.kids) {
    if (typeof k === 'string' || isRaw(k)) continue;
    attr(k);
    if (hasOwnText(k)) visit(k);
    else unitsWalk(k, visit, attr);
  }
}

function translateLd(html: string, ld: Record<string, string>): string {
  return html.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all, a: string, body: string, c: string) => {
    let data: unknown;
    try { data = JSON.parse(body); } catch { return all; }
    const walk = (o: unknown): void => {
      if (Array.isArray(o)) o.forEach(walk);
      else if (o && typeof o === 'object') {
        for (const [k, v] of Object.entries(o as Record<string, unknown>)) {
          if ((k === 'name' || k === 'text') && typeof v === 'string') {
            const t = ld[norm(v)];
            if (t !== undefined) (o as Record<string, unknown>)[k] = t;
          } else walk(v);
        }
      }
    };
    walk(data);
    return a + JSON.stringify(data) + c;
  });
}

/** The page in the dictionary's language. Anything the dictionary does not know stays as it is. */
export function translateHtml(html: string, dict: HtmlLangDict, missed?: Set<string>): string {
  const root = parse(html);
  const out: string[] = [];
  const tr = (el: El) => {
    const { key, tokens } = unitKey(el);
    const t = dict.units[key];
    if (t === undefined) {
      if (/[A-Za-z]{3}/.test(key.replace(/<[^>]+>|\[\d+\]/g, ''))) missed?.add(key);
      return;
    }
    const inner = t.replace(/\[(\d+)\]/g, (all, n: string) => tokens[Number(n) - 1] ?? all);
    el.kids = [{ raw: inner }];
  };
  const at = (e: El) => { e.open = translateAttrs(e.open, dict.units, missed); };
  unitsWalk(root, tr, at);
  let s = root.kids.map(serialize).join('');
  s = translateLd(s, dict.ld);
  for (const [from, to] of dict.replace) s = s.split(from).join(to);
  return s;
}

/** The English texts on a page that the dictionary has no entry for. */
export function untranslated(html: string, dict: HtmlLangDict): string[] {
  const missed = new Set<string>();
  translateHtml(html, dict, missed);
  return Array.from(missed);
}

// ── the language links (EN · BM · 中文) in the page's own header ──
type SwitchCfg = { anchor: string; pfx: string; ink: string; acc: string; soft: string; deep: string };
const SWITCH: Record<string, SwitchCfg> = {
  stroke: { anchor: '<div class="sr-nav__cta">', pfx: 'sr', ink: 'var(--sr-ink)', acc: 'var(--sr-teal)', soft: 'var(--sr-teal-soft)', deep: 'var(--sr-teal-deep)' },
  dementia: { anchor: '<div class="dm-nav__cta">', pfx: 'dm', ink: 'var(--dm-ink)', acc: 'var(--dm-teal)', soft: 'var(--dm-teal-soft)', deep: 'var(--dm-teal-deep)' },
};
const NAMES = { en: ['EN', 'English', 'en', '/'], ms: ['BM', 'Bahasa Malaysia', 'ms', '/ms'], zh: ['中文', '中文', 'zh-Hans', '/zh'] } as const;

/** Adds the language links before the header's call-to-action. cur is the language of the page being shown. */
export function addLangSwitch(html: string, site: string, cur: 'en' | 'ms' | 'zh'): string {
  const c = SWITCH[site];
  if (!c || !html.includes(c.anchor) || html.includes(`class="${c.pfx}-lang"`)) return html;
  const p = c.pfx;
  const items = (['en', 'ms', 'zh'] as const).map((code) => {
    const [short, name, tag, href] = NAMES[code];
    return code === cur ? `<span aria-current="true" lang="${tag}">${short}</span>` : `<a href="${href}" hreflang="${tag}" lang="${tag}" title="${name}">${short}</a>`;
  });
  const block = `<div class="${p}-lang" role="group" aria-label="Language / Bahasa / 语言">${items.join('')}</div>`;
  const css =
    `\n/* Language links (EN · BM · 中文) */\n.${p}-lang{display:flex;align-items:center;gap:2px;font-size:.8125rem;font-weight:700;line-height:1;flex:none;white-space:nowrap}\n` +
    `.${p}-lang a,.${p}-lang span{padding:7px 9px;border-radius:999px;color:${c.ink};text-decoration:none;min-height:32px;display:inline-flex;align-items:center}\n` +
    `.${p}-lang a:hover{color:${c.acc}}\n.${p}-lang [aria-current]{background:${c.soft};color:${c.deep}}\n` +
    `@media (max-width:1240px){.${p}-nav__links{gap:14px}.${p}-nav__links a{font-size:.8125rem}}\n` +
    `@media (max-width:400px){.${p}-lang a,.${p}-lang span{padding:7px 5px}}\n` +
    `@media (max-width:350px){.${p}-logo__name{font-size:1.05rem!important}.${p}-logo__mark{width:28px!important}.${p}-nav__cta{gap:4px!important}}\n`;
  const i = html.indexOf('</style>');
  const withBlock = html.replace(c.anchor, c.anchor + block);
  return i < 0 ? withBlock : withBlock.replace('</style>', `${css}</style>`);
}

// ── CMS blocks (heading / paragraph / list / html, and the blocks a site builds from them): maidsinmalaysia.com's Malay pages ──
type CmsBlock = { type: string; content?: string; items?: string[]; [k: string]: any };

function fragmentOf(s: string, dict: HtmlLangDict, missed?: Set<string>): string {
  if (!/[A-Za-z]{2}/.test(s)) return s;
  const out = translateHtml(`<div>${s}</div>`, dict, missed);
  return out.startsWith('<div>') && out.endsWith('</div>') ? out.slice(5, -6) : s;
}

// Fields of a block built by the site that carry no wording (addresses, codes, pictures, data rows).
const NO_WORDS = new Set(['type', 'key', 'code', 'href', 'url', 'src', 'photo', 'id', 'anchor', 'variant', 'level', 'ordered', 'phone', 'helpers']);

function deepTranslate(v: any, dict: HtmlLangDict, missed?: Set<string>): any {
  if (typeof v === 'string') return /^(https?:|\/|#|mailto:|tel:)/.test(v) ? v : fragmentOf(v, dict, missed);
  if (Array.isArray(v)) return v.map((x) => deepTranslate(x, dict, missed));
  if (v && typeof v === 'object') {
    const out: Record<string, any> = {};
    for (const [k, x] of Object.entries(v)) out[k] = NO_WORDS.has(k) ? x : deepTranslate(x, dict, missed);
    return out;
  }
  return v;
}

/** CMS blocks in the dictionary's language. Text the dictionary does not know stays as it is (and is added to `missed`). */
export function translateBlocks<T extends CmsBlock>(blocks: T[], dict: HtmlLangDict, missed?: Set<string>): T[] {
  return blocks.map((b) => {
    if (b.type === 'heading' || b.type === 'paragraph' || b.type === 'html') return { ...b, content: fragmentOf(String(b.content ?? ''), dict, missed) };
    if (b.type === 'list') return { ...b, items: (b.items || []).map((x) => fragmentOf(String(x), dict, missed)) };
    if (b.type === 'divider' || b.type === 'image') return b;
    return deepTranslate(b, dict, missed);
  });
}
