// Self-check for src/lib/link-events.ts and its use in src/components/ConversionEvents.tsx, and for the WhatsApp / form attribution in
// src/lib/attribution.ts (static-websites#8 rebuilt) (run: node scripts/test-link-events.mjs)
import { readFileSync } from 'node:fs';
import ts from 'typescript';
const js = ts.transpileModule(readFileSync('src/lib/link-events.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const m = { exports: {} }; new Function('module', 'exports', js)(m, m.exports);
const { linkEventFor } = m.exports;
let bad = 0; const ok = (name, cond) => { console.log(cond ? 'ok  ' : 'FAIL', name); if (!cond) bad++; };
const is = (href, want) => ok(`${JSON.stringify(href)} -> ${want}`, linkEventFor(href) === want);

is('tel:+60312345678', 'click_to_call'); is('TEL:0312345678', 'click_to_call');
is('mailto:info@example.com', 'email_click'); is('MailTo:info@example.com?subject=Hi', 'email_click'); is('mailto:', 'email_click');
is('https://wa.me/60123456789', 'whatsapp_click'); is('//wa.me/60123456789?text=Hi', 'whatsapp_click');
is('https://api.whatsapp.com/send?phone=60123456789', 'whatsapp_click');
is('', null); is('/contact', null); is('#top', null); is('https://example.com/', null); is('https://example.com/?next=mailto:a@b.c', null);
is('javascript:void(0)', null); is(' mailto:a@b.c', null); is('https://example.com/telephone', null);

// the component must send only page_path, only through the guarded send(), and must not load analytics itself
const src = readFileSync('src/components/ConversionEvents.tsx', 'utf8');
ok('component sends the classified event with page_path only', /const eventName = linkEventFor\(href\);\s*if \(eventName\) send\(eventName, \{ page_path: location\.pathname \}\);/.test(src));
ok('component calls gtag only if it is a function', /typeof w\.gtag === 'function'/.test(src));
ok('component does not load or define gtag', !/createElement\('script'\)|googletagmanager|w\.gtag\s*=(?!=)|dataLayer/.test(src));
// Google Ads: nothing is sent unless the site has conversion actions, and only for an accepted form or a WhatsApp / phone tap
ok('a test account request is a lead', /test_account: 'application'/.test(src));
ok('an accepted form sends only the conversion address', /const sendTo = ads\?\.forms\[formType\];\s*if \(sendTo\) send\('conversion', \{ send_to: sendTo \}\);/.test(src));
ok('only a WhatsApp or phone tap counts as an Ads click', /ads\?\.contactClick && \(eventName === 'whatsapp_click' \|\| eventName === 'click_to_call'\)/.test(src));
ok('a WhatsApp-only action ignores phone taps', /if \(ads\?\.whatsappClick && eventName === 'whatsapp_click'\) send\('conversion', \{ send_to: ads\.whatsappClick \}\);/.test(src));
const actions = readFileSync('src/lib/ads-conversions.ts', 'utf8');
ok('the agency reports its own WhatsApp action', /'glc-hire': \{\s*forms: \{\},\s*whatsappClick: 'AW-837607499\/ZvO8CNi72sIdEMvAs48D',\s*\}/.test(actions));
const layout = readFileSync('src/app/sites/[site]/layout.tsx', 'utf8');
ok('the agency does not also report the care home action', /ADS_WHATSAPP_CONVERSION_SITES = \['centre'\];/.test(layout));
ok('lcs never loads the Genesis Life Care Ads tag', /OWN_ADS_ACCOUNT_SITES = \['lcs'\]/.test(layout) && /!OWN_ADS_ACCOUNT_SITES\.includes\(siteSlug\)/.test(layout));
ok('Ads conversions wait for the site setting', /ads=\{settings\.google_ads_id \? ADS_CONVERSIONS\[siteSlug\] : undefined\}/.test(layout));
const notice = readFileSync('src/components/AnalyticsNotice.tsx', 'utf8');
// The cookie bar names Google Ads wherever an Ads tag would load (it used to mention Ads only where ConversionEvents reported Ads actions,
// which left out the centre site although its Ads tag and WhatsApp conversion run there).
ok('the cookie bar names Google Ads wherever an Ads tag loads', /adsIds=\{adsTagIds\(settings\.google_ads_id, siteSlug\)\}/.test(layout) && /adsIds\.length \? t\.ads : t\.ga/.test(notice));
ok('no Google tag in <head>: gtag.js loads only from the consent bar', !/googletagmanager\.com\/gtag\/js/.test(layout) && /googletagmanager\.com\/gtag\/js/.test(notice));
ok('Consent Mode v2 default is set before any config', notice.indexOf("'consent', 'default'") > -1 && notice.indexOf("'consent', 'default'") < notice.indexOf("w.gtag('config', gaId)"));
ok('the bar offers Accept and Necessary only', /necessary: 'Necessary only'/.test(notice) && /accept: 'Accept'/.test(notice));

// ── Attribution (src/lib/attribution.ts): UTM tags in sessionStorage, sent only with a form; campaign "Ref:" in WhatsApp text ──
const attrJs = ts.transpileModule(readFileSync('src/lib/attribution.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const am = { exports: {} }; new Function('module', 'exports', attrJs)(am, am.exports);
const A = am.exports;
const store = () => { const d = new Map(); return { getItem: (k) => (d.has(k) ? d.get(k) : null), setItem: (k, v) => d.set(k, String(v)), removeItem: (k) => d.delete(k), _d: d }; };
const visit = (url, { choice = null, referrer = '' } = {}) => {
  const u = new URL(url);
  globalThis.window = { location: { search: u.search, pathname: u.pathname, hostname: u.hostname } };
  globalThis.document = { referrer };
  globalThis.sessionStorage = store();
  globalThis.localStorage = store();
  if (choice) localStorage.setItem('lcs_analytics_choice', choice);
  A.captureAttribution();
};
const go = (url) => { const u = new URL(url); window.location = { search: u.search, pathname: u.pathname, hostname: u.hostname }; A.captureAttribution(); };

visit('https://genesiscare.com.my/');
ok('no tags: nothing stored, no ref', sessionStorage._d.size === 0 && A.campaignRef() === undefined && A.withCampaignRef('Hi') === 'Hi');
ok('no tags: WhatsApp links unchanged', A.whatsAppHrefWithCampaign('https://wa.me/60193250457?text=Hi') === null);
ok('nothing in a cookie, nothing in localStorage', localStorage._d.size === 0);

visit('https://genesiscare.com.my/old-folks-home-in-klang?utm_source=test&utm_campaign=check&fbclid=abc&gclid=xyz');
ok('tags kept in sessionStorage only', sessionStorage._d.has('lcs_attr') && localStorage._d.size === 0);
ok('campaign ref is the utm_campaign', A.campaignRef() === 'check');
ok('plain text gains (Ref: campaign)', A.withCampaignRef('Hello') === 'Hello (Ref: check)');
ok('a routing code stays first, campaign after it', A.withCampaignRef('Hi (Ref: GKLG2610-WB)') === 'Hi (Ref: GKLG2610-WB, check)');
ok('Maids style "Ref: CODE" also gets the campaign', A.withCampaignRef('Hi. Ref: IAPG2611-WB') === 'Hi. Ref: IAPG2611-WB, check');
ok('not added twice', A.withCampaignRef('Hi (Ref: check)') === 'Hi (Ref: check)');
ok('centre page code is still the page code', A.pageWhatsAppCode() === 'GKLG2610-WB');
ok('wa.me link with text gets the ref, %20 spaces', A.whatsAppHrefWithCampaign('https://wa.me/60193250457?text=Hi%20there') === 'https://wa.me/60193250457?text=Hi%20there%20(Ref%3A%20check)');
ok('api.whatsapp.com link keeps phone and gets the ref', A.whatsAppHrefWithCampaign('https://api.whatsapp.com/send?phone=60192240457&text=Hi.%20Ref%3A%20IAPG2611-WB') === 'https://api.whatsapp.com/send?phone=60192240457&text=Hi.%20Ref%3A%20IAPG2611-WB%2C%20check');
ok('a link with no pre-filled text is left alone', A.whatsAppHrefWithCampaign('https://wa.me/60193250457') === null);
ok('a link already carrying the ref is left alone', A.whatsAppHrefWithCampaign('https://wa.me/1?text=Hi%20(Ref%3A%20check)') === null);
ok('other links are left alone', A.whatsAppHrefWithCampaign('https://example.com/?text=Hi') === null && A.whatsAppHrefWithCampaign('tel:+60312345678') === null);
let meta = A.formMetadata({ lang: 'en' });
ok('form (Necessary only / no choice): UTM tags sent, ad click ids not', meta.utm?.utm_source === 'test' && meta.utm?.utm_campaign === 'check' && !('gclid' in meta.utm) && !('fbclid' in meta.utm));
ok('form carries the landing page', meta.landing === '/old-folks-home-in-klang');
localStorage.setItem('lcs_analytics_choice', 'no');
ok('form after "Necessary only": no click ids', !('fbclid' in A.formMetadata().utm));
localStorage.setItem('lcs_analytics_choice', 'yes');
meta = A.formMetadata();
ok('form after Accept: click ids sent too', meta.utm?.fbclid === 'abc' && meta.utm?.gclid === 'xyz');
go('https://genesiscare.com.my/contact?utm_campaign=other');
ok('first tagged landing of the visit wins', A.campaignRef() === 'check' && A.formMetadata().landing === '/old-folks-home-in-klang');

visit('https://genesiscare.com.my/?gclid=only');
ok('click id alone: no campaign ref, and not sent before Accept', A.campaignRef() === undefined && A.formMetadata().utm === undefined);

visit('https://genesiscare.com.my/?utm_campaign=gk2610-fb');
ok('an LCS code in utm_campaign becomes the visit code', A.pageWhatsAppCode() === 'GK2610-FB' && A.formMetadata().code === 'GK2610-FB');
ok('...and is not repeated in the WhatsApp text', A.withCampaignRef('Hi (Ref: GK2610-FB)') === 'Hi (Ref: GK2610-FB)');
visit('https://genesiscare.com.my/?utm_campaign=Jan%202027%20%2F%20Klang%20visits%20%26%20more%20and%20a%20very%20long%20tail');
ok('long / odd campaign names are cut short and readable', A.campaignRef() === 'Jan-2027-Klang-visits-more-and' && A.campaignRef().length <= 30);
visit('https://genesiscare.com.my/?utm_campaign=%2F%2F%2F');
ok('a campaign of only symbols gives no ref', A.campaignRef() === undefined);
globalThis.sessionStorage = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
ok('storage blocked: no throw, no ref', (() => { A.captureAttribution(); return A.campaignRef() === undefined && A.withCampaignRef('Hi') === 'Hi'; })());

// wiring: the chat widgets and every tapped WhatsApp link use it; the booking form sends the same attribution as the contact forms
const tracking = readFileSync('src/components/TrackingScript.tsx', 'utf8');
ok('tapped WhatsApp links are rewritten in the capture phase', /whatsAppHrefWithCampaign\(href\)/.test(tracking) && /addEventListener\('click', onClick, true\)/.test(tracking));
ok('the tracking component sends nothing itself', !/fetch\(|sendBeacon|XMLHttpRequest|gtag|fbq|document\.cookie/.test(tracking));
ok('centre chat widget adds the campaign', /withCampaignRef\(code \? `\$\{typed\} \(Ref: \$\{code\}\)` : typed\)/.test(readFileSync('src/components/WhatsAppWidget.tsx', 'utf8')));
ok('Maids chat widget adds the campaign', /withCampaignRef\(`\$\{typed\} Ref: \$\{code\}`\)/.test(readFileSync('src/components/MaidsWhatsAppWidget.tsx', 'utf8')));
const sb = readFileSync('src/lib/supabase.ts', 'utf8');
ok('booking sends code / utm / landing with the form', /form_type: 'booking', \.\.\.booking,\s*code: meta\.code, utm: meta\.utm, landing: meta\.landing/.test(sb));
ok('attribution module sets no cookie and calls nothing', !/document\.cookie|fetch\(|sendBeacon/.test(readFileSync('src/lib/attribution.ts', 'utf8')));
process.exit(bad ? 1 : 0);
