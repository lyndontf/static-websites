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
 --glc-texture:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'%3E%3Cg fill='%230e5a72' fill-opacity='.028'%3E%3Cpath d='M40 52c-6-6-10-10-10-13 0-3 2-5 5-5 3 0 4 1 5 3 1-2 2-3 5-3 3 0 5 2 5 5 0 3-4 7-10 13z'/%3E%3Cpath d='M120 132c-6-6-10-10-10-13 0-3 2-5 5-5 3 0 4 1 5 3 1-2 2-3 5-3 3 0 5 2 5 5 0 3-4 7-10 13z'/%3E%3C/g%3E%3C/svg%3E");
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

// The look layer: rhythm, depth, headings, icons, photos and motion for every page (docs/STYLE-WEB.md, "Look").
export const LOOK_CSS = `
:root{
 --lt-card:linear-gradient(180deg,#fff 0%,#f9fcfd 100%);
 --lt-edge:#dfecf0;
 --lt-wave:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 48' preserveAspectRatio='none'%3E%3Cpath fill='%23fff' d='M0 48V30c240 20 480 20 720-2s480-26 720-6v26z'/%3E%3C/svg%3E");
 --lt-glow:radial-gradient(900px 420px at 88% -10%,rgba(155,207,218,.38),transparent 62%),radial-gradient(620px 360px at -8% 110%,rgba(245,185,66,.16),transparent 60%);
}
/* 1. section rhythm: tinted sections get a soft gradient and the faint bloom texture */
section.glc-section[style*="background"]:not([style*="#fff"]),section.bg-gray-50,section[class*="bg-[#f4f8fb]"],section[class*="bg-[#edf1f3]"]{
 background-image:var(--glc-texture),linear-gradient(180deg,#fbfdfe 0%,#eaf3f6 100%)!important;background-size:160px 160px,auto!important}
/* 2. dark sections: two soft lights, and a gentle wave under the top banner */
section.hero-dark::before,.glc-svc-hero::before,.glc-svc-cta::before,.glc-final-cta::before,.loc-hero::before,.loc-cta::before{content:"";position:absolute;inset:0;background:var(--lt-glow);pointer-events:none;z-index:1}
section.hero-dark,.glc-svc-cta,.glc-final-cta,.loc-hero,.loc-cta{position:relative;overflow:hidden}
section.hero-dark>div:last-child,.glc-svc-cta>div,.glc-final-cta>div,.loc-hero>div:last-child,.loc-cta>div:last-child{position:relative;z-index:2}
section:has(h1)::after,.glc-svc-hero::after,.loc-hero::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:34px;background:var(--lt-wave) center/100% 100% no-repeat;pointer-events:none;z-index:1}
/* 3. headings: a short gold rule by each small label, tighter titles */
.glc-eyebrow::before,p[class*="uppercase"][class*="tracking-widest"][class*="text-primary"]::before{content:"";display:inline-block;vertical-align:middle;width:26px;height:3px;margin:-2px 10px 0 0;border-radius:3px;background:var(--glc-grad-gold)}
main h2,section h2{letter-spacing:-.022em}
.text-center h2,.glc-sec-head h2{text-wrap:balance}
/* long articles: a teal bar by each heading, pictures with depth */
article>div h2{padding-left:14px;border-left:4px solid #2c88a2}
article>div img{border-radius:20px;box-shadow:var(--glc-shadow-lg)}
article>section.cms-hero::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:34px;background:var(--lt-wave) center/100% 100% no-repeat;pointer-events:none}
/* blog cards behave like the other cards */
a[class*="border-bloom-line"]{box-shadow:var(--glc-shadow-md)!important;transition:transform .25s ease,box-shadow .25s ease}
a[class*="border-bloom-line"]:hover{transform:translateY(-4px);box-shadow:var(--glc-shadow-lg)!important}
/* 4. cards: depth, a teal edge, lift and a gold-to-teal line on hover */
.glc-card,.glc-service-card,.glc-svc-feature,.glc-loc-card,.glc-loc-team-card,.glc-svc-loc-card,.glc-blog-card,.glc-ai-card,.glc-step,.glc-content-step,.glc-content-tier,.glc-content-leader,.glc-loc-review-card,.glc-faq-list details,
section :is(div,a,li,article,details)[class*="border"][class*="rounded-"]:is([class*="bg-white"],[class*="bg-[#f8fafc]"]):not(.hp-enquiry):not([class*="rounded-full"]){
 background-image:var(--lt-card);border-color:var(--lt-edge)!important;box-shadow:var(--glc-shadow-md);transition:transform .25s ease,box-shadow .25s ease}
:is(.glc-card,.glc-service-card,.glc-svc-feature,.glc-loc-card,.glc-loc-team-card,.glc-svc-loc-card,.glc-blog-card),section :is(div,a)[class*="border"][class*="rounded-"][class*="bg-white"][class*="p-6"]{position:relative}
:is(.glc-card,.glc-service-card,.glc-svc-feature,.glc-loc-card,.glc-loc-team-card,.glc-svc-loc-card,.glc-blog-card):hover,section :is(div,a)[class*="border"][class*="rounded-"][class*="bg-white"][class*="p-6"]:hover{transform:translateY(-4px);box-shadow:var(--glc-shadow-lg)}
:is(.glc-card,.glc-service-card,.glc-svc-feature,.glc-loc-team-card),section :is(div,a)[class*="border"][class*="rounded-"][class*="bg-white"][class*="p-6"]{overflow:hidden}
:is(.glc-card,.glc-service-card,.glc-svc-feature,.glc-loc-team-card)::after,section :is(div,a)[class*="border"][class*="rounded-"][class*="bg-white"][class*="p-6"]::after{content:"";position:absolute;left:0;right:0;top:0;height:4px;background:linear-gradient(90deg,#f5b942,#2c88a2);opacity:0;transition:opacity .25s ease}
:is(.glc-card,.glc-service-card,.glc-svc-feature,.glc-loc-team-card):hover::after,section :is(div,a)[class*="border"][class*="rounded-"][class*="bg-white"][class*="p-6"]:hover::after{opacity:1}
details[open]{border-left:4px solid #2c88a2!important}
/* 5. icons: white on a teal gradient */
.glc-service-card__icon,.glc-svc-feature__icon,section div[class*="bg-primary/10"]:is([class*="w-10"],[class*="w-12"],[class*="w-14"]){background:var(--glc-grad-deep)!important;box-shadow:0 8px 18px -8px rgba(14,90,114,.6)}
.glc-service-card__icon svg,.glc-svc-feature__icon svg,section div[class*="bg-primary/10"]:is([class*="w-10"],[class*="w-12"],[class*="w-14"]) svg{color:#fff!important;stroke:#fff}
/* numbers in the fact rows */
section.bg-gray-50 [class*="font-extrabold"][class*="text-primary"],.glc-stats b{background:linear-gradient(135deg,#0e5a72,#2c88a2);-webkit-background-clip:text;background-clip:text;color:transparent}
.glc-hero .glc-stats b,.glc-svc-hero .glc-stats b{background:none;color:#fff}
/* 6. photos: softer corners, depth, a slow zoom */
.glc-svc-hero__image,.glc-why-grid img,.glc-svc-2col img,section div[class*="overflow-hidden"][class*="rounded-"]:has(>img){border-radius:20px;box-shadow:var(--glc-shadow-lg)}
section div[class*="overflow-hidden"][class*="rounded-"]>img,.glc-loc-card img,.glc-blog-card img{transition:transform .6s ease}
section div[class*="overflow-hidden"][class*="rounded-"]:hover>img,.glc-loc-card:hover img,.glc-blog-card:hover img{transform:scale(1.045)}
/* 7. motion: content rises into place as it is reached; off for anyone who prefers less motion */
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
 .glc-sec-head,.glc-card,.glc-svc-feature,.glc-step,.glc-content-step,.glc-content-tier,.glc-loc-team-card,.glc-svc-loc-card,.lt-quote,.glc-svc-2col>*,section [class*="grid"]>[class*="rounded-"]{animation:lt-rise linear both;animation-timeline:view();animation-range:entry 0% entry 55%}
 @keyframes lt-rise{from{opacity:.25;translate:0 26px}to{opacity:1;translate:0 0}}
}}
/* 8. one top banner for every page: same height and padding, a photo (lib/hero-photo.ts) under one teal wash, and the wave */
section:has(h1),.lt-hero{position:relative;overflow:hidden;box-sizing:border-box;min-height:720px;align-content:center;
 padding-top:40px!important;padding-bottom:48px!important;color:#fff;
 background:linear-gradient(105deg,rgba(14,90,114,.93) 0%,rgba(26,110,137,.82) 48%,rgba(44,136,162,.55) 100%),var(--lt-photo) center/cover no-repeat #0e5a72!important}
/* each page's own banner picture and washes are replaced by the one above */
section:has(h1)>img,section:has(h1)>.absolute,.glc-hero__bg,.glc-hero__overlay,.glc-svc-hero__bg,.glc-svc-hero__overlay{display:none!important}
section:has(h1)>.relative{padding-top:0!important;padding-bottom:0!important}
.glc-legal-hero h1,.glc-legal-hero p,.glc-legal-hero div,.glc-legal-hero span,.lt-hero h1,.lt-hero p,.lt-hero span,.lt-hero div{color:#fff!important}
.lt-hero::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:34px;background:var(--lt-wave) center/100% 100% no-repeat;pointer-events:none}
.lt-hero>*{position:relative;z-index:1}
/* headers that sit inside a page column stretch to the full width */
.lt-hero.lt-bleed{margin:-40px calc(50% - 50vw) 40px;padding-left:calc(50vw - 50%);padding-right:calc(50vw - 50%)}
@media (min-width:640px){.lt-hero.lt-bleed{margin-top:-64px}}
main{overflow-x:clip}
/* reading pages (notices, a blog post, a job advert): the same banner, shorter */
.glc-legal-hero{min-height:360px}
.lt-job>h1,.lt-post{color:#fff!important;border-radius:20px;
 background:linear-gradient(105deg,rgba(14,90,114,.93) 0%,rgba(26,110,137,.82) 48%,rgba(44,136,162,.55) 100%),var(--lt-photo) center/cover no-repeat #0e5a72}
.lt-job>h1{margin:-32px -32px 24px!important;border-radius:12px 12px 0 0;min-height:240px;align-content:end;padding:32px}
.lt-post{min-height:300px;align-content:end;padding:32px;margin-bottom:32px}
.lt-post *{color:#fff!important}
.lt-post>:last-child{margin-bottom:0}
@media (max-width:767px){
 section:has(h1),.lt-hero{min-height:520px;padding-top:44px!important;padding-bottom:56px!important}
 .glc-legal-hero{min-height:280px}
 .lt-post{min-height:240px;padding:24px 20px}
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
