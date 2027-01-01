import { NextRequest, NextResponse } from 'next/server';
import { isCentreOnlyPath } from '@/lib/centre-only-paths';
import { CONTACT_BLOCKED_COUNTRIES } from '@/lib/blocked-countries';
import siteDomains from '@/generated/site-domains.json';
import { hasContentZhUrls, hasZhPaths, isZhPath, toEnPath, toZhPath, zhSiteParam } from '@/lib/zh-urls';
import { ZH_TWIN_SLUGS } from '@/lib/zh-twins';
import { htmlLangOfPath, isHtmlLangSite } from '@/lib/html-lang';
import { hasMaidsMs } from '@/lib/maids-ms-urls';
import { MS_PAGE_SLUGS, MS_SITE_PARAM_SUFFIX, fromMsPath, isMsPath, msEnabled, msSlugOfPath } from '@/lib/ms-urls';

// Which host serves which site comes from the CMS (cms_sites + cms_site_settings.website_url), written into
// src/generated/site-domains.json by scripts/gen-site-domains.mjs at build time. Adding a site is a CMS edit plus a
// domain on the Vercel project. Only the canonical (non-www) hosts are listed there; each gets its www twin here.
// Hosts that are not any site's own website_url but must still resolve to one are listed by hand:
const EXTRA_HOSTS: Record<string, string> = {
  'glchire.com': 'glc-hire', // old agency domain, kept so existing links and the redirect to www-less still work
};

const CANONICAL_HOST_TO_SITE: Record<string, string> = { ...siteDomains.hosts, ...EXTRA_HOSTS };

const DOMAIN_TO_SITE: Record<string, string> = {};
// Canonical (non-www) domain for each www variant, used for 301 redirects
const WWW_TO_CANONICAL: Record<string, string> = {};
for (const [host, slug] of Object.entries(CANONICAL_HOST_TO_SITE)) {
  DOMAIN_TO_SITE[host] = slug;
  DOMAIN_TO_SITE['www.' + host] = slug;
  WWW_TO_CANONICAL['www.' + host] = host;
}

// Where the centre-only pages live (genesiscare.com.my).
const CENTRE_ORIGIN = 'https://' + (Object.keys(CANONICAL_HOST_TO_SITE).find((h) => CANONICAL_HOST_TO_SITE[h] === 'centre') || 'genesiscare.com.my');

// Path prefix to site slug mapping (for shared-domain hosting / dev)
const PATH_TO_SITE: Record<string, string> = {
  '/lcs': 'lcs',
  '/gta': 'gta',
  '/glc-hire': 'glc-hire',
  '/project-deo': 'project-deo',
  '/dementia': 'dementia',
  '/stroke': 'stroke',
  '/maids': 'maids',
};

// Vulnerability-scanner probe paths (WordPress/PHP/CGI exploit attempts, dotfiles,
// etc.) — this site is a static Next.js CMS and never serves any of these, but the
// catch-all [...slugPath] route treats every unmatched path as a CMS page slug and
// queries Supabase for it. A scanner hammering these paths was turning into a
// sustained Supabase query flood (2-3 queries per hit) that contributed to the DB
// showing "Unhealthy" — reject them here, before any routing/DB work happens.
// The `env` alternative allows an optional dot-suffix (`.env.development`,
// `.env.local`, etc.) — the original anchor required `.env` to be immediately
// followed by `/` or end-of-string, missing these common variants.
const SCANNER_PATH_RE = /\.(php\d?|asp|aspx|jsp|cgi|env(\.\w+)?|git|sql|bak|ini|log|htaccess|htpasswd|tfstate)(\/|$)|^\/(wp-admin|wp-login|wp-content|wp-includes|wp-json|phpmyadmin|cgi-bin|\.git|\.env)(\/|$)/i;

export function middleware(request: NextRequest) {
  const hostname = request.headers.get('host')?.split(':')[0] || '';
  const pathname = request.nextUrl.pathname;

  if (SCANNER_PATH_RE.test(pathname)) {
    return new NextResponse('Not Found', { status: 404 });
  }

  // Vercel injects this at the edge on every production request — no geo API
  // lookup needed. Absent in local dev, which is treated as not-blocked.
  const country = request.headers.get('x-vercel-ip-country') || '';
  const contactBlocked = CONTACT_BLOCKED_COUNTRIES.has(country);

  // ── 1. Redirect www → non-www (permanent 301) ──
  const canonicalHost = WWW_TO_CANONICAL[hostname];
  if (canonicalHost) {
    const url = request.nextUrl.clone();
    url.host = canonicalHost;
    url.port = '';
    return NextResponse.redirect(url, 301);
  }

  let siteSlug = DOMAIN_TO_SITE[hostname];

  // Local preview of any site: http://<slug>.localhost:3000 (slugs are the values of DOMAIN_TO_SITE).
  if (!siteSlug && hostname.endsWith('.localhost')) {
    const candidate = hostname.slice(0, -'.localhost'.length);
    if (Object.values(DOMAIN_TO_SITE).includes(candidate)) siteSlug = candidate;
  }

  // If no domain match, check path prefix (e.g. /lcs/features → 'lcs')
  if (!siteSlug) {
    for (const [prefix, slug] of Object.entries(PATH_TO_SITE)) {
      if (pathname === prefix || pathname.startsWith(prefix + '/')) {
        siteSlug = slug;
        break;
      }
    }
  }

  const effectiveSlug = siteSlug || 'centre';

  // Strip a path-prefix site marker (e.g. /lcs/features -> /features) when the request came in that way.
  let sitePath = pathname;
  let pathPrefix = '';
  if (siteSlug) {
    const matchedPrefix = Object.entries(PATH_TO_SITE).find(([, s]) => s === siteSlug)?.[0];
    if (matchedPrefix && (pathname === matchedPrefix || pathname.startsWith(matchedPrefix + '/'))) {
      sitePath = pathname.slice(matchedPrefix.length) || '/';
      pathPrefix = matchedPrefix;
    }
  }

  // On a site's own domain the path prefix is never needed: /lcs/pricing would be a second address for
  // /pricing, so send it (permanently) to the real one. The preview host (no domain match) keeps the prefix.
  if (DOMAIN_TO_SITE[hostname] && sitePath !== pathname) {
    const target = request.nextUrl.clone();
    target.pathname = sitePath;
    return NextResponse.redirect(target, 308);
  }

  // genesiscare.com.my's hand-built pages (src/lib/centre-only-paths.ts) exist on every domain, because the route tree is
  // shared. On another site's own domain they would show that site's name around the care centres' content, so they go
  // (permanently, query string kept) to the same address on genesiscare.com.my. Preview hosts and localhost keep them.
  const domainSite = DOMAIN_TO_SITE[hostname];
  if (domainSite && domainSite !== 'centre' && isCentreOnlyPath(sitePath)) {
    return NextResponse.redirect(CENTRE_ORIGIN + sitePath + request.nextUrl.search, 308);
  }

  // The /sites/<slug>/... tree is internal. A visitor must never reach it by typing the URL, or the
  // same page would exist twice under a second address.
  if (pathname === '/sites' || pathname.startsWith('/sites/')) {
    return new NextResponse('Not Found', { status: 404 });
  }

  // API routes are not site pages: leave them where they are.
  if (pathname === '/api' || pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // Sites whose Chinese pages live at /zh/<slug> (src/lib/zh-urls.ts).
  let routeSite = effectiveSlug;
  if (hasContentZhUrls(effectiveSlug)) {
    const zhPath = isZhPath(sitePath);
    // The old ?lang=zh / ?lang=en addresses go (permanently) to the page's real address in that language, without the
    // parameter. A page with no Chinese text sends /zh/<slug> back to the English page (zh/[...slugPath]/page.tsx).
    const langParam = request.nextUrl.searchParams.get('lang');
    if (langParam === 'zh' || langParam === 'en') {
      const target = request.nextUrl.clone();
      target.searchParams.delete('lang');
      const path = langParam === 'zh' ? (zhPath ? sitePath : toZhPath(sitePath)) : toEnPath(sitePath);
      target.pathname = pathPrefix ? (path === '/' ? pathPrefix : pathPrefix + path) : path;
      return NextResponse.redirect(target, 308);
    }
    if (zhPath) {
      // The centre site's hand-built Chinese pages (src/app/sites/[site]/zh/<twin>) are not this site's pages.
      const first = sitePath.split('/')[2];
      if (first && (ZH_TWIN_SLUGS as readonly string[]).includes(first)) {
        return new NextResponse('Not Found', { status: 404 });
      }
    }
  }
  // Bahasa Malaysia addresses (/ms, /ms/<slug>) of the centre site (src/lib/ms-urls.ts). Off on production until LT approves the wording.
  if (effectiveSlug === 'centre' && isMsPath(sitePath)) {
    const rest = fromMsPath(sitePath).replace(/\/+$/, '') || '/';
    if (!msEnabled() || rest.split('/').length > 2 || !MS_PAGE_SLUGS.includes(msSlugOfPath(rest))) {
      return new NextResponse('Not Found', { status: 404 });
    }
    routeSite = effectiveSlug + MS_SITE_PARAM_SUFFIX;
  }
  // maidsinmalaysia.com's Malay pages (src/lib/maids-ms-urls.ts): /ms and /ms/<slug> for the pages that have Malay wording; any other /ms/... goes
  // (temporarily: the list grows) to the English page. The ".ms" on the site param lets the layout write <html lang="ms"> and the Malay menu.
  if (effectiveSlug === 'maids' && isMsPath(sitePath)) {
    const rest = fromMsPath(sitePath).replace(/\/+$/, '') || '/';
    if (!hasMaidsMs(msSlugOfPath(rest))) {
      const target = request.nextUrl.clone();
      target.pathname = pathPrefix ? (rest === '/' ? pathPrefix : pathPrefix + rest) : rest;
      return NextResponse.redirect(target, 307);
    }
    routeSite = effectiveSlug + MS_SITE_PARAM_SUFFIX;
  }
  // strokerehab.my and dementia.my (src/lib/html-lang.ts): only /ms and /zh exist; the ".ms" / ".zh" on the site param sets <html lang>.
  if (isHtmlLangSite(effectiveSlug) && (isMsPath(sitePath) || isZhPath(sitePath))) {
    const hl = htmlLangOfPath(sitePath);
    if (!hl) return new NextResponse('Not Found', { status: 404 });
    routeSite = hl === 'ms' ? effectiveSlug + MS_SITE_PARAM_SUFFIX : zhSiteParam(effectiveSlug);
  }
  // Chinese addresses (/zh, /zh/...) of the sites in ZH_PATH_SITES: the ".zh" on the site param is what lets the root
  // layout write <html lang="zh-Hans">. English addresses keep the plain slug, and lang="en".
  if (hasZhPaths(effectiveSlug) && isZhPath(sitePath)) {
    routeSite = zhSiteParam(effectiveSlug);
  }

  // Every other request is rewritten to the route tree of its own site: /sites/<slug><path>. The site
  // is now part of the route, not a request header, so Next can render each page once and cache it
  // (ISR) instead of rendering it on every request. See src/app/sites/[site]/layout.tsx.
  const url = request.nextUrl.clone();
  url.pathname = `/sites/${routeSite}${sitePath === '/' ? '' : sitePath}`;
  const response = NextResponse.rewrite(url);
  response.headers.set('x-site-slug', effectiveSlug);
  // Written here, on the response, so it reaches every visitor even when the page itself comes from the
  // cache. The HTML never depends on it: it is read by the browser (geo-block.ts, contact-region-gate).
  response.cookies.set('glc-contact-blocked', contactBlocked ? '1' : '0', { path: '/', maxAge: 86400, sameSite: 'lax' });
  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|images/|fonts/).*)'],
};
