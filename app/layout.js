import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import ContactFab from './components/ContactFab';
import WhatsAppFab from './components/WhatsAppFab';
import FacebookFab from './components/FacebookFab';

// Single brand typeface per the uploaded stylesheet (caregivers-malaysia.css) — aliased to
// both --font-disp and --font-body so existing inline `var(--font-disp)` references still work.
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-body', display: 'swap' });

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.caregiversmalaysia.com';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Caregivers Malaysia — Find Caregivers & Maids in Malaysia',
    template: '%s | Caregivers Malaysia',
  },
  description:
    'Find caregivers and maids across Malaysia: independent, self-employed caregivers, and maids available through Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681). Families and care centres can search by location, rate and availability, and get in touch directly. Caregivers: create a free profile and get discovered.',
  keywords: [
    'caregiver malaysia', 'caregivers malaysia', 'freelance caregiver malaysia', 'home caregiver malaysia', 'elderly caregiver malaysia',
    'confinement nanny malaysia', 'private nurse malaysia', 'in-home care malaysia', 'independent caregiver directory',
    'hire a caregiver malaysia', 'caregiver for care centre malaysia',
  ],
  alternates: { canonical: '/' },
  openGraph: {
    title: 'Caregivers Malaysia — Find Caregivers & Maids in Malaysia',
    description: 'Independent, self-employed caregivers and maids available through Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681), across Malaysia.',
    url: SITE_URL,
    siteName: 'Caregivers Malaysia',
    locale: 'en_MY',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Caregivers Malaysia — Find Caregivers & Maids in Malaysia',
    description: 'Independent, self-employed caregivers and maids available through Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681), across Malaysia.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${jakarta.variable}`} style={{ '--font-disp': 'var(--font-body)' }}>
      <body>
        {children}
        <WhatsAppFab />
        <FacebookFab />
        <ContactFab />
      </body>
    </html>
  );
}
