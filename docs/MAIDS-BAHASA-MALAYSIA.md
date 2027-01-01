# maidsinmalaysia.com in Bahasa Malaysia (/ms)

Live pages: `/ms` (home) and `/ms/<slug>` for every page in `MAIDS_MS_SLUGS` (`src/lib/maids-ms-urls.ts`): all published pages except the privacy notice.

## How it works
- The page is the English CMS row with its text swapped for the wording in `src/data/maids-ms/units.json` (`units` = English text -> Malay, `meta` = Malay title and description per slug). Same engine as strokerehab.my / dementia.my (`src/lib/html-i18n.ts`, `translateBlocks`). An edit to the English page (design edits included) shows on the Malay page at once; a new or reworded English sentence stays English there until it has an entry.
- The site's own labels (menu, buttons, forms, cost tables, labelled boxes) are in `src/lib/maids-ms-ui.ts`, used by `T` / `useT` in `MaidsLang.tsx` on any `/ms` path.
- Request path: `middleware.ts` rewrites `/ms/<slug>` to `/sites/maids.ms/ms/<slug>`; `.ms` on the site param writes `<html lang="ms">` and the Malay header and footer. A `/ms/...` address with no Malay page redirects (307) to the English page.
- hreflang (en, ms, zh, x-default) is on the English, Malay and Chinese versions of each page; the sitemap lists the Malay addresses.

## Check coverage
```
NEXT_PUBLIC_SUPABASE_URL=... NEXT_PUBLIC_SUPABASE_ANON_KEY=... node --experimental-strip-types scripts/check-maids-ms.mts [--all] [--strict] [--dump file.json]
```
Lists English texts with no Malay wording. Run it after an English edit.

## Undo
Empty `MAIDS_MS_SLUGS` (every `/ms` address then redirects to English), or revert the PR.

## Caveat
The Malay was written from the English claims, with no new claims. It has not been checked by a fluent Malay speaker. The WhatsApp messages that prefill on the buttons are still English.
