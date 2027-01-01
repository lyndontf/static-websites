import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Hiring a Caregiver',
  description: 'A starting point for families and care centres looking to hire an independent caregiver in Malaysia — how to search, what to check, and questions to ask.',
  alternates: { canonical: '/for-families' },
};

export default function Hiring() {
  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Hiring a Caregiver</div>
        <h1 className="disp">Hiring an independent caregiver</h1>
        <p className="lead">
          A few things worth knowing before you reach out — whether you&rsquo;re a family looking for
          in-home support, or a care centre covering a staffing gap.
        </p>

        <h2>Two ways to find someone</h2>
        <p>
          Browse profiles yourself in the <Link href="/caregivers">directory</Link>, or{' '}
          <Link href="/employer/signup">post a job</Link> describing the role and let caregivers come
          to you — both are free.
        </p>

        <h2>1. Search by location and rate</h2>
        <p>Use the <Link href="/caregivers">directory</Link> to filter by town and hourly rate, and see who&rsquo;s available near you.</p>

        <h2>2. Check the profile carefully</h2>
        <p>Look at years of experience, qualifications, and work history. Nobody checks a profile&rsquo;s identity, medical status, training or references, so treat it as a starting point, not a substitute for your own due diligence.</p>

        <h2>3. Ask for references</h2>
        <p>Speak to previous employers directly — whether that&rsquo;s a family or another care centre. A caregiver with genuine experience should be comfortable providing references.</p>

        <h2>4. Meet in person before deciding</h2>
        <p>Always meet the caregiver — and, where relevant, have the person who&rsquo;ll be in their care meet them too — before agreeing on anything.</p>

        <h2>5. Agree terms directly</h2>
        <p>Rate, hours, duties and any live-in or shift arrangements are between you and the caregiver. We recommend putting the agreement in writing, whatever the setting.</p>

        <h2>Hiring for a care centre?</h2>
        <p>
          The same directory and contact process work for centres covering a shift, a temporary gap, or
          building a bench of on-call staff — there&rsquo;s no separate sign-up or fee for browsing and
          reaching out. Just be clear in your message about the role, hours, and setting, so the
          caregiver knows what they&rsquo;re being offered.
        </p>

        <h2>Looking for a maid or live-in helper?</h2>
        <p>
          Maids are placement candidates of Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681),
          not self-employed caregivers. Talk to the agency directly on WhatsApp or by phone at +60 19-325 0457, or see <a href="https://agency.genesiscare.com.my" target="_blank" rel="noopener noreferrer">agency.genesiscare.com.my</a>.
        </p>

        <p>Questions about how the directory works? See our <Link href="/faq">FAQ</Link>.</p>

        <h2>Considering a residential care centre instead?</h2>
        <p>
          If in-home care isn&rsquo;t the right fit, our sister directory, <a href="https://nursinghomesmalaysia.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--amber)', fontWeight: 700 }}>Nursing Homes Malaysia</a>,
          lists over 1,000 licensed care centres across the country, and <a href="https://genesiscare.com.my" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--amber)', fontWeight: 700 }}>Genesis Life Care</a> runs nursing homes in the Klang Valley, Puchong and Johor Bahru.
        </p>
      </div>
      <Footer />
    </>
  );
}
