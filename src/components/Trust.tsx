'use client';

// The same blocks as the CMS pages (lib/trust.ts), for pages written in code.
import { useSiteLang } from '@/lib/useSiteLang';
import { googleCheckHtml, groupCardHtml } from '@/lib/trust';

const Html = ({ html }: { html: string }) => <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;

/** Links to the Google reviews: of the page's centre, or of all five. */
export const GoogleCheck = ({ path }: { path: string }) => <Html html={googleCheckHtml(path, useSiteLang())} />;
/** The one sister site that helps on this page; nothing on a page that has none. */
export const GroupCard = ({ path }: { path: string }) => <Html html={groupCardHtml(path, useSiteLang())} />;
