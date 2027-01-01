'use client';

// Bot protection for the public sign-up form (same behaviour as formGuard.tsx in lyndontf/static-websites).
// A form calls useFormGuard(), renders <div ref={guard.holder} /> and the hidden trap input (ref={guard.trap}) inside its <form>, calls guard.start()
// on the visitor's first touch (onFocus) and awaits guard.collect() on submit. The Cloudflare Turnstile script loads only at that first touch, and the
// widget is "interaction-only": invisible unless Cloudflare wants the visitor to do something. collect() returns null when no token could be obtained.

import { useCallback, useEffect, useRef } from 'react';
import { problemText } from './problemText';

// Public by design (it ships in the page); the secret key lives only in the Supabase function secrets.
export const TURNSTILE_SITE_KEY = '0x4AAAAAAF4LBPWEv3u0Mh5F';
export const FORM_FUNCTION = 'https://hztfeqfnvwzkaeiwldmd.supabase.co/functions/v1/submit-website-form';
const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
// The server treats a form submitted faster than 1.5 s as a bot and silently drops it; wait until the form has been open this long.
const MIN_OPEN_MS = 2000;
const TOKEN_WAIT_MS = 45000;

let scriptPromise = null;
function loadTurnstile() {
  if (typeof window === 'undefined') return Promise.reject(new Error('no window'));
  if (window.turnstile) return Promise.resolve();
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = SCRIPT_SRC;
      s.async = true;
      s.defer = true;
      s.onload = () => resolve();
      s.onerror = () => { scriptPromise = null; reject(new Error('turnstile script failed')); };
      document.head.appendChild(s);
    });
  }
  return scriptPromise;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export function useFormGuard() {
  const holder = useRef(null);
  const trap = useRef(null);
  const startedAt = useRef(0);
  const widgetId = useRef(null);
  const token = useRef('');
  const waiters = useRef([]);

  const dropWidget = useCallback(() => {
    if (widgetId.current !== null) {
      try { window.turnstile && window.turnstile.remove(widgetId.current); } catch { /* the element is already gone */ }
      widgetId.current = null;
    }
    token.current = '';
  }, []);

  const start = useCallback(() => {
    if (!startedAt.current) startedAt.current = Date.now();
    if (widgetId.current !== null) return;
    loadTurnstile()
      .then(() => {
        if (!holder.current || !window.turnstile || widgetId.current !== null) return;
        widgetId.current = window.turnstile.render(holder.current, {
          sitekey: TURNSTILE_SITE_KEY,
          appearance: 'interaction-only',
          callback: (t) => { token.current = t; waiters.current.splice(0).forEach((w) => w(t)); },
          'expired-callback': () => { token.current = ''; },
          'error-callback': () => { token.current = ''; },
        });
      })
      .catch(() => { /* collect() reports null and the form shows its normal error */ });
  }, []);

  /** Call after an attempt that used the token (a token works once). */
  const reset = useCallback(() => { dropWidget(); startedAt.current = 0; }, [dropWidget]);

  const collect = useCallback(async () => {
    start();
    const wait = MIN_OPEN_MS - (Date.now() - startedAt.current);
    if (wait > 0) await sleep(wait);
    let t = token.current;
    if (!t) {
      t = await new Promise((resolve) => {
        waiters.current.push(resolve);
        setTimeout(() => resolve(''), TOKEN_WAIT_MS);
      });
    }
    if (!t) return null;
    return { turnstile_token: t, elapsed_ms: Date.now() - startedAt.current, website: trap.current ? trap.current.value : '' };
  }, [start]);

  useEffect(() => () => dropWidget(), [dropWidget]);

  return { holder, trap, start, reset, collect };
}

async function post(body) {
  const res = await fetch(FORM_FUNCTION, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  let out = null;
  try { out = await res.json(); } catch { /* not JSON */ }
  return { status: res.status, out };
}

const SOMETHING_WRONG = 'Something went wrong. Please try again, or contact us from the Contact page.';

/**
 * The sign-up in two steps (the page can no longer write to the database or the storage bucket with the public key):
 *   1. "applicant_upload": bot check, then a signed upload address for the photo; the photo goes straight to storage;
 *   2. "biodata_application": the fields plus the photo's path.
 * Returns { success, message }.
 */
export async function submitSignup(fields, photo, guard) {
  if (!guard || !photo) return { success: false, message: SOMETHING_WRONG };
  try {
    const step1 = await post({ form_type: 'applicant_upload', ...guard, files: [{ purpose: 'photo', content_type: photo.type, size: photo.size }] });
    if (step1.status === 429) return { success: false, message: 'Too many attempts. Please try again in an hour.' };
    const up = step1.out && step1.out.ok === true && Array.isArray(step1.out.uploads) ? step1.out.uploads.find((u) => u.purpose === 'photo') : null;
    if (!up) return { success: false, message: (step1.status === 400 && problemText(step1.out)) || SOMETHING_WRONG };

    const fd = new FormData();
    fd.append('cacheControl', '3600');
    fd.append('', photo);
    const put = await fetch(up.url, { method: 'PUT', headers: { 'x-upsert': 'false' }, body: fd });
    if (!put.ok) return { success: false, message: 'Failed to upload your photo. Please try again.' };

    const step2 = await post({ form_type: 'biodata_application', elapsed_ms: guard.elapsed_ms, website: guard.website, ...fields, photo_path: up.path });
    if (step2.out && step2.out.ok === true) return { success: true };
    if (step2.status === 429) return { success: false, message: 'Too many attempts. Please try again in an hour.' };
    return { success: false, message: (step2.status === 400 && problemText(step2.out)) || SOMETHING_WRONG };
  } catch {
    return { success: false, message: SOMETHING_WRONG };
  }
}
