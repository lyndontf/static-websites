import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Privacy Policy',
  description: 'How Caregivers Malaysia collects, uses and protects information, in line with the Malaysian Personal Data Protection Act 2010.',
  alternates: { canonical: '/privacy' },
};

export default function Privacy() {
  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Privacy Policy</div>
        <h1 className="disp">Privacy Policy</h1>
        <p className="updated">Last updated: July 2026</p>
        <p className="lead">
          This Privacy Policy explains how Caregivers Malaysia (&ldquo;we&rdquo;, &ldquo;us&rdquo;) collects,
          uses and protects information, consistent with the Malaysian Personal Data Protection Act 2010.
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li><strong>Caregiver account &amp; profile data</strong> — email, password (hashed, never visible to us), and everything you add to your profile: name, bio, rates, availability, location, qualifications, work history, and photo.</li>
          <li><strong>ID document</strong> — uploaded as one of the required fields for publishing a complete profile. Stored privately and never shown publicly. It is not manually reviewed and does not confirm your identity — see our <Link href="/disclaimer">Disclaimer</Link> for what this site does not check.</li>
          <li><strong>Contact messages</strong> — when a family or care centre messages you (or messages us generally), we collect their name, email and message.</li>
          <li><strong>Technical data</strong> — our hosting and database providers generate standard technical logs as part of running the service. We do not run separate analytics or tracking.</li>
        </ul>

        <h2>How we use information</h2>
        <ul>
          <li>To operate the directory — showing published profiles to families and care centres.</li>
          <li>To automatically confirm a profile is complete (including an ID upload) before publishing it.</li>
          <li>To deliver messages from families and care centres to the relevant caregiver.</li>
        </ul>
        <p>We do not sell personal data.</p>

        <h2>Who can see what</h2>
        <p>
          A published profile&rsquo;s public details (name, age, marital status, languages, bio,
          rates, availability, location, qualifications, work history, photo) are visible to anyone
          browsing the directory. Age, marital status and languages may also be shown on other Genesis
          websites. Your date of birth, email, password and ID document are never shown publicly.
        </p>

        <h2>International data transfer</h2>
        <p>
          Our hosting provider (Vercel) and database provider (Supabase) may store and process data on
          servers located outside Malaysia, under their own security and confidentiality safeguards.
        </p>

        <h2>Your data protection rights</h2>
        <p>
          You have the right to request access to, correction of, or deletion of your data. Log in and
          edit your profile directly, or <Link href="/contact">contact us</Link> for anything else,
          including account deletion.
        </p>

        <h2>Data retention &amp; security</h2>
        <p>
          We keep information only as long as needed for the purposes above and take reasonable steps
          to protect it. No online service can be guaranteed completely secure.
        </p>

        <p style={{ fontSize: 13, color: '#94A3B8', marginTop: 24 }}>
          This policy is provided for general information and does not constitute legal advice.
        </p>
      </div>
      <Footer />
    </>
  );
}
