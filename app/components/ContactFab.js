'use client';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { Message, Close } from './icons';
import ContactForm from './ContactForm';

// General "contact us" FAB — hidden on /contact (redundant there) and on /caregivers/[id]
// or /jobs/[id] pages, which already have their own embedded contact/apply form.
export default function ContactFab() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  if (pathname === '/contact' || pathname?.startsWith('/caregivers/') || pathname?.startsWith('/jobs/')) return null;

  return (
    <>
      <button type="button" className="contactfab" aria-label="Open contact form" aria-expanded={open} onClick={() => setOpen(true)}>
        <Message width={24} height={24} />
      </button>

      {open && (
        <div className="fabmodal-backdrop" onClick={() => setOpen(false)}>
          <div className="fabmodal" role="dialog" aria-modal="true" aria-label="Contact us" onClick={(e) => e.stopPropagation()}>
            <div className="fabmodal-head">
              <h3>Contact us</h3>
              <button type="button" className="fabmodal-close" aria-label="Close" onClick={() => setOpen(false)}>
                <Close width={18} height={18} />
              </button>
            </div>
            <ContactForm />
          </div>
        </div>
      )}
    </>
  );
}
