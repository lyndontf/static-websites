# Care home site style (genesiscare.com.my)

Colours, shadows, gradients and texture for the care home site. The tokens are CSS variables in
`src/components/centreStyles.ts`; use them instead of new values. The Flutter app's style guide is separate.

- Colours: blue `#0e5a72` `#2c88a2` `#5faec1` `#9bcfda` `#eaf3f6`, ink `#173039`, gold `#f5b942`. Font: Hanken Grotesk.
- Shadows (teal-tinted): `--glc-shadow-sm` cards at rest, `--glc-shadow-md` quotes, `--glc-shadow-lg` hover, form, stats.
- Gradients: `--glc-grad-soft` tinted sections, `--glc-grad-deep` footer and call-to-action, `--glc-grad-gold` main button only.
- Texture: `--glc-texture`, a faint bloom mark, on tinted and deep sections only, never behind quotes or body text.
- Older pages built with Tailwind use `primary`, `secondary` and `gold`; `centreStyles.ts` points these at the palette above, so never give a page its own blue.
- The enquiry card is at most 460px wide: right-aligned beside hero text, centred when stacked.
