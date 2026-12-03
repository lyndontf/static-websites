import { Metadata } from 'next';
import { OldFolksHomeJohorBahruContent } from '@/components/pages/OldFolksHomeJohorBahru';

export const metadata: Metadata = {
  // Canonical + reciprocal hreflang: the Chinese twin already points back at this page.
  alternates: {
    canonical: 'https://genesiscare.com.my/old-folks-home-in-johor-bahru',
    languages: {
      en: 'https://genesiscare.com.my/old-folks-home-in-johor-bahru',
      zh: 'https://genesiscare.com.my/zh/old-folks-home-in-johor-bahru',
      'x-default': 'https://genesiscare.com.my/old-folks-home-in-johor-bahru',
    },
  },
  title: "Old Folks Home in Johor Bahru",
  description:
    'Old folks home in Johor Bahru at Holiday Plaza: 24/7 nursing, dementia care, rehabilitation and nutritious meals. Fees from RM2,500/month. Book a visit.',
};

export const revalidate = 60;

export default function OldFolksHomeJB() {
  return <OldFolksHomeJohorBahruContent locale="en" />;
}
