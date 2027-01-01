'use client';

// "Ask us to call you back" row inside the quick enquiry card (React cards and CMS cards alike).
// Sends a call-back request (form_type 'callback'). LCS logs it for staff to ring within 2 hours (src/lib/reply-promise.ts) and makes it an enquiry only after the call.

import { useState } from 'react';
import { REPLY } from '@/lib/reply-promise';
import { submitContactForm } from '@/lib/supabase';
import { GuardFields, useFormGuard } from '@/lib/formGuard';

const t = {
  en: {
    open: 'Ask us to call you back', name: 'Your name', phone: 'Your phone number', send: 'Call me back',
    sending: 'Sending…', done: REPLY.en.call,
    missing: 'Please enter your name and a phone number.', error: 'That did not send. Please call us instead.',
    job: 'Looking for a job?', careers: 'Apply here', careersHref: '/careers',
  },
  zh: {
    open: '请我们回电给您', name: '您的姓名', phone: '您的电话号码', send: '请回电给我',
    sending: '发送中…', done: REPLY.zh.call,
    missing: '请填写姓名和电话号码。', error: '发送失败，请直接致电我们。',
    job: '想找工作？', careers: '点此申请', careersHref: '/careers',
  },
  ms: {
    open: 'Minta kami menelefon anda semula', name: 'Nama anda', phone: 'Nombor telefon anda', send: 'Telefon saya semula',
    sending: 'Menghantar…', done: REPLY.ms.call,
    missing: 'Sila isi nama dan nombor telefon anda.', error: 'Permintaan tidak berjaya dihantar. Sila hubungi kami terus.',
    job: 'Mencari pekerjaan?', careers: 'Mohon di sini', careersHref: '/careers',
  },
};

// Forced colours: a dark banner turns text in the white card white.
const CSS = `.lt-cb{margin-top:12px;text-align:left}
.lt-cb .lt-cb-open{width:100%;padding:12px;border-radius:12px;border:2px solid #2c88a2;background:#fff;color:#0e5a72!important;font-weight:700;font-size:14px;cursor:pointer}
.lt-cb input{display:block;width:100%;margin-bottom:8px;padding:11px 14px;border-radius:12px;border:1px solid #d5e3e8;background:#f7fafb;color:#173039;font-size:16px}
.lt-cb .lt-cb-send{width:100%;padding:12px;border-radius:999px;border:0;background:#2c88a2;color:#fff!important;font-weight:700;font-size:15px;cursor:pointer}
.lt-cb .lt-cb-send:disabled{opacity:.6}
.lt-cb .lt-cb-note{margin:8px 0 0;font-size:12px;line-height:1.5;color:#5d6f76!important;text-align:center}
.lt-cb .lt-cb-note a{color:#0e5a72!important;text-decoration:underline}`;

export default function CallBack({ lang = 'en', centre, startOpen = false, topic }: { lang?: 'en' | 'zh' | 'ms'; centre?: string; startOpen?: boolean; topic?: string }) {
  const l = t[lang];
  const guard = useFormGuard();
  const [open, setOpen] = useState(startOpen);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [error, setError] = useState('');

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || phone.replace(/\D/g, '').length < 8) return setError(l.missing);
    setError('');
    setState('sending');
    const checked = await guard.collect();
    const ok = await submitContactForm({
      name: name.trim(),
      email: '',
      phone: phone.trim(),
      message: `Please call me back${centre ? ` about the ${centre} centre` : ''}${topic ? ` about ${topic}` : ''}.`,
      page_url: window.location.href,
      lang,
      centre: centre?.toLowerCase().replace(/ /g, '-'),
      callback: true,
    }, checked);
    guard.reset();
    setState(ok ? 'done' : 'idle');
    if (!ok) setError(l.error);
  }

  return (
    <div className="lt-cb">
      <style>{CSS}</style>
      {state === 'done' ? (
        <p className="lt-cb-note" role="status">{l.done}</p>
      ) : !open ? (
        <button type="button" className="lt-cb-open" onClick={() => setOpen(true)}>{l.open}</button>
      ) : (
        <form onSubmit={send} onFocus={guard.start} noValidate>
          <input type="text" autoComplete="name" aria-label={l.name} placeholder={l.name} value={name} onChange={(e) => setName(e.target.value)} />
          <input type="tel" autoComplete="tel" aria-label={l.phone} placeholder={l.phone} value={phone} onChange={(e) => setPhone(e.target.value)} />
          <GuardFields guard={guard} />
          <button type="submit" className="lt-cb-send" disabled={state === 'sending'}>{state === 'sending' ? l.sending : l.send}</button>
          {error && <p className="lt-cb-note" role="alert">{error}</p>}
          <p className="lt-cb-note">{l.job} <a href={l.careersHref}>{l.careers}</a></p>
        </form>
      )}
    </div>
  );
}
