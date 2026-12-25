// Structured data (schema.org JSON-LD) generated from fields the CMS already holds. Nothing here is written by hand: a
// property appears only when the CMS has a value for it, so the markup can never say more than the site does.
// (The centre's hardcoded markup, Genesis Training Academy's and Maids in Malaysia's own components are untouched: this is
// for the sites that had none, and for blog posts.)
import type { SiteSettings, CmsPost } from './supabase';

type Json = Record<string, unknown>;

const isUrl = (v: unknown): v is string => typeof v === 'string' && /^https?:\/\/[^\s]+$/i.test(v.trim());
const clean = (v: string | null | undefined) => (v ?? '').replace(/\s+/g, ' ').trim();
// drop empty properties so absent CMS fields do not become empty strings in the markup
const compact = (o: Json): Json => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)));

/** A phone number in the international form search engines expect: "+6010 221 0457" -> "+60102210457". Anything that does not look like a number is dropped. */
export function e164(v: string | null | undefined): string | undefined {
  const raw = clean(v);
  const digits = raw.replace(/[^\d]/g, '');
  if (!raw.startsWith('+') || digits.length < 8 || digits.length > 15) return undefined;
  return `+${digits}`;
}

/** A time as ISO 8601 UTC without fractional seconds ("2026-11-21T03:43:29Z"); undefined when missing or invalid. */
export function isoTime(v: string | null | undefined): string | undefined {
  if (!v) return undefined;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString().replace(/\.\d+Z$/, 'Z');
}

/**
 * The address as a PostalAddress. A Malaysian address that ends "<5-digit postcode> <town>, <state>" is split into its parts;
 * anything else is kept whole as the street address rather than guessed at.
 */
export function postalAddress(raw: string | null | undefined): Json | undefined {
  const text = clean(raw);
  if (!text) return undefined;
  const m = text.match(/^(.*?)[,\s]+(\d{5})\s+([^,]+?)\s*,\s*([^,]+?)\s*$/);
  if (!m) return { '@type': 'PostalAddress', streetAddress: text, addressCountry: 'MY' };
  return compact({ '@type': 'PostalAddress', streetAddress: m[1].replace(/[,\s]+$/, ''), addressLocality: m[3], addressRegion: m[4], postalCode: m[2], addressCountry: 'MY' });
}

/**
 * Organization + WebSite for a site, from cms_site_settings. `fallbackLogo` is used when the settings hold no logo_url, so the
 * Organization still carries an image (Google's local-business check asks for one); the stored logo wins when there is one.
 */
export function buildSiteJsonLd(settings: SiteSettings | null, baseUrl: string, fallbackLogo?: string): Json[] {
  if (!settings) return [];
  const name = clean(settings.site_name);
  if (!name) return [];
  const description = clean(settings.seo_defaults?.default_description) || clean(settings.tagline);
  const sameAs = Object.values(settings.social_links || {}).map((u) => (typeof u === 'string' ? u.trim() : '')).filter(isUrl);
  const telephone = e164(settings.contact_phone);
  const email = clean(settings.contact_email);
  const legalName = clean(settings.seo_defaults?.legal_name);
  const logo = isUrl(settings.logo_url) ? settings.logo_url!.trim() : isUrl(fallbackLogo) ? fallbackLogo.trim() : undefined;
  const org = compact({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name,
    url: baseUrl,
    logo,
    image: logo,
    description,
    legalName: legalName && legalName !== name ? legalName : undefined,
    telephone,
    email,
    address: postalAddress(settings.contact_address),
    contactPoint: telephone || email ? compact({ '@type': 'ContactPoint', contactType: 'customer service', telephone, email }) : undefined,
    sameAs,
  });
  const site = compact({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name,
    url: baseUrl,
    publisher: { '@id': `${baseUrl}/#organization` },
  });
  return [org, site];
}

/** True when the stored author is the company itself ("Life Care Systems", "Life Care Systems Team"), not a person. */
function isOrgAuthor(author: string, orgName: string): boolean {
  const a = author.toLowerCase();
  const o = orgName.toLowerCase();
  return !!o && (a === o || a.startsWith(`${o} `));
}

/**
 * BlogPosting for a published post. The company is named by reference to the one Organization the layout already prints
 * (`@id`), never as a second unlinked entity; a person is named only when the post's author is a person.
 */
export function buildBlogPostingJsonLd(post: CmsPost, settings: SiteSettings | null, baseUrl: string): Json {
  const url = `${baseUrl}/blog/${post.slug}`;
  const orgName = clean(settings?.site_name);
  const orgRef = orgName ? { '@id': `${baseUrl}/#organization` } : undefined;
  const author = clean(post.author_name);
  const published = isoTime(post.published_at);
  const modified = isoTime(post.updated_at) || published;
  return compact({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#post`,
    mainEntityOfPage: { '@id': `${url}#webpage` },
    // The visible <h1>, as Google asks (the longer SEO title is the page's <title>).
    headline: clean(post.title).slice(0, 110),
    description: clean(post.meta_description) || clean(post.excerpt),
    image: isUrl(post.featured_image_url) ? [post.featured_image_url!.trim()] : undefined,
    datePublished: published,
    dateModified: modified,
    author: author && !isOrgAuthor(author, orgName) ? { '@type': 'Person', name: author } : orgRef,
    publisher: orgRef,
    articleSection: clean(post.category),
    keywords: (post.tags || []).map((t) => clean(t)).filter(Boolean).join(', '),
    inLanguage: 'en',
  });
}

/**
 * The WebPage of a blog post, the same shape as every other page's (page-schema.ts): name, url, language, part of the site,
 * the breadcrumb trail by @id. It is what the BlogPosting's mainEntityOfPage points at, and it names the post as its main entity.
 */
export function buildBlogWebPageJsonLd(post: CmsPost, baseUrl: string): Json {
  const url = `${baseUrl}/blog/${post.slug}`;
  return compact({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: clean(post.meta_title) || clean(post.title),
    description: clean(post.meta_description) || clean(post.excerpt),
    inLanguage: 'en',
    isPartOf: { '@id': `${baseUrl}/#website` },
    breadcrumb: { '@id': `${url}#breadcrumb` },
    mainEntity: { '@id': `${url}#post` },
  });
}

/** JSON for a <script type="application/ld+json">: "<" is escaped so content can never close the tag. */
export function jsonLdString(data: Json | Json[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
