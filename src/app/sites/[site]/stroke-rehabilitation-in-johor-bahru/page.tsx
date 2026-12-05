import { Metadata } from 'next';
import { StrokeRehabilitationJohorBahruContent } from '@/components/pages/StrokeRehabilitationJohorBahru';

export const metadata: Metadata = {
  // Canonical + reciprocal hreflang: the Chinese twin already points back at this page.
  alternates: {
    canonical: 'https://genesiscare.com.my/stroke-rehabilitation-in-johor-bahru',
    languages: {
      en: 'https://genesiscare.com.my/stroke-rehabilitation-in-johor-bahru',
      zh: 'https://genesiscare.com.my/zh/stroke-rehabilitation-in-johor-bahru',
      'x-default': 'https://genesiscare.com.my/stroke-rehabilitation-in-johor-bahru',
    },
  },
  title: "Stroke Rehabilitation in Johor Bahru",
  description:
    'Stroke rehabilitation in Johor Bahru: physiotherapy, occupational therapy and speech therapy with a personalised rehab plan. Speak to our care advisors.',
  openGraph: {
    title: 'Stroke Rehabilitation in Johor Bahru - Genesis Life Care',
    description:
      'Comprehensive stroke rehabilitation in JB. Physiotherapy, occupational therapy, speech therapy & personalised recovery plans. Visit our Johor Bahru centre.',
    images: [{ url: '/images/jb-centre.jpeg', width: 1200, height: 630, alt: 'Genesis Life Care Centre Johor Bahru' }],
  },
};

export const revalidate = 60;

export default function StrokeRehabJohorBahru() {
  return <StrokeRehabilitationJohorBahruContent locale="en" />;
}
