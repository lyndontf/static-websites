'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '../../../components/SiteHeader';
import Footer from '../../../components/Footer';
import JobForm from '../../../components/JobForm';
import { supabase } from '@/lib/supabase';

export default function NewJob() {
  const router = useRouter();
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) { router.push('/employer/login'); return; }
      setUserId(data.session.user.id);
    });
  }, [router]);

  if (!userId) {
    return (<><SiteHeader /><div className="doc"><p>Loading…</p></div><Footer /></>);
  }

  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › <Link href="/employer/dashboard">Employer dashboard</Link> › Post a job</div>
        <h1 className="disp">Post a job</h1>
        <JobForm userId={userId} />
      </div>
      <Footer />
    </>
  );
}
