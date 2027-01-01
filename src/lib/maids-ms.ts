import dictJson from '@/data/maids-ms/units.json';
import { translateBlocks, type HtmlLangDict } from '@/lib/html-i18n';

// Malay wording of maidsinmalaysia.com's CMS blocks (see src/lib/maids-ms-urls.ts). Server side only: the dictionary is large.

type Dict = { units: Record<string, string>; meta: Record<string, { title: string; description: string }> };
const D = dictJson as unknown as Dict;
const dict: HtmlLangDict = { title: '', description: '', units: D.units, ld: {}, replace: [] };

/** Page title and description in Malay, when written. */
export function maidsMsMeta(slug: string): { title: string; description: string } | null {
  return D.meta[slug] || null;
}

/** The blocks in Malay. Text with no Malay wording stays English. */
export function translateMaidsBlocks<T extends { type: string }>(blocks: T[]): T[] {
  return translateBlocks(blocks as any[], dict) as T[];
}
