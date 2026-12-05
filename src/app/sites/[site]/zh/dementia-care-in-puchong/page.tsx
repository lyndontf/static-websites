import { Metadata } from 'next';
import { DementiaCarePuchongContent } from '@/components/pages/DementiaCarePuchong';
import { withZhTwinMeta } from '@/lib/zh-twins';

// Real, server-rendered Chinese page at a stable URL — for search engines,
// ad-quality crawlers, and anyone sharing a direct link, none of which
// trigger the client-side language toggle. Renders the exact same component
// as /dementia-care-in-puchong (single source of the page body — see that
// file's <Bilingual> pairs for the actual EN/ZH text), just wrapped so it
// defaults to Chinese instead of English on first paint.
export const metadata: Metadata = withZhTwinMeta('dementia-care-in-puchong', {
  // Root layout wraps this in `%s | ${siteName}` automatically — no manual suffix.
  title: '蒲种痴呆症护理',
  description:
    '蒲种专业痴呆症护理。心理学家主导的记忆护理计划、认知刺激活动、安全环境及个人化护理计划。立即预约Genesis Life Care蒲种中心的参观。',
  alternates: {
    canonical: 'https://genesiscare.com.my/zh/dementia-care-in-puchong',
    languages: {
      en: 'https://genesiscare.com.my/dementia-care-in-puchong',
      zh: 'https://genesiscare.com.my/zh/dementia-care-in-puchong',
      'x-default': 'https://genesiscare.com.my/dementia-care-in-puchong',
    },
  },
  openGraph: {
    title: '蒲种痴呆症护理 - Genesis Life Care',
    description: '蒲种专业痴呆症和记忆护理。心理学家主导计划、24小时护理、安全环境。立即预约参观。',
    images: [{ url: '/images/puchong-centre.jpeg', width: 1200, height: 630, alt: 'Genesis Life Care 蒲种 — 痴呆症护理' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '蒲种痴呆症护理 - Genesis Life Care',
    description: '蒲种专业痴呆症和记忆护理。心理学家主导计划、24小时护理、安全环境。立即预约参观。',
    images: ['/images/puchong-centre.jpeg'],
  },
});

export const revalidate = 60;

export default function DementiaCarePuchongZh() {
  return <DementiaCarePuchongContent locale="zh" />;
}
