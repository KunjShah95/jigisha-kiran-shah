import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PiggyBank, GraduationCap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useAnimatedNumber } from '../hooks/useAnimatedNumber';
import { useSEO } from '../hooks/useSEO';
import { SITE_URL, faqJsonLd } from '../lib/seo';
import ShareButtons from '../components/ShareButtons';

type Tab = 'retirement' | 'education';

const FAQS: { q: string; a: string }[] = [
  {
    q: 'How does an LIC pension calculator work?',
    a: 'It works backwards from the monthly pension you want. At an annuity rate of about 6%, every ₹1,000 a month needs roughly ₹2 lakh of corpus paid as a single premium — so ₹10,000 a month needs about ₹20 lakh, ₹25,000 needs about ₹50 lakh, and ₹50,000 needs about ₹1 crore. LIC then quotes the exact single premium for your age and the option you choose (single life, joint life, return of purchase price) on plans such as Jeevan Akshay VII.',
  },
  {
    q: 'How much corpus do I need for a monthly pension?',
    a: 'At an annuity rate of about 6%, every ₹1,000 of monthly pension needs roughly ₹2 lakh of corpus, so ₹30,000 a month needs about ₹60 lakh. The retirement calculator above adds inflation and the years the money must last; LIC then gives an exact Jeevan Akshay VII quote for your age and options.',
  },
  {
    q: 'How much should I save for my child’s education?',
    a: 'Enter the course cost today, the years left and an education inflation of 8–10%. The calculator shows the future cost and the monthly saving needed to close the gap. A LIC Jeevan Tarun or Children’s Money Back plan can fund a defined share of it, with term cover on the earning parent kept separate.',
  },
  {
    q: 'Is this a term insurance calculator?',
    a: 'No. This page calculates retirement and education goals. For term cover, use the free Protection Check, which compares your existing cover with income, loans and dependants and shows the gap.',
  },
  {
    q: 'Are these LIC’s official calculators?',
    a: 'No. They are illustrative planning tools, not LIC’s official illustrations. Actual premiums, bonuses and annuity rates come from LIC and depend on the plan, age, term and options you choose.',
  },
  {
    q: 'Is there an LIC premium calculator on this site?',
    a: 'No. An LIC premium depends on your age, the plan, the term and the sum assured, so only LIC’s own illustration can quote it exactly. What this page calculates is the size of the goal — the corpus a monthly pension needs, or the future cost of a course. Take that number to an advisor and LIC will quote the premium for the plan that funds it.',
  },
  {
    q: 'What does an LIC policy calculator show?',
    a: 'An LIC illustration shows the premium, maturity amount and bonuses for one specific plan. This page is one step earlier: it works out how much money the goal itself needs, so you can compare any plan’s illustration against a real number instead of a plan name.',
  },
];

const fmt = (n: number) =>
  '₹' + Math.round(n).toLocaleString('en-IN');

// ── Retirement corpus ────────────────────────────────────────────────────────
const RetirementCalc = () => {
  const [monthlyExpense, setMonthlyExpense] = useState('50000');
  const [yearsToRetire, setYearsToRetire] = useState('15');
  const [retirementYears, setRetirementYears] = useState('20');
  const [inflation, setInflation] = useState('6');
  const [returnRate, setReturnRate] = useState('7');
  const [existingCorpus, setExistingCorpus] = useState('0');

  const me = Number(monthlyExpense) || 0;
  const ytr = Number(yearsToRetire) || 0;
  const ry = Number(retirementYears) || 0;
  const inf = (Number(inflation) || 0) / 100;
  const rr = (Number(returnRate) || 0) / 100;
  const ec = Number(existingCorpus) || 0;

  // Monthly need at retirement, in future money
  const futureMonthly = me * Math.pow(1 + inf, ytr);
  // Annuity: corpus = PMT * (1 - (1+r)^-n) / r, monthly
  const mr = rr / 12;
  const n = ry * 12;
  const annuityFactor = mr > 0 ? (1 - Math.pow(1 + mr, -n)) / mr : n;
  const corpusNeeded = futureMonthly * annuityFactor;
  // Existing corpus grown to retirement
  const grownExisting = ec * Math.pow(1 + rr, ytr);
  const gap = Math.max(0, corpusNeeded - grownExisting);
  // Monthly SIP needed to fill gap over ytr years
  const sipMonths = ytr * 12;
  const sipRate = rr / 12;
  const sipFactor = sipRate > 0 ? (Math.pow(1 + sipRate, sipMonths) - 1) / sipRate * (1 + sipRate) : sipMonths;
  const monthlySip = sipMonths > 0 && sipFactor > 0 ? gap / sipFactor : 0;

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-5">
        <Field label="Monthly household expense today (₹)" value={monthlyExpense} onChange={setMonthlyExpense} />
        <Field label="Years to retirement" value={yearsToRetire} onChange={setYearsToRetire} />
        <Field label="Years money must last in retirement" value={retirementYears} onChange={setRetirementYears} />
        <Field label="Expected inflation (%/yr)" value={inflation} onChange={setInflation} />
        <Field label="Expected return in retirement (%/yr)" value={returnRate} onChange={setReturnRate} />
        <Field label="Existing retirement corpus (₹)" value={existingCorpus} onChange={setExistingCorpus} />
      </div>
      <div className="bg-midnight text-white rounded-2xl p-6 space-y-4">
        <Result label="Monthly need at retirement (inflated)" value={futureMonthly} />
        <Result label="Total corpus needed" value={corpusNeeded} highlight />
        <Result label="Existing corpus grown to retirement" value={grownExisting} />
        <Result label="Shortfall to fill" value={gap} />
        <Result label="Monthly SIP needed now" value={monthlySip} highlight />
        <p className="text-[11px] text-white/60 font-light pt-2 border-t border-white/10">
          Illustrative only. Assumes constant inflation and returns, no taxes, no other income (EPF pension, rent). A real plan needs a personalised review.
        </p>
      </div>
    </div>
  );
};

// ── Child education corpus ───────────────────────────────────────────────────
const EducationCalc = () => {
  const [costToday, setCostToday] = useState('2000000');
  const [yearsAway, setYearsAway] = useState('12');
  const [inflation, setInflation] = useState('10');
  const [returnRate, setReturnRate] = useState('8');
  const [existingCorpus, setExistingCorpus] = useState('0');

  const ct = Number(costToday) || 0;
  const ya = Number(yearsAway) || 0;
  const inf = (Number(inflation) || 0) / 100;
  const rr = (Number(returnRate) || 0) / 100;
  const ec = Number(existingCorpus) || 0;

  const futureCost = ct * Math.pow(1 + inf, ya);
  const grownExisting = ec * Math.pow(1 + rr, ya);
  const gap = Math.max(0, futureCost - grownExisting);
  const months = ya * 12;
  const mr = rr / 12;
  const sipFactor = mr > 0 ? (Math.pow(1 + mr, months) - 1) / mr * (1 + mr) : months;
  const monthlySip = months > 0 && sipFactor > 0 ? gap / sipFactor : 0;

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      <div className="space-y-5">
        <Field label="Cost of the course today (₹)" value={costToday} onChange={setCostToday} />
        <Field label="Years until the milestone" value={yearsAway} onChange={setYearsAway} />
        <Field label="Education inflation (%/yr)" value={inflation} onChange={setInflation} />
        <Field label="Expected return (%/yr)" value={returnRate} onChange={setReturnRate} />
        <Field label="Existing savings for this goal (₹)" value={existingCorpus} onChange={setExistingCorpus} />
      </div>
      <div className="bg-midnight text-white rounded-2xl p-6 space-y-4">
        <Result label="Future cost of the course" value={futureCost} highlight />
        <Result label="Existing savings grown" value={grownExisting} />
        <Result label="Shortfall to fill" value={gap} />
        <Result label="Monthly SIP needed now" value={monthlySip} highlight />
        <p className="text-[11px] text-white/60 font-light pt-2 border-t border-white/10">
          Illustrative only. Match the plan's maturity year to the milestone year; consider a
          premium-waiver rider so the goal survives the parent. Jigisha can size a Jeevan
          Tarun / Children's Money Back plan to a share of this number.
        </p>
      </div>
    </div>
  );
};

const Field = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
  <label className="block">
    <span className="block text-sm font-semibold text-midnight mb-1.5">{label}</span>
    <input
      type="number"
      inputMode="numeric"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full px-4 py-3 rounded-xl border border-border bg-white text-midnight focus:outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold"
    />
  </label>
);

const Result = ({ label, value, highlight }: { label: string; value: number; highlight?: boolean }) => {
  const animated = useAnimatedNumber(value);
  return (
    <div className={`flex items-center justify-between gap-4 ${highlight ? 'py-2' : ''}`}>
      <span className={`text-sm ${highlight ? 'font-bold text-white' : 'text-white/70'}`}>{label}</span>
      <span className={`font-display font-bold tabular-nums ${highlight ? 'text-gold text-xl' : 'text-white text-base'}`}>{fmt(animated)}</span>
    </div>
  );
};

export default function CalculatorsPage() {
  const [tab, setTab] = useState<Tab>('retirement');
  useSEO({
    title: 'LIC Pension Plan Calculator & Child Education | Ahmedabad',
    description:
      'Free LIC pension and child-education calculators from Ahmedabad advisor Jigisha Kiran Shah — estimate your retirement corpus and monthly saving, no sign-up needed.',
    path: '/calculators',
    keywords:
      'LIC pension calculator, LIC pension plan calculator, pension plan LIC, LIC pension plan, LIC policy calculator, LIC premium calculator, LIC retirement plan, child education plan calculator LIC, retirement corpus calculator India, SIP calculator retirement, term insurance calculator Ahmedabad, LIC retirement planning Ahmedabad',
    breadcrumbLabel: 'Calculators',
    jsonLd: [faqJsonLd(FAQS)],
  });
  useScrollReveal();

  return (
    <section className="pt-20 lg:pt-24 pb-16 lg:pb-24 bg-cream relative overflow-hidden">
      <div aria-hidden="true" className="dot-grid" />
      <div className="container relative z-10">
        <h1 className="text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4">
          Retirement &amp; Child-Education Corpus Calculators
        </h1>
        <p className="text-base lg:text-lg text-gray-600 mb-8 leading-relaxed font-light max-w-3xl">
          Two quick, transparent calculators so you can see the size of the goal before you
          choose a plan. Numbers are illustrative — Jigisha can size a Jeevan Akshay VII
          pension or a Jeevan Tarun education plan to your number in a free review.
        </p>

        <div className="flex gap-2 mb-8" role="tablist" aria-label="Calculator type">
          <button
            role="tab"
            aria-selected={tab === 'retirement'}
            onClick={() => setTab('retirement')}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm transition-ui min-h-11 ${tab === 'retirement' ? 'bg-midnight text-white' : 'bg-white border border-border text-midnight hover:border-gold/40'}`}
          >
            <PiggyBank className="w-4 h-4" aria-hidden="true" /> Retirement corpus
          </button>
          <button
            role="tab"
            aria-selected={tab === 'education'}
            onClick={() => setTab('education')}
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm transition-ui min-h-11 ${tab === 'education' ? 'bg-midnight text-white' : 'bg-white border border-border text-midnight hover:border-gold/40'}`}
          >
            <GraduationCap className="w-4 h-4" aria-hidden="true" /> Child education corpus
          </button>
        </div>

        <div key={tab} className="step-enter">
          {tab === 'retirement' ? <RetirementCalc /> : <EducationCalc />}
        </div>

        <div className="mt-10 max-w-3xl">
          <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-3">
            LIC pension calculator: corpus for a monthly pension
          </h2>
          <p className="text-sm text-gray-600 font-light leading-relaxed mb-4">
            The short answer: at an annuity rate of about 6%, every ₹1,000 of monthly pension needs
            roughly ₹2 lakh of corpus as a single premium. LIC&rsquo;s exact quote for a plan such as
            Jeevan Akshay VII depends on your age and the option you choose, so treat this table as
            the size of the goal, not a quote.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-border bg-white">
            <table className="w-full text-sm min-w-[420px]">
              <caption className="sr-only">Approximate single-premium corpus for a monthly LIC pension at about 6% annuity rate</caption>
              <thead>
                <tr className="border-b border-border text-left">
                  <th scope="col" className="px-4 py-3 font-bold text-midnight">Monthly pension wanted</th>
                  <th scope="col" className="px-4 py-3 font-bold text-midnight">Corpus needed (approx.)</th>
                  <th scope="col" className="px-4 py-3 font-bold text-midnight">Per year</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['₹10,000', '₹20 lakh', '₹1.2 lakh'],
                  ['₹25,000', '₹50 lakh', '₹3 lakh'],
                  ['₹50,000', '₹1 crore', '₹6 lakh'],
                ].map(([monthly, corpus, yearly]) => (
                  <tr key={monthly} className="border-b border-border last:border-0">
                    <td className="px-4 py-3 font-semibold text-midnight">{monthly}</td>
                    <td className="px-4 py-3 text-gray-700">{corpus}</td>
                    <td className="px-4 py-3 text-gray-700">{yearly}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 font-light leading-relaxed mt-3">
            Illustrative only, at ~6%. Joint-life options, return-of-purchase-price and deferred
            annuities price differently — use the retirement calculator above for your years-to-retire
            figure, then ask LIC (through your advisor) for the exact single premium.
          </p>
        </div>

        <div className="mt-10 p-6 bg-white rounded-2xl border border-border">
          <p className="text-sm text-gray-600 font-light leading-relaxed">
            Want a number that also accounts for your dependants, loans, existing policies and
            goals?{' '}
            <Link to="/protection-check" className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold">
              Run the free Protection Check (term insurance calculator)
            </Link>{' '}
            or{' '}
            <Link to="/contact" className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold">
              book a free consultation
            </Link>.
          </p>
        </div>

        <ShareButtons
          url={`${SITE_URL}/calculators`}
          text="Free LIC pension & child-education calculators (and a term-cover check) — Jigisha Kiran Shah, Ahmedabad:"
        />

        <div className="mt-12 max-w-3xl">
          <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-6">
            Calculator questions
          </h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="bg-white rounded-2xl border border-border p-5">
                <h3 className="font-bold text-midnight mb-2">{f.q}</h3>
                <p className="prose-justify text-sm text-gray-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
