// Styles for the care home site's pages (see docs/STYLE-WEB.md). Rendered after the page so they override the CMS page's own CSS.
export const CENTRE_CSS = `
/* design tokens: same palette as the site (docs/STYLE-WEB.md) */
:root{
 --glc-shadow-sm:0 1px 2px rgba(14,90,114,.06),0 2px 8px -2px rgba(14,90,114,.10);
 --glc-shadow-md:0 2px 4px rgba(14,90,114,.06),0 12px 28px -10px rgba(14,90,114,.22);
 --glc-shadow-lg:0 4px 8px rgba(14,90,114,.06),0 28px 56px -22px rgba(14,90,114,.38);
 --glc-grad-soft:linear-gradient(180deg,#f6fafb 0%,var(--glc-blue-050) 100%);
 --glc-grad-deep:linear-gradient(135deg,#0e5a72 0%,#2c88a2 100%);
 --glc-grad-gold:linear-gradient(180deg,#f9c04a 0%,#f5b942 55%,#eaa728 100%);
 --glc-texture:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cg fill='%230e5a72' fill-opacity='.045'%3E%3Cpath d='M40 52c-6-6-10-10-10-13 0-3 2-5 5-5 3 0 4 1 5 3 1-2 2-3 5-3 3 0 5 2 5 5 0 3-4 7-10 13z'/%3E%3Cpath d='M120 132c-6-6-10-10-10-13 0-3 2-5 5-5 3 0 4 1 5 3 1-2 2-3 5-3 3 0 5 2 5 5 0 3-4 7-10 13z'/%3E%3C/g%3E%3C/svg%3E");
}
/* the older pages use Tailwind's primary / secondary / gold: point them at the same palette */
:root{--c-p:44 136 162;--c-p50:234 243 246;--c-p100:217 236 241;--c-p200:155 207 218;--c-p300:126 191 205;--c-p400:95 174 193;--c-p500:44 136 162;--c-p600:32 115 140;--c-p700:14 90 114;--c-p800:14 90 114;--c-p900:23 48 57;--c-s:44 136 162;--c-s50:234 243 246;--c-s500:44 136 162;--c-s600:14 90 114;--c-g:245 185 66;--c-g50:254 247 230;--c-g500:245 185 66;}
/* every button is a pill, as on the main pages */
:is(a,button)[class*="rounded-"][class*="px-"][class*="py-"]:is([class*="font-bold"],[class*="font-semibold"]){border-radius:999px}
/* one width for the enquiry card, wherever it appears */
.glc-enquiry,.hp-enquiry{width:100%;max-width:460px;margin-left:auto!important;margin-right:auto!important;justify-self:center}
@media(min-width:1024px){.glc-enquiry,.hp-enquiry{margin-right:0!important;justify-self:end}}
/* cards: soft layered shadow, gentle lift */
.glc-card,.glc-service-card,.glc-loc-card,.glc-blog-card,.glc-ai-card,.glc-step,.glc-faq-list details,.glc-enquiry{box-shadow:var(--glc-shadow-sm);transition:transform .25s ease,box-shadow .25s ease}
.glc-card:hover,.glc-loc-card:hover,.glc-blog-card:hover{box-shadow:var(--glc-shadow-lg)}
.glc-enquiry{box-shadow:var(--glc-shadow-lg)}
/* buttons: gold gradient + shadow, one orange/gold only for the main action */
.glc-btn--gold{background:var(--glc-grad-gold)!important;box-shadow:0 6px 16px -6px rgba(234,167,40,.7),inset 0 1px 0 rgba(255,255,255,.45)}
.glc-btn--gold:hover{transform:translateY(-1px);box-shadow:0 10px 22px -8px rgba(234,167,40,.8),inset 0 1px 0 rgba(255,255,255,.45)}
/* tinted sections: gradient plus a faint bloom texture */
.glc-ai,.glc-homecare{background-image:var(--glc-texture),var(--glc-grad-soft);background-size:160px 160px,auto}
.glc-footer{background-image:var(--glc-texture),var(--glc-grad-deep);background-size:160px 160px,auto}
.glc-final-cta{background-image:var(--glc-texture),var(--glc-grad-deep);background-size:160px 160px,auto;box-shadow:var(--glc-shadow-lg)}
/* hero: deeper teal overlay for text contrast */
.glc-hero__overlay{background:linear-gradient(100deg,rgba(14,90,114,.88) 0%,rgba(14,90,114,.62) 48%,rgba(14,90,114,.18) 100%)!important}
.glc-stats{box-shadow:var(--glc-shadow-lg)}
.glc-header{box-shadow:0 1px 0 var(--glc-line),0 8px 24px -16px rgba(14,90,114,.35)}
/* breathing room above the calculator when it follows a shaded section */
section[style*="background"]+#cost-calculator{padding-top:56px!important}
/* new blocks */
.lt-urgent{background:var(--glc-grad-deep);color:#fff;text-align:center;padding:12px 16px;font:600 15px/1.4 var(--glc-font)}
.lt-urgent a{color:#fff;font-weight:800;text-decoration:underline;margin:0 6px;white-space:nowrap}
.lt-quotes{max-width:1200px;margin:0 auto;padding:44px 24px 8px;font-family:var(--glc-font)}
.lt-quotes h2{font-size:26px;font-weight:800;color:var(--glc-ink);margin:0 0 6px;letter-spacing:-.02em;text-align:center}
.lt-quotes .sub{text-align:center;color:var(--glc-muted);margin:0 0 22px;font-size:14px}
.lt-quotes .row{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.lt-quote{background:#fff;border:1px solid var(--glc-line);border-radius:18px;padding:22px;box-shadow:var(--glc-shadow-md)}
.lt-quote .stars{color:#f5b942;letter-spacing:2px;font-size:15px;margin-bottom:8px}
.lt-quote p{margin:0 0 12px;color:var(--glc-slate);font-size:16px;line-height:1.55}
.lt-quote cite{font-style:normal;font-weight:700;color:var(--glc-ink);font-size:14px}
.lt-quote cite span{display:block;font-weight:500;color:var(--glc-muted);font-size:12px}
.lt-quotes .more{text-align:center;margin-top:18px}
.lt-quotes .more a{color:var(--glc-accent);font-weight:700;text-decoration:none}
.lt-included{max-width:900px;margin:22px auto 0;display:grid;grid-template-columns:1fr 1fr;gap:16px;font-family:var(--glc-font)}
.lt-included>div{background:#fff;border:1px solid var(--glc-line);border-radius:16px;padding:18px 20px;box-shadow:var(--glc-shadow-sm);font-size:15px;color:var(--glc-slate);line-height:1.5}
.lt-included b{display:block;color:var(--glc-ink);margin-bottom:6px;font-size:15px}
.lt-callback{display:inline-flex;align-items:center;justify-content:center;margin-left:10px;padding:12px 22px;border-radius:999px;border:2px solid var(--glc-accent);color:var(--glc-accent);font-weight:700;text-decoration:none;background:#fff}
@media (max-width:768px){.lt-quotes .row{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;padding-bottom:8px}.lt-quote{flex:0 0 84%;scroll-snap-align:start}.lt-included{grid-template-columns:1fr}.lt-callback{margin:10px 0 0}.lt-urgent{font-size:14px}}
.glc-header{position:sticky;top:0;z-index:60}
.glc-hero h1{text-wrap:balance}
#lt-contact-bar{display:none}
@media (max-width:768px){
 .glc-wa-fab-wrap{display:none!important}
 body{padding-bottom:calc(var(--lcs-notice-height,0px) + 64px)!important}
 [data-analytics-notice]{bottom:calc(64px + env(safe-area-inset-bottom,0px))!important}
 #lt-contact-bar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:9990;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom));background:#fff;box-shadow:0 -4px 16px rgba(0,0,0,.14)}
 #lt-contact-bar a{flex:1;display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:12px;font:700 16px/1 var(--font-hanken,system-ui),sans-serif;text-decoration:none;color:#fff}
 #lt-contact-bar a.call{background:#0e5a72}
 #lt-contact-bar a.wa{background:#1e9e5a}
}
`;

// Home page only: a shorter page on phones.
export const HOME_CSS = `
.glc-hero h1 br{display:none}
@media (max-width:768px){
 .glc-hero h1{font-size:34px;line-height:1.12}
 .glc-services-grid{display:grid!important;grid-template-columns:1fr 1fr;gap:10px}
 .glc-service-card{padding:16px!important}
 .glc-service-card p{display:none}
 .glc-locations-grid,.glc-blog-grid{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:12px;padding-bottom:8px}
 .glc-locations-grid>*,.glc-blog-grid>*{flex:0 0 82%;scroll-snap-align:start}
 .glc-ai-card p{display:none}
 .glc-ai-card{padding:14px 18px}
 .glc-ai-grid{gap:8px}
 .glc-section{padding-top:44px;padding-bottom:44px}
}
`;
