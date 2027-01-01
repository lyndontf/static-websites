import Link from 'next/link';

// Extra sections on the Caregivers Malaysia homepage. Every number comes from the live public profiles (the page passes
// them in); nothing here is an invented statistic. The advice is general and matches the site's own disclaimer.

const FAQ = [
  {
    q: 'Are profiles checked?',
    a: 'No. Caregivers Malaysia does not check identity, medical status, training or references, for caregivers or for maids. Maid profiles are placement candidates of Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681). Always meet in person, ask for references and use your own judgement before engaging anyone.',
  },
  {
    q: 'What do "Full-time" and "Part-time" on a card mean?',
    a: 'The ribbon on each card shows what the person does (maid or caregiver) and the kind of work they are looking for. Full-time means a long-term role; part-time means short-term or part-time work. Open the profile for the details.',
  },
  {
    q: 'What can the caregivers help with?',
    a: 'Housework, cooking, and care of babies, toddlers, school-age children, elderly people, bedridden patients and people with special needs. Each profile shows which of these the person has done and how they rate their own skill.',
  },
  {
    q: 'How do I contact a caregiver?',
    a: 'Open their profile and use the contact form at the bottom. Agree the duties, hours, pay and rest days with them directly.',
  },
  {
    q: 'I am a caregiver. How do I list myself?',
    a: 'Create an account, complete every section of your profile and upload your ID document. Your profile is published once it is complete.',
  },
  {
    q: 'What if my family member needs a residential care centre instead?',
    a: 'Our sister directory, Nursing Homes Malaysia, lists care centres across the country with their licence status, so you can compare them side by side.',
  },
];

const SAFE_STEPS = [
  ['Meet in person first', 'Ideally with another family member present, and before any agreement is made.'],
  ['Check ID and documents', 'Ask to see identification and that any work permit or other required document is valid.'],
  ['Ask for references', 'Speak to at least one previous employer, and ask what the person was responsible for.'],
  ['Write the terms down', 'Duties, hours, pay, rest days and who pays for what, agreed by both sides.'],
  ['Agree a trial period', 'A short trial lets both sides see whether it works before committing.'],
  ['Keep records', 'Keep a record of payments and of what was agreed, for both sides.'],
];

// Skills across the published profiles: [{area, n}] sorted, total = number of profiles.
export function SkillsSection({ skills = [], total = 0 }) {
  if (!skills.length || !total) return null;
  return (
    <section className="wrap lp-section">
      <h3 className="disp lp-h">What caregivers can help with</h3>
      <p className="xs-lead">
        Across the {total} published profiles, this is how many people say they have done each kind of work. Open a profile to see each person&rsquo;s own rating and experience.
      </p>
      <div className="xs-chips">
        {skills.map((s) => (
          <span className="xs-chip" key={s.area}>
            <span>{s.area}</span>
            <b>{s.n}<small> of {total}</small></b>
          </span>
        ))}
      </div>
      <p style={{ marginTop: 16 }}><Link href="/caregivers" style={{ fontWeight: 700, color: 'var(--amber)' }}>Browse all caregivers →</Link></p>
    </section>
  );
}

export function WhyAndSafety({ total = 0 }) {
  return (
    <>
      <section className="wrap lp-section">
        <h3 className="disp lp-h">Why families use Caregivers Malaysia</h3>
        <div className="xs-grid">
          <div className="xs-tile"><h4>Skills you can compare</h4><p>Each profile lists the kinds of work the person has done, with their own star rating, instead of just a photo and a name.</p></div>
          <div className="xs-tile"><h4>Experience, country by country</h4><p>See where someone has worked and for how long, so you can ask about it in person.</p></div>
          <div className="xs-tile"><h4>Maids through a licensed agency</h4><p>Maid profiles are placement candidates of Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681).</p></div>
          <div className="xs-tile"><h4>Contact directly</h4><p>Use the contact form on any profile to discuss the role, schedule and pay with the caregiver yourself.</p></div>
        </div>
      </section>

      <section className="wrap lp-section">
        <h3 className="disp lp-h">Hiring safely: six steps</h3>
        <ol className="xs-steps">
          {SAFE_STEPS.map(([t, d], i) => (
            <li key={t}><span className="xs-n">{i + 1}</span><div><b>{t}</b><p>{d}</p></div></li>
          ))}
        </ol>
      </section>

      <section className="wrap lp-section">
        <h3 className="disp lp-h">Questions families ask</h3>
        <div className="xs-faq">
          {FAQ.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="wrap lp-section">
        <div className="sistercard">
          <div>
            <h3 className="disp lp-h" style={{ margin: '0 0 8px' }}>Are you a caregiver?</h3>
            <p style={{ margin: 0, color: 'var(--teal-deep)', fontSize: 15 }}>
              List yourself on Caregivers Malaysia, set your own rate and availability, and let families contact you directly.
            </p>
          </div>
          <Link href="/signup" className="btn primary" style={{ flex: 'none' }}>Create your profile →</Link>
        </div>
      </section>
    </>
  );
}
