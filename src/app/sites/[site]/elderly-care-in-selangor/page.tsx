import { Metadata } from 'next';
import { ElderlyCareSelangorContent } from '@/components/pages/ElderlyCareSelangor';

export const metadata: Metadata = {
  // Canonical + reciprocal hreflang: the Chinese twin already points back at this page.
  alternates: {
    canonical: 'https://genesiscare.com.my/elderly-care-in-selangor',
    languages: {
      en: 'https://genesiscare.com.my/elderly-care-in-selangor',
      zh: 'https://genesiscare.com.my/zh/elderly-care-in-selangor',
      'x-default': 'https://genesiscare.com.my/elderly-care-in-selangor',
    },
  },
  title: "Elderly Care in Selangor",
  description:
    'Elderly care in Selangor at 4 Genesis Life Care nursing homes: Petaling Jaya, Klang, Kajang and Puchong. 24/7 nursing, dementia care and stroke rehab.',
  openGraph: {
    title: 'Elderly Care in Selangor - Genesis Life Care Nursing Homes',
    description:
      'Professional elderly care across Selangor. 4 centres in PJ, Klang, Kajang & Puchong. 24/7 nursing, dementia care, stroke rehabilitation. Book a visit.',
    images: [{ url: '/images/pj-centre.jpg', width: 1200, height: 630, alt: 'Genesis Life Care Selangor Centres' }],
  },
};

export const revalidate = 60;

export default function ElderlyCareSelangor() {
  return <ElderlyCareSelangorContent locale="en" />;
}
