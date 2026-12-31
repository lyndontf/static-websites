import { photoSrcSet, PHOTO_SIZES } from './small-photo';

// CMS pages that are one raw HTML block (most of the centre site, and the agency, LCS and Maids sites) carry
// their images as plain <img> tags with no loading hint, so a page with many large pictures downloads all of
// them before the visitor scrolls. This adds loading="lazy" decoding="async" to every <img> after the first
// (which is nearly always the hero picture: it keeps loading eagerly and is marked fetchpriority="high" so the
// browser fetches it first), and never touches a tag that already says how it wants to load.

// Pictures from /images/ also get smaller copies to choose from (small-photo.ts), and an old banner picture (class …__bg, hidden on the
// care home site: the banner photo is now a CSS background) is made lazy so a hidden one is never downloaded.

// One <img ...> tag: attributes are name, name=value, name="value" or name='value', so a ">" inside a quoted
// value (alt="a > b") does not end the tag early.
const IMG_TAG = /<img((?:\s+[^\s=>"'/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s*(\/?)>/gi;

function smaller(attrs: string): string {
  if (/\ssrcset\s*=/i.test(attrs)) return attrs;
  const src = attrs.match(/\ssrc\s*=\s*"([^"]*)"/i)?.[1];
  const set = src && photoSrcSet(src);
  return set ? ` sizes="${PHOTO_SIZES}" srcset="${set.replace(/&/g, '&amp;')}"${attrs}` : attrs;
}

const HIDDEN_BANNER = /\sclass="[^"]*hero__bg\b/i;

export function lazyLoadImages(html: string, eager = 1): string {
  let seen = 0;
  return html.replace(IMG_TAG, (tag, raw: string, slash: string) => {
    if (HIDDEN_BANNER.test(raw) && !/\sloading\s*=/i.test(raw)) {
      seen += 1;
      return `<img${raw} loading="lazy" decoding="async"${slash ? ' /' : ''}>`;
    }
    const attrs = smaller(raw);
    const plain = attrs === raw ? tag : `<img${attrs}${slash ? ' /' : ''}>`;
    seen += 1;
    if (seen <= eager) {
      const hasHint = /\sfetchpriority\s*=/i.test(attrs) || /\sloading\s*=/i.test(attrs);
      return seen === 1 && !hasHint ? `<img${attrs} fetchpriority="high"${slash ? ' /' : ''}>` : plain;
    }
    if (/\sloading\s*=/i.test(attrs)) return plain;
    return `<img${attrs} loading="lazy" decoding="async"${slash ? ' /' : ''}>`;
  });
}
