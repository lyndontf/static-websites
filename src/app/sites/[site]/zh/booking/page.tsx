import { Metadata } from 'next';
import BookingPage from '../../booking/page';
import { withZhTwinMeta } from '@/lib/zh-twins';

export const metadata: Metadata = withZhTwinMeta('booking', {
  alternates: {
    canonical: 'https://genesiscare.com.my/zh/booking',
    languages: {
      en: 'https://genesiscare.com.my/booking',
      zh: 'https://genesiscare.com.my/zh/booking',
      'x-default': 'https://genesiscare.com.my/booking',
    },
  },
  openGraph: { url: 'https://genesiscare.com.my/zh/booking', siteName: 'Genesis Life Care', locale: 'zh_MY', type: 'website' },
  twitter: { card: 'summary' },
});

export default BookingPage;
