'use client';

// Call / WhatsApp / Free consultation bar at the bottom of the screen on phones, Agensi (glc-hire) site only.
// Families hiring a helper mostly arrive on a phone and want to talk to someone; before this the only ways to reach us were
// in the top menu (behind the menu button) and at the bottom of each page. Hidden on /for-workers (that page is for helpers).
// Plain links: no script, so nothing extra is loaded. Numbers are the agency line already used across the site.
import { useSitePathname } from '@/lib/useSitePathname';

const PHONE = '+60193250457';
const WHATSAPP = 'https://wa.me/60193250457';

const CSS = `
.agb{display:none}
@media (max-width:767px){
  .agb{display:flex;gap:8px;position:fixed;left:0;right:0;bottom:0;z-index:45;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));
    background:rgba(255,255,255,.96);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-top:1px solid #d8e3e8;box-shadow:0 -6px 18px rgba(18,48,59,.10)}
  .agb a{flex:1 1 auto;display:flex;align-items:center;justify-content:center;min-height:48px;padding:0 12px;border-radius:12px;
    font-weight:700;font-size:15px;line-height:1.1;font-family:inherit;text-decoration:none;text-align:center;white-space:nowrap;border:1.5px solid #1F5F78;color:#1F5F78;background:#fff}
  .agb a.agb__main{background:#1F5F78;color:#fff}
  .agb a.agb__wa{border-color:#1a9e52;background:#1fae5b;color:#fff}
  .agb a:focus-visible{outline:3px solid #F5B72E;outline-offset:2px}
  /* Home banner: the words and buttons come first on a phone, the photo after them and shorter (it was a full screen of photo). */
  .glc-hero-grid>img{order:2!important;height:260px!important}
  /* The bar already has WhatsApp; the page's own chat card would sit on top of it. */
  [id^="glc-wa"],[class*="glc-wa-"]{display:none!important}
  body{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}
}
@media (max-width:340px){.agb a{padding:0 6px;font-size:14px}}
`;

export default function AgencyPhoneBar() {
  const pathname = useSitePathname();
  if (pathname === '/for-workers' || pathname.startsWith('/for-workers/')) return null;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <nav className="agb" aria-label="Contact us">
        <a href={`tel:${PHONE}`}>Call</a>
        <a className="agb__wa" href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a className="agb__main" href="/contact">Free consultation</a>
      </nav>
    </>
  );
}
