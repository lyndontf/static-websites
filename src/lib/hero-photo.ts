import cover from '@/data/page-coverage.json';

// The background photo of each page's top banner (care home site). The list is page-coverage.json: add a new page there.
export function heroPhotoCss(pathname: string): string {
  const path = pathname.replace(/^\/zh(?=\/|$)/, '') || '/';
  const photos = cover.photos as Record<string, string>;
  const file = photos[path] || Object.entries(cover.photoPrefixes).find(([x]) => path.startsWith(x))?.[1] || 'general/hero-main.jpeg';
  // Served through the image resizer, so a phone gets a small file.
  const url = (w: number) => `url("/_next/image?url=${encodeURIComponent(`/images/${file}`)}&w=${w}&q=60")`;
  return `:root{--lt-photo:${url(1920)}}@media (max-width:767px){:root{--lt-photo:${url(750)}}}`;
}
