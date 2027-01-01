'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import LocationPicker from './LocationPicker';
import { supabase } from '@/lib/supabase';

const EMPTY = {
  title: '', description: '', care_needs: '', hours_per_week: '', location: '',
  budget_min: '', budget_max: '', start_date: '', contact_name: '', contact_email: '', contact_phone: '',
  status: 'open',
};

// Shared create/edit form for public.job_listings (listing_kind='homecare') — used by
// /employer/jobs/new and /employer/jobs/[id]/edit. Pass `job` (existing row) to edit,
// omit to create.
export default function JobForm({ userId, job = null }) {
  const router = useRouter();
  const [form, setForm] = useState(() => job ? {
    title: job.title || '', description: job.description || '',
    care_needs: Array.isArray(job.care_needs?.tags) ? job.care_needs.tags.join(', ') : '',
    hours_per_week: job.hours_per_week ?? '', location: job.location || '',
    budget_min: job.budget_min ?? '', budget_max: job.budget_max ?? '', start_date: job.start_date || '',
    contact_name: job.contact_name || '', contact_email: job.contact_email || '', contact_phone: job.contact_phone || '',
    status: job.status || 'open',
  } : EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      listing_kind: 'homecare',
      family_id: userId,
      title: form.title,
      description: form.description,
      care_needs: { tags: form.care_needs.split(',').map((t) => t.trim()).filter(Boolean) },
      hours_per_week: form.hours_per_week === '' ? null : Number(form.hours_per_week),
      location: form.location,
      budget_min: form.budget_min === '' ? null : Number(form.budget_min),
      budget_max: form.budget_max === '' ? null : Number(form.budget_max),
      start_date: form.start_date || null,
      contact_name: form.contact_name,
      contact_email: form.contact_email,
      contact_phone: form.contact_phone || null,
      status: form.status,
    };
    const result = job
      ? await supabase.schema('public').from('job_listings').update(payload).eq('id', job.id).select().single()
      : await supabase.schema('public').from('job_listings').insert(payload).select().single();
    setSaving(false);
    if (result.error) { setError(result.error.message); return; }
    router.push('/employer/dashboard');
  }

  return (
    <form className="panel" onSubmit={onSubmit}>
      <h3>{job ? 'Edit job posting' : 'Post a job'}</h3>
      <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 0 }}>
        Carers browsing the site see the town, care needs, hours, budget and start date. Your title, description and
        contact details are not shown publicly. Do not put names, phone numbers or an address in the care needs.
      </p>
      <div className="dashgrid">
        <label className="cf-field"><span>Job title</span><input type="text" required value={form.title} onChange={set('title')} placeholder="e.g. Live-in caregiver needed in Petaling Jaya" /></label>
        <div className="cf-field">
          <span>Location (town/city)</span>
          <LocationPicker value={form.location} onChange={(loc) => setForm((f) => ({ ...f, location: loc }))} multiple={false} />
        </div>
        <label className="cf-field"><span>Hours per week</span><input type="number" min="0" value={form.hours_per_week} onChange={set('hours_per_week')} /></label>
        <label className="cf-field"><span>Start date</span><input type="date" value={form.start_date} onChange={set('start_date')} /></label>
        <label className="cf-field"><span>Budget — min (RM/hour)</span><input type="number" min="0" value={form.budget_min} onChange={set('budget_min')} /></label>
        <label className="cf-field"><span>Budget — max (RM/hour)</span><input type="number" min="0" value={form.budget_max} onChange={set('budget_max')} /></label>
      </div>

      <label className="cf-field" style={{ marginTop: 14 }}>
        <span>Care needs (comma-separated)</span>
        <input type="text" value={form.care_needs} onChange={set('care_needs')} placeholder="e.g. mobility support, medication reminders, companionship" />
      </label>

      <label className="cf-field" style={{ marginTop: 14 }}>
        <span>Description</span>
        <textarea rows={5} required value={form.description} onChange={set('description')} placeholder="Describe the role, schedule and any specific care needs." />
      </label>

      <h3 style={{ marginTop: 22 }}>Contact details (not shown publicly — used to notify you of applicants)</h3>
      <div className="dashgrid">
        <label className="cf-field"><span>Contact name</span><input type="text" required value={form.contact_name} onChange={set('contact_name')} /></label>
        <label className="cf-field"><span>Contact email</span><input type="email" required value={form.contact_email} onChange={set('contact_email')} /></label>
        <label className="cf-field"><span>Contact phone (optional)</span><input type="text" value={form.contact_phone} onChange={set('contact_phone')} /></label>
        <label className="cf-field">
          <span>Status</span>
          <select value={form.status} onChange={set('status')}>
            <option value="open">Open</option>
            <option value="filled">Filled</option>
            <option value="closed">Closed</option>
          </select>
        </label>
      </div>

      {error && <p className="cf-error" style={{ marginTop: 10 }}>{error}</p>}
      <button type="submit" className="btn primary" style={{ marginTop: 16 }} disabled={saving}>
        {saving ? 'Saving…' : job ? 'Save changes' : 'Post job'}
      </button>
    </form>
  );
}
