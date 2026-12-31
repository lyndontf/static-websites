# Bahasa Malaysia pages (genesiscare.com.my)

BM pages live at `/ms` (homepage) and `/ms/<slug>` for the five centre pages (Klang, Kajang, Petaling Jaya, Puchong, Johor Bahru).

## How it works
- The English CMS page stays the only source. `translateToMs` (src/lib/ms-translate.ts) swaps its text, `alt`/`title`/`placeholder`/`aria-label`, the page's own scripts and its internal links, using the dictionaries in src/data/ms/strings.ts (keyed by the exact English text). It runs on the server, so search engines read Malay.
- Google review quotes are not in the dictionary on purpose: they stay in the author's own words.
- Routes: middleware rewrites `/ms...` to `/sites/centre.ms/ms/...`; `parseSiteParam` reads the `.ms` suffix. Other sites keep `/ms` as a CMS locale.
- Head tags: `<html lang="ms">`, canonical, hreflang en / ms / x-default, `og:locale ms_MY` (src/data/ms/meta.ts for titles).
- Forms: call-back, enquiry and WhatsApp messages send `lang: 'ms'`.

## Safety switch
`msEnabled()` (src/lib/ms-urls.ts): BM pages answer only on Vercel previews and locally. On production they return 404 until `MS_LIVE=1` is set (or the check is removed) after LT says yes.

## Adding a page
1. Add the slug to `MS_PAGE_SLUGS` (src/lib/ms-urls.ts) and a dictionary in src/data/ms/strings.ts and a title in meta.ts.
2. `node scripts/check-ms-coverage.mjs <slug>` (with the dev server running) lists English text left on the BM page.
3. Wording is checked by a Malay-speaking staff member before go-live.

## Rules
- Do not write that all five centres are JKM registered: only Klang and Kajang are. The PJ, Puchong and Johor Bahru pages say the application is pending (src/data/ms/strings-centres.ts).
- Reply promise: within 2 hours, 9 am to 6 pm; otherwise the next morning.

## Known gaps
- No BM booking, fees or cost-calculator pages yet: those links go to the English pages; calculator option names come from LCS in English.
- JSON-LD inside the CMS HTML stays English.
- Call-backs: LCS records the language as `en` unless `zh` (supabase function / migration 20281231520000); needs a small LCS change to store `ms`.
