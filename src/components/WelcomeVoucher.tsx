'use client';

// "Welcome voucher": a one-time RM amount off the first invoice for a first-time family, claimed here and applied by the centre when the
// client is admitted. Shown only for a centre whose offer a super admin has published in LCS (Kajang and Holiday Plaza / Johor Bahru to start).
// With no published offer, or a centre outside the pilot, it renders nothing at all.

import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { claimVoucher, getVoucherOffer, VOUCHER_CENTRES, type VoucherOffer } from '@/lib/supabase';
import { GuardFields, useFormGuard } from '@/lib/formGuard';

const t = {
  en: {
    title: 'Welcome voucher', off: (rm: string) => `RM ${rm} off your first invoice`,
    sub: 'First-time families only. Terms apply.',
    open: 'Claim your voucher', claim: 'Claim', name: 'Your name', phone: 'Your phone number', email: 'Email (to send your code)', client: 'Name of the person who needs care (optional)',
    tick: 'I have read and accept the terms and conditions', terms: 'Terms and conditions', send: 'Claim voucher', sending: 'Sending…',
    done: (code: string, until: string) => `Your voucher code is ${code}. Our team will call you. Use it by ${until}.`,
    missing: 'Please enter your name and phone number, and accept the terms.',
    already: 'A voucher has already been claimed for this family.', gone: 'Sorry, this offer has just ended.', error: 'That did not send. Please call us instead.',
  },
  zh: {
    title: '迎新优惠券', off: (rm: string) => `首张账单立减 RM ${rm}`,
    sub: '适用于首次入住的家庭，每个家庭限领一张。须符合条款。',
    open: '领取优惠券', claim: '领取', name: '您的姓名', phone: '您的电话号码', email: '电邮（用于发送优惠码）', client: '需要照护者的姓名（选填）',
    tick: '我已阅读并接受条款与细则', terms: '条款与细则', send: '领取优惠券', sending: '发送中…',
    done: (code: string, until: string) => `您的优惠码是 ${code}。我们的团队将致电给您。请在 ${until} 前使用。`,
    missing: '请填写姓名和电话号码，并接受条款。',
    already: '此家庭已领取过优惠券。', gone: '抱歉，此优惠刚刚结束。', error: '发送失败，请直接致电我们。',
  },
};

const CSS = `.lt-wv{margin:0 0 16px}
.lt-wv .lt-wv-bar{display:flex;align-items:center;gap:10px;width:100%;padding:9px 12px;border-radius:12px;border:1px dashed #2c88a2;background:#f1f9fb;text-align:left;cursor:pointer}
.lt-wv .lt-wv-bar b{flex:1;font-size:14px;line-height:1.25;color:#173039!important}
.lt-wv .lt-wv-bar small{display:block;font-weight:400;font-size:11px;color:#5d6f76!important}
.lt-wv .lt-wv-bar span{flex:none;padding:6px 12px;border-radius:999px;background:#2c88a2;color:#fff!important;font-weight:700;font-size:13px}
.lt-wv-rib{margin:0}
.lt-wv-ribbon{position:relative;display:flex;align-items:center;justify-content:center;background:linear-gradient(90deg,#f5b93a,#ffd56b,#f5b93a);color:#1f2a30}
.lt-wv-ribmain{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:4px 12px;width:100%;padding:9px 44px 9px 14px;border:0;background:none;cursor:pointer;color:#1f2a30!important;font-size:14px}
.lt-wv-ribmain b{font-size:15px;font-weight:800;color:#1f2a30!important}
.lt-wv-ribmain em{font-style:normal;font-size:13px;color:#3b3014!important}
.lt-wv-ribmain span{padding:4px 14px;border-radius:999px;background:#173039;color:#fff!important;font-weight:700;font-size:13px}
.lt-wv-ribx{position:absolute;right:8px;top:50%;transform:translateY(-50%);width:28px;height:28px;border:0;border-radius:50%;background:rgba(0,0,0,.08);font-size:18px;line-height:1;cursor:pointer;color:#1f2a30}
.lt-wv-back{position:fixed;inset:0;z-index:2147483000;background:rgba(10,30,40,.6);display:flex;align-items:center;justify-content:center;padding:16px}
.lt-wv-dlg{width:100%;max-width:440px;max-height:92vh;overflow:auto;border-radius:18px;background:#fff;padding:20px;text-align:left;color:#173039}
.lt-wv-dlg h4{margin:0;font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:#0e5a72!important}
.lt-wv-dlg .lt-wv-off{margin:4px 0 2px;font-size:20px;font-weight:800;color:#173039!important}
.lt-wv-dlg p{margin:0;font-size:13px;line-height:1.5;color:#5d6f76!important}
.lt-wv-dlg input[type=text],.lt-wv-dlg input[type=tel],.lt-wv-dlg input[type=email]{display:block;width:100%;margin-top:8px;padding:10px 12px;border-radius:12px;border:1px solid #d5e3e8;background:#f7fafb;color:#173039;font-size:16px}
.lt-wv-dlg .lt-wv-terms{margin-top:12px;max-height:150px;overflow:auto;padding:10px 12px;border-radius:12px;background:#f1f9fb;font-size:12px;line-height:1.5;white-space:pre-line;color:#3d4f56!important}
.lt-wv-dlg label.lt-wv-tick{display:flex;gap:8px;align-items:flex-start;margin-top:10px;font-size:13px;color:#173039!important}
.lt-wv-dlg .lt-wv-send{margin-top:12px;width:100%;padding:12px;border-radius:999px;border:0;background:#2c88a2;color:#fff!important;font-weight:700;font-size:15px;cursor:pointer}
.lt-wv-dlg .lt-wv-send:disabled{opacity:.6}
.lt-wv-dlg .lt-wv-close{float:right;border:0;background:none;font-size:22px;line-height:1;cursor:pointer;color:#5d6f76}`;

/** `centre` is the name as in CENTRES ('Kajang', 'Johor Bahru'). */
export default function WelcomeVoucher({ lang = 'en', centre: centreProp, variant = 'card' }: { lang?: 'en' | 'zh'; centre?: string; variant?: 'card' | 'ribbon' }) {
  // The ribbon sits across the top of the hero and follows the centre chosen in the enquiry card (it announces it as 'lt-centre').
  const [picked, setPicked] = useState<string | undefined>(() => (typeof window !== 'undefined' ? (window as unknown as { __ltCentre?: string }).__ltCentre : undefined));
  useEffect(() => {
    if (variant !== 'ribbon') return;
    const on = (e: Event) => setPicked((e as CustomEvent<string>).detail);
    window.addEventListener('lt-centre', on);
    return () => window.removeEventListener('lt-centre', on);
  }, [variant]);
  const centre = variant === 'ribbon' ? picked : centreProp;
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    try { const at = Number(localStorage.getItem('lt-wv-ribbon-closed') || 0); if (at && Date.now() - at < 30 * 864e5) setHidden(true); } catch { /* no storage */ }
  }, []);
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

  if (!centreId || !offer || (variant === 'ribbon' && hidden && !open)) return null;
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

  const form = (
    <div className="lt-wv-back" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div className="lt-wv-dlg" role="dialog" aria-modal="true" aria-label={l.title}>
        <button type="button" className="lt-wv-close" aria-label="Close" onClick={() => setOpen(false)}>×</button>
        <h4>{l.title}</h4>
        <div className="lt-wv-off">{l.off(rm)}</div>
        <p>{l.sub}</p>
        {state === 'done' ? (
          <p role="status" style={{ marginTop: 12, fontWeight: 700, color: '#173039' }}>{message}</p>
        ) : (
          <form onSubmit={send} onFocus={guard.start} noValidate>
            <input type="text" autoComplete="name" aria-label={l.name} placeholder={l.name} value={name} onChange={(e) => setName(e.target.value)} />
            <input type="tel" autoComplete="tel" aria-label={l.phone} placeholder={l.phone} value={phone} onChange={(e) => setPhone(e.target.value)} />
            <input type="email" autoComplete="email" aria-label={l.email} placeholder={l.email} value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="text" aria-label={l.client} placeholder={l.client} value={client} onChange={(e) => setClient(e.target.value)} />
            <div className="lt-wv-terms" tabIndex={0} aria-label={l.terms}><b>{l.terms}</b>{'\n'}{offer.terms}</div>
            <label className="lt-wv-tick"><input type="checkbox" checked={accepted} onChange={(e) => setAccepted(e.target.checked)} /> {l.tick}</label>
            <GuardFields guard={guard} />
            <button type="submit" className="lt-wv-send" disabled={state === 'sending'}>{state === 'sending' ? l.sending : l.send}</button>
            {message && <p role="alert" style={{ marginTop: 8 }}>{message}</p>}
          </form>
        )}
      </div>
    </div>
  );

  return (
    <div className={variant === 'ribbon' ? 'lt-wv lt-wv-rib' : 'lt-wv'} data-testid="welcome-voucher">
      <style>{CSS}</style>
      {variant === 'ribbon' ? (
        <div className="lt-wv-ribbon">
          <button type="button" className="lt-wv-ribmain" onClick={() => setOpen(true)}>
            <b>{state === 'done' ? message : l.off(rm)}</b>
            <em>{state === 'done' ? l.title : l.sub}</em>
            {state !== 'done' && <span>{l.claim}</span>}
          </button>
          <button type="button" className="lt-wv-ribx" aria-label="Close" onClick={() => { setHidden(true); try { localStorage.setItem('lt-wv-ribbon-closed', String(Date.now())); } catch { /* no storage */ } }}>×</button>
        </div>
      ) : (
      <button type="button" className="lt-wv-bar" onClick={() => setOpen(true)}>
        <b>{state === 'done' ? message : l.off(rm)}<small>{state === 'done' ? l.title : l.sub}</small></b>
        {state !== 'done' && <span>{l.claim}</span>}
      </button>
      )}
      {open && typeof document !== 'undefined' && createPortal(<><style>{CSS}</style>{form}</>, document.body)}
    </div>
  );
}
