// The price and Google review in a page's top banner. Which page gets which is listed in src/data/page-coverage.json.
import coverage from '@/data/page-coverage.json';

type Key = keyof typeof coverage.reviews;

export function heroReviewFor(pathname: string) {
  const path = pathname.replace(/^\/zh(?=\/|$)/, '') || '/';
  const entry = (coverage.banner as Record<string, { review: string; price: number | null }>)[path];
  if (!entry) return null;
  return { ...coverage.reviews[entry.review as Key], price: entry.price };
}

/** Pages with their own banner words: a family's review goes below them ("after" in page-coverage.json). */
export function afterReviewFor(pathname: string) {
  const path = pathname.replace(/^\/zh(?=\/|$)/, '') || '/';
  const key = (coverage.after as Record<string, string>)[path];
  return key ? { ...coverage.reviews[key as Key], price: null } : null;
}

export const priceLabel = (price: number) => `From RM ${price.toLocaleString('en-US')} a month`;
export const priceLabelZh = (price: number) => `每月 RM ${price.toLocaleString('en-US')} 起`;
export const INCLUDED = ', meals and laundry included.';
export const INCLUDED_ZH = '，包含膳食和洗衣服务。';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function heroReviewHtml(r: NonNullable<ReturnType<typeof heroReviewFor>>): string {
  const price = r.price
    ? `<div style="margin-top:14px;font-size:16px;line-height:1.55"><b>${priceLabel(r.price)}</b><span>${INCLUDED}</span> <a href="/pricing" style="color:#fff;font-weight:700;text-decoration:underline">See fees</a></div>`
    : '';
  return `<div class="lt-hero-review" style="margin:22px 0;max-width:560px;color:#fff;border-left:3px solid #f5b942;padding-left:18px;text-align:left"><div style="font-size:19px;line-height:1.5">&ldquo;${esc(r.quote)}&rdquo;</div><div style="margin-top:8px;font-size:14px;opacity:.9"><span class="lt-stars" style="color:#f5b942">${'★'.repeat(r.stars)}</span> ${esc(r.who)} · Google Review</div>${price}</div>`;
}

/** For CMS pages built as one HTML block: swaps the banner's first paragraph for the price and review. */
export function addHeroReview(html: string, pathname: string): string {
  const after = afterReviewFor(pathname);
  if (after) {
    const top = html.indexOf('<section class="glc-svc-hero">');
    // The banner's own words end where the enquiry card starts, if it has one.
    const words = html.slice(0, html.indexOf('</section>', top)).split('<div id="enquiry"')[0];
    const last = top < 0 ? -1 : words.lastIndexOf('</p>');
    return last < top || last < 0 ? html : html.slice(0, last + 4) + heroReviewHtml(after) + html.slice(last + 4);
  }
  const review = heroReviewFor(pathname);
  if (!review) return html;
  // A copy of the block saved in the page itself is replaced, so this file and page-coverage.json are the one source.
  if (html.includes('class="lt-hero-review"')) {
    return html.replace(/<div class="lt-hero-review"[\s\S]*?See fees<\/a><\/div><\/div>/, () => heroReviewHtml(review));
  }
  const hero = html.indexOf('<section class="glc-svc-hero">');
  if (hero < 0) return html;
  const end = html.indexOf('</section>', hero);
  const start = html.indexOf('<p>', hero);
  if (start < 0 || start > end) return html;
  const stop = html.indexOf('</p>', start) + 4;
  const out = html.slice(0, start) + heroReviewHtml(review) + html.slice(stop);
  const entries = review.price ? { [priceLabel(review.price)]: priceLabelZh(review.price), [INCLUDED]: INCLUDED_ZH, 'See fees': '查看收费' } : {};
  const dict = Object.entries(entries).map(([en, zh]) => `\n    ${JSON.stringify(en)}: ${JSON.stringify(zh)},`).join('');
  return out.replace('var DICT = {', () => 'var DICT = {' + dict);
}

/** Home page: the Google rating as a link, then a family's review, under "Book a visit". The numbers come from the rating box in the same banner. */
export function addHomeRating(html: string, pathname: string): string {
  if (pathname !== '/') return html;
  const box = html.match(/glc-stats__num">([\d.]+)<\/div><div class="glc-stats__label">Google Rating · (\d+) Reviews</);
  const button = '<div class="glc-hero__ctas">';
  const at = html.indexOf(button);
  if (!box || at < 0) return html;
  const end = html.indexOf('</div>', at) + 6;
  const en = `${box[1]} from ${box[2]} Google reviews`;
  const line = `<a class="lt-home-rating" href="/reviews" style="display:inline-flex;align-items:center;gap:8px;margin-top:16px;color:#fff;font-size:16px;font-weight:600;text-decoration:none"><span aria-hidden="true" style="color:#f5b942;font-size:20px;line-height:1">★</span><span style="text-decoration:underline;text-underline-offset:4px">${en}</span></a>`;
  const review = heroReviewFor('/');
  return (html.slice(0, end) + line + (review ? heroReviewHtml(review) : '') + html.slice(end))
    .replace('var DICT = {', () => `var DICT = {\n    ${JSON.stringify(en)}: ${JSON.stringify(`Google 评分 ${box[1]}，来自 ${box[2]} 则评价`)},`);
}
