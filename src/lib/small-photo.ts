// Photos under public/images are full size (up to 1.8 MB). These helpers let the browser pick a copy near the size it will show,
// through the image resizer the banners already use, so a phone does not download the desktop file. `src` stays the original:
// old browsers use it, and so do the scripts that open a picture larger.
const WIDTHS = [384, 640, 828, 1200, 1920];
// Our own pictures, and the video cover pictures (PNG frames up to 2.5 MB) in Supabase storage.
const RESIZABLE = /^(?:https:\/\/hztfeqfnvwzkaeiwldmd\.supabase\.co\/storage\/v1\/object\/public\/marketing-videos|\/images)\/(?!logos\/)[^?#"'<>\s]+\.(?:jpe?g|png|webp)$/i;

export function photoSrcSet(src: string): string | undefined {
  if (!RESIZABLE.test(src)) return undefined;
  return WIDTHS.map((w) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=75 ${w}w`).join(', ');
}

// Card photos set as style="background-image:url('/images/…')": one copy that is sharp on a phone and in a desktop card.
// The same for the cover picture of a video.
const oneCopy = (src: string) => `/_next/image?url=${encodeURIComponent(src)}&amp;w=828&amp;q=75`;

export function smallerCardPhotos(html: string): string {
  return html
    .replace(/(background-image:\s*url\()(['"]?)(\/images\/[^'")]+)\2\)/gi, (m, open: string, q: string, src: string) =>
      RESIZABLE.test(src) ? `${open}${q}${oneCopy(src)}${q})` : m)
    .replace(/(<video\b[^>]*\sposter=")([^"]+)"/gi, (m, open: string, src: string) => (RESIZABLE.test(src) ? `${open}${oneCopy(src)}"` : m));
}

// Not sizes="auto": browsers then give a picture without a set height a 150px placeholder height, which changes the page.
export const PHOTO_SIZES = '(max-width: 767px) 100vw, 50vw';

/** Spread on an <img>: <img {...photo(centre.img)} alt="…" />. Use lazy=false for a picture at the top of the page. */
export function photo(src: string, lazy = true) {
  return {
    ...(lazy ? { loading: 'lazy' as const, decoding: 'async' as const } : {}),
    sizes: PHOTO_SIZES,
    srcSet: photoSrcSet(src),
    src,
  };
}
