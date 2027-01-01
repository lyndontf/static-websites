# Care home site style (genesiscare.com.my)

Colours, shadows, gradients and texture for the care home site. The tokens are CSS variables in
`src/components/centreStyles.ts`; use them instead of new values. The Flutter app's style guide is separate.

- Colours: blue `#0e5a72` `#2c88a2` `#5faec1` `#9bcfda` `#eaf3f6`, ink `#173039`, gold `#f5b942`. Font: Hanken Grotesk.
- Shadows (teal-tinted): `--glc-shadow-sm` cards at rest, `--glc-shadow-md` quotes, `--glc-shadow-lg` hover, form, stats.
- Gradients: `--glc-grad-soft` tinted sections, `--glc-grad-deep` footer and call-to-action, `--glc-grad-gold` main button only.
- Texture: `--glc-texture`, a faint bloom mark, on tinted and deep sections only, never behind quotes or body text.
- Older pages built with Tailwind use `primary`, `secondary` and `gold`; `centreStyles.ts` points these at the palette above, so never give a page its own blue.
- The enquiry card is at most 460px wide: right-aligned beside hero text, centred when stacked.

## Look (`LOOK_CSS` in `centreStyles.ts`)

1. Tinted sections: soft gradient plus the bloom texture. White sections stay plain, so the page alternates.
2. Dark banners and call-to-action bands: two soft lights; the top banner ends in a shallow wave.
3. Small section labels carry a short gold rule. Titles are balanced and slightly tight.
4. Cards: white-to-mist fill, teal edge, soft shadow; they lift and show a gold-to-teal line on hover.
5. Icons: white on a teal gradient.
6. Photos: 20px corners, deep shadow, slow zoom on hover.
7. Content rises into place on scroll, only where the browser supports it and motion is not reduced.

8. Bolder accents: tinted sections fade in and out of white with a teal and a gold glow; the enquiry card, cost card, quotes
   and team cards have a gold-to-teal edge. Keep that edge for these cards only, so they stand out.
9. Buttons, cards and photos press in slightly when touched. Fact numbers count up once, but never ratings (`countUp` in `CentreContact.tsx`).
   Both are off for visitors who prefer less motion. No other movement: many readers are older or on slow phones.

10. Three stronger backgrounds, in these places only: statistics bands (deep teal, gold top line, white numbers; `lt-stats`),
    reviews sections (warm cream with `images/paper.webp`; `lt-reviews`) and the closing "Book a visit" section (teal to gold;
    `lt-cta`). Words never sit on the gold end. CMS pages get them through their own classes in `centreStyles.ts`.

New pages use the existing class patterns so they pick this up without their own CSS.

### Top banner (every page)

One standard for all care home pages, English and Chinese: 720px high on desktop and 520px on phones (taller only when the content needs it), a photo under one teal wash, and the wave. Legal notices, blog posts and job adverts use a shorter version. The photo of each page is in `src/data/page-coverage.json` (`photos`); a new page needs one, and `scripts/test-page-coverage.mjs` fails without it. The Chinese page uses the same photo. No photos of recognisable residents without consent on record.

### Blocks that help a family decide

- `src/lib/decision-blocks.ts`: the "Need a place this week?" line above the banner, the cost card (included and billed
  separately), and "What happens next", a slim row of three steps right below the banner on every page whose banner holds
  the enquiry card (never inside the card: it made the card taller than the text beside it). CMS pages get them in `CmsHtmlRenderer`, pages written in code use
  `components/DecisionBlocks.tsx`. The words must match `/pricing` and `/admissions`.
- `src/lib/google-logo.ts` / `components/GoogleG.tsx`: Google's own logo (`public/images/google-g.png`, never recoloured)
  sits beside every Google rating and review label. Never beside a review that did not come from Google.
- Family reviews in the banner are set per page in `src/data/page-coverage.json`, word for word from Google.
- `src/data/team.ts`: who leads each centre. It is the only list; update it when someone joins or leaves. Photos are 400px
  square in `public/images/team/`; without one the card shows initials.
- No countdowns, "only 2 left" or similar unless the number is true and kept up to date.

## Header, menu and footer (centre site)

- One header, one footer on every page. The lists and every label (English, Chinese, a slot for Malay) are in `src/lib/nav.ts`. The look is `MENU_CSS` in
  `src/lib/centre-menu.ts` (header) and part 11 of `centreStyles.ts` (footer). Coded pages use `Header.tsx`; pages from the CMS have their own header swapped and
  their own footer dropped by `addCentreMenu`. Never edit a header or footer inside a CMS page.
- Header: 76px, 60px once scrolled (phones 62 and 54), white, slightly see-through with blur when scrolled. "Book a visit" is the only gold button. The current
  section has a gold line under it.
- Language: a globe and a list (`src/lib/lang-switch.ts`). It lands on the same page in the other language.
- Phones: logo, language and menu button on one row. Call, WhatsApp and Book a visit are in the bar at the bottom of the screen, also over the open menu, so
  they are not repeated in the menu or the footer.
- Footer: the row with Book a visit, Call and WhatsApp hides where the page ends with its own "Book a visit" section, and on phones. Lists open and close on phones.
- Narrow phones (down to 280px) and large text: each button in the bottom bar is as wide as its words plus an equal share of the room left, at least 6px clear at each side. The name in the header gives way before the menu button does. A phone number never breaks over two lines.
- Tap targets are at least 44px on phones.

## Side by side

- Two cards or columns next to each other start and end together: let the grid stretch them, never a fixed height on one side. A photo beside text fills the
  height of the text (`object-fit: cover`). Short text beside a taller card or photo is centred on it.
- A heading with a long list of cards goes above the list, not beside it.

## Trust

- Every Google rating must be checkable: a reviews section ends with "Check it for yourself", which opens the centre's own Google page (all five on a page that
  is not one centre's). The date comes from `GOOGLE_RATINGS_AS_OF`; change it only after reading the figures again.
- Reviews are quoted word for word, with the month where we have it. Four-star reviews are shown as four stars.
- Sister sites: at most one "From our group" card on a page, just above the closing "Book a visit", and only where that site answers the visitor's next question
  (`CARDS` in `src/lib/trust.ts`). It always says the site belongs to the same group. `/our-ecosystem` lists them all. No blocks of links on every page.
- The footer shows the company's legal name and registration number.
