import { Metadata } from 'next';
import { StrokeRehabilitationKajangContent } from '@/components/pages/StrokeRehabilitationKajang';

export const metadata: Metadata = {
  // Canonical + reciprocal hreflang: the Chinese twin already points back at this page.
  alternates: {
    canonical: 'https://genesiscare.com.my/stroke-rehabilitation-in-kajang',
    languages: {
      en: 'https://genesiscare.com.my/stroke-rehabilitation-in-kajang',
      zh: 'https://genesiscare.com.my/zh/stroke-rehabilitation-in-kajang',
      'x-default': 'https://genesiscare.com.my/stroke-rehabilitation-in-kajang',
    },
  },
  title: "Stroke Rehabilitation in Kajang",
  description:
    'Stroke rehabilitation in Kajang: physiotherapy, occupational therapy and speech therapy with a personalised rehab plan. Speak to our care advisors.',
  openGraph: {
    title: 'Stroke Rehabilitation in Kajang - Genesis Life Care',
    description:
      'Comprehensive stroke rehabilitation in Kajang. Physiotherapy, occupational therapy, speech therapy & personalised recovery plans. Visit our Kajang centre.',
    images: [{ url: '/images/kajang-centre.jpeg', width: 1200, height: 630, alt: 'Genesis Life Care Centre Kajang' }],
  },
};

export const revalidate = 60;

export default function StrokeRehabKajang() {
  return <StrokeRehabilitationKajangContent locale="en" />;
}
