// Agensi (glc-hire) look: stronger top banner, section backgrounds and closing call to action, and a shorter phone home page.
// CSS only: no scripts, no images, so nothing extra to download. Colours are the site's own (--glc-teal #2E6478, ink #1F3A42, gold #F5B72E).
// Gold sits on edges and lines only, never behind words. Movement is a small lift on hover, off for visitors who prefer less motion.
// The classes (glc-*) come from the CMS pages; see docs/STYLE-WEB.md ("Agensi look").

const CSS = `
/* Top banner: soft gold light top right, teal top left, a faint dot texture. */
section:has(> .glc-hero-grid){
  background-image:radial-gradient(900px 420px at 88% -8%,rgba(245,183,46,.22),transparent 60%),radial-gradient(1000px 520px at 0% 0%,rgba(46,100,120,.14),transparent 62%),radial-gradient(rgba(46,100,120,.10) 1px,transparent 1.3px)!important;
  background-size:auto,auto,22px 22px!important;
}
.glc-hero-grid>img{box-shadow:0 26px 60px -30px rgba(18,48,58,.45)!important}
@media (min-width:768px){.glc-hero-grid>img{box-sizing:border-box!important;padding:0 12px 12px 0!important;background:linear-gradient(135deg,#FFD66B 0%,#F5B72E 45%,#E2891C 100%)!important;box-shadow:0 26px 60px -30px rgba(18,48,58,.45)!important}}
.glc-hero-stats{background-image:linear-gradient(135deg,#2E6478 0%,#357085 100%)!important}

/* Tinted sections fade in and out of white and carry the faint texture. */
.glc-section--tint{
  background-image:radial-gradient(rgba(46,100,120,.08) 1px,transparent 1.3px),linear-gradient(180deg,#fff 0,#EDF3F5 80px,#EDF3F5 calc(100% - 80px),#fff 100%);
  background-size:22px 22px,auto;
}
/* Statistics band: the site's own teal (#2E6478, a little lighter to the right) with a gold top line. Not near-black. */
.glc-section--dark{
  background-image:radial-gradient(rgba(255,255,255,.07) 1px,transparent 1.3px),linear-gradient(135deg,#2E6478 0%,#357085 100%)!important;
  background-size:22px 22px,auto!important;border-top:4px solid #F5B72E;
}
/* Labels on the teal bands: pale enough for 4.5:1 or better on #2E6478 to #357085. */
.glc-section--dark .glc-stat-row__label,.glc-hero-stats .glc-stat-row__label{color:#e6f4f8!important}
/* Closing call to action: teal to gold, the gold kept to the far corner away from the words. */
.glc-cta{
  background-image:radial-gradient(520px 260px at 12% 0%,rgba(255,255,255,.12),transparent 70%),linear-gradient(118deg,#2E6478 0%,#357085 62%,#B8860F 135%)!important;
  box-shadow:0 30px 60px -36px rgba(18,48,58,.55);
}
.glc-cta h2,.glc-cta p{color:#fff!important}
/* Cards fade up as they scroll into view: no script, only where the browser supports it, off for reduced motion. */
@media (prefers-reduced-motion:no-preference){@supports (animation-timeline:view()){
@keyframes lcs-rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
.glc-section .glc-card{animation:lcs-rise linear both;animation-timeline:view();animation-range:entry 0% entry 40%}
}}
/* Small gold rule before each section label. */
.glc-eyebrow::before{content:"";display:inline-block;width:22px;height:3px;margin-right:8px;vertical-align:middle;border-radius:2px;background:#F5B72E}
@media (hover:hover) and (prefers-reduced-motion:no-preference){
  .glc-card{transition:transform .2s ease,box-shadow .2s ease}
  .glc-card:hover{transform:translateY(-3px);box-shadow:0 22px 44px -28px rgba(18,48,58,.4)}
}

/* Phones, every page: card rows of four (and rows of six) sit two across instead of one under another. Below 360px they stay single. */
@media (min-width:360px) and (max-width:767px){
  .glc-grid-4,.glc-grid-3:has(>:nth-child(6)){grid-template-columns:1fr 1fr!important;gap:10px!important}
  :is(.glc-grid-4,.glc-grid-3:has(>:nth-child(6)))>.glc-card,:is(.glc-grid-4,.glc-grid-3:has(>:nth-child(6)))>.glc-feature{padding:14px!important}
  :is(.glc-grid-4,.glc-grid-3:has(>:nth-child(6)))>*  h3{font-size:15px!important;line-height:1.25!important}
  :is(.glc-grid-4,.glc-grid-3:has(>:nth-child(6)))>*  p{font-size:13px!important;line-height:1.45!important}
}

/* Phones: a shorter home page. Cards sit two across or swipe sideways instead of stacking one under another. */
@media (max-width:767px){
  .glc-section{padding-top:40px!important;padding-bottom:40px!important}
  #why .glc-grid-3,#process .glc-grid-4{grid-template-columns:1fr 1fr!important;gap:10px!important}
  #why .glc-card,#process .glc-card{padding:14px!important}
  #why .glc-feature h3,#process .glc-card h3{font-size:15px!important;line-height:1.25!important}
  #why .glc-feature p,#process .glc-card p{font-size:13px!important;line-height:1.45!important}
  #why .glc-feature__icon{width:36px!important;height:36px!important;margin-bottom:8px!important}
  #services .glc-grid-3,#more-ways .glc-grid-3,#stories .glc-grid-4{
    display:flex!important;gap:12px!important;overflow-x:auto;scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;
    margin-inline:-20px;padding:4px 20px 14px;scrollbar-width:none}
  #services .glc-grid-3::-webkit-scrollbar,#more-ways .glc-grid-3::-webkit-scrollbar,#stories .glc-grid-4::-webkit-scrollbar{display:none}
  #services .glc-grid-3>*,#more-ways .glc-grid-3>*,#stories .glc-grid-4>*{flex:0 0 82%;scroll-snap-align:start}
}
`;

export default function AgencyLook() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
