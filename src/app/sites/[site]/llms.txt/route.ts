import { supabase, getSiteSettings } from '@/lib/supabase';
import { buildLlmsTxt } from '@/lib/llms-txt';
import { getSiteIdBySlug, getSiteBaseUrlBySlug, type SiteParams } from '@/lib/site-context';

// /llms.txt for each site: a short, plain-text map of the site for AI assistants and search tools
// (https://llmstxt.org). Page titles and descriptions come from the CMS; the layout (definition first, grouped pages,
// no legal or test-account pages) is in lib/llms-txt.ts. Cached like every other page.
export const revalidate = 300;

// Nothing is built ahead of time; each page is rendered on its first request, then served from the cache.
// (Declaring this is what opts a dynamic route into caching at all.)
export function generateStaticParams() {
  return [];
}

const MAX_PAGES = 100;
const MAX_POSTS = 15;
const oneLine = (s: string | null | undefined) => (s || '').replace(/\s+/g, ' ').trim();

export async function GET(_req: Request, { params }: { params: Promise<SiteParams> }) {
  const { site } = await params;
  const siteId = await getSiteIdBySlug(site);
  if (!siteId) return new Response('Not Found', { status: 404 });

  const [baseUrl, settings] = await Promise.all([getSiteBaseUrlBySlug(site), getSiteSettings(siteId)]);
  const [{ data: pages }, { data: posts }] = await Promise.all([
    supabase
      .from('cms_pages')
      .select('slug, title, meta_title, meta_description')
      .eq('status', 'published')
      .eq('site_id', siteId)
      .eq('locale', 'en')
      .order('sort_order', { ascending: true })
      .limit(MAX_PAGES),
    supabase
      .from('cms_posts')
      .select('slug, title, meta_description, excerpt')
      .eq('status', 'published')
      .eq('site_id', siteId)
      .order('published_at', { ascending: false })
      .limit(MAX_POSTS),
  ]);

  const name = oneLine(settings?.site_name) || site;
  const summary = oneLine(settings?.seo_defaults?.default_description) || oneLine(settings?.tagline);
  const text = buildLlmsTxt({ site, name, summary, baseUrl, pages: pages || [], posts: posts || [], maxPosts: MAX_POSTS });

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
