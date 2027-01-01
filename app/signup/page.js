'use client';
import { useState } from 'react';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import { submitSignup, useFormGuard } from '@/lib/formGuard';

// Same rule as every candidate route (lyndontf/lcs#1774): a photo, a Malaysian MOBILE number, and "I live in Malaysia now" with a state or area.
const STATES = [
  'Johor', 'Kedah', 'Kelantan', 'Melaka', 'Negeri Sembilan', 'Pahang', 'Penang', 'Perak', 'Perlis', 'Sabah', 'Sarawak', 'Selangor',
  'Terengganu', 'Kuala Lumpur', 'Labuan', 'Putrajaya',
];

// Same logic as public.candidate_my_mobile() in the database.
function myMobile(input) {
  const raw = String(input || '').trim();
  if (/^\+/.test(raw) && !/^\+\s*60/.test(raw)) return null;
  const d = raw.replace(/[^0-9]/g, '');
  const local = d.startsWith('60') ? d.slice(2) : d.startsWith('0') ? d.slice(1) : d;
  return /^1[02-9][0-9]{7}$/.test(local) || /^11[0-9]{8}$/.test(local) ? `+60${local}` : null;
}

export default function Signup() {
  const guard = useFormGuard();
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', livesInMalaysia: false, state: '' });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function onPhoto(e) {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(f.type)) { setError('Please choose a JPG, PNG or WebP photo.'); return; }
    if (f.size > 5 * 1024 * 1024) { setError('The photo must be smaller than 5 MB.'); return; }
    setError('');
    setPhoto(f);
    setPreview(URL.createObjectURL(f));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    const missing = [];
    if (!photo) missing.push('Please add a photo of yourself.');
    if (!form.phone.trim()) missing.push('Please give your Malaysian mobile number, for example 012-345 6789.');
    else if (!myMobile(form.phone)) missing.push('That number is not a Malaysian mobile. Use a mobile number such as 012-345 6789 (a landline or a number from another country cannot be used).');
    if (!form.livesInMalaysia) missing.push('Please tick that you live in Malaysia now.');
    else if (!form.state) missing.push('Please choose the state or area where you live.');
    if (missing.length) { setError(missing.join(' ')); setState('error'); return; }

    setState('sending');
    const checked = await guard.collect();
    if (!checked) {
      setError('We could not confirm you are not a robot. Please reload the page and try again.');
      setState('error');
      return;
    }
    // No auth account is created here: the application goes into the same admin-reviewed candidates pool GLC Hire's site uses, and an account is
    // only provisioned once an admin approves it. The page cannot write to the database itself; the submit-website-form function does.
    const result = await submitSignup({
      name: form.fullName.trim(), email: form.email.trim(), phone: form.phone.trim(),
      lives_in_malaysia: form.livesInMalaysia, malaysia_state: form.state,
    }, photo, checked);
    guard.reset(); // a Turnstile token works once
    if (!result.success) {
      setError(result.message);
      setState('error');
      return;
    }
    setState('submitted');
  }

  if (state === 'submitted') {
    return (
      <>
        <SiteHeader />
        <div className="doc">
          <h1 className="disp">Application received</h1>
          <p className="lead">
            Thanks, {form.fullName || 'there'} — we&rsquo;ll review your application and email{' '}
            <strong>{form.email}</strong> once you&rsquo;re approved to create a profile and{' '}
            <Link href="/login">log in</Link>.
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
        <div className="crumb"><Link href="/">Home</Link> › Create a profile</div>
        <h1 className="disp">Create your caregiver profile</h1>
        <p className="lead">
          Free to join. Tell us who you are and add a photo — once approved, we&rsquo;ll email you
          to set a password and fill in your bio, rates, availability and qualifications. Your
          profile stays private until you publish it. Once published, your age, marital status and
          languages may be shown on this directory and on other Genesis websites.
        </p>

        <form className="authform" onSubmit={onSubmit} onFocus={guard.start}>
          <div ref={guard.holder} style={{ display: 'flex', justifyContent: 'center' }} />
          <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', top: 'auto', width: 1, height: 1, overflow: 'hidden' }}>
            <label>Leave this empty <input ref={guard.trap} type="text" name="contact_ref_2" tabIndex={-1} autoComplete="off" defaultValue="" /></label>
          </div>

          <label className="cf-field">
            <span>Photo of yourself (required)</span>
            {preview && <img src={preview} alt="Your photo" style={{ width: 88, height: 88, borderRadius: '50%', objectFit: 'cover', display: 'block', marginBottom: 8 }} />}
            <input type="file" accept="image/jpeg,image/png,image/webp" onChange={onPhoto} />
          </label>
          <label className="cf-field">
            <span>Full name</span>
            <input type="text" required value={form.fullName} onChange={set('fullName')} placeholder="Your full name" />
          </label>
          <label className="cf-field">
            <span>Email</span>
            <input type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" />
          </label>
          <label className="cf-field">
            <span>Malaysian mobile number</span>
            <input type="tel" required value={form.phone} onChange={set('phone')} placeholder="012-345 6789" />
          </label>
          <label className="cf-field" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <input type="checkbox" checked={form.livesInMalaysia} onChange={(e) => setForm((f) => ({ ...f, livesInMalaysia: e.target.checked }))} style={{ width: 'auto' }} />
            <span>I live in Malaysia now</span>
          </label>
          {form.livesInMalaysia && (
            <label className="cf-field">
              <span>State or area where you live</span>
              <select required value={form.state} onChange={set('state')}>
                <option value="">Select...</option>
                {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </label>
          )}

          {state === 'error' && error && <p className="cf-error">{error}</p>}

          <button type="submit" className="btn primary" disabled={state === 'sending'}>
            {state === 'sending' ? 'Submitting…' : 'Submit application'}
          </button>
        </form>

        <p style={{ marginTop: 18, fontSize: 14 }}>
          Already have a profile? <Link href="/login" style={{ color: 'var(--amber)', fontWeight: 700 }}>Log in</Link>
        </p>
      </div>
      <Footer />
    </>
  );
}
