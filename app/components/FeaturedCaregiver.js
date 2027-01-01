'use client';
import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { filterByKind } from '@/lib/carerPool.mjs';
import useAutoScroll from '@/lib/useAutoScroll';
import { carerFactsLine } from '@/lib/carerFacts';
import { AGENCY_LABEL, isAgencyListing } from '@/lib/agency';

// Same distance formula/convention used by nhmy-directory's proximity sort.
function haversine(a, b, c, e) {
  const R = 6371, dLat = (c - a) * Math.PI / 180, dLon = (e - b) * Math.PI / 180;
  const x = Math.sin(dLat / 2) ** 2 + Math.cos(a * Math.PI / 180) * Math.cos(c * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
}


// The ribbon on a card's top-left corner: what the person does and for how long.
function ribbonOf(c) {
  const cat = String(c.job_category || '');
  const kind = /care/i.test(cat) ? 'Caregiver' : /maid|helper|domestic/i.test(cat) ? 'Maid' : cat;
  const type = String(c.availability_type || '');
  const pref = String(c.role_preference || '');
  const time = /long|full/i.test(type) ? 'Full-time'
    : /short|part/i.test(type) ? 'Part-time'
    : pref === 'long_term' ? 'Full-time'
    : pref === 'short_term' ? 'Part-time'
    : pref === 'either' ? 'Full or part-time' : '';
  const text = [kind, time].filter(Boolean).join(' · ');
  return { text, tone: kind === 'Caregiver' ? 'caregiver' : 'maid' };
}

// One line about the work, from whatever the profile has: years, then experience abroad, then the first skills.
function highlight(c) {
  if (c.years_experience) return `${c.years_experience} yrs experience`;
  const abroad = c.experience && typeof c.experience === 'object' && !Array.isArray(c.experience)
    ? Object.entries(c.experience).filter(([, v]) => v && String(v).trim()) : [];
  if (abroad.length) return `${abroad[0][0]}: ${abroad[0][1]}`;
  return '';
}
function topSkills(c, n = 3) {
  const s = (Array.isArray(c.skills) ? c.skills : []).filter((x) => x && x.area && x.experienced);
  return s.sort((a, b) => (b.stars || 0) - (a.stars || 0)).slice(0, n).map((x) => x.area);
}

// "Meet a caregiver": a row of available caregivers you can scroll through (swipe on a phone, arrows or the keyboard on a
// computer). First paint is the server's order so the HTML matches hydration exactly; if the visitor allows location, the
// caregivers whose travel radius covers them (or who are nearest) move to the front, after mount only.
export default function FeaturedCaregiver({ pool = [] }) {
  const [list, setList] = useState(pool);
  // Caregivers / Maids / All. The server only sends complete profiles; this picks which kind to scroll through.
  const [kind, setKind] = useState('all');
  const shown = filterByKind(list, kind);
  const track = useRef(null);
  const auto = useAutoScroll(track, [pool.length]);
  const [edge, setEdge] = useState({ start: true, end: false });
  // Mouse drag: hold and drag the row sideways. A touch screen already scrolls by swipe, so this is for the mouse only.
  const drag = useRef({ down: false, moved: false, startX: 0, startLeft: 0 });
  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation || pool.length < 2) return;
    navigator.geolocation.getCurrentPosition(
      (p) => {
        const here = [p.coords.latitude, p.coords.longitude];
        const withDist = pool.map((d) => ({ ...d, _dist: d.lat && d.lng ? haversine(here[0], here[1], d.lat, d.lng) : null }));
        const near = withDist.filter((d) => d._dist != null && (!d.radius_km || d._dist <= d.radius_km)).sort((a, b) => a._dist - b._dist);
        const rest = withDist.filter((d) => !near.includes(d));
        if (near.length) setList([...near, ...rest]);
      },
      () => {}, // denied/unavailable: keep the server's order
      { timeout: 6000, maximumAge: 10 * 60 * 1000 }
    );
    // eslint-disable-next-line
  }, []);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
  }, []);
  useEffect(() => {
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [measure, shown]);
  useEffect(() => { if (track.current) track.current.scrollLeft = 0; }, [kind]);

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = track.current;
    drag.current = { down: true, moved: false, startX: e.clientX, startLeft: el.scrollLeft };
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (!d.down) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true;
      // straight away (not after a re-render): smooth scrolling and snapping would fight every mouse move
      track.current.style.scrollBehavior = 'auto';
      track.current.style.scrollSnapType = 'none';
      setDragging(true);
      try { track.current.setPointerCapture(e.pointerId); } catch {}
    }
    if (d.moved) track.current.scrollLeft = d.startLeft - dx;
  };
  const endDrag = (e) => {
    const d = drag.current;
    if (!d.down) return;
    d.down = false;
    if (d.moved) {
      try { track.current.releasePointerCapture(e.pointerId); } catch {}
      track.current.style.scrollBehavior = '';
      track.current.style.scrollSnapType = track.current.dataset.auto ? 'none' : ''; // snapping comes back (unless the slow drift is on)
      setDragging(false);
    }
  };
  // A drag must not open the profile it ended on.
  const onClickCapture = (e) => {
    if (drag.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      drag.current.moved = false;
    }
  };

  const step = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector('.carer-slide');
    const w = card ? card.getBoundingClientRect().width + 16 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * w, behavior: 'smooth' });
  };

  if (!list.length) return null;

  return (
    <section className="wrap lp-section carer-section" aria-roledescription="carousel" aria-label="Available caregivers" {...auto}>
      <div className="carer-head">
        <h3 className="disp lp-h" style={{ margin: 0 }}>Meet a caregiver</h3>
        <div className="carer-nav">
          <button type="button" className="carer-btn" onClick={() => step(-1)} disabled={edge.start} aria-label="Previous caregivers">‹</button>
          <button type="button" className="carer-btn" onClick={() => step(1)} disabled={edge.end} aria-label="Next caregivers">›</button>
        </div>
      </div>
      <div className="carer-kinds" role="group" aria-label="Show caregivers or maids">
        {[['all', 'All'], ['caregiver', 'Caregivers'], ['maid', 'Maids']].map(([k, label]) => (
          <button key={k} type="button" className={`carer-kind${kind === k ? ' on' : ''}`} aria-pressed={kind === k} onClick={() => setKind(k)}>
            {label} <span className="n">{filterByKind(list, k).length}</span>
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="carer-empty">No {kind === 'caregiver' ? 'caregivers' : 'maids'} with a complete profile yet. New profiles appear here as soon as they are ready.</p>
      ) : null}
      <div
        className={`carer-track${dragging ? ' dragging' : ''}`}
        ref={track}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onScroll={measure}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
          if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
        }}
      >
        {shown.map((carer) => {
          const line = highlight(carer);
          const ribbon = ribbonOf(carer);
          const skills = topSkills(carer);
          return (
            <Link key={carer.id} href={`/caregivers/${carer.id}`} className="card carer-slide" aria-roledescription="slide" draggable={false}>
              {ribbon.text ? <span className={`ribbon ${ribbon.tone}`}>{ribbon.text}</span> : null}
              <div className={`avatar ${carer.profile_photo_url ? '' : 'ph'}`} style={{ width: 96, height: 96, flex: 'none' }}>
                {carer.profile_photo_url ? <img src={carer.profile_photo_url} alt={carer.full_name} loading="lazy" draggable={false} /> : <span>No photo</span>}
              </div>
              <div className="tags" style={{ marginTop: 10 }}>
                {carer.preferred_locations?.[0] ? <span className="tag">{carer.preferred_locations[0]}</span> : null}
                {isAgencyListing(carer) ? <span className="stat agency">{AGENCY_LABEL}</span> : null}
              </div>
              <h4 style={{ margin: '8px 0 4px' }}>{carer.full_name}</h4>
              {carer.hourly_rate_min ? (
                <div className="rate">RM{carer.hourly_rate_min}{carer.hourly_rate_max ? `–${carer.hourly_rate_max}` : ''} <small>/ hour</small>{carer.rate_is_default ? <small> · standard rate</small> : null}</div>
              ) : null}
              {line ? <div style={{ fontSize: 13, color: 'var(--muted)' }}>{line}</div> : null}
              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{carerFactsLine(carer)}</div>
              {skills.length ? <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 6, lineHeight: 1.5 }}>{skills.join(' · ')}</div> : null}
              <span className="btn primary" style={{ marginTop: 'auto', paddingTop: 0, display: 'inline-flex' }}>View profile &amp; contact →</span>
            </Link>
          );
        })}
      </div>
      <p style={{ margin: '12px 0 0' }}><Link href="/caregivers" style={{ fontWeight: 600 }}>Browse all caregivers →</Link></p>
    </section>
  );
}
