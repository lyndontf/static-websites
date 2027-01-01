'use client';
import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import { supabase } from '@/lib/supabase';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');

  async function onSubmit(e) {
    e.preventDefault();
    setState('sending');
    const redirectTo = `${window.location.origin}/reset-password`;
    await supabase.auth.resetPasswordForEmail(email, { redirectTo });
    // Same message either way — Supabase's resetPasswordForEmail doesn't reveal
    // whether the account exists, so neither do we.
    setState('sent');
  }

  if (state === 'sent') {
    return (
      <>
        <SiteHeader />
        <div className="doc">
          <h1 className="disp">Check your email</h1>
          <p className="lead">
            If a caregiver account exists for <strong>{email}</strong>, we&rsquo;ve sent a link to
            reset your password.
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
        <div className="crumb"><Link href="/login">Log in</Link> › Forgot password</div>
        <h1 className="disp">Reset your password</h1>
        <p className="lead">
          Enter the email on your caregiver profile and we&rsquo;ll send you a link to set a new
          password.
        </p>

        <form className="authform" onSubmit={onSubmit}>
          <label className="cf-field">
            <span>Email</span>
            <input
              type="email" required value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <button type="submit" className="btn primary" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : 'Send reset link'}
          </button>
        </form>

        <p style={{ marginTop: 18, fontSize: 14 }}>
          <Link href="/login" style={{ color: 'var(--amber)', fontWeight: 700 }}>Back to log in</Link>
        </p>
      </div>
      <Footer />
    </>
  );
}
