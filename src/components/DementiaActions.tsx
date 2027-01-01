'use client';

// dementia.my: keeps families on the page and makes the next step one tap.
//  - Every "Book a free consultation" link (they all pointed to genesiscare.com.my/contact) opens a call-back pop-up here.
//  - Phones: a bottom bar with Call, WhatsApp and Free consultation. Larger screens: a plain WhatsApp button.
// The call-back goes through the same form as genesiscare.com.my (submit-website-form, form_type callback).

import { useEffect, useState } from 'react';
import CallBack from '@/components/CallBack';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { REPLY } from '@/lib/reply-promise';

const WA_TEXT = 'Hello, I would like to talk to a care advisor about dementia care.';

const CSS = `
.dm-bar{display:none}
@media (max-width:768px){
  .dm-bar{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:60;gap:8px;padding:8px 10px calc(8px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid #d5e3e8;box-shadow:0 -4px 14px rgba(23,48,57,.12)}
  .dm-bar a,.dm-bar button{flex:1 1 0;min-width:0;display:flex;align-items:center;justify-content:center;padding:12px 6px;border-radius:12px;font-weight:700;font-size:15px;line-height:1.2;text-align:center;border:0;cursor:pointer;text-decoration:none}
  .dm-bar .dm-call{background:#fff;border:2px solid #2c88a2;color:#0e5a72}
  .dm-bar .dm-wa{background:#25D366;color:#073b1d}
  .dm-bar .dm-free{background:#0e5a72;color:#fff}
  body{padding-bottom:calc(72px + env(safe-area-inset-bottom,0px))}
  .glc-wa-fab-wrap.fwa{display:none}
}
.dm-back{position:fixed;inset:0;z-index:100;background:rgba(23,48,57,.55);display:flex;align-items:center;justify-content:center;padding:16px}
.dm-modal{position:relative;width:100%;max-width:440px;max-height:92vh;overflow:auto;background:#fff;border-radius:20px;padding:26px 22px 22px;box-shadow:0 20px 50px rgba(0,0,0,.35);color:#173039}
.dm-modal h2{margin:0 0 6px;font-size:22px;line-height:1.25;color:#0e5a72}
.dm-modal p{margin:0 0 12px;font-size:15px;line-height:1.55}
.dm-x{position:absolute;top:8px;right:8px;width:40px;height:40px;border:0;border-radius:50%;background:#eaf3f6;color:#0e5a72;font-size:22px;cursor:pointer}
.dm-row{display:flex;gap:8px;margin-top:12px}
.dm-row a{flex:1;text-align:center;padding:12px 6px;border-radius:12px;font-weight:700;font-size:15px;text-decoration:none}
.dm-row .dm-call{border:2px solid #2c88a2;color:#0e5a72}
.dm-row .dm-wa{background:#25D366;color:#073b1d}
`;

export default function DementiaActions({ phone }: { phone: string }) {
  const [open, setOpen] = useState(false);
  const digits = phone.replace(/[^\d]/g, '');
  const wa = `https://wa.me/${digits}?text=${encodeURIComponent(WA_TEXT)}`;

  // Any link to the genesiscare.com.my contact page opens the pop-up instead of leaving the site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest?.('a[href*="genesiscare.com.my/contact"]');
      if (!a) return;
      e.preventDefault();
      setOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="dm-bar glc-wa-fab-wrap" role="navigation" aria-label="Contact us">
        <a className="dm-call" href={`tel:+${digits}`}>Call</a>
        <a className="dm-wa" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <button type="button" className="dm-free" onClick={() => setOpen(true)}>Free consultation</button>
      </div>
      <FloatingWhatsApp phone={digits} message={WA_TEXT} />
      {open && (
        <div className="dm-back" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="dm-modal" role="dialog" aria-modal="true" aria-label="Talk to a care advisor">
            <button type="button" className="dm-x" aria-label="Close" onClick={() => setOpen(false)}>×</button>
            <h2>Talk to a care advisor, free</h2>
            <p>Leave your name and number and an advisor will call you. No cost, no obligation. {REPLY.en.full}</p>
            <CallBack lang="en" startOpen topic="dementia care (from dementia.my)" />
            <div className="dm-row">
              <a className="dm-call" href={`tel:+${digits}`}>Call now</a>
              <a className="dm-wa" href={wa} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
