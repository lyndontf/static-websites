import { Metadata } from 'next';
import { ElderlyCareDamansaraContent } from '@/components/pages/ElderlyCareDamansara';

export const metadata: Metadata = {
  // Canonical + reciprocal hreflang: the Chinese twin already points back at this page.
  alternates: {
    canonical: 'https://genesiscare.com.my/elderly-care-in-damansara',
    languages: {
      en: 'https://genesiscare.com.my/elderly-care-in-damansara',
      zh: 'https://genesiscare.com.my/zh/elderly-care-in-damansara',
      'x-default': 'https://genesiscare.com.my/elderly-care-in-damansara',
    },
  },
  title: "Elderly Care in Damansara",
  description:
    'Elderly care near Damansara at Genesis Life Care Petaling Jaya (PJS 1): 24/7 nursing care, dementia programmes and stroke rehab. Book a visit.',
  openGraph: {
    title: 'Elderly Care Near Damansara - Genesis Life Care PJ',
    description:
      'Professional elderly care near Damansara. 24/7 nursing, dementia care, stroke rehabilitation. Visit our Petaling Jaya centre .',
    images: [{ url: '/images/pj-centre.jpg', width: 1200, height: 630, alt: 'Genesis Life Care Centre Petaling Jaya' }],
  },
};

export const revalidate = 60;

export default function ElderlyCareDamansara() {
  return <ElderlyCareDamansaraContent locale="en" />;
}
