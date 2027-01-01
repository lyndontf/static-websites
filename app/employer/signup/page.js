'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import { supabase } from '@/lib/supabase';

export default function EmployerSignup() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const router = useRouter();

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setState('sending');
    setError('');
    // Same app:'caregivermalaysia' tag as the caregiver signup (keeps handle_new_signup()
    // skipping this account), plus role:'employer' so AuthButton/dashboards can tell the
    // two account types apart.
    const { data, error: signUpErr } = await supabase.auth.signUp({
      email: form.email,
      password: form.password,
      options: { data: { app: 'caregivermalaysia', role: 'employer', full_name: form.fullName } },
    });
    if (signUpErr) {
      setState('error');
      setError(signUpErr.message);
      return;
    }
    if (data.user && !data.session) {
      setState('confirm-email');
      return;
    }
    router.push('/employer/dashboard');
  }

  if (state === 'confirm-email') {
    return (
      <>
        <SiteHeader />
        <div className="doc">
          <h1 className="disp">Check your email</h1>
          <p className="lead">
            We&rsquo;ve sent a confirmation link to <strong>{form.email}</strong>. Click it to
            activate your account, then come back and <Link href="/employer/login">log in</Link> to
            post your first job.
          </p>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Post a job</div>
        <h1 className="disp">Create an employer account</h1>
        <p className="lead">
          Free to post. Families and care centres can list a caregiving role, review who applies,
          and manage postings from one dashboard.
        </p>

        <form className="authform" onSubmit={onSubmit}>
          <label className="cf-field">
            <span>Full name / organisation</span>
            <input type="text" required value={form.fullName} onChange={set('fullName')} placeholder="Your name or care centre name" />
          </label>
          <label className="cf-field">
            <span>Email</span>
            <input type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" />
          </label>
          <label className="cf-field">
            <span>Password</span>
            <input type="password" required minLength={8} value={form.password} onChange={set('password')} placeholder="At least 8 characters" />
          </label>

          {state === 'error' && <p className="cf-error">{error}</p>}

          <button type="submit" className="btn primary" disabled={state === 'sending'}>
            {state === 'sending' ? 'Creating account…' : 'Create account'}
          </button>
        </form>

        <p style={{ marginTop: 18, fontSize: 14 }}>
          Already posting jobs? <Link href="/employer/login" style={{ color: 'var(--amber)', fontWeight: 700 }}>Log in</Link>
        </p>
        <p style={{ marginTop: 8, fontSize: 14 }}>
          Looking for a caregiver instead of posting a job? <Link href="/caregivers">Browse caregivers</Link>
        </p>
      </div>
      <Footer />
    </>
  );
}
