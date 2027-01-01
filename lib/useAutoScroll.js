import { useEffect, useRef } from 'react';

// Slow, steady drift for a horizontal card row (the home-page caregiver carousels). It moves at SPEED px a second, rests for a
// moment at either end and turns round. It stops while the pointer is over the section or a card has keyboard focus, for a few
// seconds after a touch, while the tab is in the background, and never starts for people who ask their device for less motion.
// Returns props for the wrapping element. The row's own arrows, swipe, drag and keyboard arrows still work: if the row is
// moved by anything other than this, the drift carries on from where it was left.
const SPEED = 30;        // px per second: roughly one card every 11 seconds
const END_REST_MS = 1800; // rest at each end before turning round
const TOUCH_PAUSE_MS = 5000;

export default function useAutoScroll(track, deps = []) {
  const hold = useRef({ hover: false, focus: false, until: 0 });

  useEffect(() => {
    const el = track.current;
    if (!el) return undefined;
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return undefined;

    // scroll-snap would pull the row back after every small step
    el.style.scrollSnapType = 'none';
    el.dataset.auto = '1'; // the drag code keeps snapping off while this is set
    let raf = 0, last = 0, pos = el.scrollLeft, written = el.scrollLeft, dir = 1, restUntil = 0;

    const tick = (t) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min((t - last) / 1000, 0.25) : 0;
      last = t;
      const h = hold.current;
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 4) return;
      // moved by something else (arrows, swipe, drag, keys): pick up from there
      if (Math.abs(el.scrollLeft - written) > 3) { pos = el.scrollLeft; written = el.scrollLeft; }
      if (h.hover || h.focus || Date.now() < h.until || document.hidden) return;
      if (t < restUntil) return;
      pos += dir * SPEED * dt;
      if (pos >= max) { pos = max; dir = -1; restUntil = t + END_REST_MS; }
      else if (pos <= 0) { pos = 0; dir = 1; restUntil = t + END_REST_MS; }
      el.scrollLeft = pos;
      written = el.scrollLeft;
    };
    raf = requestAnimationFrame(tick);
    const stopIfReduced = (e) => { if (e.matches) cancelAnimationFrame(raf); };
    reduce.addEventListener?.('change', stopIfReduced);
    return () => {
      cancelAnimationFrame(raf);
      reduce.removeEventListener?.('change', stopIfReduced);
      el.style.scrollSnapType = '';
      delete el.dataset.auto;
    };
    // eslint-disable-next-line
  }, deps);

  return {
    onMouseEnter: () => { hold.current.hover = true; },
    onMouseLeave: () => { hold.current.hover = false; },
    onFocus: () => { hold.current.focus = true; },
    onBlur: () => { hold.current.focus = false; },
    onTouchStart: () => { hold.current.until = Date.now() + TOUCH_PAUSE_MS; },
  };
}
