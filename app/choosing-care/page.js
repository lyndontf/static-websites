import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import AgencyContact from '../components/AgencyContact';

export const metadata = {
  title: 'Helper, caregiver or care home? How to choose',
  description: 'A plain guide for families: when a domestic helper, an independent caregiver or a residential care home fits, and the questions to ask before you decide.',
  alternates: { canonical: '/choosing-care' },
};

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function ChoosingCare() {
  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Choosing care</div>
        <h1 className="disp">Helper, caregiver or care home?</h1>
        <p className="lead">
          Three common ways to get help for an older parent or a family member who needs care. None is
          &ldquo;best&rdquo;. It depends on how much care the person needs, and at what hours.
        </p>

        <h2>A domestic helper (maid)</h2>
        <p>
          A live-in helper suits a family that needs an extra pair of hands around the house, with light
          help for a person who is mostly independent. Helpers are not trained nurses. If the person needs
          lifting, wound care, tube feeding or close medical monitoring, a helper alone may not be enough.
          Maids on this site are placement candidates of Agensi Pekerjaan Genesis Life Care
          (JTKSM Licence B No. 1681). For the hiring rules, steps and fees, see the guide at{' '}
          <a href="https://maidsinmalaysia.com" {...ext}>maidsinmalaysia.com</a>.
        </p>

        <h2>An independent caregiver</h2>
        <p>
          A caregiver who lists themselves here is self-employed. They set their own rate and hours, and
          some work short-term or by the hour, for example for a few weeks after a hospital stay or to
          cover a family member&rsquo;s holiday. Look at their experience and work history, and arrange
          the terms directly. We do not check profiles, so meet in person and ask for references. If you
          want someone who has completed formal caregiver training, see{' '}
          <a href="https://gtacademy.com.my" {...ext}>Genesis Training Academy</a>.
        </p>

        <h2>A residential care home</h2>
        <p>
          A care home suits a person who needs round-the-clock attention, or when the family can no longer
          cope at home. Nursing Homes Malaysia (<a href="https://nursinghomesmalaysia.com" {...ext}>nursinghomesmalaysia.com</a>)
          lists licensed centres, and Genesis Life Care runs homes at <a href="https://genesiscare.com.my" {...ext}>genesiscare.com.my</a>.
          Visit more than one before you decide.
        </p>

        <h2>Questions to ask before you decide</h2>
        <ul>
          <li>What does the person need help with each day, and at night? Write it down, hour by hour.</li>
          <li>Does the person need nursing or medical care, or mainly company and help with daily tasks?</li>
          <li>Who covers rest days, sick days and holidays?</li>
          <li>What happens if the person&rsquo;s health gets worse? Is this arrangement still enough?</li>
          <li>Who will check in on the care, and how often, if you are at work?</li>
          <li>Have you met the person face to face, and spoken to someone who has employed them before?</li>
          <li>Is everything agreed in writing: duties, hours, pay, rest days and how either side can end it?</li>
        </ul>

        <p>Not sure which fits? Ask the agency, who can talk it through with you.</p>
        <AgencyContact title="Talk it through with Agensi" about="Hello, I would like advice on whether a helper, a caregiver or a care home suits my family member." />
        <p>More on how this site works is in the <Link href="/faq">FAQ</Link>.</p>
      </div>
      <Footer />
    </>
  );
}
