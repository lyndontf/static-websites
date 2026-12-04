// Self-check for src/lib/link-events.ts and its use in src/components/ConversionEvents.tsx (run: node scripts/test-link-events.mjs)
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
process.exit(bad ? 1 : 0);
