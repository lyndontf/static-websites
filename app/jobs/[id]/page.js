import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../components/SiteHeader';
import Footer from '../../components/Footer';
import JobApplyForm from '../../components/JobApplyForm';
import JsonLd from '../../components/JsonLd';
import { supabase, JOB_PUBLIC_VIEW } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.caregiversmalaysia.com';

async function getJob(id) {
  const { data } = await supabase.schema('public').from(JOB_PUBLIC_VIEW).select('*').eq('id', id).eq('listing_kind', 'homecare').maybeSingle();
  return data;
}

export async function generateMetadata({ params }) {
  const j = await getJob(params.id);
  if (!j) return { title: 'Job not found' };
  const title = `${j.title}${j.location ? ` — ${j.location}` : ''}`;
  const description = `${j.title} in ${j.location || 'Malaysia'}. Posted on Caregivers Malaysia — apply directly.`;
  return { title, description, alternates: { canonical: `/jobs/${params.id}` } };
}

export default async function JobDetail({ params }) {
  const j = await getJob(params.id);
  if (!j) notFound();

  const pageUrl = `${SITE_URL}/jobs/${j.id}`;
  const jobSchema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: j.title,
    description: j.description || j.title,
    datePosted: j.created_at,
    employmentType: 'CONTRACTOR',
    hiringOrganization: { '@type': 'Organization', name: 'Caregivers Malaysia employer' },
    jobLocation: j.location ? { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: j.location, addressCountry: 'MY' } } : undefined,
    ...(j.budget_min ? {
      baseSalary: {
        '@type': 'MonetaryAmount', currency: 'MYR',
        value: { '@type': 'QuantitativeValue', minValue: j.budget_min, maxValue: j.budget_max || j.budget_min, unitText: 'HOUR' },
      },
    } : {}),
  };
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Browse Jobs', item: `${SITE_URL}/jobs` },
      { '@type': 'ListItem', position: 3, name: j.title, item: pageUrl },
    ],
  };

  const tags = Array.isArray(j.care_needs?.tags) ? j.care_needs.tags : [];

  return (
    <>
      <JsonLd data={[jobSchema, breadcrumbSchema]} />
      <SiteHeader />
      <div className="detail" style={{ maxWidth: 900, margin: '0 auto', padding: '26px 24px 60px' }}>
        <div className="crumb"><Link href="/">Home</Link> › <Link href="/jobs">Browse Jobs</Link> › {j.title}</div>

        <div className="tags">
          {j.location ? <span className="tag">{j.location}</span> : null}
          {j.hours_per_week ? <span className="tag">{j.hours_per_week} hrs/week</span> : null}
        </div>
        <h1 className="disp" style={{ fontFamily: 'var(--font-disp), serif', fontWeight: 600, fontSize: 32, margin: '8px 0' }}>{j.title}</h1>

        <div className="panel">
          {j.budget_min ? <div className="rate" style={{ fontSize: 20, marginBottom: 10 }}>RM{j.budget_min}{j.budget_max ? `–${j.budget_max}` : ''} <small>/ hour</small></div> : null}
          {j.start_date ? <p style={{ margin: '0 0 6px' }}>Start date: <strong>{j.start_date}</strong></p> : null}
          {tags.length ? (
            <div className="tags" style={{ margin: '8px 0' }}>
              {tags.map((t, i) => <span className="tag" key={i}>{t}</span>)}
            </div>
          ) : null}
          {j.description ? <p style={{ marginTop: 14, lineHeight: 1.7 }}>{j.description}</p> : null}
        </div>

        <div className="panel">
          <h3>Apply for this role</h3>
          <JobApplyForm jobId={j.id} />
        </div>

        <p style={{ color: 'var(--muted)', fontSize: 12, marginTop: 18 }}>
          This job is posted independently on Caregivers Malaysia by the employer — a family or care
          centre. We don&rsquo;t vet employers or job postings; always use your own judgement, meet in
          person, and agree terms directly before starting any work.
        </p>
      </div>
      <Footer />
    </>
  );
}
