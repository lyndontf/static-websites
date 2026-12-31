/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      // Each value can be overridden per site with a CSS variable; the care home site does so in centreStyles.ts.
      colors: {
        primary: {
          DEFAULT: 'rgb(var(--c-p, 34 156 208) / <alpha-value>)',
          50: 'rgb(var(--c-p50, 230 244 250) / <alpha-value>)',
          100: 'rgb(var(--c-p100, 204 233 245) / <alpha-value>)',
          200: 'rgb(var(--c-p200, 153 211 235) / <alpha-value>)',
          300: 'rgb(var(--c-p300, 102 189 224) / <alpha-value>)',
          400: 'rgb(var(--c-p400, 51 167 214) / <alpha-value>)',
          500: 'rgb(var(--c-p500, 34 156 208) / <alpha-value>)',
          600: 'rgb(var(--c-p600, 27 127 170) / <alpha-value>)',
          700: 'rgb(var(--c-p700, 22 98 131) / <alpha-value>)',
          800: 'rgb(var(--c-p800, 16 68 93) / <alpha-value>)',
          900: 'rgb(var(--c-p900, 11 39 54) / <alpha-value>)',
        },
        secondary: {
          DEFAULT: 'rgb(var(--c-s, 9 183 211) / <alpha-value>)',
          50: 'rgb(var(--c-s50, 230 249 252) / <alpha-value>)',
          500: 'rgb(var(--c-s500, 9 183 211) / <alpha-value>)',
          600: 'rgb(var(--c-s600, 7 146 168) / <alpha-value>)',
        },
        gold: {
          DEFAULT: 'rgb(var(--c-g, 250 181 21) / <alpha-value>)',
          50: 'rgb(var(--c-g50, 254 247 230) / <alpha-value>)',
          500: 'rgb(var(--c-g500, 250 181 21) / <alpha-value>)',
        },
        bloom: {
          900: '#0e5a72',
          700: '#2c88a2',
          500: '#5faec1',
          300: '#9bcfda',
          50: '#eaf3f6',
          ink: '#173039',
          slate: '#33424a',
          muted: '#7a8a92',
          line: '#e4eaed',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
