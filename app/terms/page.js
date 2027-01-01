import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Terms of Use',
  description: 'The terms governing your use of Caregivers Malaysia, including caregiver listings, contact between caregivers and employers (families or care centres), and limitation of liability.',
  alternates: { canonical: '/terms' },
};

export default function Terms() {
  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Terms of Use</div>
        <h1 className="disp">Terms of Use</h1>
        <p className="updated">Last updated: July 2026</p>
        <p className="lead">
          By accessing or using Caregivers Malaysia (the &ldquo;Site&rdquo;), you agree to these Terms of
          Use. If you do not agree, please do not use the Site.
        </p>

        <h2>1. What the Site is</h2>
        <p>
          The Site is a directory that lets independent, self-employed caregivers create a public
          profile, and lets prospective employers — families needing in-home support, or care centres
          with a staffing need (each, an &ldquo;Employer&rdquo;) — search and contact them directly. The
          Site is operated by Agensi Pekerjaan GLC; caregivers who complete a profile may also be
          considered as placement candidates by Agensi Pekerjaan GLC in addition to being contacted
          directly by Employers. The Site does not itself employ any caregiver listed.
        </p>

        <h2>2. No professional advice, no endorsement</h2>
        <p>
          Content on the Site is general information and is not medical, legal, financial or
          professional advice. A published profile is not an endorsement, recommendation or guarantee
          of a caregiver&rsquo;s competence, character, or suitability.
        </p>

        <h2>3. Profiles are not checked</h2>
        <p>
          A profile is published once the caregiver has completed every required field. Caregivers
          Malaysia does not check identity, medical status, training, references, criminal records or
          qualifications, and nobody reviews an uploaded ID document. Employers must
          independently verify any caregiver&rsquo;s identity, credentials and suitability before
          engaging them.
        </p>

        <h2>4. Arrangements are between users</h2>
        <p>
          Any arrangement, agreement, payment or engagement between a caregiver and an Employer is
          solely between those parties. We are not a party to it, do not process payments, and have no
          involvement in setting rates, hours, or terms of engagement.
        </p>

        <h2>5. Acceptable use</h2>
        <p>
          You agree not to misuse the Site, including by providing false information, scraping data at
          scale, attempting to disrupt the service, or using it for any unlawful purpose.
        </p>

        <h2>6. Limitation of liability</h2>
        <p>
          To the fullest extent permitted by law, the Site and its operators shall <strong>not be
          liable</strong> for any loss or damage — direct, indirect, incidental, consequential or
          otherwise — arising from or connected with your use of the Site, any information on it, or
          any arrangement, engagement or interaction between a caregiver and an Employer. The Site is
          provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis, without warranties of
          any kind, express or implied.
        </p>

        <h2>7. Indemnity</h2>
        <p>
          You agree to indemnify and hold harmless the Site and its operators from any claims or
          liabilities arising out of your use of the Site or your breach of these Terms.
        </p>

        <h2>8. Governing law</h2>
        <p>These Terms are governed by the laws of Malaysia, and you submit to the exclusive jurisdiction of the Malaysian courts.</p>

        <h2>9. Severability</h2>
        <p>If any provision of these Terms is found invalid or unenforceable, it will be limited or removed to the minimum extent necessary, and the remaining provisions continue in full force.</p>

        <h2>10. Contact</h2>
        <p>Questions about these Terms can be sent through our <Link href="/contact">contact form</Link>.</p>

        <p style={{ fontSize: 13, color: '#94A3B8', marginTop: 24 }}>
          These Terms are provided for general information and do not constitute legal advice.
        </p>
      </div>
      <Footer />
    </>
  );
}
