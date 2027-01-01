import { Facebook } from './icons';

const FACEBOOK_URL = 'https://www.facebook.com/profile.php?id=61591219967157';

// Stacks above ContactFab (see .fbfab / .contactfab positioning in globals.css).
export default function FacebookFab() {
  return (
    <a
      href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer"
      className="fbfab" aria-label="Caregivers Malaysia on Facebook"
    >
      <Facebook width={22} height={22} />
    </a>
  );
}
