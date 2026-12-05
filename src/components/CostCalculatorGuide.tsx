import Link from 'next/link';

/* ─── English-only explainer under the cost calculator (/cost-calculator) ───
 * How the estimate is built, and the published starting fees. Every figure
 * here is already on /pricing (package "from" fees, what is billed
 * separately) or in the calculator itself (30-day month, SST shown
 * separately, final price after assessment). Change a figure on /pricing
 * first, then here. /zh/cost-calculator does not render this yet.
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

export default function CostCalculatorGuide() {
  return (
    <>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center mb-10">
          <span className="text-xs font-bold tracking-[.14em] uppercase text-[#2c88a2]">How it works</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#173039] mt-3 tracking-tight text-balance">
            How your nursing home cost estimate is worked out
          </h2>
          <p className="text-[#5b6b73] leading-relaxed mt-4 max-w-2xl mx-auto">
            The calculator builds a monthly estimate from the same items that appear on a Genesis Life Care quote.
            It is an indicative estimate only: your loved one’s final fee is confirmed after an assessment, and you
            get it as an itemised quote.
          </p>
        </div>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {steps.map((s, i) => (
            <li key={s.title} className="bg-white rounded-2xl border border-[#e4eaed] p-5 sm:p-6">
              <p className="text-xs font-bold text-[#2c88a2] mb-1">Step {i + 1}</p>
              <h3 className="text-base font-bold text-[#173039] mb-2">{s.title}</h3>
              <p className="text-sm text-[#5b6b73] leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-white border-t border-[#e4eaed]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#173039] tracking-tight mb-3">
            Our published starting fees
          </h2>
          <p className="text-[#5b6b73] leading-relaxed mb-6">
            These are the starting monthly fees for each care level, as listed on our{' '}
            <Link href="/pricing" className="font-semibold text-[#2c88a2] hover:underline">fees and care packages</Link>{' '}
            page. Every package includes accommodation, three meals a day plus snacks, 24-hour nursing, medication
            management, daily activities, housekeeping and laundry, and updates through our family care app.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-[#dbe3e6]">
                  <th className="py-2 pr-4 font-bold text-[#173039]">Care level</th>
                  <th className="py-2 pr-4 font-bold text-[#173039] whitespace-nowrap">From, per month</th>
                  <th className="py-2 font-bold text-[#173039]">Suited to</th>
                </tr>
              </thead>
              <tbody>
                {packages.map((p) => (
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
            A few items are billed separately and always itemised in your quote: consumables such as diapers and
            feeding formula, specialist medications, doctor and specialist visits, and physiotherapy and therapy
            sessions. For day care and respite or short stays, rates are quoted on assessment.
          </p>
          <p className="text-sm text-[#5b6b73] leading-relaxed mt-4">
            For a fuller picture of what care costs, read our{' '}
            <Link href="/nursing-home-cost-malaysia" className="font-semibold text-[#2c88a2] hover:underline">
              nursing home cost guide for Malaysia
            </Link>
            . When you are ready, book a visit and our care advisors will match your loved one to the right care level
            and give you a written quote, with no obligation.
          </p>
        </div>
      </section>
    </>
  );
}
