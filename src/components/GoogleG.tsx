import { GOOGLE_G } from '@/lib/google-logo';

/** Google's logo, in front of a Google rating or review. Never beside a review from anywhere else. */
export default function GoogleG() {
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="lt-g" src={GOOGLE_G} alt="" width={18} height={18} />;
}
