// The careers page is for job seekers: its banner card leads to the open jobs, not to a family enquiry (LT, 31 Dec 2026).
// The text says nothing about how many jobs there are, so it stays true when the list below is short or empty.
import type { ContentBlock } from '@/lib/supabase';

const WORDS: [string, string][] = [
  ['Work with us', '加入我们'],
  ['Find your job at Genesis', '在 Genesis 找到适合您的工作'],
  ['See what is open now at our five centres. Applying online takes about 5 minutes.', '查看我们五家中心目前的职缺。在线申请约需5分钟。'],
  ['See open jobs', '查看职缺'],
  ['No job that fits yet? Caregivers can join our talent pool.', '暂时没有合适的职缺？护理员可加入我们的人才库。'],
  ['Join the talent pool', '加入人才库'],
  ['No open positions at the moment. Please check back later.', '目前没有职缺，请稍后再来查看。'],
];
const [label, title, text, jobs, poolText, pool] = WORDS.map(([en]) => en);

const CARD = `<div class="glc-enquiry lt-jobs-card">
      <div class="glc-enquiry__label">${label}</div>
      <h3>${title}</h3>
      <p>${text}</p>
      <a href="#open-jobs" class="glc-btn glc-btn--primary">${jobs}</a>
      <p class="lt-jobs-card__pool">${poolText}</p>
      <a href="#talent-pool" class="lt-jobs-card__more">${pool}</a>
    </div>`;

export function careersHtml(html: string): string {
  return html
    .replace(/<div id="enquiry" class="glc-enquiry">[\s\S]*?<div class="glc-enquiry__fine">[^<]*<\/div>\s*<\/div>/, () => CARD)
    .replace(/(CURRENT OPENINGS =+ -->\s*<section )/, '$1id="open-jobs" ')
    .replace(/(CAREGIVER TALENT POOL =+ -->\s*<section )/, '$1id="talent-pool" ')
    // The page's language script waits for the job cards; the "no jobs" line arrives the same way.
    .replace(`'.cms-html-page a[href*="/careers/"]'`, () => `'.cms-html-page a[href*="/careers/"], .lt-no-jobs'`)
    .replace('var DICT = {', () => 'var DICT = {' + WORDS.map(([en, zh]) => `\n    ${JSON.stringify(en)}: ${JSON.stringify(zh)},`).join(''));
}

export const careersBlocks = (blocks: ContentBlock[]) =>
  blocks.map((b) => (b.type === 'html' && b.content ? { ...b, content: careersHtml(b.content) } : b));
