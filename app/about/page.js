import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';

export const metadata = {
  title: 'About Us',
  description: 'Caregivers Malaysia lists independent, self-employed caregivers and maids available through Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681), free for caregivers, families and care centres. Learn how the directory works.',
  alternates: { canonical: '/about' },
};

export default function About() {
  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › About</div>
        <h1 className="disp">About Caregivers Malaysia</h1>
        <p className="lead">
          Finding trustworthy care staff is hard. Caregivers Malaysia is a directory where self-employed
          caregivers list themselves, and prospective employers — families needing in-home support, or
          care centres covering a staffing need — can reach them directly with an offer.
        </p>

        <h2>What we do</h2>
        <p>
          Caregivers create a free profile — bio, experience, rates, availability and areas they&rsquo;ll
          travel to — and manage it themselves. Families and care centres search and browse for free,
          and contact a caregiver directly to discuss the role and make an offer.
        </p>

        <h2>What we do not check</h2>
        <p>
          A profile is published once every required section is filled in. Caregivers Malaysia does not check identity, medical status, training or references, and
          nobody reviews an uploaded ID document. Maid profiles are placement candidates of Agensi
          Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681). Employers — whether a family or a care centre — should always meet a
          caregiver in person, ask for and check references, and use their own judgement before engaging
          anyone.
        </p>

        <h2>Who operates this site</h2>
        <p>
          Caregivers Malaysia is operated by Agensi Pekerjaan GLC. Caregivers who complete a profile set
          their own rates and may be contacted directly by families or care centres — they may also be
          considered as placement candidates by Agensi Pekerjaan GLC. See our{' '}
          <Link href="/disclaimer">Disclaimer</Link> and <Link href="/terms">Terms of Use</Link> for details.
        </p>
      </div>
      <Footer />
    </>
  );
}
