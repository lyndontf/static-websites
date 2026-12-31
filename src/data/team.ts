// Who leads each centre, from LCS staff records (31 Dec 2026). Shown on the centre and town pages, /our-team and /about-us.
// Everyone here must have agreed to be named on the public website. No photo yet: leave `img` out and the card shows initials.
// When someone leaves, take them out here: it is the one list.
import type { CentreKey } from '@/lib/centre-whatsapp';

export type Person = { name: string; role: keyof typeof ROLES; img?: string };

export const ROLES = {
  Director: '董事',
  Doctor: '医生',
  'Chief of Operations': '首席运营官',
  'Centre Manager': '中心经理',
  'Assistant Manager': '副经理',
  'Trainer, Genesis Training Academy': '培训师，Genesis Training Academy',
} as const;

export const CENTRE_NAMES: Record<CentreKey, [string, string]> = {
  klang: ['Klang', '巴生'],
  'petaling-jaya': ['Petaling Jaya', '八打灵再也'],
  puchong: ['Puchong', '蒲种'],
  kajang: ['Kajang', '加影'],
  'johor-bahru': ['Johor Bahru', '新山'],
};

const drSueLing: Person = { name: 'Dr. Phang Sue Ling', role: 'Chief of Operations', img: '/images/team/wa-avatar-dr-phang.jpg' };
const angelineLee: Person = { name: 'Angeline Lee', role: 'Director', img: '/images/team/angeline-lee.jpg' };

export const TEAM: Record<CentreKey, Person[]> = {
  klang: [
    { name: 'Dr. Vinoshvin Sukumaran', role: 'Doctor' },
    { name: 'Seow Zhi Heng', role: 'Centre Manager', img: '/images/team/seow-zhi-heng.jpg' },
    { name: 'Nurin Nadhirah', role: 'Assistant Manager', img: '/images/team/nurin-nadhirah.jpg' },
    { name: 'Viffian Lahong', role: 'Assistant Manager', img: '/images/team/viffian-lahong.jpg' },
    drSueLing,
    angelineLee,
    { name: 'Noor Asyhikin', role: 'Trainer, Genesis Training Academy', img: '/images/team/noor-asyhikin.jpg' },
  ],
  'petaling-jaya': [
    drSueLing,
    angelineLee,
    { name: 'Jenifar', role: 'Assistant Manager' },
    { name: 'Nadirah Kamarudin', role: 'Assistant Manager' },
  ],
  puchong: [
    { name: 'Dr. Nicholas Ravindrasingam', role: 'Doctor', img: '/images/team/dr-nicholas.jpg' },
    { name: 'Sim Mong Yi', role: 'Centre Manager', img: '/images/team/sim-mong-yi.jpg' },
    { name: 'Care Rolyne', role: 'Assistant Manager', img: '/images/team/care-rolyne.jpg' },
    { name: 'Corina Anak Tok', role: 'Assistant Manager' },
  ],
  kajang: [
    drSueLing,
    angelineLee,
    { name: 'Mukhlisah Thien', role: 'Assistant Manager', img: '/images/team/mukhlisah.jpg' },
    { name: 'Nur Hidayah', role: 'Assistant Manager', img: '/images/team/hidayah.jpg' },
  ],
  'johor-bahru': [
    { name: 'Dr. Rajiv Loganathan', role: 'Doctor' },
    angelineLee,
    { name: 'Nur Adriana Batrisyia', role: 'Assistant Manager' },
  ],
};
