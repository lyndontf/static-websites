import { photo } from '@/lib/small-photo';
import GoogleG from '@/components/GoogleG';
import Link from 'next/link';
import { centres, getOtherCentres } from '@/data/centres';
import { zhCommon } from '@/data/zhCommon';
import AtAGlance from '@/components/sections/AtAGlance';
import FacilityGallery from '@/components/sections/FacilityGallery';
import Testimonials from '@/components/sections/Testimonials';
import LocationContact from '@/components/sections/LocationContact';
import OtherCentres from '@/components/sections/OtherCentres';
import HeroReview from '@/components/HeroReview';
import { ClearCosts, TeamFaces, UrgentBar } from '@/components/DecisionBlocks';
import Bilingual from '@/components/Bilingual';
import { GOOGLE_RATINGS } from '@/data/centres';

/* ─── Nearest centre data ──────────────────────────────────────────── */

const nearestCentre = {
  name: 'Petaling Jaya',
  fullName: 'Genesis Life Care Centre Petaling Jaya',
  slug: 'nursing-home-in-petaling-jaya',
  phone: '+6019 295 0457',
  phoneCTA: '+6019-295-0457',
  address: 'Lot 1, Petaling Utama Avenue, Jalan PJS 1/50, Taman Petaling Utama, 46150 Petaling Jaya, Selangor',
  rating: GOOGLE_RATINGS.pj.rating, reviews: GOOGLE_RATINGS.pj.reviews,
  beds: '50+',
  distance: 'PJS 1',
  distanceZh: 'PJS 1',
  img: '/images/pj-centre.jpg',
};

const centre = centres['petaling-jaya'];
const otherCentres = getOtherCentres(centre.name);

const services = [
  {
    title: 'Elderly Nursing Care',
    desc: 'Round-the-clock professional nursing with personalised care plans for every resident.',
    icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z',
    link: '/our-services',
  },
  {
    title: 'Dementia & Memory Care',
    desc: 'Psychologist-led dementia care with structured cognitive stimulation activities.',
    icon: 'M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z',
    link: '/dementia-care',
  },
  {
    title: 'Stroke Rehabilitation',
    desc: 'Comprehensive physio and occupational therapy to help stroke survivors regain independence.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
    link: '/stroke-rehabilitation-centre',
  },
  {
    title: 'Palliative Care',
    desc: 'Compassionate end-of-life care focused on comfort, dignity, and family support.',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
    link: '/palliative-care-malaysia',
  },
  {
    title: 'Post-Op Recovery',
    desc: 'Short-term rehabilitation after surgery — get back on your feet with expert care.',
    icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
    link: '/post-op-care-malaysia',
  },
  {
    title: 'Senior Daycare',
    desc: 'Daytime care programmes with social activities, meals, and supervision for seniors.',
    icon: 'M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z',
    link: '/senior-daycare',
  },
];

// Shared verbatim across every elderly-care-in-X page.
const servicesZh = [
  { title: '老年人护理', desc: '全天候专业护理，为每位居民提供个性化护理计划。' },
  { title: '失智症和记忆护理', desc: '由心理学家主导的失智症护理，包括结构化认知刺激活动。' },
  { title: '中风康复', desc: '综合物理治疗和职业治疗，帮助中风幸存者恢复独立能力。' },
  { title: '姑息治疗', desc: '同情心的生命终期护理，重点关注舒适、尊严和家庭支持。' },
  { title: '术后恢复', desc: '手术后的短期康复——在专家护理下重新站起来。' },
  { title: '老年人日间护理', desc: '白天护理计划，包括社交活动、膳食和对老年人的监督。' },
];

const faqs = [
  {
    q: 'Is there a nursing home near Damansara?',
    a: 'Yes — our flagship centre, Genesis Life Care Centre Petaling Jaya, welcomes families from Damansara Heights, Damansara Utama, and Damansara Jaya, with 24/7 nursing care, dementia programmes, and stroke rehabilitation.',
  },
  {
    q: 'How much does elderly care cost near Damansara?',
    a: 'Genesis Life Care offers affordable rates for professional elderly care. Costs vary based on care level and room type. Contact us for a personalised quotation — we are happy to discuss options that suit your family\'s budget.',
  },
  {
    q: 'What types of elderly care services are available near Damansara?',
    a: 'Our Petaling Jaya centre provides elderly nursing care, dementia and memory care, stroke rehabilitation, palliative care, post-operative recovery, and senior daycare programmes. Every centre has weekly doctor visits and 24/7 nursing.',
  },
  {
    q: 'Can I visit the nursing home near Damansara before deciding?',
    a: 'Absolutely. We encourage families to book a visit to our Petaling Jaya facility — our flagship centre, and the one we show new families first. You can see the living spaces, meet the care team, and ask any questions — with no obligations.',
  },
  {
    q: 'Where is Genesis Life Care for families from Damansara Heights?',
    a: 'At Lot 1, Petaling Utama Avenue, Jalan PJS 1/50, Taman Petaling Utama, Petaling Jaya. We welcome families from Damansara Heights, Damansara Utama and Damansara Jaya; call us to arrange a visit.',
  },
  {
    q: 'What makes Genesis Life Care different from other nursing homes near Damansara?',
    a: 'Our flagship centre, with weekly doctor visits, psychologist-led dementia programmes, and a dedicated physiotherapy team, holds a Google rating of ' + GOOGLE_RATINGS.pj.rating + ' from ' + GOOGLE_RATINGS.pj.reviews + ' reviews.',
  },
];

// Page-specific.
const faqsZh = [
  {
    q: '白沙罗附近有养老院吗？',
    a: '有。Genesis Life Care Petaling Jaya位于PJS 1，八打灵再也，欢迎来自Damansara Heights、Damansara Utama及Damansara Jaya的家庭。我们提供24/7护理、失智症计划和中风康复服务。',
  },
  {
    q: '白沙罗附近的老年人护理费用是多少？',
    a: 'Genesis Life Care提供经济实惠的专业老年人护理费率。费用因护理级别和房间类型而异。请与我们联系获取个性化报价——我们很乐意讨论适合您家庭预算的选项。',
  },
  {
    q: '白沙罗附近有哪些类型的老年人护理服务？',
    a: '我们的Petaling Jaya中心提供老年人护理、失智症和记忆护理、中风康复、姑息治疗、术后恢复和老年人日间护理计划。每间中心均有每周医生到访及24小时护理。',
  },
  {
    q: '在决定之前，我可以参观白沙罗附近的养老院吗？',
    a: '当然可以。我们鼓励家庭预订我们位于PJS 1的Petaling Jaya设施的参观。您可以看到生活空间、与护理团队见面并提出任何问题——无任何义务。',
  },
  {
    q: 'Damansara Heights的家庭可在哪里找到Genesis Life Care？',
    a: '我们的中心位于PJS 1，八打灵再也。欢迎来自Damansara Heights、Damansara Utama及Damansara Jaya的家庭，请致电预约参观。',
  },
  {
    q: 'Genesis Life Care与白沙罗附近的其他养老院有什么不同？',
    a: 'Genesis Life Care以每周医生到访、心理学家主导的失智症计划、专业物理治疗团队和实惠的收费而脱颖而出。我们的Google评分为' + GOOGLE_RATINGS.pj.rating + '，来自' + GOOGLE_RATINGS.pj.reviews + '条评价。',
  },
];

/* ─── JSON-LD Structured Data ───────────────────────────────────────── */
// A function, not a module-level const: the /zh route renders this same
// component with locale="zh", and the canonical `url` below must point at
// the URL actually being served, not always the English one.

function buildJsonLd(locale: 'en' | 'zh') {
  const urlPrefix = locale === 'zh' ? '/zh' : '';
  return {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'MedicalBusiness',
      name: 'Genesis Life Care Centre Petaling Jaya',
      description: 'Professional elderly care and nursing home near Damansara, Petaling Jaya.',
      url: `https://genesiscare.com.my${urlPrefix}/elderly-care-in-damansara`,
      telephone: '+60192950457',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Lot 1, Petaling Utama Avenue, Jalan PJS 1/50, Taman Petaling Utama',
        addressLocality: 'Petaling Jaya',
        addressRegion: 'Selangor',
        postalCode: '46150',
        addressCountry: 'MY',
      },
      areaServed: [
        { '@type': 'City', name: 'Damansara' },
        { '@type': 'City', name: 'Petaling Jaya' },
      ],
    },
  ],
  };
}

/* ─── Page Component ────────────────────────────────────────────────── */
// `locale` only affects the JSON-LD canonical URL above — the visible
// content still follows the site-wide language toggle (see Bilingual /
// useSiteLang), which the root layout forces to 'zh' for any /zh/* route.
// Lives outside src/app so both /elderly-care-in-damansara/page.tsx and
// /zh/elderly-care-in-damansara/page.tsx can import it — a Next.js route
// file (page.tsx) is only allowed to export the whitelisted route exports
// (default, metadata, revalidate, ...), so this can't live in either one.

export function ElderlyCareDamansaraContent({ locale = 'en' }: { locale?: 'en' | 'zh' } = {}) {
  const jsonLd = buildJsonLd(locale);
  return (
    <main className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <style dangerouslySetInnerHTML={{ __html: `
        .hero-dark h1, .hero-dark h2, .hero-dark p, .hero-dark span, .hero-dark div { color: inherit; }
        .hero-dark h1, .hero-dark h2, .hero-dark p, .hero-dark span, .hero-dark div,
        .hero-dark .text-4xl, .hero-dark .text-5xl, .hero-dark .sm\\:text-5xl,
        .hero-dark .text-3xl, .hero-dark .text-lg, .hero-dark .text-sm,
        .hero-dark .text-white { color: #ffffff !important; }
        .hero-dark .text-gray-900 { color: rgb(17 24 39) !important; }
        .hero-dark .bg-white .text-gray-500 { color: rgb(107 114 128) !important; }
        .hero-dark .text-gray-800 { color: rgb(31 41 55) !important; }
        .hero-dark .text-gold { color: #FAB515 !important; }
      ` }} />

      <UrgentBar path="/elderly-care-in-damansara" />

      {/* ── HERO ──────────────────────────────────────────────────────── */}
      <section className="hero-dark relative bg-[linear-gradient(120deg,#0e5a72_0%,#2c88a2_100%)] overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-3 mb-5">
                <span className="bg-gold text-gray-900 text-xs font-bold tracking-wide px-3 py-1 rounded-full uppercase">
                  <Bilingual en="Near Damansara" zh="白沙罗附近" />
                </span>
                <span className="bg-white/15 text-white text-xs font-semibold px-3 py-1 rounded-full" style={{ color: 'white' }}>
                  <GoogleG /><Bilingual en={<>Google rating {nearestCentre.rating} from {nearestCentre.reviews} reviews</>} zh={<>Google 评分 {nearestCentre.rating}（{nearestCentre.reviews} 条评价）</>} />
                </span>
              </div>

              <p className="text-white text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: 'white' }}>
                <Bilingual en="Elderly Care Near Damansara" zh="白沙罗附近的老年人护理" />
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.1] tracking-tight text-white mb-5" style={{ color: 'white' }}>
                <Bilingual en={<>Professional Elderly Care<br />Near Damansara</>} zh={<>专业老年人护理<br />白沙罗附近</>} />
              </h1>
              <HeroReview path="/elderly-care-in-damansara" />

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-gold text-gray-900 font-bold px-6 py-3.5 rounded-full hover:bg-yellow-400 transition-colors text-sm whitespace-nowrap"
                >
                  <Bilingual en="Book a Visit" zh={zhCommon.bookFreeTour} />
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <a
                  href={`tel:${nearestCentre.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-semibold px-6 py-3.5 rounded-full hover:bg-white/10 transition-colors text-sm whitespace-nowrap"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <Bilingual en="Call" zh={zhCommon.call} /> {nearestCentre.phoneCTA}
                </a>
              </div>
            </div>

            <div className="relative hidden lg:block">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/20">
                <img
                  {...photo(nearestCentre.img)}
                  alt="Genesis Life Care Centre Petaling Jaya — nearest elderly care to Damansara"
                  className="w-full h-[420px] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-white rounded-xl shadow-lg px-5 py-3 flex items-center gap-3">
                <div className="bg-primary/10 rounded-full p-2">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800"><Bilingual en={nearestCentre.distance} zh={nearestCentre.distanceZh} /></p>
                  <p className="text-xs text-gray-500"><Bilingual en="Petaling Jaya centre" zh="八打灵再也中心" /></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The banner text, moved under the banner so the price and review sit on the first screen */}
      <div className="max-w-3xl mx-auto px-4 pt-10">
        <p className="text-base text-gray-600 leading-relaxed">
          <Bilingual
                  en={<>Damansara Heights, Damansara Utama, and Damansara Jaya are home to some of the
                  Klang Valley&apos;s longest-settled professional families. Genesis Life Care Centre
                  Petaling Jaya, our flagship centre, offers 24/7 nursing, weekly doctor visits, dementia
                  care, and comprehensive rehabilitation.</>}
                  zh={<>白沙罗的家庭信赖Genesis Life Care提供优质的养老院服务。我们位于PJS 1（八打灵再也）的中心提供24/7护理、每周医生到访、失智症护理以及全面的康复服务。</>}
                />
        </p>
      </div>

      <AtAGlance highlights={centre.highlights} />

      <ClearCosts path="/elderly-care-in-damansara" withSteps />

      {/* ── ABOUT ELDERLY CARE IN DAMANSARA ─────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2"><Bilingual en="Elderly Care Near Damansara" zh="白沙罗附近的老年人护理" /></p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight mb-6">
              <Bilingual en="Quality Nursing Home Services for Damansara Families" zh="为白沙罗家庭提供优质养老院服务" />
            </h2>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                <Bilingual
                  en={<>&quot;Damansara&quot; covers several distinct, affluent neighbourhoods — Heights, Utama,
                  Jaya — each with its own long-established community of multigenerational families.
                  Many of those families built their careers in the Klang Valley and are now the ones
                  weighing up elderly care options for their own ageing parents.</>}
                  zh="白沙罗涵盖多个富裕住宅区，包括Damansara Heights、Damansara Utama及Damansara Jaya——聚居着巴生谷各地许多多代同堂的家庭。随着父母年岁渐长，为白沙罗地区家庭寻找可靠、专业且贴近家门的老年人护理服务，已成为首要考量。"
                />
              </p>
              <p>
                <Bilingual
                  en={<>Genesis Life Care Centre Petaling Jaya is our flagship — the centre we show
                  visiting partners and new families first — and the nearest to Damansara. Our team
                  provides 24-hour nursing care, weekly doctor visits, psychologist-led dementia
                  programmes, and a full rehabilitation department with physiotherapy and occupational
                  therapy.</>}
                  zh="Genesis Life Care Petaling Jaya是距离白沙罗最近的Genesis中心——位于PJS 1，八打灵再也。我们的设施提供24小时护理服务、每周医生到访、心理学家主导的失智症护理计划，以及配备物理治疗与职能治疗的完整康复部门。"
                />
              </p>
              <p>
                <Bilingual
                  en={<>Our Petaling Jaya centre offers a safe and nurturing environment with
                  affordable rates for long-term residential care, post-surgery recovery, or
                  specialised dementia support. It carries a Google rating of {nearestCentre.rating} from {nearestCentre.reviews} reviews.</>}
                  zh={<>无论您的家人需要长期住宿护理、术后康复，或是专业的失智症支持，我们的Petaling Jaya中心都能提供安全、温馨的环境与实惠的收费。我们Google评分为{nearestCentre.rating}，来自巴生谷各地家庭的评价超过{nearestCentre.reviews}则。</>}
                />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ──────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2"><Bilingual en="Our Services" zh={zhCommon.ourServices} /></p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              <Bilingual en="Elderly Care Services Available Near Damansara" zh="白沙罗附近可提供的老年人护理服务" />
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              <Bilingual en="Comprehensive care services for seniors, all available at our Petaling Jaya centre." zh="全面的乐龄护理服务，均可在我们的Petaling Jaya中心获得。" />
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <Link
                key={i}
                href={svc.link}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-primary/20 transition-all group"
              >
                <div className="bg-primary/10 rounded-lg w-12 h-12 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={svc.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">
                  <Bilingual en={svc.title} zh={servicesZh[i].title} />
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed"><Bilingual en={svc.desc} zh={servicesZh[i].desc} /></p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-semibold mt-4">
                  <Bilingual en="Learn more" zh={zhCommon.learnMore} />
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FacilityGallery images={centre.facilityImages} centreName={centre.name} />

      <Testimonials testimonials={centre.testimonials} rating={centre.rating} reviews={String(centre.reviews)} />

      {/* ── NEAREST CENTRE ────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2"><Bilingual en="Nearest Centre" zh="最近的中心" /></p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              <Bilingual en="Visit Our Petaling Jaya Centre" zh="参观我们的Petaling Jaya中心" />
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              <Bilingual
                en={<>Our flagship centre at PJS 1, Petaling Jaya.</>}
                zh={<>我们位于PJS 1（八打灵再也）的旗舰中心。</>}
              />
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2">
              <div className="h-64 md:h-auto">
                <img
                  {...photo(nearestCentre.img)}
                  alt={nearestCentre.fullName}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 md:self-center">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-gold text-gray-900 text-xs font-bold px-3 py-1 rounded-full">
                    <Bilingual en="Flagship Centre" zh="旗舰中心" />
                  </span>
                  <span className="text-gold text-sm font-semibold"><GoogleG /><Bilingual en={<>Google rating {nearestCentre.rating} from {nearestCentre.reviews} reviews</>} zh={<>Google 评分 {nearestCentre.rating}（{nearestCentre.reviews} 条评价）</>} /></span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{nearestCentre.fullName}</h3>
                <p className="text-sm text-gray-500 mb-4">{nearestCentre.address}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-extrabold text-primary">{nearestCentre.beds}</p>
                    <p className="text-xs text-gray-500"><Bilingual en="Bed Capacity" zh={zhCommon.bedCapacity} /></p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-2xl font-extrabold text-primary"><Bilingual en={nearestCentre.distance} zh={nearestCentre.distanceZh} /></p>
                    <p className="text-xs text-gray-500"><Bilingual en="Petaling Jaya centre" zh="八打灵再也中心" /></p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-primary text-white font-bold px-5 py-3 rounded-lg hover:bg-primary-600 transition-colors text-sm"
                  >
                    <Bilingual en="Book a Visit" zh={zhCommon.bookFreeTour} />
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link
                    href={`/${nearestCentre.slug}`}
                    className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 font-semibold px-5 py-3 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                  >
                    <Bilingual en="View Centre Details" zh={zhCommon.viewCentreDetails} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LocationContact centre={centre} />

      <TeamFaces path="/elderly-care-in-damansara" />

      {/* ── FAQ ────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2"><Bilingual en="FAQ" zh={zhCommon.faq} /></p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              <Bilingual en="Frequently Asked Questions" zh="常见问题" />
            </h2>
            <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
              <Bilingual en="Common questions about elderly care options near Damansara." zh="关于白沙罗附近老年人护理选择的常见问题。" />
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="bg-white rounded-xl border border-gray-100 shadow-sm group">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                  <h3 className="text-base font-semibold text-gray-900 pr-4"><Bilingual en={faq.q} zh={faqsZh[i].q} /></h3>
                  <svg className="w-5 h-5 text-gray-400 flex-shrink-0 group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <div className="px-6 pb-6 text-sm text-gray-600 leading-relaxed">
                  <Bilingual en={faq.a} zh={faqsZh[i].a} />
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <OtherCentres centres={otherCentres} currentCentreName={centre.name} />

      {/* ── BOTTOM CTA ────────────────────────────────────────────────── */}
      <section className="hero-dark relative bg-[linear-gradient(120deg,#0e5a72_0%,#2c88a2_100%)] overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            <Bilingual en="Find Quality Elderly Care Near Damansara" zh="为白沙罗寻找优质老年人护理" />
          </h2>
          <p className="text-lg text-white mb-8 max-w-2xl mx-auto" style={{ color: 'white' }}>
            <Bilingual
              en="Visit our Petaling Jaya centre for a guided tour. See our care spaces,
            meet the team, and discover why families across Damansara trust Genesis Life Care."
              zh="欢迎参观我们的Petaling Jaya中心，导览参观。看看我们的护理空间，认识我们的团队，了解为何白沙罗各地家庭都信赖Genesis Life Care。"
            />
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold text-gray-900 font-bold px-6 py-4 rounded-full hover:bg-yellow-400 transition-colors whitespace-nowrap"
            >
              <Bilingual en="Book a Visit" zh={zhCommon.bookFreeTour} />
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
            <a
              href={`tel:${nearestCentre.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-2 border-2 border-white/30 text-white font-bold px-6 py-4 rounded-full hover:bg-white/10 transition-colors whitespace-nowrap"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <Bilingual en="Call" zh={zhCommon.call} /> {nearestCentre.phoneCTA}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
