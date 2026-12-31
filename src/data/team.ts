// Who leads each centre, from LCS staff records (31 Dec 2026). Shown on the centre and town pages, /our-team and /about-us.
// Everyone here must have agreed to be named on the public website. No photo yet: leave `img` out and the card shows initials.
// When someone leaves, take them out here: it is the one list.
import type { CentreKey } from '@/lib/centre-whatsapp';

export type Person = { name: string; role: keyof typeof ROLES; img?: string };

export const ROLES = {
  Doctor: '医生',
  'Chief of Operations': '首席运营官',
  'Centre Manager': '中心经理',
  'Assistant Manager': '副经理',
  'Operations Manager': '营运经理',
} as const;

export const CENTRE_NAMES: Record<CentreKey, [string, string]> = {
  klang: ['Klang', '巴生'],
  'petaling-jaya': ['Petaling Jaya', '八打灵再也'],
  puchong: ['Puchong', '蒲种'],
  kajang: ['Kajang', '加影'],
  'johor-bahru': ['Johor Bahru', '新山'],
};

export const TEAM: Record<CentreKey, Person[]> = { klang: [], 'petaling-jaya': [], puchong: [], kajang: [], 'johor-bahru': [] };
