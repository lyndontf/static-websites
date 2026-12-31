// The people who lead each centre (src/data/team.ts), as cards. Used by CMS pages (addTeamFaces) and pages written in code.
import { CENTRE_NAMES, ROLES, TEAM, type Person } from '@/data/team';
import { centreForPath, type CentreKey } from '@/lib/centre-whatsapp';
import type { Lang } from '@/lib/decision-blocks';

const T = {
  label: ['Our Team', '我们的团队'],
  title: ['Meet the people behind the care', '认识用心护理的团队'],
  sub: ['The people who lead care at this centre. Ask for them when you call or visit.', '他们负责带领本中心的护理工作。来电或参观时，欢迎找他们。'],
  all: ['All centres', '所有中心'],
} as const;
const at = (lang: Lang) => (lang === 'zh' ? 1 : 0);
const initials = (name: string) => {
  const w = name.replace(/^Dr\.\s*/, '').split(' ');
  return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase();
};

function card(p: Person, lang: Lang, where?: string): string {
  const face = p.img
    ? `<img src="${p.img}" alt="${p.name}" width="112" height="112" loading="lazy" decoding="async">`
    : `<div class="lt-face__initials" aria-hidden="true">${initials(p.name)}</div>`;
  const role = lang === 'zh' ? ROLES[p.role] : p.role;
  return `<div class="lt-face">${face}<h3>${p.name}</h3><p><span>${role}</span>${where ? ` · <span>${where}</span>` : ''}</p></div>`;
}

const ORDER = Object.keys(TEAM) as CentreKey[];
/** Everyone once, with the centre; the group's own people come first. */
function everyone(lang: Lang, doctors?: boolean): string {
  const seen = new Set<string>();
  const group: string[] = [];
  const rest: string[] = [];
  for (const c of ORDER)
    for (const p of TEAM[c]) {
      if (seen.has(p.name) || (doctors !== undefined && doctors !== (p.role === 'Doctor'))) continue;
      seen.add(p.name);
      if (p.role === 'Chief of Operations') group.push(card(p, lang, T.all[at(lang)]));
      else rest.push(card(p, lang, CENTRE_NAMES[c][at(lang)]));
    }
  return [...(doctors === undefined ? group : []), ...rest].join('');
}

export function facesHtml(pathname: string, lang: Lang): string {
  const c = centreForPath(pathname);
  if (!c || !TEAM[c].length) return '';
  const i = at(lang);
  return `<section class="lt-team"><div class="lt-team__head"><div class="glc-eyebrow lt-label">${T.label[i]}</div><h2>${T.title[i]}</h2><p>${T.sub[i]}</p></div><div class="lt-faces">${TEAM[c].map((p) => card(p, lang)).join('')}</div></section>`;
}

const TEAM_CARD = /<div class="glc-loc-team-card">[\s\S]*?<\/p>\s*<\/div>/g;
/** Swaps the cards of one team grid; `keep` names stay as the page has them. */
function swapGrid(section: string, cards: string, keep: string[] = []): string {
  const kept = (section.match(TEAM_CARD) || []).filter((c) => keep.some((k) => c.includes(`<h3>${k}</h3>`))).join('');
  let first = true;
  return section.replace(TEAM_CARD, () => {
    const out = first ? cards + kept : '';
    first = false;
    return out;
  }).replace(/class="glc-loc-team-grid"[^>]*>/, kept ? 'class="lt-faces has-text">' : 'class="lt-faces">');
}

/** For CMS pages: the current people in place of the older cards on the centre pages, /about-us and /our-team. */
export function addTeamFaces(html: string, pathname: string): string {
  if (!html.includes('glc-loc-team-card"') || !ORDER.some((k) => TEAM[k].length)) return html; // no list yet: leave the page as it is
  const path = pathname.replace(/^\/zh(?=\/|$)/, '');
  let out = html;
  if (path === '/our-team') {
    const parts = html.split(/(?=<section)/);
    let grid = 0;
    out = parts.map((s) => {
      if (!s.includes('glc-loc-team-card"')) return s;
      grid += 1;
      return grid === 1 ? swapGrid(s, everyone('en', false)) : swapGrid(s, everyone('en', true), ['Khadijah', 'Loh Yuen Yen']);
    }).join('');
  } else {
    const c = centreForPath(path);
    if (!c && path !== '/about-us') return html;
    const cards = c ? TEAM[c].map((p) => card(p, 'en')).join('') : everyone('en');
    out = html.split(/(?=<section)/).map((s) => (s.includes('glc-loc-team-card"') ? swapGrid(s, cards) : s)).join('');
  }
  const dict: [string, string][] = [
    ...(Object.entries(ROLES) as [string, string][]),
    ...Object.values(CENTRE_NAMES).map(([en, zh]) => [en, zh] as [string, string]),
    [T.all[0], T.all[1]],
  ];
  return out.replace('var DICT = {', () => 'var DICT = {' + dict.map(([en, zh]) => `\n    ${JSON.stringify(en)}: ${JSON.stringify(zh)},`).join(''));
}
