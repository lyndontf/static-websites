import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CmsHtmlRenderer from '@/components/CmsHtmlRenderer';
import JsonLd from '@/components/JsonLd';
import { buildPageJsonLd } from '@/lib/page-schema';
import { getPageBySlug, getSiteSettings } from '@/lib/supabase';
import { getSiteBaseUrlBySlug, getSiteIdBySlug } from '@/lib/site-context';
import { addLangSwitch, translateHtml, type HtmlLangDict } from '@/lib/html-i18n';
import { isHtmlLangSite, type HtmlLang } from '@/lib/html-lang';
import strokeMs from '@/data/html-lang/stroke.ms.json';
import strokeZh from '@/data/html-lang/stroke.zh.json';
import dementiaMs from '@/data/html-lang/dementia.ms.json';
import dementiaZh from '@/data/html-lang/dementia.zh.json';

// The /ms and /zh home pages of strokerehab.my and dementia.my: the English CMS page with its words swapped (src/lib/html-lang.ts).

const DICTS: Record<string, Record<HtmlLang, HtmlLangDict>> = {
  stroke: { ms: strokeMs as unknown as HtmlLangDict, zh: strokeZh as unknown as HtmlLangDict },
  dementia: { ms: dementiaMs as unknown as HtmlLangDict, zh: dementiaZh as unknown as HtmlLangDict },
};
const OG_LOCALE: Record<HtmlLang, string> = { ms: 'ms_MY', zh: 'zh_MY' };

/** hreflang links for the home page in all three languages, in the same form on every one of them. */
export function htmlLangAlternates(baseUrl: string): Record<string, string> {
  return { en: baseUrl, ms: `${baseUrl}/ms`, zh: `${baseUrl}/zh`, 'x-default': baseUrl };
}

export async function htmlLangMetadata(site: string, lang: HtmlLang): Promise<Metadata> {
  if (!isHtmlLangSite(site)) return { title: 'Page Not Found' };
  const dict = DICTS[site][lang];
  const siteId = (await getSiteIdBySlug(site)) || undefined;
  const [baseUrl, settings, page] = await Promise.all([getSiteBaseUrlBySlug(site), getSiteSettings(siteId), getPageBySlug('home', siteId)]);
  const url = `${baseUrl}/${lang}`;
  const image = page?.featured_image_url || settings?.og_image_url || settings?.logo_url || undefined;
  return {
    title: { absolute: dict.title },
    description: dict.description,
    alternates: { canonical: url, languages: htmlLangAlternates(baseUrl) },
    openGraph: { title: dict.title, description: dict.description, url, siteName: settings?.site_name || undefined, locale: OG_LOCALE[lang], type: 'website', images: image ? [{ url: image, width: 1200, height: 630, alt: dict.title }] : undefined },
    twitter: { card: 'summary_large_image', title: dict.title, description: dict.description, images: image ? [image] : undefined },
  };
}

export async function HtmlLangPage({ site, lang }: { site: string; lang: HtmlLang }) {
  if (!isHtmlLangSite(site)) notFound();
  const siteId = (await getSiteIdBySlug(site)) || undefined;
  const page = await getPageBySlug('home', siteId);
  const block = Array.isArray(page?.content) ? page!.content[0] : null;
  // Only the one-block HTML page has a translation; anything else (a page rebuilt from blocks) has none yet.
  if (!page || !block || block.type !== 'html' || page.content.length !== 1) notFound();
  const dict = DICTS[site][lang];
  const html = addLangSwitch(translateHtml(block.content || '', dict), site, lang);
  const baseUrl = await getSiteBaseUrlBySlug(site);
  return (
    <>
      <JsonLd data={buildPageJsonLd({ site, locale: lang, slug: 'home', title: dict.title, description: dict.description, baseUrl })} />
      <CmsHtmlRenderer html={html} />
    </>
  );
}
