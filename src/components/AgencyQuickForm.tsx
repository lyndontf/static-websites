'use client';

// Agensi (glc-hire) home page: a short "tell us what you need" form for families who would rather not call or message first.
// Name + phone + what they are looking for. No email field on purpose: the form function sends a confirmation email to any address given,
// and LT's rule (1 Jan 2027) is that nothing is sent to the sender automatically; a placement consultant replies. The enquiry reaches the
// Agensi team in LCS through the website-forms routing (lyndontf/lcs#4090), staff only.
// It appears where the home page has <div id="glc-quick-enquiry"></div> (a CMS block) and nowhere else, so the component is inert elsewhere.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { submitContactForm } from '@/lib/supabase';
import { GuardFields, useFormGuard } from '@/lib/formGuard';
import { useSitePathname } from '@/lib/useSitePathname';

const WHATSAPP = 'https://wa.me/60193250457';
const NEEDS = ['Indonesian domestic helper', 'Filipino domestic helper', 'Live-in caregiver for an elderly parent', 'Not sure yet'];

const CSS = `
.aqf{max-width:760px;margin:0 auto;background:#fff;border:1px solid #d8e3e8;border-radius:20px;padding:26px 24px;box-shadow:0 26px 60px -34px rgba(18,48,58,.45);border-top:4px solid #F5B72E;text-align:left}
.aqf h2{margin:0 0 6px;font-size:clamp(22px,3vw,28px);line-height:1.2;color:#1F3A42}
.aqf p.aqf-lead{margin:0 0 16px;color:#4b6068;font-size:16px;line-height:1.55}
.aqf form{display:grid;gap:10px;grid-template-columns:1fr 1fr}
.aqf label{display:block;font-size:13px;font-weight:600;color:#1F3A42;margin-bottom:4px}
.aqf input,.aqf select{width:100%;min-height:48px;padding:0 14px;border-radius:12px;border:1px solid #c9d8de;background:#f7fafb;color:#173039;font:inherit;font-size:16px}
.aqf .aqf-wide{grid-column:1/-1}
.aqf button{grid-column:1/-1;min-height:50px;border:0;border-radius:999px;background:#1F5F78;color:#fff;font:inherit;font-weight:700;font-size:16px;cursor:pointer}
.aqf button:disabled{opacity:.6;cursor:default}
.aqf button:focus-visible,.aqf input:focus-visible,.aqf select:focus-visible{outline:3px solid #F5B72E;outline-offset:2px}
.aqf .aqf-note{grid-column:1/-1;margin:2px 0 0;font-size:13px;line-height:1.5;color:#5d6f76;text-align:center}
.aqf .aqf-note a{color:#1F5F78;text-decoration:underline}
.aqf .aqf-err{color:#a02020}
.aqf .aqf-done{margin:0;font-size:17px;line-height:1.6;color:#1F3A42}
@media (max-width:640px){.aqf{padding:22px 16px}.aqf form{grid-template-columns:1fr}}
`;

function Card() {
  const guard = useFormGuard();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [need, setNeed] = useState(NEEDS[0]);
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 8) return setError('Please enter your name and a phone number.');
    setError('');
    setState('sending');
    const checked = await guard.collect();
    const ok = await submitContactForm({
      name: name.trim(),
      email: '',
      phone: phone.trim(),
      message: `Quick form on the Agensi home page. Looking for: ${need}.`,
      page_url: window.location.href,
      lang: 'en',
      service: need,
    }, checked);
    guard.reset();
    setState(ok ? 'done' : 'idle');
    if (!ok) setError('That did not send. Please call or WhatsApp us instead.');
  }

  return (
    <div className="aqf">
      <style>{CSS}</style>
      <h2>Tell us what you need</h2>
      {state === 'done' ? (
        <p className="aqf-done" role="status">Thank you. Our placement consultant will message or call you within 24 hours. Prefer to talk now? <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp us</a>.</p>
      ) : (
        <>
          <p className="aqf-lead">Leave your name and number. We reply within 24 hours and nothing is sent to you automatically.</p>
          <form onSubmit={send} onFocus={guard.start} noValidate>
            <div><label htmlFor="aqf-name">Your name</label><input id="aqf-name" type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></div>
            <div><label htmlFor="aqf-phone">Phone number</label><input id="aqf-phone" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
            <div className="aqf-wide"><label htmlFor="aqf-need">I am looking for</label>
              <select id="aqf-need" value={need} onChange={(e) => setNeed(e.target.value)}>{NEEDS.map((n) => <option key={n}>{n}</option>)}</select></div>
            <GuardFields guard={guard} />
            <button type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Ask a consultant to contact me'}</button>
            {error && <p className="aqf-note aqf-err" role="alert">{error}</p>}
            <p className="aqf-note">Looking for work as a helper? <a href="/for-workers">See how to apply</a>.</p>
          </form>
        </>
      )}
    </div>
  );
}

export default function AgencyQuickForm() {
  const pathname = useSitePathname();
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => {
    setHost(null);
    if (pathname !== '/') return;
    const find = () => document.getElementById('glc-quick-enquiry');
    const now = find();
    if (now) { setHost(now); return; }
    // the page's HTML arrives a moment after the shell
    const mo = new MutationObserver(() => { const el = find(); if (el) { setHost(el); mo.disconnect(); } });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => mo.disconnect();
  }, [pathname]);
  return host ? createPortal(<Card />, host) : null;
}
