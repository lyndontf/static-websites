'use client';

import { useState } from 'react';
import { submitContactForm } from '@/lib/supabase';
import { GuardFields, useFormGuard } from '@/lib/formGuard';
import { T, useT } from '@/components/MaidsLang';

// "Ask a consultant to contact you": a short form for families who do not want WhatsApp. It goes through the same
// submit-website-form route as every other website form; LCS turns a form from maidsinmalaysia.com into an Agensi enquiry.
// The family's answers (helper's country, who needs help) travel as the form's service/nationality/household details.

export default function MaidsEnquiry({ code }: { code: string }) {
  const tr = useT();
  const guard = useFormGuard();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [need, setNeed] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 8) return setError(tr('Please enter your name and a phone number.'));
    setError('');
    setState('sending');
    const checked = await guard.collect();
    const ok = await submitContactForm(
      {
        name: name.trim(),
        email: '',
        phone: phone.trim(),
        message: `Please contact me about hiring a maid. Helper from: ${country || 'not sure'}. Who needs help: ${need || 'not said'}. Page code: ${code}.`,
        page_url: window.location.href,
        lang: 'en',
        service: 'hire-maid',
        nationality: country || undefined,
        household: need || undefined,
      },
      checked,
    );
    guard.reset();
    setState(ok ? 'done' : 'idle');
    if (!ok) setError(tr('That did not send. Please use WhatsApp instead.'));
  }

  return (
    <section className="maids-enq" aria-labelledby="maids-enq-h">
      <h2 id="maids-enq-h">
        <T>Prefer a call or message back?</T>
      </h2>
      <p className="maids-enq__lead">
        <T>Leave your name and number. A consultant replies within 24 hours.</T>
      </p>
      {state === 'done' ? (
        <p className="maids-enq__done" role="status">
          <T>Thank you. A consultant will contact you within 24 hours.</T>
        </p>
      ) : (
        <form onSubmit={send} onFocus={guard.start} noValidate className="maids-enq__form">
          <input type="text" autoComplete="name" aria-label={tr('Your name')} placeholder={tr('Your name')} value={name} onChange={(e) => setName(e.target.value)} />
          <input type="tel" autoComplete="tel" aria-label={tr('Your phone number')} placeholder={tr('Your phone number')} value={phone} onChange={(e) => setPhone(e.target.value)} />
          <select aria-label={tr('Where would the helper come from?')} value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">{tr('Where would the helper come from?')}</option>
            <option value="Indonesia">Indonesia</option>
            <option value="Philippines">{tr('Philippines')}</option>
            <option value="Other">{tr('Another country')}</option>
          </select>
          <select aria-label={tr('Who needs help at home?')} value={need} onChange={(e) => setNeed(e.target.value)}>
            <option value="">{tr('Who needs help at home?')}</option>
            <option value="Child under 15">{tr('A child under 15')}</option>
            <option value="Elderly or sick parent">{tr('An elderly or sick parent')}</option>
            <option value="Other">{tr('Something else')}</option>
          </select>
          <GuardFields guard={guard} />
          <button type="submit" className="btn btn--primary" disabled={state === 'sending'}>
            {state === 'sending' ? tr('Sending…') : tr('Contact me')}
          </button>
          {error ? <p className="maids-enq__error" role="alert">{error}</p> : null}
          <p className="maids-enq__note">
            <T>We use your details only to answer this enquiry. Your family is the helper’s employer, never the agency.</T>
          </p>
        </form>
      )}
    </section>
  );
}
