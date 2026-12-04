// Where each site's privacy page lives. Used by the analytics notice bar (layout.tsx) and the shared footer (SiteShell -> Footer).
// lcs keeps its mobile app's policy at the old address on purpose (the app store listings link to lifecaresystems.com.my/privacy), so its
// WEBSITE notice is at /website-privacy-notice. genesiscare.com.my (centre) moved its app policy to /legal/app-privacy-policy on
// 5 Dec 2026 and publishes the website and WhatsApp notice at /legal/privacy-policy (Chinese at /zh/legal/privacy-policy, Malay at
// /notis-privasi-laman-web); its old /website-privacy-notice address redirects there (next.config.js). A site with no entry shows
// the notice bar without a link.
export const PRIVACY_PATH: Record<string, string> = {
  centre: '/legal/privacy-policy',
  'glc-hire': '/privacy',
  lcs: '/website-privacy-notice',
  maids: '/privacy-notice',
  gta: '/privacy',
  'project-deo': '/privacy',
  stroke: '/privacy',
  dementia: '/privacy',
};
