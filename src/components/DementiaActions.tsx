'use client';

// dementia.my: keeps families on the page and makes the next step one tap.
//  - "Free consultation" goes to genesiscare.com.my/contact with utm_source=dementia.my: LCS only turns forms from genesiscare.com.my into enquiries.
//  - Phones: a bottom bar with Call, WhatsApp and Free consultation. Larger screens: a plain WhatsApp button.

import FloatingWhatsApp from '@/components/FloatingWhatsApp';

type Lang = 'en' | 'ms' | 'zh';
// The bar speaks the page's language: dementia.my/ms and /zh have their own CMS rows (src/lib/ms-urls.ts, zh-urls.ts).
const TEXT: Record<Lang, { call: string; wa: string; free: string; nav: string; msg: string }> = {
  en: { call: 'Call', wa: 'WhatsApp', free: 'Free consultation', nav: 'Contact us', msg: 'Hello, I would like to talk to a care advisor about dementia care.' },
  ms: { call: 'Telefon', wa: 'WhatsApp', free: 'Perundingan percuma', nav: 'Hubungi kami', msg: 'Helo, saya ingin berbual dengan penasihat penjagaan tentang penjagaan demensia.' },
  zh: { call: '致电', wa: 'WhatsApp', free: '免费咨询', nav: '联系我们', msg: '您好，我想向照护顾问咨询失智症照护的事宜。' },
};

const CONTACT = 'https://genesiscare.com.my/contact?utm_source=dementia.my&utm_medium=website&utm_campaign=dementia-guide';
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

export default function DementiaActions({ phone, lang = 'en' }: { phone: string; lang?: Lang }) {
  const t = TEXT[lang];
  const digits = phone.replace(/[^\d]/g, '');
  const wa = `https://wa.me/${digits}?text=${encodeURIComponent(t.msg)}`;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="dm-bar glc-wa-fab-wrap" role="navigation" aria-label={t.nav}>
        <a className="dm-call" href={`tel:+${digits}`}>{t.call}</a>
        <a className="dm-wa" href={wa} target="_blank" rel="noopener noreferrer">{t.wa}</a>
        <a className="dm-free" href={CONTACT}>{t.free}</a>
      </div>
      <FloatingWhatsApp phone={digits} message={t.msg} />
    </>
  );
}
