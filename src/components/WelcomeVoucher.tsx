'use client';

// "Welcome voucher": a one-time RM amount off the first invoice for a first-time family, claimed here and applied by the centre when the
// client is admitted. Shown only for a centre whose offer a super admin has published in LCS (Kajang and Holiday Plaza / Johor Bahru to start).
// With no published offer, or a centre outside the pilot, it renders nothing at all.

import { useEffect, useState } from 'react';
import { claimVoucher, getVoucherOffer, VOUCHER_CENTRES, type VoucherOffer } from '@/lib/supabase';
import { GuardFields, useFormGuard } from '@/lib/formGuard';

const t = {
  en: {
    title: 'Welcome voucher', off: (rm: string) => `RM ${rm} off your first invoice`,
    sub: 'For first-time families. One voucher for each family. Terms apply.',
    open: 'Claim your voucher', name: 'Your name', phone: 'Your phone number', email: 'Email (to send your code)', client: 'Name of the person who needs care (optional)',
    tick: 'I have read and accept the terms and conditions', terms: 'Terms and conditions', send: 'Claim voucher', sending: 'Sending…',
    done: (code: string, until: string) => `Your voucher code is ${code}. Our team will call you. Use it by ${until}.`,
    missing: 'Please enter your name and phone number, and accept the terms.',
    already: 'A voucher has already been claimed for this family.', gone: 'Sorry, this offer has just ended.', error: 'That did not send. Please call us instead.',
  },
  zh: {
    title: '迎新优惠券', off: (rm: string) => `首张账单立减 RM ${rm}`,
    sub: '适用于首次入住的家庭，每个家庭限领一张。须符合条款。',
    open: '领取优惠券', name: '您的姓名', phone: '您的电话号码', email: '电邮（用于发送优惠码）', client: '需要照护者的姓名（选填）',
    tick: '我已阅读并接受条款与细则', terms: '条款与细则', send: '领取优惠券', sending: '发送中…',
    done: (code: string, until: string) => `您的优惠码是 ${code}。我们的团队将致电给您。请在 ${until} 前使用。`,
    missing: '请填写姓名和电话号码，并接受条款。',
    already: '此家庭已领取过优惠券。', gone: '抱歉，此优惠刚刚结束。', error: '发送失败，请直接致电我们。',
  },
};

const CSS = `.lt-wv{margin:0 0 20px;padding:14px 16px;border-radius:14px;border:1px dashed #2c88a2;background:#f1f9fb;text-align:left}
.lt-wv h4{margin:0;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#0e5a72!important}
.lt-wv .lt-wv-off{margin:4px 0 2px;font-size:18px;font-weight:800;color:#173039!important}
.lt-wv p{margin:0;font-size:12px;line-height:1.5;color:#5d6f76!important}
.lt-wv .lt-wv-open{margin-top:10px;width:100%;padding:11px;border-radius:12px;border:2px solid #2c88a2;background:#fff;color:#0e5a72!important;font-weight:700;font-size:14px;cursor:pointer}
.lt-wv input[type=text],.lt-wv input[type=tel],.lt-wv input[type=email]{display:block;width:100%;margin-top:8px;padding:10px 12px;border-radius:12px;border:1px solid #d5e3e8;background:#fff;color:#173039;font-size:16px}
.lt-wv label.lt-wv-tick{display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:13px;color:#173039!important}
.lt-wv details{margin-top:8px;font-size:12px;color:#5d6f76!important}
.lt-wv details div{white-space:pre-line;margin-top:6px;line-height:1.5}
.lt-wv .lt-wv-send{margin-top:10px;width:100%;padding:12px;border-radius:999px;border:0;background:#2c88a2;color:#fff!important;font-weight:700;font-size:15px;cursor:pointer}
.lt-wv .lt-wv-send:disabled{opacity:.6}`;

/** `centre` is the name as in CENTRES ('Kajang', 'Johor Bahru'). */
export default function WelcomeVoucher({ lang = 'en', centre }: { lang?: 'en' | 'zh'; centre?: string }) {
  const l = t[lang];
  const slug = centre?.toLowerCase().replace(/ /g, '-') ?? '';
  const centreId = VOUCHER_CENTRES[slug];
  const guard = useFormGuard();
  const [offer, setOffer] = useState<VoucherOffer | null>(null);
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [client, setClient] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [state, setState] = useState<'idle' | 'sending' | 'done'>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    setOffer(null);
    setState('idle');
    setOpen(false);
    if (!centreId) return;
    let live = true;
    getVoucherOffer(centreId).then((o) => { if (live) setOffer(o); });
    return () => { live = false; };
  }, [centreId]);

  if (!centreId || !offer) return null;
  const rm = Number(offer.amount).toLocaleString('en-MY', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!offer || !centreId) return;
    if (!name.trim() || phone.replace(/\D/g, '').length < 8 || !accepted) return setMessage(l.missing);
    setMessage('');
    setState('sending');
    const checked = await guard.collect();
    const r = await claimVoucher({
      centre_id: centreId, offer_id: offer.offer_id, terms_version: offer.terms_version,
      name: name.trim(), phone: phone.trim(), email: email.trim() || undefined, resident_name: client.trim() || undefined,
    }, checked as GuardFields | null);
    guard.reset();
    if (r.ok) {
      setState('done');
      setMessage(l.done(r.code, new Date(r.valid_until).toLocaleDateString('en-MY', { day: 'numeric', month: 'long', year: 'numeric' })));
      return;
    }
    setState('idle');
    setMessage(r.reason === 'already_claimed' ? l.already : r.reason === 'offer_unavailable' ? l.gone : r.reason === 'invalid' ? l.missing : l.error);
  }

  return (
    <div className="lt-wv" data-testid="welcome-voucher">
      <style>{CSS}</style>
      <h4>{l.title}</h4>
      <div className="lt-wv-off">{l.off(rm)}</div>
      <p>{l.sub}</p>
      {state === 'done' ? (
        <p role="status" style={{ marginTop: 10, fontWeight: 700 }}>{message}</p>
      ) : !open ? (
        <button type="button" className="lt-wv-open" onClick={() => setOpen(true)}>{l.open}</button>
      ) : (
        <form onSubmit={send} onFocus={guard.start} noValidate>
          <input type="text" autoComplete="name" aria-label={l.name} placeholder={l.name} value={name} onChange={(e) => setName(e.target.value)} />
          <input type="tel" autoComplete="tel" aria-label={l.phone} placeholder={l.phone} value={phone} onChange={(e) => setPhone(e.target.value)} />
          <input type="email" autoComplete="email" aria-label={l.email} placeholder={l.email} value={email} onChange={(e) => setEmail(e.target.value)} />
          <input type="text" aria-label={l.client} placeholder={l.client} value={client} onChange={(e) => setClient(e.target.value)} />
          <details>
            <summary>{l.terms}</summary>
            <div>{offer.terms}</div>
          </details>
          <label className="lt-wv-tick"><input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} /> {l.tick}</label>
          <GuardFields guard={guard} />
          <button type="submit" className="lt-wv-send" disabled={state === 'sending'}>{state === 'sending' ? l.sending : l.send}</button>
          {message && <p role="alert" style={{ marginTop: 8 }}>{message}</p>}
        </form>
      )}
    </div>
  );
}
