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
.lt-urgent{background:var(--glc-grad-deep);color:#fff;text-align:center;padding:10px 16px;font:500 15px/1.5 var(--glc-font);border-bottom:2px solid #f5b942}
.lt-urgent b{font-weight:800}
.lt-urgent a{color:#fff;font-weight:800;text-decoration:underline;text-underline-offset:3px;margin:0 8px;white-space:nowrap}
.lt-urgent small{font-size:13px;opacity:.9}
/* costs and what happens next (lib/decision-blocks.ts), people (lib/team-faces.ts) */
.lt-cost{max-width:1200px;margin:0 auto;padding:48px 24px;font-family:var(--glc-font);scroll-margin-top:90px}
.lt-cost__card{display:grid;grid-template-columns:1.15fr 1fr 1fr;gap:20px;border-radius:24px;padding:28px}
.lt-cost h2{font-size:28px;line-height:1.2;font-weight:800;color:var(--glc-ink);margin:10px 0 8px}
.lt-cost p{color:var(--glc-slate);font-size:16px;line-height:1.55;margin:0 0 16px}
.lt-cost .lt-cost__price{font-size:20px;font-weight:800;color:#0e5a72;margin:0 0 8px}
.lt-cost__go{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}
.lt-cost__go a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 22px;border-radius:999px;font-weight:700;font-size:16px;text-decoration:none}
.lt-cost__main{background:var(--glc-grad-gold);color:#173039!important;box-shadow:0 10px 22px -12px rgba(200,140,20,.8)}
.lt-cost__more{border:2px solid #2c88a2;color:#0e5a72!important;background:#fff}
.lt-cost .lt-cost__fine{font-size:13px;margin:0;color:var(--glc-muted)}
.lt-cost__box{background:#f2f8fa;border-radius:18px;padding:20px 22px}
.lt-cost__box.is-extra{background:#fdf6e7}
.lt-cost__box h3{font-size:17px;font-weight:800;color:var(--glc-ink);margin:0 0 12px}
.lt-cost__box ul{list-style:none;margin:0;padding:0}
.lt-cost__box li{position:relative;padding-left:28px;margin:0 0 10px;font-size:15px;line-height:1.45;color:var(--glc-slate)}
.lt-cost__box li::before{content:"\\2713";position:absolute;left:0;top:1px;width:19px;height:19px;border-radius:50%;background:#2c88a2;color:#fff;font:700 12px/19px var(--glc-font);text-align:center}
.lt-cost__box.is-extra li::before{content:"+";background:#b97a0a}
.lt-next{font-family:var(--glc-font);text-align:left}
.lt-next__title{font-size:14px;font-weight:800;color:var(--glc-ink);margin-bottom:12px}
.lt-next ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,1fr);gap:20px 36px}
.lt-next li{position:relative;display:grid;grid-template-columns:46px 1fr;column-gap:14px;align-items:center;font-size:15px;line-height:1.4}
.lt-next li i{grid-row:1/3;display:flex;align-items:center;justify-content:center;width:46px;height:46px;border-radius:50%;background:var(--glc-grad-gold);color:#173039;box-shadow:0 8px 16px -8px rgba(200,140,20,.8)}
/* an arrow between one step and the next */
.lt-next li+li::before{content:"";position:absolute;left:-26px;top:50%;width:9px;height:9px;margin-top:-5px;border:solid #2c88a2;border-width:2px 2px 0 0;transform:rotate(45deg)}
.lt-steps{max-width:1200px;margin:0 auto;padding:20px 24px 4px}
/* Google's logo beside Google reviews and ratings (lib/google-logo.ts): on white, never recoloured */
img.lt-g{display:inline-block!important;box-sizing:border-box;width:20px!important;height:20px!important;max-width:none;flex:none;padding:2px;margin:0 6px 0 0!important;vertical-align:-5px;background:#fff;border-radius:50%!important;box-shadow:none!important;transform:none!important}
/* a review under a centred banner's words is centred too; the small print under a paragraph clears it */
:is([style*="text-align:center"],[style*="text-align: center"],.text-center,.glc-svc-hero>.glc-container)>.lt-hero-review,[style*="align-items:center"]>.lt-hero-review{margin:28px auto 0!important;border-left:0!important;padding:0!important;text-align:center!important;max-width:600px!important}
:is([style*="text-align:center"],[style*="text-align: center"],.text-center,.glc-svc-hero>.glc-container)>.lt-hero-review::before,[style*="align-items:center"]>.lt-hero-review::before{content:"";display:block;width:56px;height:3px;border-radius:3px;margin:0 auto 18px;background:#f5b942}
.glc-svc-hero p+p{margin-top:12px!important}
div.lt-hero-review span.lt-stars.lt-stars{color:#f5b942!important}
.lt-g-whole,.flex>span.rounded-full:has(>img.lt-g),.flex>span.text-gold:has(>img.lt-g){white-space:nowrap}
.flex:has(>span.rounded-full>img.lt-g),.flex:has(>span.text-gold>img.lt-g){flex-wrap:wrap;row-gap:8px}
@media(max-width:767px){.glc-svc-hero__badge:has(img.lt-g){font-size:11px;letter-spacing:.03em}}
.lt-g-pair{font-weight:inherit;font-style:normal;color:inherit}
.lt-label{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#1d7fa3}
.lt-next li b{align-self:end;font-size:16px}.lt-next li span{align-self:start}
.lt-next__title,.lt-next li b{color:var(--glc-ink)!important}
.lt-next li span{color:var(--glc-slate)!important}
.lt-next li span{text-wrap:balance}
section:has(>div>form)>.lt-next,section>.lt-next{border:0;margin-top:24px;padding:22px 24px;border-radius:20px;background:#fff;box-shadow:var(--glc-shadow-md)}
.lt-steps>.lt-next{margin-top:0}
.lt-team{padding:64px 24px;font-family:var(--glc-font)}
.glc-content-leader{width:100%;max-width:640px;margin-left:auto;margin-right:auto}
.lt-team__head{text-align:center;max-width:620px;margin:0 auto 32px}
.lt-team__head h2{font-size:32px;line-height:1.2;font-weight:800;color:var(--glc-ink);margin:10px 0}
.lt-team__head p{font-size:16px;color:var(--glc-slate);margin:0}
.lt-faces{display:flex;flex-wrap:wrap;justify-content:center;gap:20px;max-width:1100px;margin:0 auto}
.lt-face{flex:0 1 250px;text-align:center;border-radius:20px;padding:26px 18px;box-shadow:var(--glc-shadow-md)}
.lt-face img,.lt-face__initials{width:112px;height:112px;border-radius:50%;object-fit:cover;margin:0 auto 14px;display:block;border:4px solid #fff;box-shadow:0 0 0 2px #f5b942}
.lt-face__initials{background:var(--glc-grad-deep);color:#fff;font:800 34px/104px var(--glc-font)}
.lt-face h3{font-size:17px;font-weight:800;color:var(--glc-ink);margin:0 0 4px}
.lt-face p{font-size:14px;font-weight:600;color:#1d7fa3;margin:0}
.lt-faces.has-text>.glc-loc-team-card{flex:0 1 250px}
@media (max-width:900px){.lt-cost__card{grid-template-columns:1fr;padding:22px 18px}.lt-cost{padding:32px 16px}.lt-cost h2{font-size:24px}.lt-cost__go a{flex:1 1 100%}
 .lt-next ol{grid-template-columns:1fr;gap:16px}.lt-next li+li::before{content:none}.lt-steps{padding:16px 16px 4px}section>.lt-next{padding:18px}
 .lt-urgent small{display:none}.lt-team{padding:44px 16px}.lt-team__head h2{font-size:25px}
 .lt-faces{flex-direction:column;gap:12px}.lt-face,.lt-faces.has-text>.glc-loc-team-card{flex:none;width:100%}
 .lt-face{display:grid;grid-template-columns:72px 1fr;column-gap:16px;text-align:left;padding:16px;align-items:center}
 .lt-face img,.lt-face__initials{grid-row:1/3;width:72px;height:72px;margin:0;border-width:3px}.lt-face__initials{font-size:22px;line-height:66px;text-align:center}
 .lt-face h3{align-self:end}.lt-face p{align-self:start}}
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
 /* each button is as wide as its words plus an equal share of the room left; very large text goes to two lines inside it */
 #lt-contact-bar a{flex:1 1 auto;display:flex;align-items:center;justify-content:center;min-height:48px;padding:4px 8px;border-radius:12px;text-align:center;font:700 16px/1.15 var(--font-hanken,system-ui),sans-serif;text-decoration:none;color:#fff}
 #lt-contact-bar a.call{background:#0e5a72}
 #lt-contact-bar a.wa{background:#1e9e5a}
 #lt-contact-bar a.book{background:linear-gradient(180deg,#f9c04a 0%,#f5b942 55%,#eaa728 100%);color:#173039}
 /* a phone number stays on one line */
 .glc-contact-card__value,.hp-eq-phone,main :is(a[href^="tel:"],p a[href*="wa.me"]):not(:has(*)):not([class*="btn"]){white-space:nowrap}
}
@media (max-width:374px){
 #lt-contact-bar{gap:6px;padding-left:8px;padding-right:8px}
 #lt-contact-bar a{padding:4px 6px;font-size:15px}
 .glc-hero__grid,.glc-svc-hero__grid{padding-left:16px!important;padding-right:16px!important}
 .glc-enquiry,.hp-enquiry{padding-left:18px!important;padding-right:18px!important}
}
`;

// The look layer: rhythm, depth, headings, icons, photos and motion for every page (docs/STYLE-WEB.md, "Look").
export const LOOK_CSS = `
:root{
 --glc-font:"Hanken Grotesk",system-ui,-apple-system,"Segoe UI",sans-serif;--glc-ink:#173039;--glc-slate:#33424a;--glc-muted:#7a8a92;--glc-line:#e4eaed;--glc-blue-050:#eaf3f6;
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
 .glc-sec-head,.glc-card,.glc-svc-feature,.glc-step,.glc-content-step,.glc-content-tier,.glc-loc-team-card,.glc-svc-loc-card,.lt-quote,.lt-cost__box,.lt-face,.lt-team__head,.glc-service-card,.glc-svc-2col>*,section:not(:has(h1)) .text-center>h2,section:not(:has(h1)) h2+p,section [class*="grid"]>[class*="rounded-"]{animation:lt-rise linear both;animation-timeline:view();animation-range:entry 0% entry 55%}
 @keyframes lt-rise{from{opacity:.25;translate:0 26px}to{opacity:1;translate:0 0}}
}}
/* 9. bolder: tinted bands that fade in and out of white, gold edges on the cards that matter, answers to a touch */
section.glc-section[style*="background"]:not([style*="#fff"]),section.bg-gray-50,.lt-team,section[class*="bg-[#f4f8fb]"],section[class*="bg-[#edf1f3]"]{
 background-image:radial-gradient(700px 340px at 96% 18%,rgba(245,185,66,.17),transparent 65%),radial-gradient(760px 420px at 0% 82%,rgba(63,160,186,.20),transparent 65%),var(--glc-texture),linear-gradient(180deg,#fff 0%,#e3f0f4 22%,#dcecf1 78%,#fff 100%)!important;background-size:auto,auto,160px 160px,auto!important}
.lt-cost__card,.lt-steps>.lt-next,.lt-face,.lt-quote,.glc-enquiry,.hp-enquiry{border:2px solid transparent!important;background:linear-gradient(#fff,#fff) padding-box,linear-gradient(135deg,#f5b942 0%,#fbe3ab 38%,#9bcfda 70%,#f5b942 100%) border-box!important}
.lt-cost__card{box-shadow:var(--glc-shadow-lg)}
.lt-jobs-card .glc-btn{width:100%;justify-content:center;margin-top:6px}
.lt-jobs-card__pool{border-top:1px solid #dfe9ed;margin:24px 0 6px!important;padding-top:20px}
.lt-jobs-card__more{display:inline-flex;align-items:center;min-height:44px;color:#0e5a72;font-weight:700;text-decoration:underline;text-underline-offset:3px}
/* 10. three stronger backgrounds (LT, 31 Dec 2026), in these three places only: statistics, reviews, the closing "Book a visit" */
.glc-stats,.lt-stats{background:linear-gradient(115deg,#062c39 0%,#0c4f64 48%,#1b7088 100%)!important;border-top:3px solid #f5b942!important}
.glc-stats{border-color:#f5b942 transparent transparent!important;box-shadow:0 22px 44px -18px rgba(3,30,40,.65);backdrop-filter:none!important}
.glc-stats b,.glc-stats__num,.lt-stats [class*="font-extrabold"],.lt-stats [class*="font-black"]{background:none!important;color:#fff!important;-webkit-text-fill-color:#fff}
.glc-stats__label,.lt-stats [class*="text-gray"],.lt-stats [class*="text-[#"]{color:#d5e8ee!important}
.glc-stats__icon svg{stroke:#f5b942!important}
.lt-reviews,.lt-quotes,.glc-section:has(.glc-loc-review-card){position:relative;isolation:isolate;background:none!important}
.lt-reviews::before,.lt-quotes::before,.glc-section:has(.glc-loc-review-card)::before{content:"";position:absolute;z-index:-1;top:0;bottom:0;left:50%;width:100vw;transform:translateX(-50%);background:url(/images/paper.webp),linear-gradient(180deg,#fdf4e0 0%,#f9e6c1 100%);background-size:180px 180px,auto}
main{overflow-x:clip}
.lt-quotes{padding-bottom:40px}
:is(.lt-reviews,.lt-quotes,.glc-section:has(.glc-loc-review-card)) :is(.glc-eyebrow,.sub,.more a,a:not([class*="rounded"]),[class*="uppercase"]){color:#0b4a5e!important}
:is(.lt-reviews,.lt-quotes,.glc-section:has(.glc-loc-review-card)) :is(h2+p,h2+div,h2+div *):not(.lt-stars,[class*="text-gold"],img){color:#3b4d55!important}
.glc-loc-review-card__meta,.lt-quote cite span,.lt-reviews [class*="text-gray-400"]{color:#5b6b73!important}
.glc-stats__icon svg[fill="#fff"]{fill:#f5b942!important}
.lt-cta,.glc-svc-cta:not([style*="radius"]),.glc-final-cta,.loc-cta,section.hero-dark:not(:has(h1)){background:linear-gradient(112deg,#0b4a5e 0%,#0e5a72 48%,#1b6a80 72%,#7fa488 86%,#f5b942 99%)!important}
:is(.lt-cta,.glc-svc-cta:not([style*="radius"]),.glc-final-cta,.loc-cta,section.hero-dark:not(:has(h1)))::before{background:none!important}
.glc-final-cta{background:radial-gradient(22% 62% at 101% 104%,#f5b942 0%,rgba(245,185,66,.8) 38%,rgba(245,185,66,0) 100%),linear-gradient(112deg,#0b4a5e 0%,#0e5a72 60%,#1b6a80 100%)!important}
.glc-final-cta p{color:#fff!important}
.glc-final-cta__body a:first-of-type{background:var(--glc-grad-gold)!important;color:#173039!important;border-color:transparent!important}
.glc-svc-cta__card>div:last-child:not([class*="contact"]),.glc-svc-cta__card__fine{color:#56666e!important}
.glc-svc-cta__card .glc-eyebrow{color:#0e5a72!important}
.glc-svc-cta__card :is(p,.glc-contact-card__label,.glc-enquiry__field-label,.glc-enquiry__fine,[class*="label"],[class*="fine"]):not(.glc-eyebrow){color:#56666e!important}
@media(max-width:900px){.lt-cta,.glc-svc-cta:not([style*="radius"]),.glc-final-cta,.loc-cta,section.hero-dark:not(:has(h1)){background:linear-gradient(172deg,#0b4a5e 0%,#0e5a72 55%,#1f748a 80%,#f5b942 100%)!important}.glc-final-cta{background:linear-gradient(172deg,#0b4a5e 0%,#0e5a72 60%,#1f748a 90%,#f5b942 101%)!important}.glc-final-cta__body{padding-bottom:84px!important}}
#open-jobs,#talent-pool{scroll-margin-top:90px}
#open-jobs{padding-bottom:0}#open-jobs>div{margin-bottom:0!important}
.cms-html-page:has(>.cms-html-page #open-jobs)>.grid{width:min(1000px,calc(100% - 40px));margin-left:auto;margin-right:auto}
.lt-face{transition:transform .25s ease,box-shadow .25s ease}
.lt-face:hover{transform:translateY(-4px);box-shadow:var(--glc-shadow-lg)}
a[class*="rounded"],button,.glc-btn,.lt-cost__go a,.lt-callback{transition:transform .18s ease,box-shadow .18s ease,background-color .18s ease,color .18s ease}
.lt-cost__go a:hover,.glc-btn:hover{transform:translateY(-2px)}
@media (prefers-reduced-motion:no-preference){
 a[class*="rounded"]:active,button:active,.glc-btn:active,.lt-cost__go a:active,.lt-callback:active{transform:scale(.96)}
 :is(.glc-card,.glc-service-card,.glc-svc-feature,.glc-loc-card,.glc-blog-card,.lt-face,.lt-quote):active{transform:scale(.985)}
 section div[class*="overflow-hidden"][class*="rounded-"]:active>img{transform:scale(1.06)}
}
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
/* 11. the footer of every page (Footer.tsx) */
.lt-foot{font-family:var(--glc-font);background:linear-gradient(180deg,#0d4f64 0%,#093b4b 100%);color:#d5e6ec;font-size:16px;line-height:1.5}
.lt-foot *{box-sizing:border-box}
.lt-foot a{color:inherit;text-decoration:none}
.lt-foot a:hover{color:#fff;text-decoration:underline;text-underline-offset:3px}
.lt-foot :is(a,button,summary):focus-visible{outline:3px solid #f5b942;outline-offset:2px;border-radius:6px}
.lt-foot__cta{background:rgba(255,255,255,.07);border-bottom:1px solid rgba(255,255,255,.12)}
.lt-foot__cta>div{max-width:1240px;margin:0 auto;padding:20px 24px;display:flex;align-items:center;gap:12px}
.lt-foot__cta p{margin:0 auto 0 0;color:#d5e6ec}
.lt-foot__cta b{display:block;font-size:20px;font-weight:800;color:#fff}
.lt-foot__cta a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:0 20px;border-radius:999px;font-weight:700;white-space:nowrap}
.lt-foot__cta a:hover{text-decoration:none}
.lt-foot__cta .is-gold{background:linear-gradient(180deg,#f9c04a 0%,#f5b942 55%,#eaa728 100%);color:#173039}
.lt-foot__cta .is-line{border:1.5px solid rgba(255,255,255,.45);color:#fff}
/* the page's own closing "Book a visit" section already says it */
body:has(.glc-svc-cta,.glc-final-cta,.loc-cta,.lt-cta,section.hero-dark~section.hero-dark) .lt-foot__cta{display:none}
.lt-foot__main{max-width:1240px;margin:0 auto;padding:52px 24px 40px;display:grid;grid-template-columns:1.35fr 1.1fr 1.15fr 1.15fr .85fr;gap:36px}
.lt-foot__logo{display:flex;align-items:center;gap:11px}
.lt-foot__logo:hover{text-decoration:none!important}
.lt-foot__logo svg{width:44px;height:44px;flex:none}
.lt-foot__logo b{display:block;font-size:19px;font-weight:800;line-height:1.1;letter-spacing:-.01em;color:#fff;white-space:nowrap}
.lt-foot__logo i{display:block;margin-top:4px;font-style:normal;font-size:10px;font-weight:600;letter-spacing:.28em;text-transform:uppercase;color:#a9d8e1}
.lt-foot__brand p{margin:16px 0;color:#d5e6ec;max-width:300px}
.lt-foot__rating{text-decoration:none!important;display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px;padding:9px 14px;border-radius:12px;background:#fff;color:#33424a!important;font-size:14px}
.lt-foot__rating b{font-size:17px;color:#173039}
.lt-foot__rating .lt-g{margin:0;width:18px;height:18px}
.lt-foot__stars{color:#e59a0c}
.lt-foot__social{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.lt-foot__social a{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;transition:background .15s}
.lt-foot__social a:hover{background:rgba(255,255,255,.22)}
.lt-foot__social b{font-size:12px;font-weight:800;letter-spacing:-.02em}
.lt-foot__social svg{width:20px;height:20px}
.lt-foot__col h2{margin:0 0 10px;font-size:16px;line-height:1.4}
.lt-foot__col h2 button{padding:0;border:0;background:none;font:800 16px/1.4 var(--glc-font);color:#fff;cursor:default;transform:none!important}
.lt-foot__links>a,.lt-foot__links details a{display:block;padding:5px 0;font-size:15px}
.lt-foot__links summary{display:inline-flex;align-items:center;gap:6px;padding:5px 0;font-size:15px;font-weight:700;color:#f5b942;cursor:pointer;list-style:none}
.lt-foot__links summary::-webkit-details-marker{display:none}
.lt-foot__links summary::after{content:"+";font-size:18px;line-height:1}
.lt-foot__links details[open] summary::after{content:"\\2212"}
.lt-foot__centre{padding:5px 0 7px;font-size:15px;line-height:1.4}
.lt-foot__centre a{display:block}
.lt-foot__centre a:first-child{font-weight:700;color:#fff}
.lt-foot__base{border-top:1px solid rgba(255,255,255,.14);font-size:14px;color:#b5d0d9}
.lt-foot__base>div{max-width:1240px;margin:0 auto;padding:18px 24px 22px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px}
.lt-foot__base a+a{margin-left:18px}
.lt-foot__soft{flex-basis:100%;font-size:13px}
@media (max-width:1100px) and (min-width:769px){.lt-foot__main{grid-template-columns:repeat(4,1fr);gap:28px}.lt-foot__brand{grid-column:1/-1}.lt-foot__cta>div{flex-wrap:wrap}.lt-foot__cta p{flex-basis:100%}}
@media (max-width:768px){
 .lt-foot__cta{display:none} /* the bar at the bottom of the screen has the same three buttons */
 .lt-foot__main{display:block;padding:32px 20px 8px}
 .lt-foot__brand{margin-bottom:24px}
 .lt-foot__col{border-top:1px solid rgba(255,255,255,.16)}
 .lt-foot__col:last-child{border-bottom:1px solid rgba(255,255,255,.16)}
 .lt-foot__col h2{margin:0}
 .lt-foot__col h2 button{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:54px;font-size:17px;text-align:left;cursor:pointer}
 .lt-foot__col h2 button::after{content:"";width:9px;height:9px;margin-right:4px;border:solid #f5b942;border-width:0 2.5px 2.5px 0;transform:rotate(45deg);transition:transform .2s}
 .lt-foot__col.is-open h2 button::after{transform:rotate(-135deg)}
 .lt-foot__links{display:none;padding-bottom:14px}
 .lt-foot__col.is-open .lt-foot__links{display:block}
 .lt-foot__links>a,.lt-foot__links details a,.lt-foot__links summary{display:flex;align-items:center;min-height:44px;font-size:16px}
 .lt-foot__centre{display:flex;align-items:center;justify-content:space-between;padding:0;font-size:16px}
 .lt-foot__centre a{display:flex;align-items:center;min-height:44px}
 .lt-foot__base>div{display:block;padding:18px 20px 24px}
 .lt-foot__base span{display:block;margin-bottom:8px}
 .lt-foot__base span a{display:inline-block;margin:0 18px 0 0!important;padding:8px 0}
}
/* 12. side by side: the left and right columns start and end together */
.glc-step{flex:1 1 auto;align-items:center}
@media (min-width:901px){
 .glc-ai-layout{align-items:stretch!important}
 .glc-ai-left{display:flex;flex-direction:column}
 .glc-ai-shot{flex:1 0 auto;object-fit:cover}
 .glc-tour-layout{align-items:stretch!important}
 .glc-tour-stage{height:100%}
 .glc-svc-2col>div>:last-child{margin-bottom:0}
 .glc-svc-2col>img{align-self:stretch;height:0;min-height:max(440px,100%)}
}
/* 13. Trust (lib/trust.ts): links to the Google reviews, and the one sister site that helps on a page */
.lt-check{max-width:920px;margin:36px auto 0;text-align:center;font-family:var(--glc-font)}
.lt-check__title{display:block;font-size:18px;font-weight:800;color:var(--glc-ink)}
.lt-check p{margin:6px 0 0!important;font-size:15px;color:var(--glc-slate)}
.lt-check__links{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:14px 0 12px}
.lt-check a{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 18px;border:1px solid #c9dfe6;border-radius:999px;background:#fff;color:#0e5a72;font-size:15px;font-weight:700;text-decoration:none;box-shadow:var(--glc-shadow-sm);transition:border-color .2s,box-shadow .2s}
.lt-check a:hover{border-color:#1d7fa3;box-shadow:var(--glc-shadow-md)}
.lt-check a .lt-g{margin:0!important}
.lt-check p+.lt-check__links a{padding:8px 15px}
.lt-check small{display:block;font-size:13px;color:var(--glc-muted)}
.lt-kin{padding:48px 24px;font-family:var(--glc-font);background:#fff}
.lt-kin h2{font-size:24px;line-height:1.25;font-weight:800;color:var(--glc-ink);margin:8px 0;letter-spacing:-.02em;text-wrap:balance}
.lt-kin p{margin:0;font-size:16px;line-height:1.55;color:var(--glc-slate)}
.lt-kin small{display:block;margin-top:10px;font-size:13px;color:var(--glc-muted)}
.lt-kin__card{display:grid;grid-template-columns:1fr auto;align-items:center;gap:32px;max-width:1000px;margin:0 auto;padding:30px 34px;border:1px solid #d5e6ec;border-left:5px solid #f5b942;border-radius:20px;background:linear-gradient(100deg,#f4f9fb 0%,#fff 100%);box-shadow:var(--glc-shadow-sm)}
.lt-kin__card>a{display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:10px 24px;border:2px solid #0e5a72;border-radius:999px;background:#fff;color:#0e5a72;font-size:16px;font-weight:700;text-align:center;text-decoration:none;transition:background .2s,color .2s}
.lt-kin__card>a:hover{background:#0e5a72;color:#fff}
.lt-kin__head{max-width:640px;margin:0 auto 26px;text-align:center}
.lt-kin__grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;max-width:1000px;margin:0 auto}
.lt-kin__grid a{display:block;padding:18px 20px;border:1px solid #d5e6ec;border-radius:16px;background:#fff;text-decoration:none;box-shadow:var(--glc-shadow-sm);transition:border-color .2s,box-shadow .2s}
.lt-kin__grid a:hover{border-color:#1d7fa3;box-shadow:var(--glc-shadow-md)}
.lt-kin__grid b{display:block;font-size:16px;color:#0e5a72}
.lt-kin__grid span{display:block;margin-top:4px;font-size:14px;color:var(--glc-slate)}
@media (max-width:768px){.lt-kin{padding:32px 16px}.lt-kin h2{font-size:21px}.lt-kin__card{grid-template-columns:1fr;gap:18px;padding:22px 20px}.lt-kin__grid{grid-template-columns:1fr;gap:10px}.lt-kin__grid a{padding:14px 18px}}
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
