// Blocks that make the next step easier, on every care page: the "need a place this week" line, clear costs, and what happens next.
// One source for CMS pages (addDecisionBlocks) and pages written in code (components/DecisionBlocks.tsx).
// Every claim is already published: /pricing (what is included, what is billed separately), /admissions (24 to 48 hours, no
// obligation, written quote). Change it there first, then here.
import { REPLY } from '@/lib/reply-promise';
import coverage from '@/data/page-coverage.json';
import { heroReviewFor, priceLabel, priceLabelZh } from '@/lib/hero-review';
import { whatsAppForPath } from '@/lib/centre-whatsapp';

export type Lang = 'en' | 'zh';

const T = {
  place: ['Need a place this week?', '本周急需入住？'],
  hours: ['Urgent cases can often be admitted within 24 to 48 hours.', '紧急个案通常可在24至48小时内入住。'],
  call: ['Call', '致电'],
  whatsapp: ['WhatsApp us', 'WhatsApp联系我们'],
  costLabel: ['Clear costs', '收费透明'],
  costTitle: ['What you pay, and what it covers', '费用多少，包含什么'],
  costNote: ['No hidden fees. You get a written, itemised quote before you decide.', '没有隐藏收费。决定之前，您会收到逐项列明的书面报价。'],
  included: ['Included in every package', '每个配套均包含'],
  extra: ['Billed separately, always itemised', '另行收费，逐项列明'],
  calculate: ['Calculate your cost', '计算您的费用'],
  fees: ['See all fees', '查看全部收费'],
  indicative: ['The calculator is free and needs no sign-up. It gives an estimate; the final price is confirmed after an assessment.', '计算器免费使用，无需注册。结果为估算，最终价格在评估后确认。'],
  next: ['What happens next', '接下来会怎样'],
} as const;
const INCLUDES: [string, string][] = [
  ['Room and 24-hour nursing', '住宿与24小时护理'],
  ['Three meals a day plus snacks', '每日三餐及点心'],
  ['Medication management', '药物管理'],
  ['Daily activities', '每日活动'],
  ['Housekeeping and laundry', '清洁与洗衣'],
  ['Updates through our family care app', '通过家属应用接收最新情况'],
];
const EXTRAS: [string, string][] = [
  ['Consumables such as diapers and feeding formula', '尿片、喂食配方奶等消耗品'],
  ['Specialist medications', '专科药物'],
  ['Doctor and specialist visits', '医生及专科医生诊视'],
  ['Physiotherapy and therapy sessions', '物理治疗及其他治疗'],
];
const STEPS: [string, string, string, string][] = [
  ['We talk', REPLY.en.step, '先聊一聊', REPLY.zh.step],
  ['You visit', 'See the centre and meet the team', '参观中心', '看看环境，认识团队'],
  ['You decide', 'A written, itemised quote, in your own time', '由您决定', '收到逐项列明的书面报价，慢慢考虑'],
];
// One drawing per step: a chat bubble, a house, a signed page.
const STEP_ICONS = [
  'M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.9-.9L3 20.5l1.6-4.6A8.4 8.4 0 1 1 21 11.5z',
  'M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3z',
  'M7 3h8l4 4v14H5V3zM9 12h6M9 16h4',
].map((d) => `<i aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg></i>`);

const text = (key: keyof typeof T, lang: Lang) => T[key][lang === 'zh' ? 1 : 0];
/** Words that keep their own text node, so the page's own language button can swap them. */
const span = (s: string) => `<span>${s}</span>`;
const list = (items: [string, string][], lang: Lang) => `<ul>${items.map((i) => `<li>${i[lang === 'zh' ? 1 : 0]}</li>`).join('')}</ul>`;
const plain = (path: string) => path.replace(/^\/zh(?=\/|$)/, '') || '/';

/** "+6019-325 0457" from the digits; a centre's own page shows that centre's number. */
const spoken = (digits: string) => `+${digits.slice(0, 4)}-${digits.slice(4, 7)} ${digits.slice(7)}`;

const NOT_RESIDENTIAL = new Set(['/elderly-day-care']);
const URGENT_ALSO = new Set(['/', '/pricing', '/contact', '/booking', '/cost-calculator', '/our-locations', '/our-services']);

export function showsUrgent(pathname: string) {
  const p = plain(pathname);
  return URGENT_ALSO.has(p) || (p in coverage.banner && !NOT_RESIDENTIAL.has(p));
}
export function showsCosts(pathname: string) {
  const p = plain(pathname);
  return p === '/' || (p in coverage.banner && !NOT_RESIDENTIAL.has(p));
}

export function urgentHtml(pathname: string, lang: Lang): string {
  const digits = whatsAppForPath(pathname);
  return `<div class="lt-urgent"><div><b>${text('place', lang)}</b> <a href="tel:+${digits}">${span(text('call', lang))} ${spoken(digits)}</a><a href="https://wa.me/${digits}" target="_blank" rel="noopener noreferrer">${text('whatsapp', lang)}</a> <small>${text('hours', lang)}</small></div></div>`;
}

export function stepsHtml(lang: Lang): string {
  const steps = STEPS.map((s) => (lang === 'zh' ? [s[2], s[3]] : [s[0], s[1]]));
  return `<div class="lt-next"><div class="lt-next__title">${text('next', lang)}</div><ol>${steps.map(([a, b], i) => `<li>${STEP_ICONS[i]}<b>${a}</b><span>${b}</span></li>`).join('')}</ol></div>`;
}

/** The same steps as a slim row under the banner, on pages whose banner has the enquiry card. */
export const stepsBandHtml = (lang: Lang) => `<section class="lt-steps">${stepsHtml(lang)}</section>`;

export function costHtml(pathname: string, lang: Lang, withSteps: boolean): string {
  const price = plain(pathname) === '/' ? 2500 : heroReviewFor(pathname)?.price;
  return `<section id="cost-calculator" class="lt-cost"><div class="lt-cost__card"><div class="lt-cost__head"><div class="glc-eyebrow lt-label">${text('costLabel', lang)}</div><h2>${text('costTitle', lang)}</h2>${price ? `<p class="lt-cost__price">${lang === 'zh' ? priceLabelZh(price) : priceLabel(price)}</p>` : ''}<p>${text('costNote', lang)}</p><div class="lt-cost__go"><a href="/cost-calculator" class="lt-cost__main">${text('calculate', lang)}</a><a href="/pricing" class="lt-cost__more">${text('fees', lang)}</a></div><p class="lt-cost__fine">${text('indicative', lang)}</p></div><div class="lt-cost__box is-in"><h3>${text('included', lang)}</h3>${list(INCLUDES, lang)}</div><div class="lt-cost__box is-extra"><h3>${text('extra', lang)}</h3>${list(EXTRAS, lang)}</div></div>${withSteps ? stepsHtml(lang) : ''}</section>`;
}

/** The English to Chinese pairs a CMS page's own language button needs. */
export function decisionDict(pathname: string): [string, string][] {
  const price = heroReviewFor(pathname)?.price ?? 2500;
  return [
    ...Object.values(T).map(([en, zh]) => [en, zh] as [string, string]),
    ...INCLUDES, ...EXTRAS,
    ...STEPS.flatMap((s) => [[s[0], s[2]], [s[1], s[3]]] as [string, string][]),
    [priceLabel(price), priceLabelZh(price)],
  ];
}

const OLD_CALC = /<section id="cost-calculator"[\s\S]*?<\/section>\s*/;

/** For CMS pages built as one HTML block: puts the blocks in, and takes out the older copies they replace. */
export function addDecisionBlocks(html: string, pathname: string): string {
  const path = plain(pathname);
  const start = html.search(/<section (?:id="top" class="glc-hero"|class="glc-svc-hero")/);
  if (start < 0) return html;
  let out = html;

  // What happens next, in a slim row under the banner. /referrals and /careers have a card for other people (careers: src/lib/careers-card.ts).
  const fine = '<div class="glc-enquiry__fine">';
  const card = !['/referrals', '/careers', '/for-investors'].includes(path) && out.includes(fine);
  if (showsCosts(path)) {
    out = out.replace(OLD_CALC, '').replace(/free cost calculator below/g, 'free cost calculator');
    // After the banner; on the cost guide, after its price table; on the home page, after the reviews.
    const skip = path === '/nursing-home-cost-malaysia' || path === '/' ? 2 : 1;
    let at = start;
    for (let i = 0; i < skip; i++) at = out.indexOf('</section>', at) + 10;
    out = out.slice(0, at) + costHtml(path, 'en', !card) + out.slice(at);
  }
  if (card) {
    const end = out.indexOf('</section>', out.search(/<section (?:id="top" class="glc-hero"|class="glc-svc-hero")/)) + 10;
    out = out.slice(0, end) + stepsBandHtml('en') + out.slice(end);
  }
  if (showsUrgent(path)) {
    out = out.replace(/<div class="lt-urgent">[\s\S]*?<\/div>/, '');
    const hero = out.search(/<section (?:id="top" class="glc-hero"|class="glc-svc-hero")/);
    out = out.slice(0, hero) + urgentHtml(path, 'en') + out.slice(hero);
  }
  if (out === html) return html;
  const dict = decisionDict(path).map(([en, zh]) => `\n    ${JSON.stringify(en)}: ${JSON.stringify(zh)},`).join('');
  return out.replace('var DICT = {', () => 'var DICT = {' + dict);
}

