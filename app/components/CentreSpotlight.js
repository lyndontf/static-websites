'use client';
import { useState, useEffect } from 'react';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Same distance formula/convention as nhmy-directory's own "Near Me" sort.
function haversine(a, b, c, e) {
  const R = 6371, dLat = (c - a) * Math.PI / 180, dLon = (e - b) * Math.PI / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a * Math.PI / 180) * Math.cos(c * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}

// The centre's own town page on genesiscare.com.my (backlink plan, 5 Dec 2026), keyed by the
// directory slug (stable). "(2)" in Semenyih is the JKM register entry of the Kajang centre.
// A centre not listed here gets no extra link.
const GENESIS_TOWN_PAGES = {
  'genesis-life-care-centre-2-selangor-979': { town: 'Kajang', url: 'https://genesiscare.com.my/nursing-home-kajang' },
  'genesis-life-care-klang-selangor-op': { town: 'Klang', url: 'https://genesiscare.com.my/nursing-home-in-klang' },
  'genesis-life-care-pjs-selangor-op': { town: 'Petaling Jaya', url: 'https://genesiscare.com.my/nursing-home-in-petaling-jaya' },
  'genesis-life-care-tpp-selangor-op': { town: 'Puchong', url: 'https://genesiscare.com.my/nursing-home-in-puchong' },
  'genesis-life-care-holiday-plaza-johor-op': { town: 'Johor Bahru', url: 'https://genesiscare.com.my/nursing-home-in-johor-bahru' },
};

// Cross-site centre spotlight (data lives in the shared Supabase project's `public`
// schema — see getFeaturedCentrePool() in page.js, which scopes the pool to
// brand='Genesis Life Care' only — this must never surface a competitor's centre).
// Mirrors CarerSpotlight on nhmy-directory: prefers the nearest Genesis centre to
// the visitor, falls back to a random reshuffle among Genesis centres if
// geolocation is denied/unavailable. First paint is deterministic (pool[0]) for
// hydration safety.
export default function CentreSpotlight({ pool = [] }) {
  const [centre, setCentre] = useState(() => pool[0] || null);

  useEffect(() => {
    if (pool.length > 1) setCentre(shuffle(pool)[0]);
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (!navigator.geolocation || pool.length < 2) return;
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const here = [p.coords.latitude, p.coords.longitude];
        const located = pool
          .filter((d) => d.lat && d.lng)
          .map((d) => ({ ...d, _dist: haversine(here[0], here[1], d.lat, d.lng) }))
          .sort((a, b) => a._dist - b._dist);
        if (located[0]) setCentre(located[0]);
      },
      () => {},
      { timeout: 6000, maximumAge: 10 * 60 * 1000 }
    );
    // eslint-disable-next-line
  }, []);

  if (!centre) return null;

  const profileUrl = `https://nursinghomesmalaysia.com/home/${centre.slug}`;
  const townPage = GENESIS_TOWN_PAGES[centre.slug] || null;
  // image_url is stored as a relative path (e.g. /api/photo?ref=...) — that route
  // only exists on nursinghomesmalaysia.com (the Google Places photo proxy), so a
  // bare relative src resolves against caregiversmalaysia.com instead and 404s.
  const imageUrl = centre.image_url
    ? (centre.image_url.startsWith('http') ? centre.image_url : `https://nursinghomesmalaysia.com${centre.image_url}`)
    : null;

  return (
    <div className="centrespot">
      <div className="avatar">
        {imageUrl ? <img src={imageUrl} alt={centre.name} /> : 'NO PHOTO'}
      </div>
      <div className="meta">
        <h4>{centre.name}</h4>
        <p className="centrespot-sub">
          {centre.city ? `${centre.city}, ` : ''}{centre.state} · Genesis Life Care (group company)
        </p>
        <a href={profileUrl} target="_blank" rel="noopener noreferrer" className="centrespot-contact">View {centre.name} →</a>
        {townPage ? (
          <a href={townPage.url} target="_blank" rel="noopener" className="centrespot-contact centrespot-town">
            Nursing home in {townPage.town} on genesiscare.com.my →
          </a>
        ) : null}
      </div>
    </div>
  );
}
