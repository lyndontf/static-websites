import { Metadata } from 'next';
import { StrokeRehabilitationJohorBahruContent } from '@/components/pages/StrokeRehabilitationJohorBahru';
import { withZhTwinMeta } from '@/lib/zh-twins';

// Real, server-rendered Chinese page at a stable URL — for search engines,
// ad-quality crawlers, and anyone sharing a direct link, none of which
// trigger the client-side language toggle. Renders the exact same component
// as /stroke-rehabilitation-in-johor-bahru (single source of the page body —
// see that file's <Bilingual> pairs for the actual EN/ZH text), just wrapped
// so it defaults to Chinese instead of English on first paint.
export const metadata: Metadata = withZhTwinMeta('stroke-rehabilitation-in-johor-bahru', {
  // Root layout wraps this in `%s | ${siteName}` automatically — no manual suffix.
  title: '新山中风康复',
  description:
    '新山专业中风康复。物理治疗、职业治疗及言语治疗，为中风患者提供个性化康复计划及24小时护理支持。立即预约Genesis Life Care新山中心，咨询我们的护理顾问。',
  alternates: {
    canonical: 'https://genesiscare.com.my/zh/stroke-rehabilitation-in-johor-bahru',
    languages: {
      en: 'https://genesiscare.com.my/stroke-rehabilitation-in-johor-bahru',
      zh: 'https://genesiscare.com.my/zh/stroke-rehabilitation-in-johor-bahru',
      'x-default': 'https://genesiscare.com.my/stroke-rehabilitation-in-johor-bahru',
    },
  },
  openGraph: {
    title: '新山中风康复 - Genesis Life Care',
    description: '新山专业中风康复。物理治疗、职业治疗、言语治疗及个性化康复计划。立即咨询我们的护理顾问。',
    images: [{ url: '/images/jb-centre.jpeg', width: 1200, height: 630, alt: 'Genesis Life Care 新山' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '新山中风康复 - Genesis Life Care',
    description: '新山专业中风康复。物理治疗、职业治疗、言语治疗及个性化康复计划。立即咨询我们的护理顾问。',
    images: ['/images/jb-centre.jpeg'],
  },
});

export const revalidate = 60;

export default function StrokeRehabJohorBahruZh() {
  return <StrokeRehabilitationJohorBahruContent locale="zh" />;
}
