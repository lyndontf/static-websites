'use client';

// The same blocks as the CMS pages (lib/decision-blocks.ts), for pages written in code.
import { useSiteLang } from '@/lib/useSiteLang';
import { costHtml, stepsBandHtml, stepsHtml, urgentHtml } from '@/lib/decision-blocks';
import { facesHtml } from '@/lib/team-faces';

const Html = ({ html }: { html: string }) => <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;

export const UrgentBar = ({ path }: { path: string }) => <Html html={urgentHtml(path, useSiteLang())} />;
export const NextSteps = () => <Html html={stepsHtml(useSiteLang())} />;
/** The slim row directly under a banner that has the enquiry card. */
export const NextStepsBand = () => <Html html={stepsBandHtml(useSiteLang())} />;
/** withSteps: also show "What happens next", on a page whose banner has no enquiry card. */
export const ClearCosts = ({ path, withSteps = false }: { path: string; withSteps?: boolean }) => <Html html={costHtml(path, useSiteLang(), withSteps)} />;
/** The people who lead the page's centre; nothing on a page that is not one centre's. */
export const TeamFaces = ({ path }: { path: string }) => <Html html={facesHtml(path, useSiteLang())} />;
