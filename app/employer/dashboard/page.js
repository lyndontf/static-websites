'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import { supabase } from '@/lib/supabase';

const STATUS_LABEL = { open: 'Open', filled: 'Filled', closed: 'Closed' };

export default function EmployerDashboard() {
  const router = useRouter();
  const [userId, setUserId] = useState(null);
  const [jobs, setJobs] = useState(null); // null = loading
  const [applications, setApplications] = useState([]);
  const [msg, setMsg] = useState('');

  const loadEverything = useCallback(async (uid) => {
    const { data: j } = await supabase.schema('public').from('job_listings').select('*').eq('family_id', uid).eq('listing_kind', 'homecare').order('created_at', { ascending: false });
    setJobs(j || []);
    const jobIds = (j || []).map((row) => row.id);
    if (jobIds.length) {
      const { data: apps } = await supabase.from('job_applications').select('*').in('job_id', jobIds).order('created_at', { ascending: false });
      setApplications(apps || []);
    }
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) { router.push('/employer/login'); return; }
      setUserId(data.session.user.id);
      loadEverything(data.session.user.id);
    });
  }, [router, loadEverything]);

  async function setStatus(jobId, status) {
    const { error } = await supabase.schema('public').from('job_listings').update({ status }).eq('id', jobId);
    if (error) { setMsg('Error: ' + error.message); return; }
    setJobs((rows) => rows.map((r) => (r.id === jobId ? { ...r, status } : r)));
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push('/');
  }

  if (jobs === null) {
    return (<><SiteHeader /><div className="doc"><p>Loading…</p></div><Footer /></>);
  }

  const appsByJob = applications.reduce((acc, a) => {
    (acc[a.job_id] = acc[a.job_id] || []).push(a);
    return acc;
  }, {});

  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Employer dashboard</div>
        <h1 className="disp">Your job postings</h1>
        <p className="lead">Post a caregiving role, and review who applies — all from here.</p>

        <div className="panel">
          <Link href="/employer/jobs/new" className="btn primary">+ Post a job</Link>
        </div>

        {jobs.length === 0 ? (
          <div className="panel"><p style={{ margin: 0, color: 'var(--muted)' }}>You haven&rsquo;t posted a job yet.</p></div>
        ) : jobs.map((job) => {
          const apps = appsByJob[job.id] || [];
          return (
            <div className="panel" key={job.id}>
              <div className="listrow" style={{ borderBottom: 'none', paddingTop: 0 }}>
                <div>
                  <h3 style={{ marginBottom: 4 }}>{job.title || 'Untitled posting'}</h3>
                  <span className={`stat ${job.status === 'open' ? 'verified' : 'pending'}`}>{STATUS_LABEL[job.status] || job.status}</span>
                  {job.location ? <span style={{ marginLeft: 8, fontSize: 13, color: 'var(--muted)' }}>{job.location}</span> : null}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <Link href={`/employer/jobs/${job.id}/edit`} className="btn">Edit</Link>
                  {job.status !== 'closed' && (
                    <button type="button" className="btn" onClick={() => setStatus(job.id, 'closed')}>Close</button>
                  )}
                  {job.status === 'closed' && (
                    <button type="button" className="btn" onClick={() => setStatus(job.id, 'open')}>Reopen</button>
                  )}
                </div>
              </div>

              <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--teal-deep)', margin: '10px 0 4px' }}>
                {apps.length} application{apps.length === 1 ? '' : 's'}
              </p>
              {apps.map((a) => (
                <div className="listrow" key={a.id}>
                  <span><strong>{a.name}</strong> — <a href={`mailto:${a.email}`}>{a.email}</a></span>
                  <span style={{ fontSize: 12, color: 'var(--muted)', maxWidth: 320, textAlign: 'right' }}>{a.message}</span>
                </div>
              ))}
            </div>
          );
        })}

        {msg && <p style={{ fontSize: 13 }}>{msg}</p>}
        <button type="button" className="btn" style={{ marginTop: 8 }} onClick={logout}>Log out</button>
      </div>
      <Footer />
    </>
  );
}
