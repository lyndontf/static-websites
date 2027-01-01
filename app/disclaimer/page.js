import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Disclaimer',
  description: 'Important disclaimer for Caregivers Malaysia: profiles are self-reported and not checked for identity, medical status, training or references; always check for yourself.',
  alternates: { canonical: '/disclaimer' },
};

export default function Disclaimer() {
  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Disclaimer</div>
        <h1 className="disp">Disclaimer</h1>
        <p className="updated">Last updated: July 2026</p>
        <p className="lead">Please read this disclaimer carefully before engaging any caregiver found on Caregivers Malaysia.</p>

        <h2>Self-reported profiles</h2>
        <p>
          Bio, experience, rates, availability, qualifications and work history are entered by the
          caregiver themselves. We do not check this content.
        </p>

        <h2>What we do not check</h2>
        <p>
          A profile appears once every required field has been filled in. Caregivers Malaysia does not check identity, medical status, training or references,
          criminal records, credit, qualifications or work history, and nobody reviews an uploaded ID
          document. Maid profiles are placement candidates of Agensi Pekerjaan Genesis Life Care (JTKSM
          Licence B No. 1681).
        </p>

        <h2>Who operates this site</h2>
        <p>
          Caregivers Malaysia is operated by Agensi Pekerjaan GLC. The Site itself does not employ,
          supervise, insure, or take responsibility for any caregiver listed. A caregiver who completes a
          profile may be contacted and engaged directly by a family or care centre, or may separately be
          considered as a placement candidate by Agensi Pekerjaan GLC.
        </p>

        <h2>Always verify independently</h2>
        <p>
          Before engaging a caregiver, meet them in person, check references, confirm any claimed
          qualifications directly with the issuing body, and use your own judgement. Do not rely solely
          on this Site.
        </p>

        <h2>No liability</h2>
        <p>
          To the fullest extent permitted by law, we accept no responsibility or liability for any
          loss, damage, or consequence arising from your use of, or reliance on, this Site, or from any
          engagement with a caregiver found through it. See our <Link href="/terms">Terms of Use</Link>{' '}
          for the full limitation of liability.
        </p>

        <h2>Reporting a concern</h2>
        <p>
          If you believe a profile contains false information, or you have a safety concern about a
          listed caregiver, please <Link href="/contact">contact us</Link> immediately.
        </p>
      </div>
      <Footer />
    </>
  );
}
