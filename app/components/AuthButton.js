'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

export default function AuthButton({ mobile = false }) {
  const [session, setSession] = useState(undefined); // undefined = loading

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  if (session === undefined) return null;

  if (!session) {
    return <Link href="/login" className={mobile ? '' : 'btn primary'}>Caregiver login</Link>;
  }

  const isEmployer = session.user.user_metadata?.role === 'employer';
  return (
    <Link href={isEmployer ? '/employer/dashboard' : '/dashboard'} className={mobile ? '' : 'btn primary'}>
      My dashboard
    </Link>
  );
}
