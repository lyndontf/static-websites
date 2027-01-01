export default function robots() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.caregiversmalaysia.com';
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/dashboard', '/login', '/signup'] },
    sitemap: `${base}/sitemap.xml`,
  };
}
