import { Metadata } from 'next';
import { ElderlyCareSubangJayaContent } from '@/components/pages/ElderlyCareSubangJaya';

export const metadata: Metadata = {
  // Canonical + reciprocal hreflang: the Chinese twin already points back at this page.
  alternates: {
    canonical: 'https://genesiscare.com.my/elderly-care-in-subang-jaya',
    languages: {
      en: 'https://genesiscare.com.my/elderly-care-in-subang-jaya',
      zh: 'https://genesiscare.com.my/zh/elderly-care-in-subang-jaya',
      'x-default': 'https://genesiscare.com.my/elderly-care-in-subang-jaya',
    },
  },
  title: "Elderly Care in Subang Jaya",
  description:
    'Elderly care near Subang Jaya at our Petaling Jaya and Puchong centres: 24/7 nursing care, dementia programmes and stroke rehab. Book a visit.',
  openGraph: {
    title: 'Elderly Care Near Subang Jaya - Genesis Life Care',
    description:
      'Professional elderly care near Subang Jaya. Two nearby centres in PJ and Puchong. 24/7 nursing, dementia care, stroke rehabilitation.',
    images: [{ url: '/images/pj-centre.jpg', width: 1200, height: 630, alt: 'Genesis Life Care Centre Petaling Jaya' }],
  },
};

export const revalidate = 60;

export default function ElderlyCareSubangJaya() {
  return <ElderlyCareSubangJayaContent locale="en" />;
}
