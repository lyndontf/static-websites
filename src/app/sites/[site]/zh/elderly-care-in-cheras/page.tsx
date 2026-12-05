import { Metadata } from 'next';
import { ElderlyCareCherasContent } from '@/components/pages/ElderlyCareCheras';
import { withZhTwinMeta } from '@/lib/zh-twins';

// Real, server-rendered Chinese page at a stable URL — for search engines,
// ad-quality crawlers, and anyone sharing a direct link, none of which
// trigger the client-side language toggle. Renders the exact same component
// as /elderly-care-in-cheras (single source of the page body — see that
// file's <Bilingual> pairs for the actual EN/ZH text), just wrapped so it
// defaults to Chinese instead of English on first paint.
export const metadata: Metadata = withZhTwinMeta('elderly-care-in-cheras', {
  // Root layout wraps this in `%s | ${siteName}` automatically — no manual suffix.
  title: '蕉赖附近的老年人护理',
  description:
    '蕉赖附近的老年人护理，Genesis Life Care Kajang中心位于Kawasan Perindustrian Ria，Kajang。提供24/7护理、每周医生到访、失智症护理及全面康复服务。立即预约参观。',
  alternates: {
    canonical: 'https://genesiscare.com.my/zh/elderly-care-in-cheras',
    languages: {
      en: 'https://genesiscare.com.my/elderly-care-in-cheras',
      zh: 'https://genesiscare.com.my/zh/elderly-care-in-cheras',
      'x-default': 'https://genesiscare.com.my/elderly-care-in-cheras',
    },
  },
  openGraph: {
    title: '蕉赖附近老年人护理 - Genesis Life Care Kajang',
    description: '专业老年人护理，靠近蕉赖。24/7护理、失智症护理、中风康复。参观我们位于Kawasan Perindustrian Ria，Kajang的Kajang中心。',
    images: [{ url: '/images/kajang-centre.jpeg', width: 1200, height: 630, alt: 'Genesis Life Care Kajang — 蕉赖附近老年人护理' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '蕉赖附近老年人护理 - Genesis Life Care Kajang',
    description: '专业老年人护理，靠近蕉赖。24/7护理、失智症护理、中风康复。参观我们位于Kawasan Perindustrian Ria，Kajang的Kajang中心。',
    images: ['/images/kajang-centre.jpeg'],
  },
});

export const revalidate = 60;

export default function ElderlyCareCherasZh() {
  return <ElderlyCareCherasContent locale="zh" />;
}
