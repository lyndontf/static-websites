import Link from 'next/link';
import { Logo } from './icons';

const COLUMNS = [
  { heading: 'Explore', links: [['/', 'Home'], ['/caregivers', 'Browse Caregivers'], ['/jobs', 'Browse Jobs'], ['/for-families', 'Hiring a Caregiver']] },
  { heading: 'Caregivers', links: [['/signup', 'Create a profile'], ['/login', 'Log in']] },
  { heading: 'Employers', links: [['/employer/signup', 'Post a job'], ['/employer/login', 'Employer login']] },
  { heading: 'Company', links: [['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact']] },
  { heading: 'Legal', links: [['/privacy', 'Privacy Policy'], ['/terms', 'Terms of Use'], ['/disclaimer', 'Disclaimer']] },
];

export default function Footer() {
  return (
    <footer className="sitefoot">
      <div className="sitefoot-inner">
        <div className="sitefoot-top">
          <div className="sitefoot-brand">
            <div className="sitefoot-logo">
              <Logo aria-hidden="true" />
              <span>Caregivers Malaysia</span>
            </div>
            <p>
              A directory of self-employed caregivers across Malaysia, operated by Agensi Pekerjaan GLC —
              caregivers list themselves, and families or care centres contact them directly.
            </p>
          </div>
          <div className="sitefoot-cols">
            {COLUMNS.map((col) => (
              <div className="sitefoot-col" key={col.heading}>
                <p className="colh">{col.heading}</p>
                {col.links.map(([href, label]) => (
                  <Link key={href} href={href}>{label}</Link>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="sitefoot-bottom">
          <span>© {new Date().toLocaleString('en', { year: 'numeric', timeZone: 'Asia/Kuala_Lumpur' })} Caregivers Malaysia, an Agensi Pekerjaan GLC initiative. Caregivers are self-employed, not our employees.</span>
          <span>Maids are listed by Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681)</span>
        </div>
      </div>
    </footer>
  );
}
