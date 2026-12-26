/** @type {import('next').NextConfig} */
/**
 * Redirect rules that apply to genesiscare.com.my only. redirects() below is shared by every site on this deployment, so a bare
 * '/companion-care' rule would also rewrite that path on the other sites. www.genesiscare.com.my never reaches these: it is
 * redirected to the apex before (Vercel domain setting, middleware.ts).
 */
function centreOnly(pairs, permanent = true) {
  return pairs.map(([source, destination]) => ({
    source,
    destination,
    permanent,
    has: [{ type: 'host', value: 'genesiscare.com.my' }],
  }));
}

/**
 * Redirect rules for agency.genesiscare.com.my (CMS site glc-hire) only, for the same reason as centreOnly above: redirects()
 * is shared by every site on this deployment.
 */
function agencyOnly(pairs, permanent = true) {
  return pairs.map(([source, destination]) => ({
    source,
    destination,
    permanent,
    has: [{ type: 'host', value: 'agency.genesiscare.com.my' }],
  }));
}

const nextConfig = {
  trailingSlash: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hztfeqfnvwzkaeiwldmd.supabase.co',
      },
      {
        protocol: 'https',
        hostname: 'genesiscare.com.my',
      },
    ],
  },
  async headers() {
    return [
      {
        // Security headers on every page of every site.
        // The Content-Security-Policy is REPORT-ONLY for now: it blocks nothing, and every violation is logged by
        // /api/csp-report, so it can be tightened from real traffic before it is enforced. 'unsafe-inline' stays in
        // script-src because the CMS pages carry their own inline scripts (see A5 notes in the PR).
        // 2026-11-08: the first 12 hours of reports (/api/csp-report) showed only these gaps, now allowed: Google Ads and Analytics
        // hosts (googleads.g.doubleclick.net, ad.doubleclick.net, www.googleadservices.com, analytics.google.com, www.google.com),
        // the sites' own CSS and scripts hosted in Supabase storage, and the OpenStreetMap embed on the centre location pages.
        // 2026-11-10: the 9 Nov reports (100 in two days, all genesiscare.com.my bar one) added: Google's country hosts that Ads and
        // Analytics beacons are sent to for Malaysian visitors (www.google.com.my, .sg, .hk; CSP cannot wildcard a TLD), and the Supabase
        // realtime websocket (wss://) the booking page uses for live slot updates. Still reported, not allowed: script-src 'eval' on the
        // centre home page and 'wasm-eval' on /pricing, source unidentified. Do not enforce until those are explained.
        // When the reports have been quiet for two days, change the header name to Content-Security-Policy to enforce it.
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // geolocation=(self): the "Show distance" link on the care pages. Only ask for location after a tap, never on page load.
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(self), payment=(), usb=()' },
          { key: 'Content-Security-Policy-Report-Only', value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://googleads.g.doubleclick.net https://challenges.cloudflare.com https://hztfeqfnvwzkaeiwldmd.supabase.co; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://hztfeqfnvwzkaeiwldmd.supabase.co; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; media-src 'self' blob: https://hztfeqfnvwzkaeiwldmd.supabase.co; connect-src 'self' https://hztfeqfnvwzkaeiwldmd.supabase.co wss://hztfeqfnvwzkaeiwldmd.supabase.co https://www.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://stats.g.doubleclick.net https://www.google.com https://www.google.com.my https://www.google.com.sg https://www.google.com.hk https://googleads.g.doubleclick.net https://ad.doubleclick.net https://www.googleadservices.com https://challenges.cloudflare.com; frame-src https://challenges.cloudflare.com https://www.youtube.com https://www.google.com https://maps.google.com https://www.facebook.com https://www.openstreetmap.org; frame-ancestors 'self' https://web.genesiscare.com.my https://web.lifecaresystems.com.my; base-uri 'self'; form-action 'self' https://hztfeqfnvwzkaeiwldmd.supabase.co https://wa.me https://api.whatsapp.com; object-src 'none'; report-uri /api/csp-report" },
        ],
      },
      {
        source: '/images/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, OPTIONS' },
          // Pictures change rarely and are not renamed when they do: a day in the browser, a week stale-while-revalidate.
          { key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' },
        ],
      },
      {
        // Self-hosted fonts (public/fonts). The file name carries the version (a new Sora build gets a new name), so it never changes.
        source: '/fonts/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        source: '/videos/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }],
      },
    ];
  },
  async redirects() {
    return [
      // ── genesiscare.com.my only (21 Nov 2026, centre SEO map): these paths are ordinary pages on the other sites, so each rule
      //    carries a host condition. One rule per path: Next strips a trailing slash with its own 308 first, so a second
      //    '/x/' rule only adds a hop. ──
      ...centreOnly([
        // Old addresses that still get visits but answered 404 (Search Console and Analytics, Aug to Nov 2026). Permanent, then frozen.
        ['/stroke-rehabilitation-kajang', '/stroke-rehabilitation-in-kajang'],
        ['/dementia-care-centre-klang', '/dementia-care-in-klang'],
        ['/companion-care', '/home-care'],
        // The other centres use /nursing-home-in-<town>; Kajang's page is /nursing-home-kajang, so the natural address answered 404 (3 Dec 2026).
        ['/nursing-home-in-kajang', '/nursing-home-kajang'],
        // Near-miss SEO (3 Dec 2026): the legacy /old-folks-home address goes to the locations page, which links every old
        // folks home page (it was a genesiscare WordPress address, so the old shared rule to /our-services is gone); the cost blog
        // post duplicated the cost guide, so it now points there.
        ['/old-folks-home', '/our-locations'],
        ['/blog/nursing-home-cost-in-malaysia', '/nursing-home-cost-malaysia'],
        // Chinese pages moved from /zh-<page> to /zh/<page>; the old addresses still get visits and answered 404 (Ubersuggest, Dec 2026).
        // Specific Chinese addresses first (the generic rule below would send them to a /zh/ page that does not exist): the Klang and
        // Johor Bahru nursing-home pages have no Chinese twin; the Chinese pages for those towns are the old-folks-home ones (7 Dec 2026).
        // If a Chinese twin of /nursing-home-in-<town> is ever built, delete the matching pair here.
        ['/zh-nursing-home-in-klang', '/zh/old-folks-home-in-klang'],
        ['/zh-nursing-home-in-johor-bahru', '/zh/old-folks-home-in-johor-bahru'],
        ['/zh/nursing-home-in-klang', '/zh/old-folks-home-in-klang'],
        ['/zh/nursing-home-in-johor-bahru', '/zh/old-folks-home-in-johor-bahru'],
        ['/zh-:slug', '/zh/:slug'],
        // Old addresses with visits that still answered 404 (Analytics, Jan 2025 to Nov 2026; 7 Dec 2026).
        ['/services', '/our-services'],
        ['/home-care-request-form', '/home-care'],
        ['/elder-care-helper', '/home-care'],
        // WordPress sitemap names
        ['/sitemap_index.xml', '/sitemap.xml'],
        ['/sitemap-index.xml', '/sitemap.xml'],
        ['/wp-sitemap.xml', '/sitemap.xml'],
        ['/post-sitemap.xml', '/sitemap.xml'],
        ['/page-sitemap.xml', '/sitemap.xml'],
        // The real legal pages (the generic rules below send these to the home page on every other site)
        ['/privacy-policy', '/legal/privacy-policy'],
        ['/terms-of-service', '/legal/terms-of-service'],
      ]),
      // The website and WhatsApp privacy notice moved to /legal/privacy-policy on 5 Dec 2026 (the app policy that was there is now
      // /legal/app-privacy-policy). The full-HTML pages' footers still link the old address. Temporary (307) so it can be undone.
      ...centreOnly([['/website-privacy-notice', '/legal/privacy-policy']], false),

      // ── agency.genesiscare.com.my only: the agency places caregivers, not nurses, so /home-nursing became /home-caregiver
      //    (Lyndon, 5 Dec 2026). The CMS slug is renamed right after this deploys. /ms/ and /zh/ versions never existed. ──
      ...agencyOnly([
        ['/home-nursing', '/home-caregiver'],
      ]),

      // ── lcs blog: the buyer's guide lost "best" from its address (21 Nov 2026) ──
      { source: '/blog/best-nursing-home-management-software-malaysia', destination: '/blog/nursing-home-software-malaysia-list-and-how-to-choose', permanent: true },
      { source: '/blog/best-nursing-home-management-software-malaysia/', destination: '/blog/nursing-home-software-malaysia-list-and-how-to-choose', permanent: true },
      // ── lcs blog: the buyer's guide was rebuilt as a list-and-how-to-choose guide at a new address (13 Dec 2026). The old post is set to draft right after this deploys. ──
      { source: '/blog/how-to-choose-nursing-home-software-malaysia', destination: '/blog/nursing-home-software-malaysia-list-and-how-to-choose', permanent: true },
      { source: '/blog/how-to-choose-nursing-home-software-malaysia/', destination: '/blog/nursing-home-software-malaysia-list-and-how-to-choose', permanent: true },
      // ── lcs blog: the trial guide became a 7-day trial guide, so its address changes (21 Nov 2026). The CMS rename is applied right after this deploys. ──
      { source: '/blog/how-to-run-30-day-trial-care-home-software', destination: '/blog/how-to-run-a-7-day-trial-of-care-home-software', permanent: true },
      { source: '/blog/how-to-run-30-day-trial-care-home-software/', destination: '/blog/how-to-run-a-7-day-trial-of-care-home-software', permanent: true },
      // ── Old WordPress page slugs → new CMS equivalents ──
      // Nursing homes (old slug pattern → new)
      { source: '/nursing-home-in-cheras', destination: '/elderly-care-in-cheras', permanent: true },
      { source: '/nursing-home-in-cheras/', destination: '/elderly-care-in-cheras', permanent: true },
      { source: '/nursing-home-in-klang-valley', destination: '/nursing-home-in-klang', permanent: true },
      { source: '/nursing-home-in-klang-valley/', destination: '/nursing-home-in-klang', permanent: true },
      { source: '/nursing-homes-in-petaling-jaya', destination: '/nursing-home-in-petaling-jaya', permanent: true },
      { source: '/nursing-homes-in-petaling-jaya/', destination: '/nursing-home-in-petaling-jaya', permanent: true },
      { source: '/nursing-home-malaysia', destination: '/nursing-home-kajang', permanent: true },
      { source: '/nursing-home-malaysia/', destination: '/nursing-home-kajang', permanent: true },

      // Old folks homes (old slug → new)
      { source: '/old-folks-home-klang', destination: '/old-folks-home-in-klang', permanent: true },
      { source: '/old-folks-home-klang/', destination: '/old-folks-home-in-klang', permanent: true },
      { source: '/old-folks-home-cheras', destination: '/elderly-care-in-cheras', permanent: true },
      { source: '/old-folks-home-cheras/', destination: '/elderly-care-in-cheras', permanent: true },
      { source: '/old-folks-home-puchong', destination: '/old-folks-home-in-puchong', permanent: true },
      { source: '/old-folks-home-puchong/', destination: '/old-folks-home-in-puchong', permanent: true },
      { source: '/old-folks-home-petaling-jaya', destination: '/old-folks-home-in-petaling-jaya', permanent: true },
      { source: '/old-folks-home-petaling-jaya/', destination: '/old-folks-home-in-petaling-jaya', permanent: true },
      { source: '/old-folks-home-petaling-jaya-genesis-life-care', destination: '/old-folks-home-in-petaling-jaya', permanent: true },
      { source: '/old-folks-home-petaling-jaya-genesis-life-care/', destination: '/old-folks-home-in-petaling-jaya', permanent: true },
      { source: '/old-folks-home-kajang', destination: '/old-folks-home-in-kajang', permanent: true },
      { source: '/old-folks-home-kajang/', destination: '/old-folks-home-in-kajang', permanent: true },
      { source: '/old-folks-home-near-me', destination: '/our-locations', permanent: true },
      { source: '/old-folks-home-near-me/', destination: '/our-locations', permanent: true },

      // Stroke rehab (old slug → new)
      { source: '/stroke-rehabilitation-klang', destination: '/stroke-rehabilitation-in-klang', permanent: true },
      { source: '/stroke-rehabilitation-klang/', destination: '/stroke-rehabilitation-in-klang', permanent: true },
      { source: '/stroke-rehabilitation-malaysia', destination: '/stroke-rehabilitation-centre', permanent: true },
      { source: '/stroke-rehabilitation-malaysia/', destination: '/stroke-rehabilitation-centre', permanent: true },
      { source: '/stroke-rehabilitation-centre-petaling-jaya', destination: '/stroke-rehabilitation-in-petaling-jaya', permanent: true },
      { source: '/stroke-rehabilitation-centre-petaling-jaya/', destination: '/stroke-rehabilitation-in-petaling-jaya', permanent: true },
      { source: '/stroke-rehabilitation-centre-puchong', destination: '/stroke-rehabilitation-in-puchong', permanent: true },
      { source: '/stroke-rehabilitation-centre-puchong/', destination: '/stroke-rehabilitation-in-puchong', permanent: true },
      { source: '/stroke-rehabilitation-centre-johor-bahru', destination: '/stroke-rehabilitation-in-johor-bahru', permanent: true },
      { source: '/stroke-rehabilitation-centre-johor-bahru/', destination: '/stroke-rehabilitation-in-johor-bahru', permanent: true },
      { source: '/stroke-rehabilitation-centre-in-petaling-jaya', destination: '/stroke-rehabilitation-in-petaling-jaya', permanent: true },
      { source: '/stroke-rehabilitation-centre-in-petaling-jaya/', destination: '/stroke-rehabilitation-in-petaling-jaya', permanent: true },
      { source: '/stroke-rehabilitation-centre-in-puchong', destination: '/stroke-rehabilitation-in-puchong', permanent: true },
      { source: '/stroke-rehabilitation-centre-in-puchong/', destination: '/stroke-rehabilitation-in-puchong', permanent: true },
      { source: '/stroke-rehabilitation-centre-in-johor-bahru', destination: '/stroke-rehabilitation-in-johor-bahru', permanent: true },
      { source: '/stroke-rehabilitation-centre-in-johor-bahru/', destination: '/stroke-rehabilitation-in-johor-bahru', permanent: true },
      { source: '/stroke-rehabilitation', destination: '/stroke-rehabilitation-centre', permanent: true },

      // Dementia care (old slug → new)
      { source: '/dementia-care-centre', destination: '/dementia-care', permanent: true },
      { source: '/dementia-care-centre/', destination: '/dementia-care', permanent: true },
      { source: '/dementia-care-centre-petaling-jaya', destination: '/dementia-care-in-petaling-jaya', permanent: true },
      { source: '/dementia-care-centre-petaling-jaya/', destination: '/dementia-care-in-petaling-jaya', permanent: true },
      { source: '/dementia-care-centre-kajang', destination: '/dementia-care-in-kajang', permanent: true },
      { source: '/dementia-care-centre-kajang/', destination: '/dementia-care-in-kajang', permanent: true },
      { source: '/dementia-care-centre-johor-bahru', destination: '/dementia-care-in-johor-bahru', permanent: true },
      { source: '/dementia-care-centre-johor-bahru/', destination: '/dementia-care-in-johor-bahru', permanent: true },
      { source: '/dementia-care-centre-puchong', destination: '/dementia-care-in-puchong', permanent: true },
      { source: '/dementia-care-centre-puchong/', destination: '/dementia-care-in-puchong', permanent: true },
      { source: '/dementia-care-centre-in-klang-valley', destination: '/dementia-care-in-klang', permanent: true },
      { source: '/dementia-care-centre-in-klang-valley/', destination: '/dementia-care-in-klang', permanent: true },
      { source: '/genesis-dementia-care-centre', destination: '/dementia-care', permanent: true },
      { source: '/genesis-dementia-care-centre/', destination: '/dementia-care', permanent: true },
      { source: '/care-for-dementia', destination: '/dementia-care', permanent: true },
      { source: '/care-for-dementia/', destination: '/dementia-care', permanent: true },
      { source: '/activities-for-dementia', destination: '/dementia-care', permanent: true },
      { source: '/activities-for-dementia/', destination: '/dementia-care', permanent: true },

      // Retirement homes → the centre in the same town (they used to go to the nearest of the other five town pages: a different town)
      { source: '/retirement-home-kajang', destination: '/nursing-home-kajang', permanent: true },
      { source: '/retirement-home-kajang/', destination: '/nursing-home-kajang', permanent: true },
      { source: '/retirement-home-petaling-jaya', destination: '/nursing-home-in-petaling-jaya', permanent: true },
      { source: '/retirement-home-petaling-jaya/', destination: '/nursing-home-in-petaling-jaya', permanent: true },
      { source: '/retirement-home-in-puchong', destination: '/nursing-home-in-puchong', permanent: true },
      { source: '/retirement-home-in-puchong/', destination: '/nursing-home-in-puchong', permanent: true },
      { source: '/retirement-home-in-klang', destination: '/nursing-home-in-klang', permanent: true },
      { source: '/retirement-home-in-klang/', destination: '/nursing-home-in-klang', permanent: true },
      { source: '/retirement-home-in-johor-bahru', destination: '/nursing-home-in-johor-bahru', permanent: true },
      { source: '/retirement-home-in-johor-bahru/', destination: '/nursing-home-in-johor-bahru', permanent: true },

      // Post-op / rehab (old slug → new or closest)
      { source: '/post-op-care-in-petaling-jaya', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/post-op-care-in-petaling-jaya/', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/post-op-care-in-klang', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/post-op-care-in-klang/', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/post-op-care-in-puchong', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/post-op-care-in-puchong/', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/post-op-care-in-kajang', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/post-op-care-in-kajang/', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/post-op-care-in-johor-bahru', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/post-op-care-in-johor-bahru/', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/physical-rehabilitation-centre-in-puchong', destination: '/stroke-rehabilitation-in-puchong', permanent: true },
      { source: '/physical-rehabilitation-centre-in-puchong/', destination: '/stroke-rehabilitation-in-puchong', permanent: true },
      { source: '/physical-rehabilitation-centre-in-klang', destination: '/stroke-rehabilitation-in-klang', permanent: true },
      { source: '/physical-rehabilitation-centre-in-klang/', destination: '/stroke-rehabilitation-in-klang', permanent: true },
      { source: '/physical-rehabilitation-centre-in-johor-bahru', destination: '/stroke-rehabilitation-in-johor-bahru', permanent: true },
      { source: '/physical-rehabilitation-centre-in-johor-bahru/', destination: '/stroke-rehabilitation-in-johor-bahru', permanent: true },
      { source: '/rehabilitation-centre-malaysia', destination: '/stroke-rehabilitation-centre', permanent: true },
      { source: '/rehabilitation-centre-malaysia/', destination: '/stroke-rehabilitation-centre', permanent: true },

      // General / about pages
      { source: '/about-us-trusted-brand-in-long-term-care', destination: '/about-us', permanent: true },
      { source: '/about-us-trusted-brand-in-long-term-care/', destination: '/about-us', permanent: true },
      {
        source: '/about',
        destination: '/about-us',
        permanent: true,
        has: [{ type: 'host', value: 'genesiscare.com.my' }],
      },
      {
        source: '/about/',
        destination: '/about-us',
        permanent: true,
        has: [{ type: 'host', value: 'genesiscare.com.my' }],
      },
      {
        source: '/about',
        destination: '/about-us',
        permanent: true,
        has: [{ type: 'host', value: 'www.genesiscare.com.my' }],
      },
      {
        source: '/about/',
        destination: '/about-us',
        permanent: true,
        has: [{ type: 'host', value: 'www.genesiscare.com.my' }],
      },
      { source: '/privacy-policy', destination: '/', permanent: true },
      { source: '/privacy-policy/', destination: '/', permanent: true },
      { source: '/terms-of-service', destination: '/', permanent: true },
      { source: '/terms-of-service/', destination: '/', permanent: true },
      { source: '/senior-daycare', destination: '/elderly-day-care', permanent: true },
      { source: '/geriatric-care', destination: '/our-services', permanent: true },
      { source: '/geriatric-care/', destination: '/our-services', permanent: true },
      { source: '/read-our-reviews', destination: '/our-gallery', permanent: true },
      { source: '/read-our-reviews/', destination: '/our-gallery', permanent: true },
      { source: '/review-of-our-old-folks-home', destination: '/our-gallery', permanent: true },
      { source: '/review-of-our-old-folks-home/', destination: '/our-gallery', permanent: true },
      { source: '/what-our-clients-say-about-us', destination: '/our-gallery', permanent: true },
      { source: '/what-our-clients-say-about-us/', destination: '/our-gallery', permanent: true },
      { source: '/professional-nursing-and-rehabilitation', destination: '/our-services', permanent: true },
      { source: '/professional-nursing-and-rehabilitation/', destination: '/our-services', permanent: true },
      { source: '/top-nursing-homes', destination: '/nursing-home-kajang', permanent: true },
      { source: '/top-nursing-homes/', destination: '/nursing-home-kajang', permanent: true },

      // Old blog posts that were top-level pages in WordPress → blog or services
      { source: '/best-nursing-home-in-malaysia', destination: '/nursing-home-kajang', permanent: true },
      { source: '/best-nursing-home-in-malaysia/', destination: '/nursing-home-kajang', permanent: true },
      { source: '/best-old-folks-home-in-malaysia', destination: '/our-services', permanent: true },
      { source: '/best-old-folks-home-in-malaysia/', destination: '/our-services', permanent: true },
      { source: '/best-dementia-care-centre-in-malaysia', destination: '/dementia-care', permanent: true },
      { source: '/best-dementia-care-centre-in-malaysia/', destination: '/dementia-care', permanent: true },
      { source: '/best-stroke-rehabilitation-centre-in-malaysia', destination: '/stroke-rehabilitation-centre', permanent: true },
      { source: '/best-stroke-rehabilitation-centre-in-malaysia/', destination: '/stroke-rehabilitation-centre', permanent: true },
      { source: '/best-rehabilitation-centre-malaysia', destination: '/stroke-rehabilitation-centre', permanent: true },
      { source: '/best-rehabilitation-centre-malaysia/', destination: '/stroke-rehabilitation-centre', permanent: true },
      { source: '/best-retirement-home-in-malaysia', destination: '/our-services', permanent: true },
      { source: '/best-retirement-home-in-malaysia/', destination: '/our-services', permanent: true },
      { source: '/best-post-op-care-in-malaysia', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/best-post-op-care-in-malaysia/', destination: '/post-op-care-malaysia', permanent: true },
      { source: '/preferred-nursing-home-malaysia', destination: '/nursing-home-kajang', permanent: true },
      { source: '/preferred-nursing-home-malaysia/', destination: '/nursing-home-kajang', permanent: true },
      { source: '/choosing-the-best-nursing-home', destination: '/blog/how-to-choose-nursing-home-for-parents', permanent: true },
      { source: '/choosing-the-best-nursing-home/', destination: '/blog/how-to-choose-nursing-home-for-parents', permanent: true },
      { source: '/finding-the-best-nursing-home-in-malaysia-what-to-look-for', destination: '/blog/how-to-choose-nursing-home-for-parents', permanent: true },
      { source: '/finding-the-best-nursing-home-in-malaysia-what-to-look-for/', destination: '/blog/how-to-choose-nursing-home-for-parents', permanent: true },
      { source: '/a-day-at-genesis-life-care', destination: '/blog/daily-life-in-a-nursing-home', permanent: true },
      { source: '/a-day-at-genesis-life-care/', destination: '/blog/daily-life-in-a-nursing-home', permanent: true },
      { source: '/the-benefits-of-professional-dementia-care-services', destination: '/blog/understanding-dementia-guide-malaysian-families', permanent: true },
      { source: '/the-benefits-of-professional-dementia-care-services/', destination: '/blog/understanding-dementia-guide-malaysian-families', permanent: true },
      { source: '/care-in-nursing-homes', destination: '/blog/daily-life-in-a-nursing-home', permanent: true },
      { source: '/care-in-nursing-homes/', destination: '/blog/daily-life-in-a-nursing-home', permanent: true },
      { source: '/family-support-services-in-nursing-homes', destination: '/blog/what-to-expect-first-nursing-home-visit', permanent: true },
      { source: '/family-support-services-in-nursing-homes/', destination: '/blog/what-to-expect-first-nursing-home-visit', permanent: true },
      { source: '/post-stroke-care-facilities-in-malaysia', destination: '/blog/benefits-of-physiotherapy-for-elderly-after-stroke', permanent: true },
      { source: '/post-stroke-care-facilities-in-malaysia/', destination: '/blog/benefits-of-physiotherapy-for-elderly-after-stroke', permanent: true },

      // Location-specific blog posts → nearest CMS pages
      { source: '/top-10-nursing-homes-in-johor-bahru-2024', destination: '/top-10-nursing-homes-in-johor-bahru-2025', permanent: true },
      { source: '/top-10-nursing-homes-in-johor-bahru-2024/', destination: '/top-10-nursing-homes-in-johor-bahru-2025', permanent: true },
      { source: '/top-10-nursing-homes-in-johor-bahru-2026', destination: '/top-10-nursing-homes-in-johor-bahru-2025', permanent: true },
      { source: '/top-10-nursing-homes-in-johor-bahru-2026/', destination: '/top-10-nursing-homes-in-johor-bahru-2025', permanent: true },
      { source: '/top-5-nursing-homes-in-puchong-2024', destination: '/top-5-nursing-homes-in-puchong-2026', permanent: true },
      { source: '/top-5-nursing-homes-in-puchong-2024/', destination: '/top-5-nursing-homes-in-puchong-2026', permanent: true },
      { source: '/top-5-nursing-homes-in-puchong-2025', destination: '/top-5-nursing-homes-in-puchong-2026', permanent: true },
      { source: '/top-5-nursing-homes-in-puchong-2025/', destination: '/top-5-nursing-homes-in-puchong-2026', permanent: true },
      { source: '/kajang-senior-facilities-review', destination: '/nursing-home-kajang', permanent: true },
      { source: '/kajang-senior-facilities-review/', destination: '/nursing-home-kajang', permanent: true },
      { source: '/best-elderly-care-centres-johor-bahru', destination: '/top-10-nursing-homes-in-johor-bahru-2025', permanent: true },
      { source: '/blog/best-elderly-care-centres-johor-bahru', destination: '/top-10-nursing-homes-in-johor-bahru-2025', permanent: true },
      { source: '/elderly-care-services-in-malaysia', destination: '/our-services', permanent: true },
      { source: '/elderly-care-services-in-malaysia/', destination: '/our-services', permanent: true },
      { source: '/senior-living-facilities-in-malaysia', destination: '/our-services', permanent: true },
      { source: '/senior-living-facilities-in-malaysia/', destination: '/our-services', permanent: true },
      { source: '/residential-care-homes-in-malaysia', destination: '/our-services', permanent: true },
      { source: '/residential-care-homes-in-malaysia/', destination: '/our-services', permanent: true },
      { source: '/leading-rehab-centre-in-kl', destination: '/stroke-rehabilitation-centre', permanent: true },
      { source: '/leading-rehab-centre-in-kl/', destination: '/stroke-rehabilitation-centre', permanent: true },
      { source: '/geriatric-care-centre-in-malaysia', destination: '/our-services', permanent: true },
      { source: '/geriatric-care-centre-in-malaysia/', destination: '/our-services', permanent: true },
      { source: '/muslim-friendly-nursing-care', destination: '/our-services', permanent: true },
      { source: '/muslim-friendly-nursing-care/', destination: '/our-services', permanent: true },
      { source: '/perkhidmatan-penjagaan-orang-tua-di-malaysia', destination: '/our-services', permanent: true },
      { source: '/perkhidmatan-penjagaan-orang-tua-di-malaysia/', destination: '/our-services', permanent: true },
      { source: '/nursing-home-cost-in-malaysia', destination: '/blog/nursing-home-cost-in-malaysia', permanent: true },

      // Old WordPress category pages → blog
      { source: '/category/:path*', destination: '/blog', permanent: true },

      // Old WordPress /wp-content and /wp-includes paths: no rule on purpose. middleware.ts answers 404 for them (SCANNER_PATH_RE);
      // a redirect here ran first and sent every old image URL to the home page.

      // Old Elementor floating buttons
      { source: '/e-floating-buttons/:path*', destination: '/', permanent: true },

      // GTA redesign — dropped "why-choose-us" page merged into "about"
      {
        source: '/why-choose-us',
        destination: '/about',
        permanent: true,
        has: [{ type: 'host', value: 'gtacademy.com.my' }],
      },
      {
        source: '/why-choose-us',
        destination: '/about',
        permanent: true,
        has: [{ type: 'host', value: 'www.gtacademy.com.my' }],
      },
      // Dev-preview path-prefix equivalent (e.g. localhost/gta/why-choose-us)
      { source: '/gta/why-choose-us', destination: '/gta/about', permanent: true },

      // Life Care Systems site refresh: lifecaresystems.com.my only (these paths are ordinary pages on the other sites).
      // The old waitlist and features pages become drafts when the refreshed site goes live (PUBLISH_PLAN step 6). Merge this
      // after that, never before, or /waitlist would point at a page that is not live. The www variants go straight to the
      // canonical host: one hop, not a hop plus the www redirect in middleware.ts.
      {
        source: '/waitlist',
        destination: '/start-free-test-account',
        permanent: true,
        has: [{ type: 'host', value: 'lifecaresystems.com.my' }],
      },
      {
        source: '/waitlist',
        destination: 'https://lifecaresystems.com.my/start-free-test-account',
        permanent: true,
        has: [{ type: 'host', value: 'www.lifecaresystems.com.my' }],
      },
      {
        source: '/features',
        destination: '/modules',
        permanent: true,
        has: [{ type: 'host', value: 'lifecaresystems.com.my' }],
      },
      {
        source: '/features',
        destination: 'https://lifecaresystems.com.my/modules',
        permanent: true,
        has: [{ type: 'host', value: 'www.lifecaresystems.com.my' }],
      },
    ];
  },
};

module.exports = nextConfig;
