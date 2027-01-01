import Link from 'next/link';
import { T } from '@/components/MaidsLang';

// "What it costs, in short" on the home page. Only confirmed figures: the personal bond range and the Indonesian minimum wage
// are from the Immigration Department's Foreign Domestic Helper page (read 31 December 2026); the placement fee is the price
// set for new hires and shown on the Agensi site. The Immigration Department gives no amounts for levy, visa or pass fees.

export default function MaidsCostSummary() {
  return (
    <section className="maids-cost" aria-labelledby="maids-cost-h">
      <h2 id="maids-cost-h">
        <T>What it costs, in short</T>
      </h2>
      <div className="maids-cost__grid">
        <div className="maids-cost__card">
          <h3><T>Agensi placement fee</T></h3>
          <p className="maids-cost__big">RM 18,000 <span>Indonesia</span></p>
          <p className="maids-cost__big">RM 18,500 <span><T>Philippines</T></span></p>
          <p><T>One-time fee for new placements, as shown on the Agensi pricing page.</T></p>
        </div>
        <div className="maids-cost__card">
          <h3><T>Personal bond</T></h3>
          <p className="maids-cost__big">RM 250 <span><T>to</T></span> RM 1,500</p>
          <p><T>Set by the Immigration Department for the helper’s home country.</T></p>
        </div>
        <div className="maids-cost__card">
          <h3><T>Her salary</T></h3>
          <p className="maids-cost__big">RM 1,500 <span><T>a month at least, Indonesia</T></span></p>
          <p><T>Paid by your family by the last week of each month.</T></p>
        </div>
      </div>
      <p className="maids-cost__note">
        <T>Levy, visa, pass, processing and medical charges are paid to the authorities. The Immigration Department does not publish amounts on its page, so see the indicative figures and how to check them on</T>{' '}
        <Link href="/rules-and-fees"><T>Rules and fees</T></Link>.
      </p>
    </section>
  );
}
