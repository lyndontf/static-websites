import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import AgencyContact from '../../components/AgencyContact';
import ContactForm from '../../components/ContactForm';
import JsonLd from '../../components/JsonLd';
import { supabase, CARER_PUBLIC_VIEW } from '@/lib/supabase';
import { isCompleteProfile, withDefaultRate } from '@/lib/carerPool.mjs';
import { AGENCY_LABEL, AGENCY_NAME, AGENCY_LICENCE, isAgencyListing } from '@/lib/agency';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.caregiversmalaysia.com';

const ROLE_PREFERENCE_LABELS = { short_term: 'Short-term', long_term: 'Long-term', either: 'Either' };
const WEEKDAY_LABELS = { mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' };

async function getCarer(id) {
  const { data } = await supabase.schema('public').from(CARER_PUBLIC_VIEW).select('*').eq('id', id).maybeSingle();
  return withDefaultRate(data);
}

export async function generateMetadata({ params }) {
  const c = await getCarer(params.id);
  if (!c) return { title: 'Caregiver not found' };
  if (!isCompleteProfile(c)) return { title: 'Profile being completed', robots: { index: false, follow: true } };
  const title = `${c.full_name}${c.location ? ` — ${c.location}` : ''}`;
  const description = `${c.full_name} is ${isAgencyListing(c) ? `a maid available through ${AGENCY_NAME} (${AGENCY_LICENCE})` : 'an independent caregiver'}${c.location ? ` in ${c.location}` : ''}${c.years_experience ? ` with ${c.years_experience} years of experience` : ''}. Contact directly via Caregivers Malaysia.`;
  return { title, description, alternates: { canonical: `/caregivers/${params.id}` } };
}

export default async function CaregiverDetail({ params }) {
  const c = await getCarer(params.id);
  if (!c) notFound();
  // An incomplete profile (no photo, rate or work history yet) is not shown: the person is still being asked for the rest.
  if (!isCompleteProfile(c)) {
    return (
      <>
        <SiteHeader />
        <div className="detail" style={{ maxWidth: 900, margin: '0 auto', padding: '26px 24px 60px' }}>
          <div className="crumb"><Link href="/">Home</Link> › <Link href="/caregivers">Browse Caregivers</Link></div>
          <h1 className="disp" style={{ fontFamily: 'var(--font-disp), serif', fontWeight: 600, fontSize: 28, margin: '14px 0 8px' }}>This profile is being completed</h1>
          <p style={{ color: 'var(--muted)', maxWidth: 560 }}>We only show a caregiver once the photo, rate and work history are in. Please look at the caregivers who are ready now.</p>
          <p><Link className="btn primary" href="/caregivers">Browse caregivers →</Link></p>
        </div>
      </>
    );
  }

  const quals = Array.isArray(c.qualifications) ? c.qualifications : [];
  const work = Array.isArray(c.previous_employers) ? c.previous_employers : [];
  // Skills: [{ area, experienced, stars }] ; experience abroad: { "Country": "2 year(s)" } (both from the approved public pool).
  const skills = (Array.isArray(c.skills) ? c.skills : []).filter((s) => s && s.area);
  const skillsDone = skills.filter((s) => s.experienced).sort((a, b) => (b.stars || 0) - (a.stars || 0));
  const skillsOther = skills.filter((s) => !s.experienced).sort((a, b) => (b.stars || 0) - (a.stars || 0));
  const abroad = c.experience && typeof c.experience === 'object' && !Array.isArray(c.experience)
    ? Object.entries(c.experience).filter(([, v]) => v && String(v).trim()) : [];
  const stars = (n) => '★'.repeat(Math.max(0, Math.min(5, Number(n) || 0)));

  const pageUrl = `${SITE_URL}/caregivers/${c.id}`;
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: c.full_name,
    url: pageUrl,
    ...(c.profile_photo_url ? { image: c.profile_photo_url } : {}),
    ...(c.location ? { address: { '@type': 'PostalAddress', addressLocality: c.location, addressCountry: 'MY' } } : {}),
    ...(c.gender ? { gender: c.gender } : {}),
    ...(c.nationality ? { nationality: c.nationality } : {}),
    jobTitle: isAgencyListing(c) ? 'Domestic helper' : 'Independent Caregiver',
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Browse Caregivers', item: `${SITE_URL}/caregivers` },
      { '@type': 'ListItem', position: 3, name: c.full_name, item: pageUrl },
    ],
  };

  return (
    <>
      <JsonLd data={[personSchema, breadcrumbSchema]} />
      <SiteHeader />
      <div className="detail" style={{ maxWidth: 900, margin: '0 auto', padding: '26px 24px 60px' }}>
        <div className="crumb"><Link href="/">Home</Link> › <Link href="/caregivers">Browse Caregivers</Link> › {c.full_name}</div>

        <div className="tags">
          {(c.preferred_locations?.length ? c.preferred_locations : (c.location ? [c.location] : [])).map((l) => (
            <span className="tag" key={l}>{l}</span>
          ))}
          {isAgencyListing(c) ? <span className="stat agency">{AGENCY_LABEL}</span> : null}
        </div>
        <h1 className="disp" style={{ fontFamily: 'var(--font-disp), serif', fontWeight: 600, fontSize: 32, margin: '8px 0' }}>{c.full_name}</h1>

        <div className={`avatar ${c.profile_photo_url ? '' : 'ph'}`} style={{ width: '100%', maxWidth: 340, aspectRatio: '3 / 4', height: 'auto', margin: '0 0 18px' }}>
          {c.profile_photo_url ? <img src={c.profile_photo_url} alt={c.full_name} /> : <span>No photo provided</span>}
        </div>

        <div className="panel">
          {(c.hourly_rate_min || c.monthly_rate_min) ? (
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 10 }}>
              {c.hourly_rate_min ? <div className="rate" style={{ fontSize: 20 }}>RM{c.hourly_rate_min}{c.hourly_rate_max ? `–${c.hourly_rate_max}` : ''} <small>/ hour</small>{c.rate_is_default ? <small> · standard rate</small> : null}</div> : null}
              {c.monthly_rate_min ? <div className="rate" style={{ fontSize: 20 }}>RM{c.monthly_rate_min}{c.monthly_rate_max ? `–${c.monthly_rate_max}` : ''} <small>/ month</small></div> : null}
            </div>
          ) : null}
          {c.role_preference ? <p style={{ margin: '0 0 6px' }}><strong>Looking for:</strong> {c.role_preference === 'either' ? 'Short-term or long-term roles' : `${ROLE_PREFERENCE_LABELS[c.role_preference] || c.role_preference} roles`}</p> : null}
          {c.years_experience ? <p style={{ margin: '0 0 6px' }}><strong>{c.years_experience}</strong> years of experience</p> : null}
          {c.availability_type ? <p style={{ margin: '0 0 6px' }}><strong>Type of work:</strong> {String(c.availability_type).replace(/-/g, ' ').replace(/^./, (m) => m.toUpperCase())}</p> : null}
          {c.rest_days_per_month ? <p style={{ margin: '0 0 6px' }}><strong>Rest days:</strong> {c.rest_days_per_month} per month</p> : null}
          {!c.monthly_rate_min && Number(c.monthly_salary) > 0 ? <p style={{ margin: '0 0 6px' }}><strong>Expected salary:</strong> RM{Number(c.monthly_salary).toLocaleString('en-MY')} / month</p> : null}
          {c.radius_km ? <p style={{ margin: '0 0 6px' }}>Willing to travel up to <strong>{c.radius_km}km</strong></p> : null}
          {c.availability && Object.values(c.availability).some(Boolean) ? (
            <p style={{ margin: '0 0 6px' }}>
              <strong>Available:</strong> {Object.entries(c.availability).filter(([, v]) => v).map(([k]) => WEEKDAY_LABELS[k] || k).join(', ')}
            </p>
          ) : null}
          {c.availability_note ? <p style={{ margin: '0 0 6px' }}><strong>Notes:</strong> {c.availability_note}</p> : null}
          {(c.age || c.gender || c.nationality || c.marital_status) ? (
            <p style={{ margin: '0 0 6px' }}>
              {[
                c.age ? `${c.age} years old` : null,
                c.gender || null,
                c.nationality || null,
                c.marital_status || null,
              ].filter(Boolean).join(' · ')}
            </p>
          ) : null}
          {c.education_background ? <p style={{ margin: '0 0 6px' }}><strong>Education:</strong> {c.education_background}</p> : null}
          {c.languages?.length ? (
            <div className="tags" style={{ margin: '10px 0 0' }}>
              {c.languages.map((l) => {
                const name = typeof l === 'string' ? l : l?.name;
                return name ? <span className="tag" key={name}>{name}</span> : null;
              })}
            </div>
          ) : null}
          {c.bio ? <p style={{ marginTop: 14, lineHeight: 1.7 }}>{c.bio}</p> : null}
        </div>

        {skillsDone.length || skillsOther.length ? (
          <div className="panel">
            <h3>Skills</h3>
            {skillsDone.length ? (
              <>
                <p style={{ margin: '0 0 8px', color: 'var(--muted)', fontSize: 13 }}>Has done this work</p>
                <ul className="skill-list">
                  {skillsDone.map((s) => (
                    <li key={s.area}><span>{s.area}</span><span className="skill-stars" aria-label={`${s.stars || 0} of 5`}>{stars(s.stars)}</span></li>
                  ))}
                </ul>
              </>
            ) : null}
            {skillsOther.length ? (
              <>
                <p style={{ margin: '14px 0 8px', color: 'var(--muted)', fontSize: 13 }}>Also able to</p>
                <ul className="skill-list">
                  {skillsOther.map((s) => (
                    <li key={s.area}><span>{s.area}</span><span className="skill-stars" aria-label={`${s.stars || 0} of 5`}>{stars(s.stars)}</span></li>
                  ))}
                </ul>
              </>
            ) : null}
          </div>
        ) : null}

        {abroad.length ? (
          <div className="panel">
            <h3>Experience abroad</h3>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {abroad.map(([country, value]) => <li key={country}><strong>{country}</strong> — {String(value)}</li>)}
            </ul>
          </div>
        ) : null}

        {quals?.length ? (
          <div className="panel">
            <h3>Qualifications</h3>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {quals.map((q, i) => <li key={i}>{q.qualification}{q.issuing_body ? ` — ${q.issuing_body}` : ''}</li>)}
            </ul>
          </div>
        ) : null}

        {work?.length ? (
          <div className="panel">
            <h3>Work history</h3>
            <ul style={{ margin: 0, paddingLeft: 20 }}>
              {work.map((w, i) => <li key={i}>{w.employer_name}{w.job_title ? ` — ${w.job_title}` : ''}</li>)}
            </ul>
          </div>
        ) : null}

        <div className="panel">
          <h3>Contact {c.full_name.split(' ')[0]}</h3>
          {isAgencyListing(c) ? <AgencyContact about={`Hello, I would like to ask about ${c.full_name} on Caregivers Malaysia.`} title={`Ask about ${c.full_name}`} /> : null}
          <ContactForm carerId={c.id} />
        </div>

        <p style={{ color: 'var(--muted)', fontSize: 12, marginTop: 18 }}>
          {isAgencyListing(c)
            ? `This maid is a placement candidate of ${AGENCY_NAME} (${AGENCY_LICENCE}), not a self-employed caregiver.`
            : 'This caregiver is self-employed and independently listed on Caregivers Malaysia.'}{' '}
          Caregivers Malaysia does not check identity, medical status, training or references — always meet in
          person, ask for references, and use your own judgement before engaging anyone.
        </p>
      </div>
      <Footer />
    </>
  );
}
