import { Metadata } from 'next';
import { OldFolksHomeKlangContent } from '@/components/pages/OldFolksHomeKlang';

export const metadata: Metadata = {
  // Canonical + reciprocal hreflang: the Chinese twin already points back at this page.
  alternates: {
    canonical: 'https://genesiscare.com.my/old-folks-home-in-klang',
    languages: {
      en: 'https://genesiscare.com.my/old-folks-home-in-klang',
      zh: 'https://genesiscare.com.my/zh/old-folks-home-in-klang',
      'x-default': 'https://genesiscare.com.my/old-folks-home-in-klang',
    },
  },
  title: "Old Folks Home in Klang, 24/7 Nursing",
  description:
    'Old folks home in Klang since 2018, with 24/7 nursing, dementia care, rehab and daily activities. Fees from RM2,500/month. Book a free visit today.',
};

export const revalidate = 60;

export default function OldFolksHomeKlang() {
  return <OldFolksHomeKlangContent locale="en" />;
}
