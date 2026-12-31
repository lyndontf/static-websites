import Link from 'next/link';
import GoogleG from '@/components/GoogleG';
import Bilingual from '@/components/Bilingual';
import { afterReviewFor, heroReviewFor, priceLabel, priceLabelZh, INCLUDED, INCLUDED_ZH } from '@/lib/hero-review';

/** The same price and review banner block as the CMS pages, for pages written in code. */
export default function HeroReview({ path }: { path: string }) {
  const r = heroReviewFor(path) ?? afterReviewFor(path);
  if (!r) return null;
  return (
    <div className="lt-hero-review" style={{ margin: '22px 0', maxWidth: 560, borderLeft: '3px solid #f5b942', paddingLeft: 18, color: '#fff' }}>
      <div style={{ fontSize: 19, lineHeight: 1.5, color: '#fff' }}>&ldquo;{r.quote}&rdquo;</div>
      <div style={{ marginTop: 8, fontSize: 14, color: '#fff' }}>
        <span className="lt-stars">{'★'.repeat(r.stars)}</span> {r.who} · <span className="lt-g-whole"><GoogleG /><Bilingual en="Google Review" zh="Google 评价" /></span>
      </div>
      {r.price && (
        <div style={{ marginTop: 14, fontSize: 16, lineHeight: 1.55, color: '#fff' }}>
          <b><Bilingual en={priceLabel(r.price)} zh={priceLabelZh(r.price)} /></b>
          <Bilingual en={INCLUDED} zh={INCLUDED_ZH} />{' '}
          <Link href="/pricing" style={{ color: '#fff', fontWeight: 700, textDecoration: 'underline' }}><Bilingual en="See fees" zh="查看收费" /></Link>
        </div>
      )}
    </div>
  );
}
