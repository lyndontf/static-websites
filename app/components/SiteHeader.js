import Link from 'next/link';
import { Logo } from './icons';
import MainNav from './MainNav';

export default function SiteHeader() {
  return (
    <header>
      <div className="wrap">
        <div className="brandrow">
          <Link href="/" className="cg-logo" aria-label="Home">
            <Logo className="cg-logo__mark" />
            <div className="cg-logo__word">
              <div className="cg-logo__name">Caregivers Malaysia</div>
              <div className="cg-logo__sub">Find care. Find work.</div>
            </div>
          </Link>
          <MainNav />
        </div>
      </div>
    </header>
  );
}
