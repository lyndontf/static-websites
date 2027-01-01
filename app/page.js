import Link from 'next/link';
import SiteHeader from './components/SiteHeader';
import Footer from './components/Footer';
import JsonLd from './components/JsonLd';
import FeaturedCaregiver from './components/FeaturedCaregiver';
import { SkillsSection, WhyAndSafety } from './components/HomeExtras';
import AgencyContact from './components/AgencyContact';
import { agencyWhatsAppUrl, AGENCY_PHONE_DISPLAY } from '@/lib/agency';
import CentreSpotlight from './components/CentreSpotlight';
import { supabase, CARER_PUBLIC_VIEW, JOB_PUBLIC_VIEW } from '@/lib/supabase';
import { buildCarouselPool, isCompleteProfile } from '@/lib/carerPool.mjs';

export const dynamic = 'force-dynamic';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.caregiversmalaysia.com';

export const metadata = {
  title: { absolute: 'Caregivers Malaysia — Find Caregivers & Maids in Malaysia' },
  description:
    'Find caregivers and maids across Malaysia: independent, self-employed caregivers, and maids available through Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681). Search by location, rate and availability, and get in touch directly.',
  alternates: { canonical: '/' },
};

// Only complete profiles are counted, listed or featured (Lyndon, 3 Nov 2026); see lib/carerPool.mjs.
async function getCompleteProfiles() {
  const { data } = await supabase.schema('public').from(CARER_PUBLIC_VIEW).select('*').order('created_at', { ascending: false });
  return (data || []).filter(isCompleteProfile);
}

async function getOpenJobs() {
  const { count } = await supabase.schema('public').from(JOB_PUBLIC_VIEW).select('id', { count: 'exact', head: true }).eq('listing_kind', 'homecare').eq('status', 'open');
  return count || 0;
}

// How many published profiles say they have done each kind of work (the public view's skills list). Top 14.
function getSkillCounts(rows) {
  const counts = new Map();
  for (const r of rows) {
    for (const s of (Array.isArray(r.skills) ? r.skills : [])) {
      if (s && s.area && s.experienced) counts.set(s.area, (counts.get(s.area) || 0) + 1);
    }
  }
  const skills = [...counts.entries()].map(([area, n]) => ({ area, n })).sort((a, b) => b.n - a.n || a.area.localeCompare(b.area)).slice(0, 14);
  return { skills, total: rows.length };
}

// Up to 12 complete caregivers and 12 complete maids, newest first; the carousel's toggle picks between them.
function getFeaturedCaregiverPool(rows) {
  return buildCarouselPool(rows, 12);
}

// Cross-site centre spotlight for the "Looking for a residential care centre
// instead?" section — reads the same neutral dir_facilities_public view
// nhmy-directory itself reads anonymously (same shared Supabase project, public
// schema, anon SELECT granted). Always a Genesis Life Care centre (never a
// competitor's), nearest to the visitor when geolocation is available. Scoped
// to brand='Genesis Life Care' rather than licence_status: 4 of the 5 Genesis
// rows are 'operator'-sourced (added directly by Genesis, not JKM-scraped) with
// licence_status NULL, so filtering on licence_status would have silently
// dropped 4/5 real Genesis centres and let a competitor's centre appear instead.
async function getFeaturedCentrePool() {
  const { data } = await supabase
    .schema('public')
    .from('dir_facilities_public')
    .select('*')
    .eq('brand', 'Genesis Life Care')
    .not('image_url', 'is', null)
    .order('name', { ascending: true });
  return data || [];
}

export default async function Home() {
  const [completeRows, openJobs, centrePool] = await Promise.all([getCompleteProfiles(), getOpenJobs(), getFeaturedCentrePool()]);
  const published = completeRows.length;
  const carerPool = getFeaturedCaregiverPool(completeRows);
  const skillInfo = getSkillCounts(completeRows);

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Caregivers Malaysia',
    url: SITE_URL,
    description: 'Independent, self-employed caregivers and maids available through Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681), across Malaysia.',
  };
  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Caregivers Malaysia',
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${SITE_URL}/caregivers?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <JsonLd data={[orgSchema, websiteSchema]} />
      <SiteHeader />

      <section className="lp-hero">
        <div className="lp-blob lp-blob--a" aria-hidden="true" />
        <div className="lp-blob lp-blob--b" aria-hidden="true" />
        <div className="wrap">
          <p className="lp-eyebrow">Find care. Find work.</p>
          <h2 className="disp lp-title">Find caregivers and maids</h2>
          <p className="lp-sub">
            Browse self-employed caregivers by location, rate and availability, and reach out directly.
            Maids are available through Agensi Pekerjaan Genesis Life Care (JTKSM Licence B No. 1681).
          </p>
          <div className="lp-cta">
            <Link href="/caregivers" className="btn primary">Browse caregivers →</Link>
            <Link href="/signup" className="btn ghost">I&rsquo;m a caregiver — create a profile</Link>
          </div>
          <p className="lp-wa">Looking for a maid or helper? <a href={agencyWhatsAppUrl('Hello, I found Caregivers Malaysia and would like to ask about a helper.')} target="_blank" rel="noopener noreferrer">WhatsApp Agensi on {AGENCY_PHONE_DISPLAY}</a></p>
          <div className="lp-stats">
            <div><b>{published}</b><span>Profiles listed</span></div>
            <div><b>16</b><span>States covered</span></div>
            <div><b>Free</b><span>To create a profile</span></div>
          </div>
        </div>
      </section>

      <section className="wrap lp-section">
        <h3 className="disp lp-h">How it works</h3>
        <div className="steps">
          <div className="step"><span className="num">1</span><h4>Search your area</h4><p>Filter by location, hourly rate and availability to find caregivers near you.</p></div>
          <div className="step"><span className="num">2</span><h4>Review a profile</h4><p>See experience, qualifications and work history.</p></div>
          <div className="step"><span className="num">3</span><h4>Contact directly</h4><p>Message the caregiver directly to discuss your needs, schedule and rate.</p></div>
        </div>
      </section>

      <FeaturedCaregiver pool={carerPool} />

      <SkillsSection skills={skillInfo.skills} total={skillInfo.total} />

      <section className="wrap lp-section">
        <div className="sistercard">
          <div>
            <h3 className="disp lp-h" style={{ margin: '0 0 8px' }}>Hiring? Post a job instead of browsing.</h3>
            <p style={{ margin: 0, color: 'var(--teal-deep)', fontSize: 15 }}>
              Describe the role and let caregivers come to you.{openJobs > 0 ? ` ${openJobs} open job${openJobs === 1 ? '' : 's'} currently posted by families and care centres across Malaysia.` : ''}
            </p>
          </div>
          <Link href="/employer/signup" className="btn primary" style={{ flex: 'none' }}>Post a job →</Link>
        </div>
      </section>

      <WhyAndSafety total={skillInfo.total} />

      <section className="wrap lp-section">
        <div className="sistercard sistercard-centre">
          <div>
            <h3 className="disp lp-h" style={{ margin: '0 0 8px' }}>Looking for a residential care centre instead?</h3>
            <p style={{ margin: 0, color: 'var(--teal-deep)', fontSize: 15 }}>
              Not every family wants in-home care. Our sister directory, Nursing Homes Malaysia, lists
              over 1,000 licensed care centres across the country.
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {centrePool.length ? <CentreSpotlight pool={centrePool} /> : null}
            <a href="https://nursinghomesmalaysia.com" target="_blank" rel="noopener noreferrer" className="btn primary" style={{ flex: 'none' }}>
              Browse care centres →
            </a>
          </div>
        </div>
      </section>

      <section className="wrap lp-trust">
        <h3 className="disp lp-h">Backed by Agensi Pekerjaan GLC</h3>
        <p style={{ color: 'var(--teal-deep)', fontSize: 15, lineHeight: 1.7, maxWidth: 760 }}>
          Caregivers Malaysia is operated by Agensi Pekerjaan GLC — caregivers list themselves and set
          their own rates and availability. Maid profiles are placement candidates of Agensi Pekerjaan
          Genesis Life Care (JTKSM Licence B No. 1681). Caregivers Malaysia does not check identity, medical status, training or references, so always meet in person, ask for
          references, and use your own judgement before engaging anyone. <Link href="/about" style={{ color: 'var(--amber)', fontWeight: 700 }}>Learn more</Link>.
        </p>
      </section>

      <Footer />
    </>
  );
}
