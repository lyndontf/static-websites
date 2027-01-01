import { supabase, CARER_PUBLIC_VIEW, JOB_PUBLIC_VIEW } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export default async function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.caregiversmalaysia.com';
  const now = new Date();
  const [{ data: carers }, { data: jobs }] = await Promise.all([
    supabase.schema('public').from(CARER_PUBLIC_VIEW).select('id'),
    supabase.schema('public').from(JOB_PUBLIC_VIEW).select('id').eq('listing_kind', 'homecare').eq('status', 'open'),
  ]);
  const staticPages = [
    'caregivers', 'jobs', 'for-families', 'choosing-care', 'about', 'faq', 'contact', 'privacy', 'terms', 'disclaimer',
    'signup', 'login', 'employer/signup', 'employer/login',
  ];
  return [
    { url: base, changeFrequency: 'daily', priority: 1, lastModified: now },
    ...staticPages.map((p) => ({ url: `${base}/${p}`, changeFrequency: 'weekly', priority: 0.7, lastModified: now })),
    ...(carers || []).map((c) => ({ url: `${base}/caregivers/${c.id}`, changeFrequency: 'weekly', priority: 0.6, lastModified: now })),
    ...(jobs || []).map((j) => ({ url: `${base}/jobs/${j.id}`, changeFrequency: 'weekly', priority: 0.6, lastModified: now })),
  ];
}
