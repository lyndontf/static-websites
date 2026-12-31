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

New pages use the existing class patterns so they pick this up without their own CSS.

### Top banner (every page)

One standard for all care home pages, English and Chinese: 720px high on desktop and 520px on phones (taller only when the content needs it), a photo under one teal wash, and the wave. Legal notices, blog posts and job adverts use a shorter version. The photo of each page is in `src/data/page-coverage.json` (`photos`); a new page needs one, and `scripts/test-page-coverage.mjs` fails without it. The Chinese page uses the same photo. No photos of recognisable residents without consent on record.
