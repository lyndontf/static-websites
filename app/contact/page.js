import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import AgencyContact from '../components/AgencyContact';
import ContactForm from '../components/ContactForm';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with Caregivers Malaysia — ask a question, report a concern, or exercise your data protection rights.',
  alternates: { canonical: '/contact' },
};

export default function Contact() {
  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Contact</div>
        <h1 className="disp">Contact Us</h1>
        <p className="lead">
          General questions about the platform, account issues, or a concern about a listing — send us
          a message and we&rsquo;ll get back to you by email. Looking to message a specific caregiver
          instead? Use the contact form on their profile page.
        </p>
        <AgencyContact />
        <ContactForm />
      </div>
      <Footer />
    </>
  );
}
