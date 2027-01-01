import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import { supabase, JOB_PUBLIC_VIEW } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Browse Jobs',
  description: 'Browse caregiving jobs posted by families and care centres across Malaysia.',
  alternates: { canonical: '/jobs' },
};

function typeLabel(t) {
  switch (t) {
    case 'full_time': return 'Full-Time';
    case 'part_time': return 'Part-Time';
    case 'contract': return 'Contract';
    case 'internship': return 'Internship';
    default: return t || '';
  }
}

// Staff/org postings (Genesis Life Care, etc.) live on the centre's own careers
// page — link there for the real apply flow rather than duplicating it here.
const ORG_CAREERS_BASE = 'https://genesiscare.com.my/careers';

export default async function JobsPage({ searchParams }) {
  const q = (searchParams?.q || '').trim();
  let query = supabase.schema('public').from(JOB_PUBLIC_VIEW).select('*').eq('listing_kind', 'homecare').eq('status', 'open').order('created_at', { ascending: false });
  if (q) query = query.or(`title.ilike.%${q}%,location.ilike.%${q}%`);
  const { data: jobs } = await query;
  const rows = jobs || [];

  let orgQuery = supabase.schema('public').from(JOB_PUBLIC_VIEW).select('*').eq('listing_kind', 'staff').eq('status', 'published').order('published_at', { ascending: false });
  if (q) orgQuery = orgQuery.or(`title.ilike.%${q}%,location.ilike.%${q}%`);
  const { data: orgJobs } = await orgQuery;
  const orgRows = orgJobs || [];

  return (
    <>
      <SiteHeader />
      <div className="wrap">
        <div className="crumb" style={{ margin: '18px 0 2px' }}><Link href="/">Home</Link> › Browse Jobs</div>
        <h1 className="disp" style={{ fontSize: 28, fontWeight: 600, color: 'var(--ink)', margin: '2px 0 8px' }}>Browse Jobs</h1>
        <p style={{ color: 'var(--teal-deep)', fontSize: 15, marginBottom: 4 }}>
          {rows.length} open job{rows.length === 1 ? '' : 's'} currently posted.
        </p>

        <form className="searchbar" style={{ margin: '16px 0' }}>
          <input type="text" name="q" defaultValue={q} placeholder="Search by title or location…" />
          <button type="submit" className="btn primary">Search</button>
        </form>

        <div className="grid">
          {rows.length ? rows.map((j) => (
            <Link key={j.id} href={`/jobs/${j.id}`} className="card">
              <div className="tags">
                {j.location ? <span className="tag">{j.location}</span> : null}
                {j.hours_per_week ? <span className="tag">{j.hours_per_week} hrs/week</span> : null}
              </div>
              <h3>{j.title || 'Caregiving role'}</h3>
              {j.budget_min ? (
                <div className="rate">RM{j.budget_min}{j.budget_max ? `–${j.budget_max}` : ''} <small>/ hour</small></div>
              ) : null}
              {j.start_date ? <div style={{ fontSize: 13, color: 'var(--muted)' }}>Starts {j.start_date}</div> : null}
            </Link>
          )) : (
            <div className="empty">No open jobs right now. Check back soon, or <Link href="/employer/signup" style={{ color: 'var(--amber)', fontWeight: 700 }}>post one</Link>.</div>
          )}
        </div>

        {orgRows.length > 0 && (
          <>
            <h2 style={{ fontSize: 20, fontWeight: 600, color: 'var(--ink)', margin: '40px 0 4px' }}>Hiring organizations</h2>
            <p style={{ color: 'var(--teal-deep)', fontSize: 14, marginBottom: 16 }}>
              Full-time roles with care centres and agencies — apply directly on their careers page.
            </p>
            <div className="grid">
              {orgRows.map((j) => (
                <a
                  key={j.id}
                  href={`${ORG_CAREERS_BASE}/${j.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card"
                >
                  <div className="tags">
                    {j.department ? <span className="tag">{j.department}</span> : null}
                    {j.location ? <span className="tag">{j.location}</span> : null}
                    <span className="tag">{typeLabel(j.employment_type)}</span>
                  </div>
                  <h3>{j.title || 'Job opening'}</h3>
                  {j.salary_range ? (
                    <div className="rate">{j.salary_range}</div>
                  ) : null}
                </a>
              ))}
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
}
