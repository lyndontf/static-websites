'use client';

import { REPLY } from '@/lib/reply-promise';
import { useSiteLang } from '@/lib/useSiteLang';
import Link from 'next/link';

/* ─── Genesis Life Care /contact: the five centres and what happens next ───
 * Shown under the contact form on genesiscare.com.my only (the centre branch
 * of contact/page.tsx). Addresses and phones are the ones on /our-locations,
 * map links the ones on each centre page; the email, the main WhatsApp
 * number, visiting hours, the 24-hour reply and the admission steps are as
 * published on the centre, admissions and pricing pages. Shown in the page's language.
 */

const centres = [
  {
    name: 'Petaling Jaya',
    slug: 'nursing-home-in-petaling-jaya',
    address: 'Lot 1, Petaling Utama Avenue, Jalan PJS 1/50, Taman Petaling Utama, 46150 Petaling Jaya, Selangor',
    phone: '+6019 295 0457',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=3.0789996,101.6474918',
  },
  {
    name: 'Klang',
    slug: 'nursing-home-in-klang',
    address: '3, Jalan Istana, Kawasan 1, 41000 Klang, Selangor',
    phone: '+6012 321 0457',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=3.041193,101.44922',
  },
  {
    name: 'Kajang',
    slug: 'nursing-home-kajang',
    address: '41, Jalan Ria 1, Kawasan Perindustrian Ria, 43500 Kajang, Selangor',
    phone: '+6019 334 0457',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=2.9786342,101.8225581',
  },
  {
    name: 'Puchong',
    slug: 'nursing-home-in-puchong',
    address: '16, Jln TPP 1/1, Taman Perindustrian Puchong, 47100 Puchong, Selangor',
    phone: '+6019 759 0457',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=3.0233399,101.6113214',
  },
  {
    name: 'Johor Bahru',
    slug: 'nursing-home-in-johor-bahru',
    address: 'Level 6, Holiday Plaza Tower, Jalan Dato Sulaiman, Taman Century, 80250 Johor Bahru, Johor',
    phone: '+6019 282 0457',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=1.4885832,103.7585894',
  },
];

const nextSteps = [
  {
    title: 'We get back to you',
    text: REPLY.en.full + ' Tell us which centre you are interested in, or choose "Not sure yet" and we will help you pick.',
  },
  {
    title: 'You visit the centre',
    text: 'Come and see the centre, meet the care team and talk through your loved one’s needs. There is no obligation.',
  },
  {
    title: 'Care plan and written quote',
    text: 'We recommend the right care level and give you a clear, itemised quote with no hidden fees.',
  },
  {
    title: 'Reserve the place and move in',
    text: 'One month’s fee as a deposit secures the room and start date. Urgent cases can often be admitted within 24 to 48 hours.',
  },
];

const centreZh: Record<string, string> = {
  'Petaling Jaya': '八打灵再也',
  Klang: '巴生',
  Kajang: '加影',
  Puchong: '蒲种',
  'Johor Bahru': '新山',
};

const nextStepsZh = [
  { title: '我们回复您', text: REPLY.zh.full + '请告诉我们您感兴趣的中心，或选择“还不确定”，我们会协助您挑选。' },
  { title: '您到访中心', text: '欢迎亲临中心，认识护理团队，谈谈您亲人的需求。参观不设任何义务。' },
  { title: '护理计划与书面报价', text: '我们会建议合适的护理等级，并提供清晰、逐项列明、无隐藏费用的报价。' },
  { title: '预留床位并入住', text: '缴付一个月费用作为订金，即可确认房间及入住日期。紧急情况通常可在24至48小时内安排入住。' },
];

export default function CentreContactDirectory() {
  const zh = useSiteLang() === 'zh';
  const steps = zh ? nextStepsZh : nextSteps;
  return (
    <>
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[.14em] uppercase text-[#2c88a2]">{zh ? '我们的中心' : 'Our centres'}</span>
            <h2 className="text-3xl font-extrabold text-[#173039] mt-3 tracking-tight">{zh ? '致电或到访离您最近的中心' : 'Call or visit your nearest centre'}</h2>
            <p className="text-[#5b6b73] leading-relaxed mt-4 max-w-2xl mx-auto">
              {zh
                ? '每间中心都有自己的电话号码。欢迎家属每天上午9点至下午6点到访，护理服务全天24小时不间断。您也可以通过WhatsApp联系我们：'
                : 'Each centre has its own phone line. Families are welcome to visit between 9:00 AM and 6:00 PM daily, and nursing care runs 24/7. You can also WhatsApp us on'}{' '}
              <a href="https://wa.me/60193250457" className="font-semibold text-[#2c88a2] hover:underline">+6019-325 0457</a>{' '}
              {zh ? '，或发送电邮至' : 'or email'}{' '}
              <a href="mailto:hello@genesiscare.com.my" className="font-semibold text-[#2c88a2] hover:underline">hello@genesiscare.com.my</a>.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {centres.map((c) => (
              <div key={c.slug} className="rounded-2xl border border-[#e4eaed] bg-[#f8fafc] p-5 sm:p-6">
                <h3 className="text-lg font-bold text-[#173039] mb-2">{zh ? `Genesis Life Care ${centreZh[c.name]}中心` : `Genesis Life Care ${c.name}`}</h3>
                <p className="text-sm text-[#5b6b73] leading-relaxed mb-3">{c.address}</p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                  <a href={`tel:${c.phone.replace(/\s/g, '')}`} className="font-bold text-[#2c88a2] hover:underline">
                    {zh ? '致电' : 'Call'} {c.phone}
                  </a>
                  <a href={c.mapUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#33424a] hover:text-[#2c88a2] hover:underline">
                    {zh ? '路线指引' : 'Directions'}
                  </a>
                  <Link href={`/${c.slug}`} className="font-semibold text-[#33424a] hover:text-[#2c88a2] hover:underline">
                    {zh ? '查看中心' : 'View centre'}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#edf1f3] py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold tracking-[.14em] uppercase text-[#2c88a2]">{zh ? '联系我们之后' : 'After you get in touch'}</span>
            <h2 className="text-3xl font-extrabold text-[#173039] mt-3 tracking-tight">{zh ? '接下来会怎样' : 'What happens next'}</h2>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {steps.map((s, i) => (
              <li key={s.title} className="bg-white rounded-2xl border border-[#e4eaed] p-5 sm:p-6">
                <p className="text-xs font-bold text-[#2c88a2] mb-1">{zh ? `第${i + 1}步` : `Step ${i + 1}`}</p>
                <h3 className="text-base font-bold text-[#173039] mb-2">{s.title}</h3>
                <p className="text-sm text-[#5b6b73] leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="text-center text-sm text-[#5b6b73] mt-8">
            {zh ? '请备妥院友的身份证、近期医疗报告或出院摘要，以及目前的用药清单。完整清单请参阅' : 'Have the resident’s IC, a recent medical report or discharge summary and the current medication list ready. See'}{' '}
            <Link href="/admissions" className="font-semibold text-[#2c88a2] hover:underline">{zh ? '入住指南' : 'admissions'}</Link>{' '}
            {zh ? '，或查看' : 'for the full list, or our'}{' '}
            <Link href="/pricing" className="font-semibold text-[#2c88a2] hover:underline">{zh ? '收费与护理配套' : 'fees and care packages'}</Link>{zh ? '。' : '.'}
          </p>
        </div>
      </section>
    </>
  );
}
