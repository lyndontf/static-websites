'use client';

import Link from 'next/link';
import { useSitePathname } from '@/lib/useSitePathname';
import { T } from '@/components/MaidsLang';

// Main menu links with aria-current on the page the visitor is on (also gives the CSS an "active" style).
// The middleware may prefix the path with /maids in local previews, so match on the end of the path.
type Item = { href: string; label: string };

export default function NavLinks({ items, variant }: { items: Item[]; variant: 'desktop' | 'mobile' }) {
  const path = (useSitePathname() || '/').replace(/^\/maids(?=\/|$)/, '') || '/';
  const links = items.map((n) => {
    // The home page ("/", or "/zh" on the Chinese pages) is current only on itself, not on every page below it.
    const current = n.href === '/' || n.href === '/zh' || n.href === '/ms' ? path === n.href : path === n.href || path.startsWith(n.href + '/');
    return (
      <Link key={n.href} className={variant === 'desktop' ? 'nav__link' : undefined} href={n.href} aria-current={current ? 'page' : undefined}>
        <T>{n.label}</T>
      </Link>
    );
  });
  if (variant === 'mobile') return <>{links}</>;
  return (
    <nav className="nav nav--desktop" aria-label="Main">
      {links}
    </nav>
  );
}
