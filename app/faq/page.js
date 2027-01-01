import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import JsonLd from '../components/JsonLd';

export const metadata = {
  title: 'Frequently Asked Questions',
  description: 'Answers to common questions about finding or listing as an independent caregiver on Caregivers Malaysia, for caregivers, families and care centres.',
  alternates: { canonical: '/faq' },
};

const FAQS = [
  { q: 'Is it free to create a caregiver profile?', a: 'Yes. Creating and maintaining a profile is free.' },
  { q: 'Does Caregivers Malaysia check profiles?', a: 'No. A profile is published once every required field is filled in, but Caregivers Malaysia does not check identity, medical status, training or references. Maid profiles are placement candidates of Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681). Meet in person, review the details yourself, and check references.' },
  { q: 'How do I contact a caregiver?', a: 'Every profile has a contact form. Your message, including your email, goes directly to the caregiver so they can reply to you.' },
  { q: 'Can care centres use this to hire, not just families?', a: 'Yes. Anyone can browse and contact a caregiver for free, whether you’re a family looking for in-home support or a care centre covering a shift or staffing gap. There’s no separate sign-up or fee for employers.' },
  { q: 'How soon is my profile published?', a: 'As soon as you complete every required field on your profile, including your photo and ID upload, and save it. Toggle "publish" on to make it visible.' },
  { q: 'Can I edit my profile after publishing?', a: 'Yes — log in any time to update your rates, availability, bio, qualifications or work history.' },
  { q: 'Are caregivers employees of Caregivers Malaysia?', a: 'No — caregivers are independent and self-employed. Caregivers Malaysia is operated by Agensi Pekerjaan GLC, and a caregiver who completes a profile may also be considered as a placement candidate by the agency, alongside being contacted directly by families and care centres.' },
  { q: 'How do I enquire about a maid or helper?', a: 'Maids are placement candidates of Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681). Use the WhatsApp or call buttons on the maid’s profile or the Contact page to reach the agency on +60 19-325 0457, or send the profile form.' },
  { q: 'I want to train as a caregiver. Where do I start?', a: 'Training is run by our sister organisation, Genesis Training Academy. See gtacademy.com.my for courses and intakes.' },
  { q: 'I need a caregiver for a short time only. Can you help?', a: 'Yes. Browse the directory and message caregivers directly about dates and hours, or post a job describing the short-term need. For short-term or trained caregivers, Genesis Training Academy (gtacademy.com.my) can also be contacted.' },
  { q: 'Who runs Caregivers Malaysia?', a: 'The site is operated by Agensi Pekerjaan GLC. See our About page and Terms of Use for details on how the directory works.' },
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export default function FAQ() {
  return (
    <>
      <JsonLd data={faqSchema} />
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › FAQ</div>
        <h1 className="disp">Frequently Asked Questions</h1>
        {FAQS.map((f, i) => (
          <div key={i}>
            <h2>{f.q}</h2>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}
