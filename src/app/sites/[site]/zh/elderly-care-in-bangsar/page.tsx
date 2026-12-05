import { Metadata } from 'next';
import { ElderlyCareBangsarContent } from '@/components/pages/ElderlyCareBangsar';
import { withZhTwinMeta } from '@/lib/zh-twins';

// Real, server-rendered Chinese page at a stable URL — for search engines,
// ad-quality crawlers, and anyone sharing a direct link, none of which
// trigger the client-side language toggle. Renders the exact same component
// as /elderly-care-in-bangsar (single source of the page body — see that
// file's <Bilingual> pairs for the actual EN/ZH text), just wrapped so it
// defaults to Chinese instead of English on first paint.
export const metadata: Metadata = withZhTwinMeta('elderly-care-in-bangsar', {
  // Root layout wraps this in `%s | ${siteName}` automatically — no manual suffix.
  title: '孟沙附近的老年人护理',
  description:
    '孟沙附近的老年人护理，Genesis Life Care Petaling Jaya中心位于PJS 1，八打灵再也。提供24/7护理、每周医生到访、失智症护理及全面康复服务。立即预约参观。',
  alternates: {
    canonical: 'https://genesiscare.com.my/zh/elderly-care-in-bangsar',
    languages: {
      en: 'https://genesiscare.com.my/elderly-care-in-bangsar',
      zh: 'https://genesiscare.com.my/zh/elderly-care-in-bangsar',
      'x-default': 'https://genesiscare.com.my/elderly-care-in-bangsar',
    },
  },
  openGraph: {
    title: '孟沙附近老年人护理 - Genesis Life Care PJ',
    description: '专业老年人护理，靠近孟沙。24/7护理、失智症护理、中风康复。参观我们的Petaling Jaya中心——位于PJS 1，八打灵再也。',
    images: [{ url: '/images/pj-centre.jpg', width: 1200, height: 630, alt: 'Genesis Life Care Centre Petaling Jaya — 孟沙附近老年人护理' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '孟沙附近老年人护理 - Genesis Life Care PJ',
    description: '专业老年人护理，靠近孟沙。24/7护理、失智症护理、中风康复。参观我们的Petaling Jaya中心——位于PJS 1，八打灵再也。',
    images: ['/images/pj-centre.jpg'],
  },
});

export const revalidate = 60;

export default function ElderlyCareBangsarZh() {
  return <ElderlyCareBangsarContent locale="zh" />;
}
