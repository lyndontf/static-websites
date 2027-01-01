// Ways for a family to check us for themselves, and links to the group's other sites (LT, 1 Jan 2027).
// Used by CMS pages (addTrust) and by pages written in code (components/Trust.tsx). Rules: docs/STYLE-WEB.md, "Trust".
import { GOOGLE_RATINGS, GOOGLE_RATINGS_AS_OF } from '@/data/centres';
import { centreForPath, type CentreKey } from '@/lib/centre-whatsapp';
import { googleLogoHtml } from '@/lib/google-logo';

type Lang = 'en' | 'zh';
type Pair = readonly [en: string, zh: string];
const at = (lang: Lang) => (lang === 'zh' ? 1 : 0);
const bare = (pathname: string) => pathname.replace(/^\/zh(?=\/|$)/, '').replace(/\/$/, '') || '/';
const out = (url: string, text: string) => `<a href="${url}" target="_blank" rel="noopener">${text}</a>`;

// ── Google profiles ─────────────────────────────────────────────────────────
/** Each centre's own Google profile: the "maps" address its Google Business Profile gives. */
const GOOGLE: [CentreKey, keyof typeof GOOGLE_RATINGS, string, Pair][] = [
  ['petaling-jaya', 'pj', '10033797045739435874', ['Petaling Jaya', '八打灵再也']],
  ['klang', 'klang', '5963309860114341885', ['Klang', '巴生']],
  ['kajang', 'kajang', '10962295327975815298', ['Kajang', '加影']],
  ['puchong', 'puchong', '13745647400819237184', ['Puchong', '蒲种']],
  ['johor-bahru', 'jb', '13120242498255512324', ['Johor Bahru', '新山']],
];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const MS_MONTHS = ['Januari', 'Februari', 'Mac', 'April', 'Mei', 'Jun', 'Julai', 'Ogos', 'September', 'Oktober', 'November', 'Disember'];
const [y, m, d] = GOOGLE_RATINGS_AS_OF.split('-').map(Number);
const CHECK = {
  title: ['Check it for yourself', '您可以亲自查证'],
  one: ['Read every review on Google', '在 Google 阅读全部评价'],
  all: ['Every review, good or bad, is on each centre’s Google page.', '每一则评价，无论好坏，都在各中心的 Google 页面上。'],
  date: [`Ratings as shown on Google on ${d} ${MONTHS[m - 1]} ${y}.`, `评分为 ${y}年${m}月${d}日 Google 所示。`],
} satisfies Record<string, Pair>;
/** The same line in Bahasa Malaysia, for data/ms/strings.ts. */
export const GOOGLE_DATE_MS: Record<string, string> = { [CHECK.date[0]]: `Penilaian seperti dipaparkan di Google pada ${d} ${MS_MONTHS[m - 1]} ${y}.` };

/** A centre's page: the link to its own Google reviews. Any other page: all five centres. */
export function googleCheckHtml(pathname: string, lang: Lang): string {
  const i = at(lang);
  const c = centreForPath(pathname);
  const list = GOOGLE.filter(([key]) => !c || key === c);
  const links = c
    ? out(`https://maps.google.com/maps?cid=${list[0][2]}`, `${googleLogoHtml}<span>${CHECK.one[i]}</span>`)
    : list.map(([, k, cid, name]) => out(`https://maps.google.com/maps?cid=${cid}`, `${googleLogoHtml}<span>${name[i]}</span><b>${GOOGLE_RATINGS[k].rating} ★</b>`)).join('');
  return `<div class="lt-check"><b class="lt-check__title">${CHECK.title[i]}</b>${c ? '' : `<p>${CHECK.all[i]}</p>`}<div class="lt-check__links">${links}</div><small>${CHECK.date[i]}</small></div>`;
}

// ── The group's other sites ─────────────────────────────────────────────────
type Card = { title: Pair; text: Pair; link: Pair; url: string };
const LABEL: Pair = ['From our group', '来自我们集团'];
const SAME: Pair = ['This website is run by the same group as Genesis Life Care.', '此网站与 Genesis Life Care 同属一个集团。'];
const AGENSI: Card = {
  title: ['Would your parent rather stay at home?', '父母更想留在家中？'],
  text: ['Our sister company, Agensi Pekerjaan Genesis Life Care, places live-in caregivers and helpers with families. It is a licensed agency: JTKSM licence B 1681.', '我们的姐妹公司 Agensi Pekerjaan Genesis Life Care 为家庭安排住家护理员和帮佣。这是一家持牌中介：JTKSM 执照 B 1681。'],
  link: ['See home caregivers', '查看居家护理员'],
  url: 'https://agency.genesiscare.com.my/home-caregiver',
};
const DEMENTIA: Card = {
  title: ['A free guide to dementia for families', '给家属的免费失智症指南'],
  text: ['The early signs, the types and stages, and how to care for someone at home, in plain language.', '以浅白的文字说明早期迹象、类型与阶段，以及如何在家照顾。'],
  link: ['Read the dementia guide', '阅读失智症指南'],
  url: 'https://dementia.my',
};
const STROKE: Card = {
  title: ['A free guide to stroke recovery', '免费的中风康复指南'],
  text: ['Warning signs, what rehabilitation involves, and how to care for someone at home, step by step.', '一步步了解中风的警示迹象、康复治疗的内容，以及如何在家照顾。'],
  link: ['Read the stroke guide', '阅读中风康复指南'],
  url: 'https://strokerehab.my',
};
/** One card per page, only where the other site answers the visitor's next question. Not for pages with no such question. */
const CARDS: Record<string, Card> = {
  '/dementia-care': DEMENTIA,
  '/stroke-rehabilitation-centre': STROKE,
  '/home-care': AGENSI,
  '/nursing-home-vs-home-care-cost': AGENSI,
  '/how-to-choose-a-nursing-home-malaysia': {
    title: ['Compare homes across Malaysia', '比较全马各地的养老院'],
    text: ['Nursing Homes Malaysia is a free directory of care homes, with the licence status it finds for each one. It lists other homes as well as ours.', 'Nursing Homes Malaysia 是免费的养老院名录，并列出所查到的执照状况。除了我们的中心，也收录其他养老院。'],
    link: ['Open the directory', '打开名录'],
    url: 'https://www.nursinghomesmalaysia.com',
  },
  '/referrals': {
    title: ['When the family cannot afford care', '当家庭负担不起护理费用'],
    text: ['Project D.E.O. is our group’s non-profit initiative. It helps patients leaving government hospitals find suitable care.', 'Project D.E.O. 是我们集团的非营利计划，协助从政府医院出院的病人寻找合适的护理。'],
    link: ['See how Project D.E.O. helps', '了解 Project D.E.O. 如何协助'],
    url: 'https://projectdeo.com.my/care-services',
  },
};
const cardFor = (path: string): Card | undefined =>
  CARDS[path] ?? (path.startsWith('/dementia-care-in-') ? DEMENTIA : path.startsWith('/stroke-rehabilitation-in-') ? STROKE : undefined);

export function groupCardHtml(pathname: string, lang: Lang): string {
  const c = cardFor(bare(pathname));
  if (!c) return '';
  const i = at(lang);
  return `<section class="lt-kin"><div class="lt-kin__card"><div><div class="lt-label">${LABEL[i]}</div><h2>${c.title[i]}</h2><p>${c.text[i]}</p><small>${SAME[i]}</small></div>${out(c.url, c.link[i])}</div></section>`;
}

/** /our-ecosystem: every site of the group in one place. */
const SITES: [name: string, text: Pair, url: string][] = [
  ['Genesis Training Academy', ['Caregiver courses, work and study', '护理课程与半工半读'], 'https://gtacademy.com.my'],
  ['Agensi Pekerjaan Genesis Life Care', ['Live-in caregivers and helpers', '住家护理员与帮佣'], 'https://agency.genesiscare.com.my'],
  ['Caregivers Malaysia', ['Directory of caregivers', '护理员名录'], 'https://www.caregiversmalaysia.com'],
  ['Maids in Malaysia', ['Hiring a helper, explained', '聘请帮佣须知'], 'https://maidsinmalaysia.com'],
  ['Nursing Homes Malaysia', ['Directory of care homes', '养老院名录'], 'https://www.nursinghomesmalaysia.com'],
  ['Dementia Malaysia', ['Dementia guide for families', '家属失智症指南'], 'https://dementia.my'],
  ['Stroke Rehab Malaysia', ['Stroke recovery guide', '中风康复指南'], 'https://strokerehab.my'],
  ['Project D.E.O.', ['Our non-profit initiative', '我们的非营利计划'], 'https://projectdeo.com.my'],
  ['Life Care Systems', ['Nursing home software', '养老院管理软件'], 'https://lifecaresystems.com.my'],
];
const SITES_TITLE: Pair = ['All our websites', '我们所有的网站'];
const SITES_TEXT: Pair = ['These sites belong to the same group, so you know who is behind each one.', '以下网站同属一个集团，让您清楚每个网站背后是谁。'];
const sitesHtml = () =>
  `<section class="lt-kin"><div class="lt-kin__head"><div class="lt-label">${LABEL[0]}</div><h2>${SITES_TITLE[0]}</h2><p>${SITES_TEXT[0]}</p></div><div class="lt-kin__grid">${SITES.map(([name, text, url]) => out(url, `<b>${name}</b><span>${text[0]}</span>`)).join('')}</div></section>\n`;

// ── /reviews: the newest reviews first, with their month ─────────────────────
// Word for word from each centre's Google reviews ("…" where words are left out). Never add one that is not there.
const RECENT: { centre: string; name: string; stars: number; when: string; text: string }[] = [
  { centre: 'Puchong', name: 'Abigail Emily', stars: 5, when: '2026-12', text: 'The team assisted my mother through her recovery … They kept her sugar under control and guided her through recovery. Exceptional service provided' },
  { centre: 'Puchong', name: 'Samantha Sam', stars: 4, when: '2026-10', text: 'We sent our father to Genesis Life Care Puchong for about 1 month for his post surgery recovery. His wounds are recovering well and back on his feet thanks to the staff who have been taking good care of him.' },
  { centre: 'Kajang', name: 'Cat Zania', stars: 5, when: '2026-06', text: 'We are truly grateful for the excellent care he received throughout his recovery. … It never felt like a place where residents would become bored or isolated.' },
  { centre: 'Klang', name: 'Michelle Khor', stars: 5, when: '2026-04', text: 'This center is clean and has all the facilities I require. … Communication via WhatsApp is also clear and responsive.' },
  { centre: 'Petaling Jaya', name: 'Alicia Tan', stars: 5, when: '2026-03', text: 'Mum stayed at Genesis PJ for a year … I could not thank them enough for the care they provided.' },
  { centre: 'Johor Bahru', name: 'Bess Tan', stars: 5, when: '2026-01', text: 'The team is truly professional, attentive, and compassionate, always treating my mum with dignity, patience, and love.' },
];
/** Reviews the page already holds: the month Google shows for them. */
const WHEN: Record<string, string> = { 'Gan SK': '2026-12', 'sf Lee': '2026-09', 'The Tmthee': '2026-08', 'Katherine Loh': '2026-06', 'sok kun heng': '2026-05' };
const month = (when: string): Pair => {
  const [yy, mm] = when.split('-').map(Number);
  return [`${MONTHS[mm - 1]} ${yy}`, `${yy}年${mm}月`];
};
const whenHtml = (when: string) => `<div class="glc-loc-review-card__meta"><span>Google Review</span> · <span>${month(when)[0]}</span></div>`;

function addRecent(html: string): string {
  const cards = RECENT.map((r) => `<div class="glc-loc-review-card" data-centre="${r.centre}">
      <span class="glc-content-review-badge">${r.centre}</span>
      <div class="glc-loc-review-card__stars">${'★'.repeat(r.stars)}</div>
      <p>"${r.text}"</p>
      <div class="glc-loc-review-card__author"><div class="glc-loc-review-card__avatar">${r.name[0]}</div><div><div class="glc-loc-review-card__name">${r.name}</div>${whenHtml(r.when)}</div></div>
    </div>`).join('\n    ');
  return html
    .replace(/<div class="glc-loc-review-card__name">([^<]+)<\/div><div class="glc-loc-review-card__meta">Google Review<\/div>/g, (whole, name: string) =>
      WHEN[name] ? `<div class="glc-loc-review-card__name">${name}</div>${whenHtml(WHEN[name])}` : whole)
    .replace(/(<div class="glc-loc-review-grid" id="glc-review-grid">)/, (open) => `${open}\n    ${cards}`);
}

// ── CMS pages ───────────────────────────────────────────────────────────────
/** Two addresses saved in CMS pages were never ours: nobody has registered the first, and a stranger owns the second. */
export const fixAddresses = (html: string) => html
  .replaceAll('https://genesistrainingacademy.com', 'https://gtacademy.com.my')
  .replaceAll('caregivermalaysia.com', 'caregiversmalaysia.com');

const pairsOf = (o: Record<string, unknown>): Pair[] => Object.values(o).filter((v): v is Pair => Array.isArray(v));

export function addTrust(source: string, pathname: string): string {
  const html = fixAddresses(source);
  const path = bare(pathname);
  let next = html;
  const words: Pair[] = [];

  // The Google link closes the reviews section of a centre's page and of /reviews.
  const grid = next.indexOf('class="glc-loc-review-grid"');
  if (grid > 0 && (path === '/reviews' || centreForPath(path))) {
    const end = next.indexOf('</section>', grid);
    next = next.slice(0, end) + googleCheckHtml(path, 'en') + next.slice(end);
    words.push(...pairsOf(CHECK), ...GOOGLE.map(([, , , name]) => name));
  }
  if (path === '/reviews') {
    next = addRecent(next);
    words.push(...[...RECENT.map((r) => r.when), ...Object.values(WHEN)].map(month));
  }

  const card = path === '/our-ecosystem' ? sitesHtml() : groupCardHtml(path, 'en');
  const cta = card ? next.search(/<section[^>]*class="glc-svc-cta"/) : -1;
  if (cta > 0) {
    next = next.slice(0, cta) + card + next.slice(cta);
    const c = cardFor(path);
    words.push(LABEL, SAME, ...(c ? pairsOf(c) : [SITES_TITLE, SITES_TEXT, ...SITES.map(([, text]) => text)]));
  }
  if (!words.length) return next;
  const dict = Array.from(new Map(words.map((w): [string, string] => [w[0], w[1]]))).map(([en, zh]) => `\n    ${JSON.stringify(en)}: ${JSON.stringify(zh)},`).join('');
  return next.replace('var DICT = {', () => 'var DICT = {' + dict);
}
