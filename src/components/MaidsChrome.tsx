import Link from 'next/link';
import NavLinks from '@/components/MaidsNavLinks';
import { LangToggle, T } from '@/components/MaidsLang';
import { localizeHref } from '@/lib/zh-urls';
import { localizeMsHref } from '@/lib/maids-ms-urls';

// Header and footer for maidsinmalaysia.com (site slug `maids`), built on the Teal and Sand site template
// (public/images/maids/maids.css). CMS sites hide the shared Header/Footer (LayoutWrapper), and the Maids pages carry no
// chrome inside their content, so this is what lets a visitor move between pages and reach the privacy notice.
// Plain server components: no client JS (the mobile menu is a native <details>).
// On a Chinese address (/zh/...) every link to a page that has Chinese text points at its /zh/ address, so a visitor (and
// a search engine) moving through the Chinese pages stays on them.

const WHATSAPP =
  'https://api.whatsapp.com/send?phone=60192240457&text=Hi%2C%20I%27d%20like%20to%20hire%20a%20maid.%20Ref%3A%20IAPG2611-WB';

const NAV = [
  { href: '/', label: 'Start here' },
  { href: '/guides/how-to-hire-a-maid-malaysia', label: 'Step by step' },
  { href: '/faq/process', label: 'FAQ' },
  { href: '/rules-and-fees', label: 'Rules and fees' },
  { href: '/official-links', label: 'Official links' },
  { href: '/hire-a-maid', label: 'Our services' },
];

// Footer: three short columns. The nine question guides are reached from the Home page and the FAQ pages.
const SERVICES = [
  { href: '/hire-a-maid', label: 'Hire a maid from abroad' },
  { href: '/transfer-a-maid', label: 'Transfer a maid' },
  { href: '/elderly-caregiver', label: 'Elderly care' },
  { href: '/replacement-guarantee', label: 'Replacement guarantee' },
];
const LEARN = [
  { href: '/guides/how-to-hire-a-maid-malaysia', label: 'How to hire, step by step' },
  { href: '/faq/process', label: 'FAQ: the hiring process' },
  { href: '/faq/eligibility-and-rules', label: 'FAQ: eligibility and rules' },
  { href: '/faq/scams-and-pitfalls', label: 'FAQ: scams and pitfalls' },
];
const ABOUT = [
  { href: '/licence', label: 'Our licence' },
  { href: '/contact', label: 'Contact' },
];

// Bottom bar, right side. There is no Terms of service page yet: add it here when the page exists.
const LEGAL = [
  { href: '/official-links', label: 'Official links' },
  { href: '/privacy-notice', label: 'Privacy notice' },
];

// Doorway bloom logo (maids-in-malaysia-logo-guide.md v1.0): five arched doorways form a bunga raya. Teal petals on light
// backgrounds (4a), white petals on dark (4b); the centre is always sand. Do not recolour or restyle.
const PETAL = 'M24 28 V15 A8 8 0 0 1 40 15 V28 Z';
export function LogoMark({ reverse = false }: { reverse?: boolean }) {
  return (
    <svg className="brand__mark" viewBox="0 0 64 64" aria-hidden="true">
      <g fill={reverse ? '#FFFFFF' : '#0E5A52'}>
        {[0, 72, 144, 216, 288].map((r) => (
          <path key={r} d={PETAL} transform={r ? `rotate(${r} 32 33)` : undefined} />
        ))}
      </g>
      <circle cx="32" cy="33" r="8" fill="#E9B872" />
    </svg>
  );
}

// Horizontal lockup text: "Malaysia" may be teal (logo guide 5b); the footer version stays white via CSS.
function BrandName({ name }: { name: string }) {
  const m = /^(.*s)(Malaysia)$/.exec(name);
  return <span className="brand__name">{m ? <>{m[1]}<span className="brand__accent">{m[2]}</span></> : name}</span>;
}

type Lang = 'en' | 'zh' | 'ms';

/** The menu/footer links in the page's language: the /zh/ address of every page that has Chinese text. */
function linksFor<T extends { href: string }>(items: T[], lang: Lang, zh: ReadonlySet<string>): T[] {
  if (lang === 'ms') return items.map((n) => ({ ...n, href: localizeMsHref(n.href) }));
  return lang === 'zh' ? items.map((n) => ({ ...n, href: localizeHref(n.href, zh) })) : items;
}

export function MaidsHeader({ siteName, lang = 'en', zhSlugs = [] }: { siteName?: string | null; lang?: Lang; zhSlugs?: string[] }) {
  const name = siteName || 'Maids in Malaysia';
  const zh = new Set(zhSlugs);
  const nav = linksFor(NAV, lang, zh);
  return (
    <>
      <a className="skip-link" href="#main">
        <T>Skip to content</T>
      </a>
      {/* Three language links (EN, BM, 中文) and the WhatsApp button do not fit one row on a phone: there the button sits in the menu (it has its own copy) and in the floating WhatsApp button. */}
      <style>{`@media (max-width:380px){.site-header .header-actions>.lang-toggle{display:none}.site-header .menu-lang{display:flex}}.site-header .menu-lang{display:none;gap:8px;padding:4px 0 8px}@media (max-width:480px){.site-header .header-actions>.btn--sm{display:none}.site-header .header-actions{gap:6px}.site-header .brand__name{font-size:16px}.site-header .brand{gap:6px}.site-header .menu-mobile summary{padding-left:12px;padding-right:12px}.site-header .lang-toggle svg{display:none}.site-header .lang-toggle{padding-left:12px;padding-right:12px}}`}</style>
      <header className="site-header">
        <div className="container site-header__inner">
          <Link className="brand" href={lang === 'zh' ? localizeHref('/', zh) : lang === 'ms' ? localizeMsHref('/') : '/'} aria-label={`${name} home`}>
            <LogoMark />
            <BrandName name={name} />
          </Link>
          <NavLinks items={nav} variant="desktop" />
          <div className="header-actions">
            <LangToggle zhSlugs={zhSlugs} />
            <a className="btn btn--primary btn--sm" href={WHATSAPP}>
              <T>WhatsApp now</T>
            </a>
            <details className="menu-mobile">
              <summary>
                <T>Menu</T>
              </summary>
              <nav className="menu-mobile__panel" aria-label="Menu">
                <NavLinks items={nav} variant="mobile" />
                <div className="menu-lang">
                  <LangToggle zhSlugs={zhSlugs} />
                </div>
                <a className="btn btn--primary btn--sm" href={WHATSAPP}>
                  <T>WhatsApp now</T>
                </a>
              </nav>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}

export function MaidsFooter({
  siteName,
  footerText,
  email,
  lang = 'en',
  zhSlugs = [],
}: {
  siteName?: string | null;
  footerText?: string | null;
  email?: string | null;
  lang?: Lang;
  zhSlugs?: string[];
}) {
  void siteName;
  void footerText;
  void email;
  const zh = new Set(zhSlugs);
  return (
    <footer className="site-footer" id="about">
      <div className="container site-footer__main">
        <div className="site-footer__cols">
          {[
            { title: 'Learn', items: linksFor(LEARN, lang, zh) },
            { title: 'Our services', items: linksFor(SERVICES, lang, zh) },
            { title: 'About', items: linksFor(ABOUT, lang, zh) },
          ].map((col) => (
            <nav key={col.title} className="site-footer__col" aria-label={col.title}>
              <h2>
                <T>{col.title}</T>
              </h2>
              <ul className="site-footer__nav">
                {col.items.map((n) => (
                  <li key={n.href}>
                    <Link href={n.href}>
                      <T>{n.label}</T>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="container site-footer__legal">
        <p>
          © {new Date().getFullYear()} Maids in Malaysia. <T>All rights reserved.</T>
        </p>
        <ul className="site-footer__legal-links">
          {linksFor(LEGAL, lang, zh).map((l) => (
            <li key={l.href}>
              <Link href={l.href}>
                <T>{l.label}</T>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
