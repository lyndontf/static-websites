'use client';
import { useState } from 'react';
import { useFormGuard } from '@/lib/formGuard';

const ENDPOINT = 'https://hztfeqfnvwzkaeiwldmd.supabase.co/functions/v1/job-application-submit';
import { SUPABASE_KEY as ANON_KEY } from '@/lib/publicConfig';

// carerId is optional — set when a logged-in caregiver applies from their own session,
// omitted for any visitor applying anonymously.
export default function JobApplyForm({ jobId, carerId = null }) {
  const [form, setForm] = useState({ name: '', email: '', message: '', website: '' });
  const guard = useFormGuard(); // Cloudflare Turnstile, normally invisible
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setState('sending');
    setError('');
    try {
      const checked = await guard.collect();
      if (!checked) throw new Error('We could not confirm you are not a robot. Please reload the page and try again.');
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: ANON_KEY, Authorization: `Bearer ${ANON_KEY}` },
        body: JSON.stringify({ ...form, job_id: jobId, carer_id: carerId, turnstile_token: checked.turnstile_token }),
      });
      guard.reset(); // a Turnstile token works once
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.error || 'Something went wrong. Please try again.');
      setState('sent');
    } catch (err) {
      setState('error');
      setError(err.message || 'Something went wrong. Please try again.');
    }
  }

  if (state === 'sent') {
    return <p className="cf-ok" role="status">Thanks — your message has been sent. The employer will get back to you by email.</p>;
  }

  return (
    <form className="contactform" onSubmit={onSubmit} onFocus={guard.start}>
      <div ref={guard.holder} style={{ display: 'flex', justifyContent: 'center' }} />
      <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />

      <label className="cf-field">
        <span>Your name</span>
        <input type="text" required value={form.name} onChange={set('name')} placeholder="Full name" />
      </label>

      <label className="cf-field">
        <span>Email</span>
        <input type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" />
      </label>

      <label className="cf-field">
        <span>Message</span>
        <textarea required value={form.message} onChange={set('message')} rows={5} placeholder="Tell them about your experience and availability for this role." />
      </label>

      {state === 'error' && <p className="cf-error">{error}</p>}

      <button type="submit" className="btn primary" disabled={state === 'sending'}>
        {state === 'sending' ? 'Sending…' : 'Apply / send message'}
      </button>
    </form>
  );
}
