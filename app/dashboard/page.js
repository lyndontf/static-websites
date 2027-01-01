'use client';
import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '../components/SiteHeader';
import Footer from '../components/Footer';
import LocationPicker from '../components/LocationPicker';
import { UploadCloud, FileDoc, CheckCircle } from '../components/icons';
import { supabase } from '@/lib/supabase';

// Caregiver profile data lives in public.candidates (see lib/supabase.js) — the
// shared `supabase` client defaults to the `marketplace` schema for the rest of
// the site, so every call here must explicitly target `public`. `candidates` is
// the shared marketplace/biodata pool GLC Hire's site also writes into (split
// out of public.users on 2026-07-06); every caregivermalaysia row only ever
// gets created by admin approval of a pending application, never by the client.
const db = () => supabase.schema('public');

const EMPTY_PROFILE = {
  full_name: '', bio: '', years_experience: '',
  hourly_rate_min: '', hourly_rate_max: '', monthly_rate_min: '', monthly_rate_max: '',
  role_preference: '', preferred_locations: [], radius_km: '', is_visible: false,
  nationality: '', gender: '', date_of_birth: '', marital_status: '', education_background: '',
  religion: '', diet: '', height_cm: '', weight_kg: '', siblings_count: '', sibling_position: '',
};

const FB_GROUP_URL = 'https://www.facebook.com/groups/1664334151463769';

const GENDER_OPTIONS = ['Male', 'Female', 'Other'];
const EDUCATION_OPTIONS = [
  'Primary school', 'Secondary school (SPM/O-Level)', 'Certificate / vocational',
  'Diploma', "Bachelor's degree", 'Postgraduate', 'Other',
];
const LANGUAGE_OPTIONS = [
  'Bahasa Malaysia', 'English', 'Mandarin', 'Cantonese', 'Tamil',
  'Bahasa Indonesia', 'Filipino / Tagalog', 'Myanmar (Burmese)', 'Nepali',
];
// UI labels stay 'Short-term'/'Long-term'/'Either' — mapped to the DB's
// snake_case candidates.role_preference values at the save/load boundary.
const ROLE_PREFERENCE_OPTIONS = [
  ['Short-term', 'Short-term (relief / temporary)'],
  ['Long-term', 'Long-term (ongoing / live-in)'],
  ['Either', 'Either — open to both'],
];
const ROLE_PREFERENCE_TO_DB = { 'Short-term': 'short_term', 'Long-term': 'long_term', 'Either': 'either' };
const ROLE_PREFERENCE_FROM_DB = { short_term: 'Short-term', long_term: 'Long-term', either: 'Either' };
const WEEKDAYS = [['mon', 'Mon'], ['tue', 'Tue'], ['wed', 'Wed'], ['thu', 'Thu'], ['fri', 'Fri'], ['sat', 'Sat'], ['sun', 'Sun']];

export default function Dashboard() {
  const router = useRouter();
  const [userId, setUserId] = useState(null);
  const [profile, setProfile] = useState(null); // null = not loaded yet, {} = no approved application yet
  const [form, setForm] = useState(EMPTY_PROFILE);
  const [availabilityNote, setAvailabilityNote] = useState('');
  const [availabilityDays, setAvailabilityDays] = useState({});
  const [maritalOptions, setMaritalOptions] = useState([]);
  const [maritalStatus, setMaritalStatus] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');
  const [photoUploading, setPhotoUploading] = useState(false);
  const [idUploading, setIdUploading] = useState(false);
  const [photoDragOver, setPhotoDragOver] = useState(false);
  const [idDragOver, setIdDragOver] = useState(false);
  const [quals, setQuals] = useState([]);
  const [work, setWork] = useState([]);
  const [codeCopied, setCodeCopied] = useState(false);
  const [languages, setLanguages] = useState([]);
  const [otherLanguages, setOtherLanguages] = useState('');

  function toggleLanguage(lang) {
    setLanguages((ls) => (ls.includes(lang) ? ls.filter((l) => l !== lang) : [...ls, lang]));
  }
  function toggleDay(day) {
    setAvailabilityDays((d) => ({ ...d, [day]: !d[day] }));
  }

  async function copyCode() {
    if (!profile?.signup_code) return;
    try {
      await navigator.clipboard.writeText(profile.signup_code);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — the code is still shown on screen to copy manually.
    }
  }

  async function joinFacebookGroup() {
    await copyCode();
    window.open(FB_GROUP_URL, '_blank', 'noopener,noreferrer');
  }

  const loadEverything = useCallback(async (uid) => {
    const [{ data: p }, { data: ms }] = await Promise.all([
      db().from('candidates').select('*').eq('linked_user_id', uid).eq('application_type', 'marketplace').maybeSingle(),
      db().from('marital_status').select('id, display_text'),
    ]);
    setMaritalOptions(ms || []);
    if (p) {
      setProfile(p);
      const seededLocations = Array.isArray(p.preferred_locations) ? p.preferred_locations : [];
      setForm({
        full_name: p.name || '', bio: p.bio || '', years_experience: p.years_experience ?? '',
        hourly_rate_min: p.hourly_rate_min_myr ?? '', hourly_rate_max: p.hourly_rate_max_myr ?? '',
        monthly_rate_min: p.monthly_salary_min_myr ?? '', monthly_rate_max: p.monthly_salary_max_myr ?? '',
        role_preference: ROLE_PREFERENCE_FROM_DB[p.role_preference] || '', preferred_locations: seededLocations,
        radius_km: p.radius_km ?? '', is_visible: !!p.is_published,
        nationality: p.nationality_text || '', gender: p.gender_text || '', date_of_birth: p.dob || '',
        education_background: p.education_level || '',
        religion: p.religion || '', diet: p.diet || '',
        height_cm: p.height_cm ?? '', weight_kg: p.weight_kg ?? '',
        siblings_count: p.siblings_count ?? '', sibling_position: p.sibling_position ?? '',
      });
      setMaritalStatus((ms || []).find((m) => m.id === p.marital_status_id)?.display_text || '');
      setAvailabilityNote(p.availability_note || '');
      setAvailabilityDays(p.availability && typeof p.availability === 'object' ? p.availability : {});
      const savedLanguages = Array.isArray(p.languages)
        ? p.languages.map((l) => (typeof l === 'string' ? l : l?.name)).filter(Boolean)
        : [];
      setLanguages(savedLanguages.filter((l) => LANGUAGE_OPTIONS.includes(l)));
      setOtherLanguages(savedLanguages.filter((l) => !LANGUAGE_OPTIONS.includes(l)).join(', '));
      setQuals(Array.isArray(p.qualifications) ? p.qualifications : []);
      setWork(Array.isArray(p.previous_employers) ? p.previous_employers : []);
    } else {
      setProfile({});
    }
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) { router.push('/login'); return; }
      setUserId(data.session.user.id);
      loadEverything(data.session.user.id);
    });
  }, [router, loadEverything]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // Fields the native `required` attribute can't cover (arrays, an either/or rate
  // pair, and uploads that live on `profile` rather than `form`). A profile only
  // qualifies for auto-verification once every one of these is satisfied too.
  function getMissingRequirements(allLanguages) {
    const missing = [];
    if (!form.preferred_locations.length) missing.push('at least one preferred work location');
    if (!allLanguages.length) missing.push('at least one language spoken');
    const hasHourly = form.hourly_rate_min !== '' && form.hourly_rate_max !== '';
    const hasMonthly = form.monthly_rate_min !== '' && form.monthly_rate_max !== '';
    if (!hasHourly && !hasMonthly) missing.push('an hourly or monthly rate range');
    if (!profile?.profile_pic_url) missing.push('a profile photo');
    if (!profile?.id_document_uploaded) missing.push('an ID document');
    return missing;
  }

  async function saveProfile(e) {
    e.preventDefault();
    if (!profile?.id) return;
    const allLanguages = [
      ...languages,
      ...otherLanguages.split(',').map((l) => l.trim()).filter(Boolean),
    ];
    const missing = getMissingRequirements(allLanguages);
    if (missing.length) {
      setSaveMsg(`Please complete your profile before saving — still missing: ${missing.join(', ')}.`);
      return;
    }
    setSaving(true);
    setSaveMsg('');
    const maritalStatusId = maritalOptions.find((m) => m.display_text === maritalStatus)?.id || null;
    const payload = {
      name: form.full_name,
      bio: form.bio,
      years_experience: form.years_experience === '' ? null : Number(form.years_experience),
      hourly_rate_min_myr: form.hourly_rate_min === '' ? null : Number(form.hourly_rate_min),
      hourly_rate_max_myr: form.hourly_rate_max === '' ? null : Number(form.hourly_rate_max),
      monthly_salary_min_myr: form.monthly_rate_min === '' ? null : Number(form.monthly_rate_min),
      monthly_salary_max_myr: form.monthly_rate_max === '' ? null : Number(form.monthly_rate_max),
      role_preference: ROLE_PREFERENCE_TO_DB[form.role_preference] || null,
      preferred_locations: form.preferred_locations.length ? form.preferred_locations : null,
      radius_km: form.radius_km === '' ? null : Number(form.radius_km),
      is_published: profile?.status !== 'pending review' ? form.is_visible : false,
      availability: availabilityDays,
      availability_note: availabilityNote || null,
      nationality_text: form.nationality || null,
      gender_text: form.gender || null,
      dob: form.date_of_birth || null,
      marital_status_id: maritalStatusId,
      // marital_status_text is the free-text snapshot the public biodata pages
      // actually read (marital_status_id is only a normalized FK for admin use) —
      // keep both in sync on every save.
      marital_status_text: maritalStatus || null,
      education_level: form.education_background || null,
      religion: form.religion || null,
      diet: form.diet || null,
      height_cm: form.height_cm === '' ? null : Number(form.height_cm),
      weight_kg: form.weight_kg === '' ? null : Number(form.weight_kg),
      siblings_count: form.siblings_count === '' ? null : Number(form.siblings_count),
      sibling_position: form.sibling_position === '' ? null : Number(form.sibling_position),
      languages: allLanguages.length ? allLanguages.map((name) => ({ name, level: '' })) : null,
    };
    // Every required field + upload passed getMissingRequirements() above, so this
    // save represents a fully completed profile — auto-verify it rather than
    // waiting on a manual step. Never overwrite an existing verified_at.
    if (!profile?.verified_at) {
      payload.verified_at = new Date().toISOString();
    }
    const result = await db().from('candidates').update(payload).eq('id', profile.id).select().single();
    setSaving(false);
    if (result.error) { setSaveMsg('Error: ' + result.error.message); return; }
    setProfile(result.data);
    setSaveMsg('Saved.');
  }

  async function uploadPhoto(file) {
    if (!file || !userId || !profile?.id) return;
    setPhotoUploading(true);
    const path = `${userId}/${Date.now()}-${file.name}`;
    const { error: upErr } = await supabase.storage.from('caregiver-photos').upload(path, file, { upsert: true });
    if (upErr) { setSaveMsg('Photo upload error: ' + upErr.message); setPhotoUploading(false); return; }
    const { data: pub } = supabase.storage.from('caregiver-photos').getPublicUrl(path);
    const result = await db().from('candidates').update({ profile_pic_url: pub.publicUrl }).eq('id', profile.id).select().single();
    setPhotoUploading(false);
    if (result.error) { setSaveMsg('Error: ' + result.error.message); return; }
    setProfile(result.data);
  }
  function onPhotoInputChange(e) { uploadPhoto(e.target.files?.[0]); e.target.value = ''; }
  function onPhotoDrop(e) {
    e.preventDefault();
    setPhotoDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) uploadPhoto(file);
  }

  // ID documents go to the `caregiver-ids` bucket, which is RLS-scoped so each
  // caregiver can only read/write their own auth.uid() folder — not the shared
  // `client-files` bucket staff use for internal HR documents.
  async function uploadId(file) {
    if (!file || !userId || !profile?.id) return;
    setIdUploading(true);
    const path = `${userId}/${Date.now()}-${file.name}`;
    const { error: upErr } = await supabase.storage.from('caregiver-ids').upload(path, file, { upsert: true });
    if (upErr) { setSaveMsg('ID upload error: ' + upErr.message); setIdUploading(false); return; }
    const { data: pub } = supabase.storage.from('caregiver-ids').getPublicUrl(path);
    const result = await db().from('candidates')
      .update({ id_document_url: pub.publicUrl, id_document_uploaded: true })
      .eq('id', profile.id).select().single();
    setIdUploading(false);
    if (result.error) { setSaveMsg('Error: ' + result.error.message); return; }
    setProfile(result.data);
  }
  function onIdInputChange(e) { uploadId(e.target.files?.[0]); e.target.value = ''; }
  function onIdDrop(e) {
    e.preventDefault();
    setIdDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadId(file);
  }

  async function addQualification(e) {
    e.preventDefault();
    if (!profile?.id) return;
    const fd = new FormData(e.target);
    const entry = { qualification: fd.get('qualification'), issuing_body: fd.get('issuing_body') || null };
    const nextQuals = [entry, ...quals];
    const result = await db().from('candidates').update({ qualifications: nextQuals }).eq('id', profile.id).select().single();
    if (!result.error) { setQuals(nextQuals); setProfile(result.data); e.target.reset(); }
  }
  async function removeQualification(index) {
    if (!profile?.id) return;
    const nextQuals = quals.filter((_, i) => i !== index);
    const result = await db().from('candidates').update({ qualifications: nextQuals }).eq('id', profile.id).select().single();
    if (!result.error) { setQuals(nextQuals); setProfile(result.data); }
  }

  async function addWork(e) {
    e.preventDefault();
    if (!profile?.id) return;
    const fd = new FormData(e.target);
    const entry = {
      employer_name: fd.get('employer'), job_title: fd.get('role') || null,
      start_date: fd.get('start_date') || null, end_date: fd.get('end_date') || null,
    };
    const nextWork = [entry, ...work];
    const result = await db().from('candidates').update({ previous_employers: nextWork }).eq('id', profile.id).select().single();
    if (!result.error) { setWork(nextWork); setProfile(result.data); e.target.reset(); }
  }
  async function removeWork(index) {
    if (!profile?.id) return;
    const nextWork = work.filter((_, i) => i !== index);
    const result = await db().from('candidates').update({ previous_employers: nextWork }).eq('id', profile.id).select().single();
    if (!result.error) { setWork(nextWork); setProfile(result.data); }
  }

  async function logout() {
    await supabase.auth.signOut();
    router.push('/');
  }

  if (profile === null) {
    return (<><SiteHeader /><div className="doc"><p>Loading…</p></div><Footer /></>);
  }

  if (!profile?.id) {
    return (
      <>
        <SiteHeader />
        <div className="doc">
          <h1 className="disp">No profile yet</h1>
          <p className="lead">
            We couldn&rsquo;t find an approved caregiver profile for your account. If you recently
            applied, your application may still be under review — we&rsquo;ll email you once
            it&rsquo;s approved. Haven&rsquo;t applied yet? <Link href="/signup">Submit an application</Link>.
          </p>
          <button type="button" className="btn" style={{ marginTop: 8 }} onClick={logout}>Log out</button>
        </div>
        <Footer />
      </>
    );
  }

  const isVerified = !!profile?.verified_at;

  return (
    <>
      <SiteHeader />
      <div className="doc">
        <div className="crumb"><Link href="/">Home</Link> › Dashboard</div>
        <h1 className="disp">Your profile</h1>

        <div className="panel">
          <span className={`verify-badge ${isVerified ? 'yes' : 'no'}`}>
            {isVerified ? 'Profile complete ✓' : 'Profile incomplete'}
          </span>
          {!isVerified && (
            <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 10 }}>
              Your profile won&rsquo;t appear in public search until every required field below is
              filled in, including your photo and ID upload — it&rsquo;s marked complete the
              moment you save a complete profile.
            </p>
          )}
        </div>

        {profile?.signup_code && (
          <div className="panel">
            <h3>Join the Caregivers Malaysia community</h3>
            <p style={{ fontSize: 13, color: 'var(--muted)' }}>
              Request to join our Facebook Group to connect with other caregivers and hear about new
              roles. When Facebook asks its membership question, paste your code below — that&rsquo;s
              how we match your request to your profile.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '12px 0' }}>
              <code style={{
                fontSize: 20, fontWeight: 800, letterSpacing: '0.04em', color: 'var(--teal-deep)',
                background: 'var(--surface)', padding: '8px 14px', borderRadius: 8,
              }}>
                {profile.signup_code}
              </code>
              <button type="button" className="btn" onClick={copyCode}>
                {codeCopied ? 'Copied ✓' : 'Copy code'}
              </button>
            </div>
            <button type="button" className="btn primary" onClick={joinFacebookGroup}>
              Join our Facebook Group
            </button>
          </div>
        )}

        <div className="panel">
          <h3>Profile photo <span className="req">*</span></h3>
          <label
            className={`dropzone ${photoDragOver ? 'over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setPhotoDragOver(true); }}
            onDragLeave={() => setPhotoDragOver(false)}
            onDrop={onPhotoDrop}
          >
            {profile?.profile_pic_url ? (
              <div className="dropzone-preview"><img src={profile.profile_pic_url} alt="Your profile" /></div>
            ) : (
              <div className="dropzone-empty">
                <UploadCloud />
                <span>Click or drag a photo here</span>
                <span className="dropzone-hint">JPG or PNG</span>
              </div>
            )}
            {photoUploading && (
              <div className="dropzone-overlay"><span className="dropzone-spin" />Uploading…</div>
            )}
            <input type="file" accept="image/*" onChange={onPhotoInputChange} disabled={photoUploading} />
          </label>
          {profile?.profile_pic_url && !photoUploading && (
            <p style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center', marginTop: 8 }}>Click or drag a new photo to replace it</p>
          )}
        </div>

        <div className="panel">
          <h3>ID document (not shown publicly) <span className="req">*</span></h3>
          <label
            className={`dropzone ${idDragOver ? 'over' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setIdDragOver(true); }}
            onDragLeave={() => setIdDragOver(false)}
            onDrop={onIdDrop}
          >
            {profile?.id_document_uploaded ? (
              <div className="dropzone-doc"><CheckCircle /> ID uploaded — click or drag to replace</div>
            ) : (
              <div className="dropzone-empty">
                <FileDoc />
                <span>Click or drag your ID here</span>
                <span className="dropzone-hint">Image or PDF</span>
              </div>
            )}
            {idUploading && (
              <div className="dropzone-overlay"><span className="dropzone-spin" />Uploading…</div>
            )}
            <input type="file" accept="image/*,.pdf" onChange={onIdInputChange} disabled={idUploading} />
          </label>
        </div>

        <form className="panel" onSubmit={saveProfile}>
          <h3>Basic details</h3>
          <p style={{ fontSize: 12, color: 'var(--muted)', margin: '-4px 0 14px' }}>
            Fields marked <span className="req">*</span> are required — we can only publish a fully completed profile.
          </p>
          <div className="dashgrid">
            <label className="cf-field"><span>Full name <span className="req">*</span></span><input type="text" required value={form.full_name} onChange={set('full_name')} /></label>
            <label className="cf-field"><span>Years of experience <span className="req">*</span></span><input type="number" min="0" required value={form.years_experience} onChange={set('years_experience')} /></label>
            <label className="cf-field"><span>Hourly rate — min (RM)</span><input type="number" min="0" value={form.hourly_rate_min} onChange={set('hourly_rate_min')} /></label>
            <label className="cf-field"><span>Hourly rate — max (RM)</span><input type="number" min="0" value={form.hourly_rate_max} onChange={set('hourly_rate_max')} /></label>
            <label className="cf-field"><span>Monthly rate — min (RM)</span><input type="number" min="0" value={form.monthly_rate_min} onChange={set('monthly_rate_min')} placeholder="For live-in / long-term" /></label>
            <label className="cf-field"><span>Monthly rate — max (RM)</span><input type="number" min="0" value={form.monthly_rate_max} onChange={set('monthly_rate_max')} placeholder="For live-in / long-term" /></label>
            <label className="cf-field">
              <span>Role preference <span className="req">*</span></span>
              <select required value={form.role_preference} onChange={set('role_preference')}>
                <option value="">Select…</option>
                {ROLE_PREFERENCE_OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
            <label className="cf-field"><span>Willing to travel (km)</span><input type="number" min="0" value={form.radius_km} onChange={set('radius_km')} /></label>
            <label className="cf-field"><span>Nationality <span className="req">*</span></span><input type="text" required value={form.nationality} onChange={set('nationality')} placeholder="e.g. Malaysian" /></label>
            <label className="cf-field">
              <span>Gender <span className="req">*</span></span>
              <select required value={form.gender} onChange={set('gender')}>
                <option value="">Select…</option>
                {GENDER_OPTIONS.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </label>
            <label className="cf-field"><span>Date of birth <span className="req">*</span></span><input type="date" required value={form.date_of_birth} onChange={set('date_of_birth')} /></label>
            <label className="cf-field">
              <span>Marital status <span className="req">*</span></span>
              <select required value={maritalStatus} onChange={(e) => setMaritalStatus(e.target.value)}>
                <option value="">Select…</option>
                {maritalOptions.map((m) => <option key={m.id} value={m.display_text}>{m.display_text}</option>)}
              </select>
            </label>
            <label className="cf-field">
              <span>Education background <span className="req">*</span></span>
              <select required value={form.education_background} onChange={set('education_background')}>
                <option value="">Select…</option>
                {EDUCATION_OPTIONS.map((ed) => <option key={ed} value={ed}>{ed}</option>)}
              </select>
            </label>
            <label className="cf-field"><span>Religion</span><input type="text" value={form.religion} onChange={set('religion')} placeholder="e.g. Islam" /></label>
            <label className="cf-field"><span>Diet</span><input type="text" value={form.diet} onChange={set('diet')} placeholder="e.g. Vegetarian" /></label>
            <label className="cf-field"><span>Height (cm)</span><input type="number" min="0" value={form.height_cm} onChange={set('height_cm')} /></label>
            <label className="cf-field"><span>Weight (kg)</span><input type="number" min="0" value={form.weight_kg} onChange={set('weight_kg')} /></label>
            <label className="cf-field"><span>Siblings count</span><input type="number" min="0" value={form.siblings_count} onChange={set('siblings_count')} /></label>
            <label className="cf-field"><span>Sibling position</span><input type="number" min="1" value={form.sibling_position} onChange={set('sibling_position')} placeholder="e.g. 2 = second-born" /></label>
          </div>
          <div className="cf-field" style={{ marginTop: 14 }}>
            <span>Preferred work locations <span className="req">*</span></span>
            <LocationPicker
              value={form.preferred_locations}
              onChange={(locs) => setForm((f) => ({ ...f, preferred_locations: locs }))}
              multiple
            />
          </div>
          <label className="cf-field" style={{ marginTop: 14 }}>
            <span>Bio <span className="req">*</span></span>
            <textarea rows={5} required value={form.bio} onChange={set('bio')} placeholder="Tell prospective employers — families or care centres — about your experience and approach to care." />
          </label>
          <div className="cf-field" style={{ marginTop: 14 }}>
            <span>Availability</span>
            <div className="langgrid">
              {WEEKDAYS.map(([key, label]) => (
                <label className="langchip" key={key}>
                  <input type="checkbox" checked={!!availabilityDays[key]} onChange={() => toggleDay(key)} />
                  {label}
                </label>
              ))}
            </div>
            <textarea
              rows={2} style={{ marginTop: 8 }} value={availabilityNote}
              onChange={(e) => setAvailabilityNote(e.target.value)}
              placeholder="Optional notes — e.g. 8am–6pm, live-in also considered"
            />
          </div>
          <div className="cf-field" style={{ marginTop: 14 }}>
            <span>Languages spoken <span className="req">*</span></span>
            <div className="langgrid">
              {LANGUAGE_OPTIONS.map((lang) => (
                <label className="langchip" key={lang}>
                  <input type="checkbox" checked={languages.includes(lang)} onChange={() => toggleLanguage(lang)} />
                  {lang}
                </label>
              ))}
            </div>
            <input
              type="text" style={{ marginTop: 8 }} value={otherLanguages}
              onChange={(e) => setOtherLanguages(e.target.value)}
              placeholder="Other languages, comma-separated (optional)"
            />
          </div>

          <div className="pubtoggle" style={{ marginTop: 16 }}>
            <input type="checkbox" id="pub" checked={form.is_visible} onChange={(e) => setForm((f) => ({ ...f, is_visible: e.target.checked }))} />
            <label htmlFor="pub" style={{ fontSize: 14, fontWeight: 700 }}>
              Publish my profile {!isVerified && '(will only appear once complete)'}
            </label>
          </div>
          <p style={{ fontSize: 13, marginTop: 6, color: 'var(--muted)' }}>
            Once published, your age, marital status and languages may be shown on this directory and on other Genesis websites.
          </p>

          {saveMsg && <p style={{ fontSize: 13, marginTop: 10, color: saveMsg.startsWith('Error') ? '#9A4A4A' : '#3F6B3B' }}>{saveMsg}</p>}
          <button type="submit" className="btn primary" style={{ marginTop: 16 }} disabled={saving}>
            {saving ? 'Saving…' : 'Save profile'}
          </button>
        </form>

        <div className="panel">
          <h3>Qualifications</h3>
          {quals.map((q, i) => (
            <div className="listrow" key={`${q.qualification}-${i}`}>
              <span>{q.qualification}{q.issuing_body ? ` — ${q.issuing_body}` : ''}</span>
              <button type="button" className="btn" onClick={() => removeQualification(i)}>Remove</button>
            </div>
          ))}
          <form onSubmit={addQualification} style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            <input type="text" name="qualification" required placeholder="e.g. First Aid Certificate" style={{ flex: 1, minWidth: 160, height: 40, borderRadius: 8, border: '1px solid var(--rule)', padding: '0 12px' }} />
            <input type="text" name="issuing_body" placeholder="Issuing body (optional)" style={{ flex: 1, minWidth: 160, height: 40, borderRadius: 8, border: '1px solid var(--rule)', padding: '0 12px' }} />
            <button type="submit" className="btn">Add</button>
          </form>
        </div>

        <div className="panel">
          <h3>Work history</h3>
          {work.map((w, i) => (
            <div className="listrow" key={`${w.employer_name}-${i}`}>
              <span>{w.employer_name}{w.job_title ? ` — ${w.job_title}` : ''}</span>
              <button type="button" className="btn" onClick={() => removeWork(i)}>Remove</button>
            </div>
          ))}
          <form onSubmit={addWork} style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
            <input type="text" name="employer" required placeholder="Employer / family name" style={{ flex: 1, minWidth: 160, height: 40, borderRadius: 8, border: '1px solid var(--rule)', padding: '0 12px' }} />
            <input type="text" name="role" placeholder="Role (optional)" style={{ flex: 1, minWidth: 160, height: 40, borderRadius: 8, border: '1px solid var(--rule)', padding: '0 12px' }} />
            <label style={{ fontSize: 11, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
              Start
              <input type="date" name="start_date" style={{ height: 40, borderRadius: 8, border: '1px solid var(--rule)', padding: '0 10px' }} />
            </label>
            <label style={{ fontSize: 11, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
              End
              <input type="date" name="end_date" style={{ height: 40, borderRadius: 8, border: '1px solid var(--rule)', padding: '0 10px' }} />
            </label>
            <button type="submit" className="btn">Add</button>
          </form>
        </div>

        <button type="button" className="btn" style={{ marginTop: 8 }} onClick={logout}>Log out</button>
      </div>
      <Footer />
    </>
  );
}
