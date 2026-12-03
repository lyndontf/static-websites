'use client';

import { useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useMemo, useState } from 'react';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { CMS_PAGE_COLUMNS, CmsPage } from '@/lib/supabase';
import { useLangToggle } from '@/lib/useSiteLang';
import CmsContentPage from '@/components/CmsContentPage';

// Private preview of an unpublished CMS page, drawn exactly as the live site would draw it (hero, body, English and
// Chinese), for staff to read before a page goes live.
//
// The public /preview/page reads with the anonymous key, and the database only lets that key see published pages, so a
// draft shows "Page not found" there. This page asks for an LCS staff login first and reads with that session instead:
// the database's own rule (cms_pages_read_auth: published, or the reader is active staff) decides what it may see. No
// secret lives in this code, the address carries only the page id, and without a staff login nothing is fetched at all.
// The session is kept in memory only (closing or reloading the tab signs out). The preview layout makes this page
// per-request and noindex.

function makeClient() {
  return createSupabaseClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'lcs-staff-preview' },
  });
}

function StaffPreview() {
  const id = useSearchParams().get('id');
  const client = useMemo(makeClient, []);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState<CmsPage | null>(null);
  const [lang, setLang] = useLangToggle();

  async function signIn(e: FormEvent) {
    e.preventDefault();
    if (!id) return;
    setBusy(true);
    setError(null);
    const { error: authError } = await client.auth.signInWithPassword({ email: email.trim(), password });
    setPassword('');
    if (authError) {
      setError('Sign-in failed. Use your LCS staff login.');
      setBusy(false);
      return;
    }
    const { data, error: readError } = await client.from('cms_pages').select(CMS_PAGE_COLUMNS).eq('id', id).limit(1).maybeSingle();
    if (readError || !data) {
      await client.auth.signOut();
      setError('Page not found, or this login cannot see unpublished pages.');
    } else {
      setPage(data as CmsPage);
    }
    setBusy(false);
  }

  async function signOut() {
    await client.auth.signOut();
    setPage(null);
  }

  if (!id) {
    return <p className="max-w-4xl mx-auto px-4 py-16 text-center text-gray-500 text-lg">No page id in the address.</p>;
  }

  if (!page) {
    return (
      <div className="max-w-md mx-auto px-4 py-16">
        <h1 className="text-2xl font-extrabold text-[#173039] mb-2">Private draft preview</h1>
        <p className="text-sm text-gray-600 mb-6">Sign in with your LCS staff login to read this unpublished page.</p>
        <form onSubmit={signIn} className="space-y-3">
          <input type="email" required autoComplete="username" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5" />
          <input type="password" required autoComplete="current-password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border border-gray-300 rounded-lg px-3 py-2.5" />
          <button type="submit" disabled={busy} className="w-full bg-[#2c88a2] text-white rounded-lg py-2.5 font-bold disabled:opacity-60">
            {busy ? 'Signing in…' : 'Sign in and show the draft'}
          </button>
        </form>
        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}
      </div>
    );
  }

  return (
    <>
      <div className="sticky top-0 z-50 bg-amber-500 text-white text-sm font-semibold shadow-md px-4 py-2 flex flex-wrap items-center justify-center gap-3">
        <span>PRIVATE DRAFT PREVIEW: this page is not published</span>
        <span className="bg-white/20 px-2 py-0.5 rounded text-xs uppercase">{page.status}</span>
        <span className="text-xs opacity-90">/{page.slug}</span>
        <button type="button" onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')} className="bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded text-xs">
          {lang === 'zh' ? 'Show English' : '显示中文'}
        </button>
        <button type="button" onClick={signOut} className="bg-white/20 hover:bg-white/30 px-2 py-0.5 rounded text-xs">Sign out</button>
      </div>
      <CmsContentPage page={page} />
    </>
  );
}

export default function StaffPreviewPage() {
  return (
    <Suspense fallback={<div className="min-h-[50vh]" />}>
      <StaffPreview />
    </Suspense>
  );
}
