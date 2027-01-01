'use client';
import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';
import { Menu, Close, Chevron } from './icons';
import AuthButton from './AuthButton';

// Role-based dropdown groups. "Home" holds the general/company pages as sub-items —
// the logo already links to "/" directly, so this is purely a submenu trigger.
const GROUPS = [
  { label: 'Home', items: [['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact']] },
  { label: 'Families', items: [['/caregivers', 'Browse Caregivers'], ['/for-families', 'Hiring Guide'], ['/choosing-care', 'Helper, caregiver or care home?']] },
  { label: 'Employers', items: [['/employer/signup', 'Post a Job'], ['/employer/login', 'Employer Login']] },
  { label: 'Caregivers', items: [['/jobs', 'Browse Jobs'], ['/signup', 'Create a Profile'], ['/login', 'Caregiver Login']] },
];
function NavGroup({ label, items, open, onToggle, onClose }) {
  return (
    <div className="navgroup">
      <button type="button" className="navgroup-btn" aria-expanded={open} onClick={onToggle}>
        {label} <Chevron width={14} height={14} />
      </button>
      {open && (
        <div className="navgroup-menu" role="menu">
          {items.map(([href, itemLabel]) => (
            <Link key={href} href={href} onClick={onClose}>{itemLabel}</Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function MainNav() {
  const [mobile, setMobile] = useState(false);
  const [openGroup, setOpenGroup] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    if (!mobile && openGroup === null) return;
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) { setMobile(false); setOpenGroup(null); }
    };
    const onKey = (e) => { if (e.key === 'Escape') { setMobile(false); setOpenGroup(null); } };
    document.addEventListener('click', onDoc);
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('click', onDoc); document.removeEventListener('keydown', onKey); };
  }, [mobile, openGroup]);

  return (
    <div className="navwrap" ref={ref}>
      <button
        type="button"
        className="navburger"
        aria-label={mobile ? 'Close menu' : 'Open menu'}
        aria-expanded={mobile}
        onClick={(e) => { e.stopPropagation(); setMobile((m) => !m); }}
      >
        {mobile ? <Close width={22} height={22} /> : <Menu width={22} height={22} />}
      </button>

      <nav className="topnav">
        {GROUPS.map((g) => (
          <NavGroup
            key={g.label}
            label={g.label}
            items={g.items}
            open={openGroup === g.label}
            onToggle={(e) => { e.stopPropagation(); setOpenGroup((o) => (o === g.label ? null : g.label)); }}
            onClose={() => setOpenGroup(null)}
          />
        ))}
        <AuthButton />
      </nav>

      {mobile && (
        <div className="navmobile" role="menu">
          {GROUPS.map((g) => (
            <div key={g.label}>
              <div className="navmobile-heading">{g.label}</div>
              {g.items.map(([href, label]) => (
                <Link key={href} href={href} onClick={() => setMobile(false)}>{label}</Link>
              ))}
            </div>
          ))}
          <AuthButton mobile />
        </div>
      )}
    </div>
  );
}
