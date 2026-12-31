import cover from '@/data/page-coverage.json';

// The background photo of each page's top banner (care home site). The list is page-coverage.json: add a new page there.
function heroPhotoUrl(pathname: string): (w: number) => string {
  const path = pathname.replace(/^\/zh(?=\/|$)/, '') || '/';
  const photos = cover.photos as Record<string, string>;
  const file = photos[path] || Object.entries(cover.photoPrefixes).find(([x]) => path.startsWith(x))?.[1] || 'general/hero-main.jpeg';
  // Served through the image resizer, so a phone gets a small file.
  return (w) => `/_next/image?url=${encodeURIComponent(`/images/${file}`)}&w=${w}&q=60`;
}

export function heroPhotoCss(pathname: string): string {
  const url = heroPhotoUrl(pathname);
  return `:root{--lt-photo:url("${url(1920)}")}@media (max-width:767px){:root{--lt-photo:url("${url(750)}")}}`;
}

// The same two files, for <link rel="preload">: a CSS background is otherwise found late.
export function heroPhotoPreloads(pathname: string) {
  const url = heroPhotoUrl(pathname);
  return [{ href: url(750), media: '(max-width: 767px)' }, { href: url(1920), media: '(min-width: 768px)' }];
}
