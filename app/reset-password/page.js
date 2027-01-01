'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import { supabase } from '@/lib/supabase';

export default function ResetPassword() {
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState('');
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    // The recovery link's session is parsed from the URL asynchronously by the
    // Supabase client — wait for PASSWORD_RECOVERY (or any resulting session)
    // rather than assuming one exists on first render.
    const { data: sub } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'PASSWORD_RECOVERY' || session) setReady(true);
    });
    supabase.auth.getSession().then(({ data }) => { if (data.session) setReady(true); });
    return () => sub.subscription.unsubscribe();
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setState('saving');
    setError('');
    const { error: updateErr } = await supabase.auth.updateUser({ password });
    if (updateErr) {
      setState('error');
      setError(updateErr.message);
      return;
    }
    router.push('/dashboard');
  }

  return (
    <>
      <SiteHeader />
      <div className="doc">
        <h1 className="disp">Set a new password</h1>
        {!ready ? (
          <p className="lead">Verifying your reset link…</p>
        ) : (
          <form className="authform" onSubmit={onSubmit}>
            <label className="cf-field">
              <span>New password</span>
              <input
                type="password" required minLength={8} value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
              />
            </label>

            {state === 'error' && <p className="cf-error">{error}</p>}

            <button type="submit" className="btn primary" disabled={state === 'saving'}>
              {state === 'saving' ? 'Saving…' : 'Save password'}
            </button>
          </form>
        )}
      </div>
      <Footer />
    </>
  );
}
