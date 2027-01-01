'use client';
import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '../../../../components/SiteHeader';
import Footer from '../../../../components/Footer';
import JobForm from '../../../../components/JobForm';
import { supabase } from '@/lib/supabase';

export default function EditJob() {
  const router = useRouter();
  const params = useParams();
  const [userId, setUserId] = useState(null);
  const [job, setJob] = useState(null); // null = loading, false = not found/not owned

  useEffect(() => {
    supabase.auth.getSession().then(async ({ data }) => {
      if (!data.session) { router.push('/employer/login'); return; }
      setUserId(data.session.user.id);
      const { data: row } = await supabase.schema('public').from('job_listings').select('*').eq('id', params.id).eq('family_id', data.session.user.id).eq('listing_kind', 'homecare').maybeSingle();
      setJob(row || false);
    });
  }, [router, params.id]);

  if (job === null) {
    return (<><SiteHeader /><div className="doc"><p>Loading…</p></div><Footer /></>);
  }
  if (job === false) {
    return (<><SiteHeader /><div className="doc"><p>Job posting not found.</p></div><Footer /></>);
  }

  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › <Link href="/employer/dashboard">Employer dashboard</Link> › Edit job</div>
        <h1 className="disp">Edit job posting</h1>
        <JobForm userId={userId} job={job} />
      </div>
      <Footer />
    </>
  );
}
