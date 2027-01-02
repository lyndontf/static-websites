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
// Ad counting before a choice: care and agency sites only, no advert audiences, no Analytics, and never after a refusal
ok('only the care and agency sites count adverts before a choice', /ADS_COUNTING_BY_DEFAULT_SITES = \['centre', 'glc-hire'\];/.test(layout));
ok('counting only: no advert audiences and no Analytics', /const COUNT_ONLY = \{[^}]*ad_personalization: 'denied', analytics_storage: 'denied' \};/.test(notice));
ok('counting only starts with no choice, never after a refusal', /else if \(choice === null && counting\) loadGoogle\(gaId, adsIds, false\);/.test(notice));
ok('the tag script is fetched with the Analytics ID (none exists for the Ads ID)', /gtag\/js\?id=\$\{encodeURIComponent\(gaId\)\}/.test(notice));
ok('Analytics is switched off until Accept', /setGoogleDisabled\(analyticsIds\(gaId\), !full\)/.test(notice) && /'G-B4CY0P1C9M': \['G-L2C1YNHWE0'\]/.test(notice));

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
const attrSrc = readFileSync('src/lib/attribution.ts', 'utf8');
ok('attribution module sets no cookie and calls nothing but the visit-code save', !/document\.cookie|sendBeacon/.test(attrSrc) && (attrSrc.match(/fetch\(/g) || []).length === 1 && /function registerVisitToken[\s\S]*?fetch\(/.test(attrSrc));
// ── Plain wa.me links (no text) get the bar's sentence + Ref, only for an ad visit on the care site ──
{
  visit('https://genesiscare.com.my/?utm_source=adwords&utm_medium=ppc&utm_campaign=jan-kajang&gclid=TESTGCLID1234567890');
  ok('ad visit is recognised', A.isAdVisit() === true);
  visit('https://genesiscare.com.my/?utm_source=facebook&utm_medium=social&utm_campaign=x');
  ok('a social visit is not an ad visit', A.isAdVisit() === false);
  visit('https://genesiscare.com.my/');
  ok('an untagged visit is not an ad visit', A.isAdVisit() === false);
  ok('plain link gets text', A.plainWhatsAppHrefWithText('https://wa.me/60193340457', 'Hi (Ref: a)') === 'https://wa.me/60193340457?text=Hi%20(Ref%3A%20a)');
  ok('link with other params gets &text', A.plainWhatsAppHrefWithText('https://api.whatsapp.com/send?phone=60193340457', 'Hi') === 'https://api.whatsapp.com/send?phone=60193340457&text=Hi');
  ok('link with text is left alone', A.plainWhatsAppHrefWithText('https://wa.me/60193340457?text=Hello', 'Hi') === null);
  ok('non-WhatsApp link is left alone', A.plainWhatsAppHrefWithText('https://example.com/', 'Hi') === null);
  ok('anchor is kept', A.plainWhatsAppHrefWithText('https://wa.me/601#x', 'Hi') === 'https://wa.me/601?text=Hi#x');
  const ts = readFileSync('src/components/TrackingScript.tsx', 'utf8');
  ok('TrackingScript adds text only when the care site asks, for ad visits', /!next && plainWhatsApp && isAdVisit\(\)/.test(ts));
  ok('only the care site turns it on', /<TrackingScript plainWhatsApp=\{siteSlug === 'centre'\} \/>/.test(readFileSync('src/app/sites/[site]/layout.tsx', 'utf8')));
}
// ── Visit code for matching a WhatsApp chat to an ad click (Accept + gclid only) ──
{
  const sent = [];
  globalThis.fetch = (u, o) => { sent.push({ u, body: JSON.parse(o.body) }); return Promise.resolve({}); };
  process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://x.supabase.co';
  const base = 'https://genesiscare.com.my/?utm_source=adwords&utm_campaign=jan-kajang&gclid=TESTGCLID1234567890';
  visit(base, { choice: 'yes' });
  const t1 = A.withCampaignRef('Hi (Ref: GKJG2610-WB)');
  const m = /^Hi \(Ref: GKJG2610-WB, jan-kajang, ([a-z2-9]{4})\)$/.exec(t1);
  ok('Accept + gclid: the Ref gains a 4-character visit code', !!m);
  ok('...saved once with the click id and nothing else', sent.length === 1 && sent[0].body.form_type === 'wa_click' && sent[0].body.gclid === 'TESTGCLID1234567890' && sent[0].body.token === m?.[1] && Object.keys(sent[0].body).length === 3);
  ok('...same code and no second save on the next link', A.withCampaignRef('Other (Ref: GKJG2610-WB)').includes(m?.[1] ?? '?') && sent.length === 1);
  ok('...not added twice to text that has it', A.withCampaignRef(t1) === t1);
  sent.length = 0;
  globalThis.fetch = () => Promise.resolve({ status: 409 });
  visit(base, { choice: 'yes' });
  const t2 = A.withCampaignRef('Hi');
  await new Promise((r) => setTimeout(r, 5));
  ok('code already taken (409): forgotten, the next link draws a new one', /\(Ref: jan-kajang, [a-z2-9]{4}\)$/.test(t2) && sessionStorage.getItem('lcs_wa_token') === null);
  sent.length = 0;
  visit(base, { choice: 'no' });
  ok('declined: no code, nothing saved', A.withCampaignRef('Hi (Ref: GKJG2610-WB)') === 'Hi (Ref: GKJG2610-WB, jan-kajang)' && sent.length === 0);
  visit(base);
  ok('no choice yet: no code, nothing saved', A.withCampaignRef('Hi') === 'Hi (Ref: jan-kajang)' && sent.length === 0);
  visit('https://genesiscare.com.my/?utm_source=adwords&utm_campaign=jan-kajang', { choice: 'yes' });
  ok('Accept but no gclid: no code, nothing saved', A.withCampaignRef('Hi') === 'Hi (Ref: jan-kajang)' && sent.length === 0);
}
// ── Centre pages chat with the centre's own WhatsApp (Lyndon, 5 Dec 2026; src/lib/centre-whatsapp.ts) ──
const cwJs = ts.transpileModule(readFileSync('src/lib/centre-whatsapp.ts', 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019 } }).outputText;
const cwm = { exports: {} }; new Function('module', 'exports', cwJs)(cwm, cwm.exports);
const CW = cwm.exports;
const OWN = { klang: '60123210457', 'petaling-jaya': '60192950457', puchong: '60197590457', kajang: '60193340457', 'johor-bahru': '60192820457' };
ok('central line is 60193250457', CW.CENTRAL_WHATSAPP === '60193250457');
for (const [key, digits] of Object.entries(OWN)) {
  ok(`${key} uses its own number ${digits}`, CW.CENTRE_WHATSAPP[key].digits === digits);
  const nursing = key === 'kajang' ? 'nursing-home-kajang' : `nursing-home-in-${key}`;
  for (const page of [nursing, `dementia-care-in-${key}`, `old-folks-home-in-${key}`, `stroke-rehabilitation-in-${key}`]) {
    for (const path of [`/${page}`, `/zh/${page}`, `/${page}/`]) ok(`${path} -> ${key}`, CW.centreForPath(path) === key && CW.whatsAppForPath(path) === digits);
  }
}
for (const [area, key] of Object.entries({ bangsar: 'petaling-jaya', damansara: 'petaling-jaya', 'bukit-jalil': 'puchong', cheras: 'kajang', 'shah-alam': 'klang', johor: 'johor-bahru' })) {
  ok(`/elderly-care-in-${area} -> nearest centre ${key}`, CW.centreForPath(`/elderly-care-in-${area}`) === key && CW.centreForPath(`/zh/elderly-care-in-${area}`) === key);
}
for (const path of ['/', '/zh', '/our-services', '/zh/our-services', '/pricing', '/blog', '/blog/old-folks-home-in-klang-guide', '/legal/privacy-policy', '/careers',
  '/contact', '/our-locations', '/zh/our-locations', '/dementia-care', '/stroke-rehabilitation-centre', '/elderly-care-in-subang-jaya',
  '/elderly-care-in-selangor', '/nursing-home-in-kuala-lumpur', '/nursing-home-cost-malaysia', '/old-folks-home-in-klang-extra', '', null, undefined]) {
  ok(`group page ${JSON.stringify(path)} keeps the central line`, CW.centreForPath(path) === null && CW.whatsAppForPath(path) === '60193250457');
}
ok('a mobile becomes wa.me digits', CW.whatsAppDigits('+6012 321 0457') === '60123210457' && CW.whatsAppDigits('0193340457') === '60193340457' && CW.whatsAppDigits('+60192820457') === '60192820457');
ok('a landline cannot take WhatsApp: central line', CW.whatsAppDigits('+603 3382 1457') === '60193250457' && CW.whatsAppDigits('03-3382 1457') === '60193250457' && CW.whatsAppDigits('07-123 4567') === '60193250457');
ok('no phone: central line', CW.whatsAppDigits('') === '60193250457' && CW.whatsAppDigits(undefined) === '60193250457');
// the numbers must agree with the centre data the pages show (src/data/centres.ts) and the Quick Enquiry card
const centresSrc = readFileSync('src/data/centres.ts', 'utf8');
for (const [key, digits] of Object.entries(OWN)) {
  const at = centresSrc.indexOf(`slug: '${key === 'kajang' ? 'nursing-home-kajang' : `nursing-home-in-${key}`}'`);
  const phone = at < 0 ? undefined : /phone: '([^']+)'/.exec(centresSrc.slice(at))?.[1];
  ok(`centres.ts ${key} phone ${phone} is the same WhatsApp`, !!phone && CW.whatsAppDigits(phone) === digits);
  ok(`Quick Enquiry card ${key} WhatsApp is the same`, readFileSync('src/components/QuickEnquiryCard.tsx', 'utf8').includes(`wa: '${digits}'`));
}
// Google Ads "Centre WhatsApp click" / "Agency WhatsApp click" and GA4 whatsapp_click match the kind of link, never the number
for (const digits of [...Object.values(OWN), '60193250457']) {
  ok(`wa.me/${digits} counts as a WhatsApp click`, linkEventFor(`https://wa.me/${digits}`) === 'whatsapp_click' && linkEventFor(`https://wa.me/${digits}?text=Hi%20(Ref%3A%20GKLG2610-WB)`) === 'whatsapp_click');
  ok(`wa.me/${digits} with text gets the campaign ref`, (() => { visit('https://genesiscare.com.my/dementia-care-in-klang?utm_campaign=jan'); return A.whatsAppHrefWithCampaign(`https://wa.me/${digits}?text=Hi%20(Ref%3A%20GKLG2610-WB)`) === `https://wa.me/${digits}?text=Hi%20(Ref%3A%20GKLG2610-WB%2C%20jan)`; })());
}
const centreAdsScript = /ADS_WHATSAPP_CONVERSION_SITES\.includes\(siteSlug\)[\s\S]*?__html: `([^`]*)`/.exec(layout)?.[1] || '';
ok('the centre Ads WhatsApp conversion matches any wa.me / api.whatsapp.com link', /indexOf\('wa\.me'\)!==-1\|\|h\.indexOf\('api\.whatsapp\.com'\)!==-1/.test(centreAdsScript) && !/601\d{8,9}/.test(centreAdsScript));
ok('ConversionEvents and link-events never read a number', !/601\d{8,9}/.test(src) && !/601\d{8,9}/.test(readFileSync('src/lib/link-events.ts', 'utf8')));
// wiring: the Location & Contact button and the chat card use the page's centre
const lc = readFileSync('src/components/sections/LocationContact.tsx', 'utf8');
ok('Location & Contact WhatsApp is the centre card\'s own number', /href=\{`https:\/\/wa\.me\/\$\{whatsAppDigits\(centre\.phone\)\}`\}/.test(lc) && !lc.includes('wa.me/60193250457'));
const shell = readFileSync('src/components/SiteShell.tsx', 'utf8');
ok('the chat card is told the page\'s centre', /<WhatsAppWidget[\s\S]*?centre=\{centreForPath\(pathname\)\}/.test(shell));
const widget = readFileSync('src/components/WhatsAppWidget.tsx', 'utf8');
ok('the chat card uses the centre\'s own number when it has one', /const phone = own \? own\.digits : centralPhone;/.test(widget));
ok('the chat card keeps the routing code and campaign ref', /withCampaignRef\(code \? `\$\{typed\} \(Ref: \$\{code\}\)` : typed\)/.test(widget) && /wa\.me\/\$\{phone\}\?text=/.test(widget));
// an area page's Location & Contact card is the centre the page promotes, so its WhatsApp matches the chat card
for (const [file, key] of [['ElderlyCareBukitJalil', 'puchong'], ['ElderlyCareCheras', 'kajang']]) {
  const page = readFileSync(`src/components/pages/${file}.tsx`, 'utf8');
  // the whole page (figures, gallery, testimonials, card, "other centres") follows the promoted centre
  ok(`${file} is all ${key}, the promoted centre`, page.includes(`const centre = centres['${key}'];`) && page.includes('<LocationContact centre={centre} />')
    && page.includes('const otherCentres = getOtherCentres(centre.name);') && new RegExp(`name: '${key === 'kajang' ? 'Kajang' : 'Puchong'}'`).test(page)
    && /<AtAGlance highlights=\{centre\.highlights\} \/>/.test(page) && /<FacilityGallery images=\{centre\.facilityImages\}/.test(page) && /<Testimonials testimonials=\{centre\.testimonials\}/.test(page));
}
// /zh/ pages: the "other centres" line names the town in Chinese; English keeps the English name (centres.ts name stays the town)
const oc = readFileSync('src/components/sections/OtherCentres.tsx', 'utf8');
ok('zh "not near" line uses the Chinese town name', /l\.subtext\(resolvedLang === 'zh' \? \(CENTRE_NAME_ZH\[currentCentreName\] \|\| currentCentreName\) : currentCentreName\)/.test(oc));
for (const [en, zh] of [['Klang', '巴生'], ['Petaling Jaya', '八打灵再也'], ['Puchong', '蒲种'], ['Kajang', '加影'], ['Johor Bahru', '新山']]) {
  ok(`${en} -> ${zh} in the zh name list, and centres.ts name is still '${en}'`, oc.includes(`${/ /.test(en) ? `'${en}'` : en}: '${zh}'`) && centresSrc.includes(`    name: '${en}',`));
}
process.exit(bad ? 1 : 0);
