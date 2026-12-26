'use client';

import { useSiteLang } from '@/lib/useSiteLang';
import Link from 'next/link';

/* ─── Explainer under the cost calculator (/cost-calculator and /zh/cost-calculator) ───
 * How the estimate is built, and the published starting fees. Every figure
 * here is already on /pricing (package "from" fees, what is billed
 * separately) or in the calculator itself (30-day month, SST shown
 * separately, final price after assessment). Change a figure on /pricing
 * first, then here.
 */

const steps = [
  {
    title: 'Centre and length of stay',
    text: 'Choose the centre you are considering, then a long stay or a short stay. The room, care and service options you see are the ones that centre offers, at that centre’s rates.',
  },
  {
    title: 'Room and everyday comforts',
    text: 'Pick the room type and bed type, then air-conditioning, laundry and meals if you want them. Each option shows its daily rate, and the estimate counts 30 days in a month.',
  },
  {
    title: 'Help with daily care',
    text: 'Add the support your loved one needs: feeding, grooming, mobility or toileting assistance, wound care, the dementia care programme or the intensive rehabilitation programme.',
  },
  {
    title: 'Sessions each month',
    text: 'Enter how many doctor reviews, dietician reviews, activity sessions or physiotherapy sessions you expect each month.',
  },
  {
    title: 'Price, SST and total',
    text: 'The estimate lists every item with its monthly price. SST is worked out on the items it applies to and shown on its own line, followed by the total per month.',
  },
];

const packages = [
  { name: 'Essential Care', from: 'RM 2,500', who: 'Independent seniors or those needing light assistance, in a shared room.' },
  { name: 'Assisted Living', from: 'RM 3,000', who: 'Residents who need hands-on help with daily activities.' },
  { name: 'Nursing / High-Dependency', from: 'RM 3,800', who: 'Bedridden residents or those needing close, nurse-led care.' },
  { name: 'Complex & Palliative', from: 'RM 4,500', who: 'Residents with specialised clinical or end-of-life needs.' },
  { name: 'Private-Room / Premium', from: 'RM 5,000', who: 'Any care level, delivered in a private room.' },
];

const stepsZh = [
  { title: '中心与入住时长', text: '先选择您考虑的中心，再选长期或短期入住。您看到的房型、护理和服务选项，都是该中心提供的项目，并按该中心的收费计算。' },
  { title: '房型与日常设施', text: '选择房型和床型，如有需要可加选冷气、洗衣和膳食。每个项目都会显示每日收费，估算按每月30天计算。' },
  { title: '日常护理协助', text: '加上您亲人需要的协助：喂食、梳洗、行动或如厕协助、伤口护理、失智症照护计划或密集康复计划。' },
  { title: '每月次数', text: '填写您预计每月需要的医生问诊、营养师评估、活动环节或物理治疗次数。' },
  { title: '价格、服务税与合计', text: '估算会逐项列出每月价格。服务税（SST）按适用项目计算并单独列出，最后是每月合计。' },
];

// The care level names are the ones on the Chinese view of /pricing.
const packagesZh = [
  { name: '基础护理', from: 'RM 2,500', who: '能自理或仅需轻度协助的长者，入住共享房型。' },
  { name: '协助生活护理', from: 'RM 3,000', who: '日常起居需要他人协助的院友。' },
  { name: '护理／高度依赖护理', from: 'RM 3,800', who: '卧床或需要护士密切照护的院友。' },
  { name: '复杂与舒缓护理', from: 'RM 4,500', who: '有专科临床或临终护理需求的院友。' },
  { name: '私人房型／尊享护理', from: 'RM 5,000', who: '任何护理等级，入住私人房型。' },
];

export default function CostCalculatorGuide() {
  const zh = useSiteLang() === 'zh';
  return (
    <>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-[.14em] uppercase text-[#2c88a2]">{zh ? '计算方式' : 'How it works'}</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173039] mt-3 tracking-tight text-balance">
            {zh ? '您的护理院费用估算是怎样算出来的' : 'How your nursing home cost estimate is worked out'}
          </h2>
          <p className="text-[#5b6b73] leading-relaxed mt-4 max-w-2xl mx-auto">
            {zh
              ? '计算器按照与Genesis Life Care报价单相同的项目来估算每月费用。结果仅供参考：实际收费须经评估后确认，并以逐项列明的报价为准。'
              : 'The calculator builds a monthly estimate from the same items that appear on a Genesis Life Care quote. It is an indicative estimate only: your loved one’s final fee is confirmed after an assessment, and you get it as an itemised quote.'}
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {(zh ? stepsZh : steps).map((s, i) => (
            <li key={s.title} className="bg-white rounded-2xl border border-[#e4eaed] p-5 sm:p-6">
              <p className="text-xs font-bold text-[#2c88a2] mb-1">{zh ? `第${i + 1}步` : `Step ${i + 1}`}</p>
              <h3 className="text-base font-bold text-[#173039] mb-2">{s.title}</h3>
              <p className="text-sm text-[#5b6b73] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white border-t border-[#e4eaed]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173039] tracking-tight mb-3">
            {zh ? '公开的起始收费' : 'Our published starting fees'}
          </h2>
          <p className="text-[#5b6b73] leading-relaxed mb-6">
            {zh ? '以下是各护理等级的每月起始收费，与' : 'These are the starting monthly fees for each care level, as listed on our'}{' '}
            <Link href="/pricing" className="font-semibold text-[#2c88a2] hover:underline">{zh ? '收费与护理配套' : 'fees and care packages'}</Link>{' '}
            {zh
              ? '页面一致。每个配套均包含住宿、每日三餐加点心、24小时护理、用药管理、日常活动、房务清洁与洗衣，以及透过家属应用获取的动态更新。'
              : 'page. Every package includes accommodation, three meals a day plus snacks, 24-hour nursing, medication management, daily activities, housekeeping and laundry, and updates through our family care app.'}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[#dbe3e6]">
                  <th className="py-2 pr-4 font-bold text-[#173039]">{zh ? '护理等级' : 'Care level'}</th>
                  <th className="py-2 pr-4 font-bold text-[#173039] whitespace-nowrap">{zh ? '每月起价' : 'From, per month'}</th>
                  <th className="py-2 font-bold text-[#173039]">{zh ? '适合对象' : 'Suited to'}</th>
                </tr>
              </thead>
              <tbody>
                {(zh ? packagesZh : packages).map((p) => (
                  <tr key={p.name} className="border-b border-[#eef2f4] align-top">
                    <td className="py-2.5 pr-4 font-semibold text-[#33424a]">{p.name}</td>
                    <td className="py-2.5 pr-4 text-[#33424a] whitespace-nowrap">{p.from}</td>
                    <td className="py-2.5 text-[#5b6b73]">{p.who}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#5b6b73] leading-relaxed mt-6">
            {zh
              ? '部分项目另行收费，并一律在报价单中逐项列明：尿片和管饲营养液等消耗品、专科药物、医生与专科问诊，以及物理治疗等疗程。日间护理及喘息／短期入住，按评估结果报价。'
              : 'A few items are billed separately and always itemised in your quote: consumables such as diapers and feeding formula, specialist medications, doctor and specialist visits, and physiotherapy and therapy sessions. For day care and respite or short stays, rates are quoted on assessment.'}
          </p>
          <p className="text-sm text-[#5b6b73] leading-relaxed mt-4">
            {zh ? '想更全面了解护理费用，请阅读' : 'For a fuller picture of what care costs, read our'}{' '}
            <Link href="/nursing-home-cost-malaysia" className="font-semibold text-[#2c88a2] hover:underline">
              {zh ? '护理院费用指南' : 'nursing home cost guide for Malaysia'}
            </Link>
            {zh
              ? '。准备好后，欢迎预约参观，护理顾问会为您的亲人匹配合适的护理等级，并提供书面报价，不设任何义务。'
              : '. When you are ready, book a visit and our care advisors will match your loved one to the right care level and give you a written quote, with no obligation.'}
          </p>
        </div>
      </section>
    </>
  );
}
