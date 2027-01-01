import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import { supabase, CARER_PUBLIC_VIEW } from '@/lib/supabase';
import { isCompleteProfile, withDefaultRate } from '@/lib/carerPool.mjs';
import { carerFactsLine } from '@/lib/carerFacts';
import { AGENCY_LABEL, isAgencyListing } from '@/lib/agency';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Browse Caregivers',
  description: 'Browse caregivers and maids across Malaysia by location, rate and availability.',
  alternates: { canonical: '/caregivers' },
};

const ROLE_PREFERENCE_LABELS = { short_term: 'Short-term', long_term: 'Long-term', either: 'Either' };
const EXPERIENCE_OPTIONS = [
  { value: '', label: 'Any experience' },
  { value: '1', label: '1+ years' },
  { value: '3', label: '3+ years' },
  { value: '5', label: '5+ years' },
  { value: '10', label: '10+ years' },
];

export default async function CaregiversPage({ searchParams }) {
  const q = (searchParams?.q || '').trim().toLowerCase();
  const role = searchParams?.role || '';
  const minExp = Number(searchParams?.minExp || 0);
  const maxRate = Number(searchParams?.maxRate || 0);

  const { data: carers } = await supabase.schema('public').from(CARER_PUBLIC_VIEW).select('*').order('created_at', { ascending: false });
  let rows = (carers || []).filter(isCompleteProfile).map(withDefaultRate);

  if (q) {
    rows = rows.filter((c) => {
      const name = (c.full_name || '').toLowerCase();
      const locations = (c.preferred_locations || []).join(' ').toLowerCase();
      return name.includes(q) || locations.includes(q);
    });
  }
  if (role) rows = rows.filter((c) => c.role_preference === role);
  if (minExp) rows = rows.filter((c) => (c.years_experience || 0) >= minExp);
  if (maxRate) rows = rows.filter((c) => !c.hourly_rate_min || c.hourly_rate_min <= maxRate);

  return (
    <>
      <SiteHeader />
      <div className="wrap">
        <div className="crumb" style={{ margin: '18px 0 2px' }}><Link href="/">Home</Link> › Browse Caregivers</div>
        <h1 className="disp" style={{ fontSize: 28, fontWeight: 600, color: 'var(--ink)', margin: '2px 0 8px' }}>Browse Caregivers</h1>
        <p style={{ color: 'var(--teal-deep)', fontSize: 15, marginBottom: 4 }}>
          {rows.length} profile{rows.length === 1 ? '' : 's'} currently listed.
        </p>

        <form style={{ margin: '16px 0' }}>
          <div className="searchbar">
            <input type="text" name="q" defaultValue={searchParams?.q || ''} placeholder="Search by name or location…" />
            <button type="submit" className="btn primary">Search</button>
          </div>
          <div className="filters">
            <select name="role" defaultValue={role}>
              <option value="">Any role preference</option>
              {Object.entries(ROLE_PREFERENCE_LABELS).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <select name="minExp" defaultValue={searchParams?.minExp || ''}>
              {EXPERIENCE_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <select name="maxRate" defaultValue={searchParams?.maxRate || ''}>
              <option value="">Any rate</option>
              <option value="15">Up to RM15/hr</option>
              <option value="25">Up to RM25/hr</option>
              <option value="35">Up to RM35/hr</option>
              <option value="50">Up to RM50/hr</option>
            </select>
            <button type="submit" className="btn ghost">Apply filters</button>
          </div>
        </form>

        <div className="grid">
          {rows.length ? rows.map((c) => (
            <Link key={c.id} href={`/caregivers/${c.id}`} className="card">
              <div className={`avatar ${c.profile_photo_url ? '' : 'ph'}`}>
                {c.profile_photo_url ? <img src={c.profile_photo_url} alt={c.full_name} /> : <span>No photo</span>}
              </div>
              <div className="tags">
                {(c.preferred_locations?.length ? c.preferred_locations : (c.location ? [c.location] : [])).slice(0, 2).map((l) => (
                  <span className="tag" key={l}>{l}</span>
                ))}
                {c.preferred_locations?.length > 2 ? <span className="tag">+{c.preferred_locations.length - 2} more</span> : null}
                {isAgencyListing(c) ? <span className="stat agency">{AGENCY_LABEL}</span> : null}
              </div>
              <h3>{c.full_name}</h3>
              {c.hourly_rate_min ? (
                <div className="rate">RM{c.hourly_rate_min}{c.hourly_rate_max ? `–${c.hourly_rate_max}` : ''} <small>/ hour</small>{c.rate_is_default ? <small> · standard rate</small> : null}</div>
              ) : c.monthly_rate_min ? (
                <div className="rate">RM{c.monthly_rate_min}{c.monthly_rate_max ? `–${c.monthly_rate_max}` : ''} <small>/ month</small></div>
              ) : null}
              {c.years_experience ? <div style={{ fontSize: 13, color: 'var(--muted)' }}>{c.years_experience} yrs experience</div> : null}
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{carerFactsLine(c)}</div>
              {(c.gender || c.nationality) ? (
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
                  {[c.gender, c.nationality].filter(Boolean).join(' · ')}
                </div>
              ) : null}
            </Link>
          )) : (
            <div className="empty">No caregivers match yet. Check back soon, or be the first — <Link href="/signup" style={{ color: 'var(--amber)', fontWeight: 700 }}>create a profile</Link>.</div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
