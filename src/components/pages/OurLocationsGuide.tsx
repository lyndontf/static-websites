'use client';

import { useSiteLang } from '@/lib/useSiteLang';
import Link from 'next/link';
import JsonLd from '@/components/JsonLd';

/* ─── Centre guide and FAQ for /our-locations and /zh/our-locations ─────
 * Rendered below the centre cards in the page's language.
 * Every fact here is already published on genesiscare.com.my: addresses and
 * phones as on this page, beds and services as on each centre page, areas
 * and landmarks as on the town, old-folks-home and "elderly care near X"
 * pages, visiting hours, fees and admission timing as on the centre,
 * pricing and admissions pages. Map links are the ones the centre pages use.
 * No new claims: change a fact on its source page first, then here.
 */

type GuideCentre = {
  name: string;
  slug: string;
  address: string;
  phone: string;
  beds: string;
  mapUrl: string;
  areas: string;
  gettingThere: string;
  care: string;
  links: { href: string; label: string }[];
};

const guide: GuideCentre[] = [
  {
    name: 'Petaling Jaya',
    slug: 'nursing-home-in-petaling-jaya',
    address: 'Lot 1, Petaling Utama Avenue, Jalan PJS 1/50, Taman Petaling Utama, 46150 Petaling Jaya, Selangor',
    phone: '+6019 295 0457',
    beds: '50+ beds',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=3.0789996,101.6474918',
    areas: 'Petaling Jaya, Bangsar, Damansara and Subang Jaya. It is also a short drive from much of Kuala Lumpur.',
    gettingThere: 'The centre is in PJS 1, Petaling Jaya, easily reached from the major highways, with ample parking for visitors.',
    care: '24/7 nursing care, a dedicated Memory Care Wing for residents living with dementia, stroke rehabilitation with physiotherapy and occupational therapy, palliative care, post-operative recovery and complex care.',
    links: [
      { href: '/old-folks-home-in-petaling-jaya', label: 'Old folks home in PJ' },
      { href: '/dementia-care-in-petaling-jaya', label: 'Dementia care in PJ' },
      { href: '/stroke-rehabilitation-in-petaling-jaya', label: 'Stroke rehabilitation in PJ' },
    ],
  },
  {
    name: 'Klang',
    slug: 'nursing-home-in-klang',
    address: '3, Jalan Istana, Kawasan 1, 41000 Klang, Selangor',
    phone: '+6012 321 0457',
    beds: '120+ beds',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=3.041193,101.44922',
    areas: 'Klang and Shah Alam. Our original centre, open since 2018.',
    gettingThere: 'The centre is on Jalan Istana in Klang, near Hospital Tengku Ampuan Rahimah (HTAR), with ample parking for visitors.',
    care: '24/7 nursing care, psychologist-led dementia programmes, stroke rehabilitation, palliative care, post-operative recovery and senior day care.',
    links: [
      { href: '/old-folks-home-in-klang', label: 'Old folks home in Klang' },
      { href: '/dementia-care-in-klang', label: 'Dementia care in Klang' },
      { href: '/stroke-rehabilitation-in-klang', label: 'Stroke rehabilitation in Klang' },
    ],
  },
  {
    name: 'Kajang',
    slug: 'nursing-home-kajang',
    address: '41, Jalan Ria 1, Kawasan Perindustrian Ria, 43500 Kajang, Selangor',
    phone: '+6019 334 0457',
    beds: '120 beds',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=2.9786342,101.8225581',
    areas: 'Kajang, Bangi, Semenyih and Putrajaya, and families coming from Cheras and eastern Kuala Lumpur.',
    gettingThere: 'The centre is at Kawasan Perindustrian Ria, near Hospital Kajang, with ample parking for visitors.',
    care: '24/7 nursing care, dementia care, stroke rehabilitation, palliative care, post-operative recovery and complex care. Meals are cooked in the centre’s own kitchen, supervised by a dietician.',
    links: [
      { href: '/old-folks-home-in-kajang', label: 'Old folks home in Kajang' },
      { href: '/dementia-care-in-kajang', label: 'Dementia care in Kajang' },
      { href: '/stroke-rehabilitation-in-kajang', label: 'Stroke rehabilitation in Kajang' },
    ],
  },
  {
    name: 'Puchong',
    slug: 'nursing-home-in-puchong',
    address: '16, Jln TPP 1/1, Taman Perindustrian Puchong, 47100 Puchong, Selangor',
    phone: '+6019 759 0457',
    beds: '120+ beds',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=3.0233399,101.6113214',
    areas: 'Puchong, Subang Jaya, USJ, Bukit Jalil, Cyberjaya and Putrajaya, and families in southern Kuala Lumpur.',
    gettingThere: 'The centre is in Taman Perindustrian Puchong, near Columbia Asia Hospital Puchong, with access from the LDP and ELITE highways and ample parking for visitors.',
    care: '24/7 nursing care, dementia care, stroke rehabilitation, palliative care, post-operative recovery and senior day care.',
    links: [
      { href: '/old-folks-home-in-puchong', label: 'Old folks home in Puchong' },
      { href: '/dementia-care-in-puchong', label: 'Dementia care in Puchong' },
      { href: '/stroke-rehabilitation-in-puchong', label: 'Stroke rehabilitation in Puchong' },
    ],
  },
  {
    name: 'Johor Bahru',
    slug: 'nursing-home-in-johor-bahru',
    address: 'Level 6, Holiday Plaza Tower, Jalan Dato Sulaiman, Taman Century, 80250 Johor Bahru, Johor',
    phone: '+6019 282 0457',
    beds: '120+ beds',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=1.4885832,103.7585894',
    areas: 'Johor Bahru, Iskandar Malaysia, Skudai and Kulai, and families in Singapore who visit across the Causeway.',
    gettingThere: 'The centre is on Level 6 of Holiday Plaza Tower on Jalan Dato Sulaiman, Taman Century, a well-known landmark in Johor Bahru city, near Hospital Sultanah Aminah.',
    care: '24/7 nursing care, dementia care, stroke rehabilitation, palliative care, post-operative recovery and complex care.',
    links: [
      { href: '/old-folks-home-in-johor-bahru', label: 'Old folks home in JB' },
      { href: '/dementia-care-in-johor-bahru', label: 'Dementia care in JB' },
      { href: '/stroke-rehabilitation-in-johor-bahru', label: 'Stroke rehabilitation in JB' },
    ],
  },
];

const faqs = [
  {
    q: 'Is there a Genesis Life Care nursing home near me?',
    a: 'We have five centres: Petaling Jaya, Klang, Kajang and Puchong in Selangor, and Johor Bahru in Johor. The guide above lists the areas each centre is close to. If you are between two centres, call either one and our care advisors will help you compare them.',
  },
  {
    q: 'What are the visiting hours?',
    a: 'Families are welcome between 9:00 AM and 6:00 PM daily at every centre. Nursing care runs 24/7. If you need to visit outside these hours, speak with the care team and they can make special arrangements.',
  },
  {
    q: 'How much does a nursing home cost at Genesis Life Care?',
    a: 'Rates start from RM 2,500 a month and depend on the room type and the level of care your loved one needs. You get an itemised quote after a visit, and you can try our cost calculator for an estimate first.',
  },
  {
    q: 'Is an old folks home the same as a nursing home?',
    a: 'In Malaysia the two names are often used for the same thing. At Genesis Life Care, residents live in a home-like setting with daily activities, and every centre has 24/7 nursing care and weekly doctor visits.',
  },
  {
    q: 'Can I see the centre before deciding?',
    a: 'Yes. Book a visit at any centre with no obligation, meet the care team and ask your questions. Each centre page also has a virtual tour if you would like to look around first.',
  },
  {
    q: 'How quickly can my loved one move in?',
    a: 'Urgent cases can often be admitted within 24 to 48 hours. Standard admissions usually take a few days, once the visit and documents are ready.',
  },
];

const guideZh: Record<string, { town: string; short: string; beds: string; areas: string; gettingThere: string; care: string }> = {
  'nursing-home-in-petaling-jaya': {
    town: '八打灵再也', short: '八打灵再也', beds: '50+张床位',
    areas: '八打灵再也、孟沙（Bangsar）、白沙罗和梳邦再也；前往吉隆坡多个地区车程也不远。',
    gettingThere: '中心位于八打灵再也PJS 1，从各主要大道前往方便，设有充足的访客停车位。',
    care: '24小时护理、为失智症院友而设的记忆护理专区、配合物理治疗与职业治疗的中风康复、舒缓护理、术后康复及复杂护理。',
  },
  'nursing-home-in-klang': {
    town: '巴生', short: '巴生', beds: '120+张床位',
    areas: '巴生和莎阿南。这是我们的首间中心，2018年开业。',
    gettingThere: '中心位于巴生Jalan Istana，邻近Tengku Ampuan Rahimah医院（HTAR），设有充足的访客停车位。',
    care: '24小时护理、由心理学家主导的失智症计划、中风康复、舒缓护理、术后康复及乐龄日间护理。',
  },
  'nursing-home-kajang': {
    town: '加影', short: '加影', beds: '120张床位',
    areas: '加影、万宜、士毛月和布城，以及来自蕉赖和吉隆坡东部的家庭。',
    gettingThere: '中心位于Kawasan Perindustrian Ria，邻近加影医院，设有充足的访客停车位。',
    care: '24小时护理、失智症护理、中风康复、舒缓护理、术后康复及复杂护理。膳食在中心自设厨房烹煮，由营养师监督。',
  },
  'nursing-home-in-puchong': {
    town: '蒲种', short: '蒲种', beds: '120+张床位',
    areas: '蒲种、梳邦再也、USJ、武吉加里尔、赛城和布城，以及吉隆坡南部的家庭。',
    gettingThere: '中心位于Taman Perindustrian Puchong，邻近蒲种Columbia Asia医院，可经LDP和ELITE大道前往，设有充足的访客停车位。',
    care: '24小时护理、失智症护理、中风康复、舒缓护理、术后康复及乐龄日间护理。',
  },
  'nursing-home-in-johor-bahru': {
    town: '新山', short: '新山', beds: '120+张床位',
    areas: '新山、依斯干达经济特区、士古来和古来，以及从长堤对岸前来探访的新加坡家庭。',
    gettingThere: '中心位于新山Taman Century的Jalan Dato Sulaiman、地标Holiday Plaza大厦6楼，邻近苏丹后阿米娜医院。',
    care: '24小时护理、失智症护理、中风康复、舒缓护理、术后康复及复杂护理。',
  },
};

const faqsZh = [
  { q: '我附近有Genesis Life Care护理院吗？', a: '我们有5间中心：雪兰莪的八打灵再也、巴生、加影和蒲种，以及柔佛的新山。上面的指南列出了各中心邻近的地区。如果您住在两间中心之间，欢迎致电任何一间，护理顾问会协助您比较。' },
  { q: '探访时间是什么时候？', a: '每间中心均欢迎家属每天上午9点至下午6点到访，护理服务全天24小时不间断。如需在这个时段以外到访，请与护理团队商量，可作特别安排。' },
  { q: 'Genesis Life Care护理院的收费是多少？', a: '每月RM2,500起，视房型及您亲人所需的护理程度而定。参观后您会收到逐项列明的报价，也可以先用费用计算器估算。' },
  { q: '老人院和护理院一样吗？', a: '在马来西亚，这两个名称常用来指同一类机构。在Genesis Life Care，院友住在像家一样的环境里，有日常活动，每间中心都提供24小时护理及每周医生到访。' },
  { q: '决定之前可以先参观吗？', a: '可以。欢迎预约任何一间中心参观，不设任何义务，认识护理团队并提出您的问题。如想先看看环境，各中心页面也提供虚拟导览。' },
  { q: '家人最快什么时候可以入住？', a: '紧急情况通常可在24至48小时内安排入住。一般入住在完成参观及备妥文件后，数日内即可办妥。' },
];

export function OurLocationsGuide() {
  const zh = useSiteLang() === 'zh';
  const centres: GuideCentre[] = !zh
    ? guide
    : guide.map((c) => {
        const z = guideZh[c.slug];
        const kinds = ['老人院', '失智症护理', '中风康复'];
        return {
          ...c,
          name: z.town,
          beds: z.beds,
          areas: z.areas,
          gettingThere: z.gettingThere,
          care: z.care,
          links: c.links.map((l, i) => ({ href: `/zh${l.href}`, label: `${z.short}${kinds[i]}` })),
        };
      });
  const questions = zh ? faqsZh : faqs;
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <>
      <JsonLd data={faqSchema} />

      {/* ─── CENTRE GUIDE ─── */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[.14em] uppercase text-[#2c88a2] mb-3">
              <span className="w-5 h-0.5 bg-[#2c88a2] rounded" />
              {zh ? '中心指南' : 'Centre guide'}
              <span className="w-5 h-0.5 bg-[#2c88a2] rounded" />
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173039] tracking-tight text-balance">
              {zh ? '哪一间护理院离您最近？' : 'Which nursing home is nearest to you?'}
            </h2>
            <p className="text-[#5b6b73] leading-relaxed mt-4 max-w-2xl mx-auto">
              {zh
                ? '每间中心服务巴生谷或新山的不同地区。以下列出各中心邻近的地区、交通方式和提供的护理。每间中心均提供24小时护理及每周医生到访，欢迎家属每天上午9点至下午6点到访。'
                : 'Each centre serves families in its own part of the Klang Valley or Johor Bahru. Below you can see which areas each one is close to, how to get there and what care it offers. Every centre has 24/7 nursing care and weekly doctor visits, and families are welcome to visit between 9:00 AM and 6:00 PM daily.'}
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {centres.map((c) => (
              <article key={c.slug} className="rounded-[20px] border border-[#e4eaed] bg-[#f8fafc] p-6 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#173039] tracking-tight">
                    {zh ? `${c.name}护理院` : `Nursing home in ${c.name}`}
                  </h3>
                  <span className="text-xs font-bold uppercase tracking-wide text-[#2c88a2]">{c.beds}</span>
                </div>
                <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className="font-bold text-[#173039]">{zh ? '地址' : 'Address'}</dt>
                    <dd className="text-[#5b6b73]">{c.address}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#173039]">{zh ? '电话' : 'Phone'}</dt>
                    <dd>
                      <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="font-semibold text-[#2c88a2] hover:underline">
                        {c.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#173039]">{zh ? '服务地区' : 'Areas it serves'}</dt>
                    <dd className="text-[#5b6b73]">{c.areas}</dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#173039]">{zh ? '交通指引' : 'Getting there'}</dt>
                    <dd className="text-[#5b6b73]">{c.gettingThere}</dd>
                  </div>
                  <div className="md:col-span-2">
                    <dt className="font-bold text-[#173039]">{zh ? '本中心的护理服务' : 'Care at this centre'}</dt>
                    <dd className="text-[#5b6b73]">{c.care}</dd>
                  </div>
                </dl>
                <div className="flex flex-wrap gap-x-5 gap-y-2 mt-5 text-sm">
                  <Link href={`/${c.slug}`} className="font-bold text-[#2c88a2] hover:underline">
                    {zh ? `查看${c.name}中心` : `View the ${c.name} centre`} &rarr;
                  </Link>
                  {c.links.map((l) => (
                    <Link key={l.href} href={l.href} className="font-semibold text-[#33424a] hover:text-[#2c88a2] hover:underline">
                      {l.label}
                    </Link>
                  ))}
                  <a
                    href={c.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#33424a] hover:text-[#2c88a2] hover:underline"
                  >
                    {zh ? '在Google地图打开' : 'Open in Google Maps'}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="bg-[#edf1f3] py-14 sm:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[.14em] uppercase text-[#2c88a2]">{zh ? '常见问题' : 'Common questions'}</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173039] mt-3 tracking-tight">
              {zh ? '寻找附近的护理院' : 'Finding a nursing home near you'}
            </h2>
          </div>
          <div className="space-y-4">
            {questions.map((f) => (
              <details key={f.q} className="bg-white rounded-xl border border-[#e4eaed] p-6 shadow-sm group">
                <summary className="font-semibold text-[#173039] cursor-pointer flex justify-between items-center gap-4">
                  {f.q}
                  <svg
                    className="w-5 h-5 text-[#9aa8ae] flex-shrink-0 group-open:rotate-180 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </summary>
                <p className="text-[#5b6b73] text-sm leading-relaxed mt-4">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="text-center text-sm text-[#5b6b73] mt-8">
            {zh ? '查看' : 'See our'}{' '}
            <Link href="/pricing" className="font-semibold text-[#2c88a2] hover:underline">{zh ? '收费与护理配套' : 'fees and care packages'}</Link>
            {zh ? '、试用' : ', try the'}{' '}
            <Link href="/cost-calculator" className="font-semibold text-[#2c88a2] hover:underline">{zh ? '费用计算器' : 'cost calculator'}</Link>
            {' '}{zh ? '，或了解' : 'or read how'}{' '}
            <Link href="/admissions" className="font-semibold text-[#2c88a2] hover:underline">{zh ? '入住流程' : 'admissions'}</Link>{zh ? '。' : ' work.'}
          </p>
        </div>
      </section>
    </>
  );
}
