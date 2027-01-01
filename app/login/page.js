'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import { supabase } from '@/lib/supabase';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const router = useRouter();

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setState('sending');
    setError('');
    const { error: signInErr } = await supabase.auth.signInWithPassword(form);
    if (signInErr) {
      setState('error');
      setError(signInErr.message);
      return;
    }
    router.push('/dashboard');
  }

  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Log in</div>
        <h1 className="disp">Caregiver login</h1>
        <p className="lead">Log in to manage your profile.</p>

        <form className="authform" onSubmit={onSubmit}>
          <label className="cf-field">
            <span>Email</span>
            <input type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" />
          </label>
          <label className="cf-field">
            <span>Password</span>
            <input type="password" required value={form.password} onChange={set('password')} placeholder="Your password" />
          </label>

          {state === 'error' && <p className="cf-error">{error}</p>}

          <button type="submit" className="btn primary" disabled={state === 'sending'}>
            {state === 'sending' ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p style={{ marginTop: 18, fontSize: 14 }}>
          New here? <Link href="/signup" style={{ color: 'var(--amber)', fontWeight: 700 }}>Create a profile</Link>
        </p>
        <p style={{ marginTop: 8, fontSize: 14 }}>
          <Link href="/forgot-password" style={{ color: 'var(--amber)', fontWeight: 700 }}>Forgot password?</Link>
        </p>
      </div>
      <Footer />
    </>
  );
}
