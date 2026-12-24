import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, MessageCircle, RotateCcw } from 'lucide-react'
import { DEFAULT_ASSUMPTIONS, familyProtection, formatINR } from '../lib/protection'
import { whatsappUrl } from '../lib/contact'
import { firstTouchSummary } from '../lib/attribution'

/**
 * Instant cover-gap estimate — the homepage's low-commitment engagement hook.
 *
 * No name, phone or sign-up: four sliders and a live answer using the same
 * needs-based maths as /protection-check (lib/protection.ts), so the site
 * never shows two different numbers for the same family. The full check adds
 * education, savings and retirement; WhatsApp carries the visitor's figures
 * prefilled so the conversation starts from their number, not a blank chat.
 */
const DEFAULTS = { expenses: 50000, years: 15, loansLakh: 20, coverLakh: 10 }
const LAKH = 100_000

const inr = (n: number) => `₹${Math.round(n).toLocaleString('en-IN')}`

function Slider({
  id,
  label,
  value,
  display,
  min,
  max,
  step,
  onChange,
}: {
  id: string
  label: string
  value: number
  display: string
  min: number
  max: number
  step: number
  onChange: (v: number) => void
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-semibold text-ink">
          {label}
        </label>
        <output htmlFor={id} className="whitespace-nowrap text-sm font-bold tabular-nums text-emerald-deep">
          {display}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 min-h-11 w-full cursor-pointer accent-emerald"
      />
    </div>
  )
}

export default function Calculator() {
  const [expenses, setExpenses] = useState(DEFAULTS.expenses)
  const [years, setYears] = useState(DEFAULTS.years)
  const [loansLakh, setLoansLakh] = useState(DEFAULTS.loansLakh)
  const [coverLakh, setCoverLakh] = useState(DEFAULTS.coverLakh)
  // Read first-touch attribution after mount so the prerendered href and the
  // hydrated href match; the WhatsApp message then carries the channel line.
  const [source, setSource] = useState('')
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydration-safe attribution read
    setSource(firstTouchSummary())
  }, [])

  const result = useMemo(() => {
    const inputs = {
      goal: 'family' as const,
      age: 35,
      dependants: 3,
      annualIncome: 0,
      monthlyExpenses: expenses,
      loans: loansLakh * LAKH,
      existingCover: coverLakh * LAKH,
      savings: 0,
      supportYears: years,
      childAge: 0,
      educationCostToday: 0,
      retireAge: 60,
      retirementMonthlyToday: 0,
      retirementSavings: 0,
    }
    return familyProtection(inputs, DEFAULT_ASSUMPTIONS)
  }, [expenses, years, loansLakh, coverLakh])

  const loanAmount = loansLakh * LAKH
  const coverAmount = coverLakh * LAKH
  const livingYears = result.lines.find((l) => l.key === 'expenses')?.amount ?? 0
  const need = result.need
  const gap = result.gap
  const covered = Math.min(need, coverAmount)
  const gapPct = need > 0 ? Math.min(100, (gap / need) * 100) : 0
  const coveredPct = Math.max(0, 100 - gapPct)

  const waMessage = [
    'Hi Jigisha ben, I checked the cover gap on your website.',
    `Monthly household expenses ${inr(expenses)}, support for ${years} years, loans ${formatINR(loanAmount)}, existing cover ${formatINR(coverAmount)}.`,
    gap > 0
      ? `The gap shown was ${formatINR(gap)}. Can we review this?`
      : 'On these numbers my cover looks enough. Can we still check nominations, contact details and plan terms?',
    ...(source ? [`How I found you: ${source}`] : []),
  ].join('\n')

  return (
    <section id="cover-gap" aria-labelledby="cover-gap-heading" className="scroll-mt-24 border-t border-border bg-white py-14 lg:py-24">
      <div className="container w-full">
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
          <div className="reveal-left">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-deep">Free instant estimate · no sign-up</p>
            <h2 id="cover-gap-heading" className="mb-4 font-display text-4xl font-extrabold leading-[1] tracking-[-0.03em] text-ink lg:text-6xl">
              What would your family need if your income <span className="text-emerald">stopped?</span>
            </h2>
            <p className="mb-6 max-w-lg text-sm leading-relaxed text-ink/65 sm:text-base">
              Move four sliders. See the gap in seconds — before you talk to anyone or share your phone number.
            </p>

            <div className="grid grid-cols-1 gap-x-4 gap-y-2.5 sm:grid-cols-2">
              {[
                'Uses your real expenses and loans',
                'Shows the maths, not a sales number',
                'Take it to a free chat if it is useful',
                'Nothing you enter is stored',
              ].map((benefit) => (
                <div key={benefit} className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sage">
                    <Check size={12} className="text-emerald-deep" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-ink/75">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-2 text-sm">
              <Link
                to="/protection-check"
                data-cta="assessment-protection-check"
                className="inline-flex min-h-11 items-center gap-1.5 font-bold text-emerald-deep transition-colors hover:text-emerald"
              >
                Want the full picture? Add education, savings and retirement
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link
                to="/calculators"
                data-cta="assessment-calculators"
                className="inline-flex min-h-11 items-center gap-1.5 font-bold text-emerald-deep transition-colors hover:text-emerald"
              >
                Planning a pension or college fees? Size the goal with the free calculators
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="reveal-right">
            <div className="rounded-3xl border border-border bg-paper p-5 shadow-card sm:p-7">
              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                <Slider
                  id="cover-expenses"
                  label="Monthly household expenses"
                  value={expenses}
                  display={inr(expenses)}
                  min={10000}
                  max={300000}
                  step={5000}
                  onChange={setExpenses}
                />
                <Slider
                  id="cover-years"
                  label="Years your family needs support"
                  value={years}
                  display={`${years} years`}
                  min={5}
                  max={30}
                  step={1}
                  onChange={setYears}
                />
                <Slider
                  id="cover-loans"
                  label="Loans outstanding"
                  value={loansLakh}
                  display={loansLakh === 0 ? 'None' : `${formatINR(loanAmount)}`}
                  min={0}
                  max={300}
                  step={5}
                  onChange={setLoansLakh}
                />
                <Slider
                  id="cover-cover"
                  label="Existing cover + savings"
                  value={coverLakh}
                  display={coverLakh === 0 ? 'None' : `${formatINR(coverAmount)}`}
                  min={0}
                  max={500}
                  step={5}
                  onChange={setCoverLakh}
                />
              </div>

              <div className="mt-6 rounded-2xl border border-border bg-white p-5">
                <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-1">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/50">Your cover gap</p>
                    <p
                      aria-live="polite"
                      className={`font-display text-4xl font-extrabold leading-none tracking-tight tabular-nums lg:text-5xl ${
                        gap > 0 ? 'text-ink' : 'text-emerald-deep'
                      }`}
                    >
                      {gap > 0 ? formatINR(gap) : 'No gap'}
                    </p>
                  </div>
                  <p className="text-right text-xs leading-snug text-ink/55">
                    Family need <span className="font-bold text-ink">{formatINR(need)}</span>
                  </p>
                </div>

                <div
                  className="mt-4 flex h-3 overflow-hidden rounded-full bg-ink/10"
                  role="img"
                  aria-label={gap > 0 ? `${formatINR(covered)} covered and ${formatINR(gap)} uncovered` : 'Full need covered on these numbers'}
                >
                  {coveredPct > 0 && (
                    <span className="h-full bg-emerald transition-[width] duration-300 ease-out" style={{ width: `${coveredPct}%` }} />
                  )}
                  {gapPct > 0 && (
                    <span className="h-full bg-ink/25 transition-[width] duration-300 ease-out" style={{ width: `${gapPct}%` }} />
                  )}
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] font-medium text-ink/60">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald" aria-hidden="true" /> Already covered {formatINR(covered)}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-ink/25" aria-hidden="true" /> Still to fill {formatINR(gap)}
                  </span>
                </div>

                <dl className="mt-4 space-y-1.5 border-t border-border pt-3 text-sm">
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-ink/65">Living costs for {years} years (at 6% inflation)</dt>
                    <dd className="whitespace-nowrap font-semibold tabular-nums text-ink">{formatINR(livingYears)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-ink/65">Loans to clear</dt>
                    <dd className="whitespace-nowrap font-semibold tabular-nums text-ink">{formatINR(loanAmount)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-3">
                    <dt className="text-ink/65">Existing cover + savings</dt>
                    <dd className="whitespace-nowrap font-semibold tabular-nums text-ink">− {formatINR(coverAmount)}</dd>
                  </div>
                </dl>
              </div>

              {gap === 0 && (
                <p className="mt-3 text-sm leading-relaxed text-ink/70">
                  On these numbers your cover is enough. It is still worth checking that nominations, contact details and plan terms are current — that is where most claim delays start.
                </p>
              )}

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={whatsappUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta="cover-gap-whatsapp"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-whatsapp-dark active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
                  Send these numbers to Jigisha on WhatsApp
                </a>
                <Link
                  to="/protection-check"
                  data-cta="cover-gap-full-check"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-bold text-ink transition-ui hover:border-emerald hover:text-emerald-deep"
                >
                  Run the full free Protection Check
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-md text-[11px] leading-relaxed text-ink/50">
                  Illustrative only: assumes 6% inflation and 7% return on the payout over the years you choose. Not a quote; LIC sets the actual premium and terms.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setExpenses(DEFAULTS.expenses)
                    setYears(DEFAULTS.years)
                    setLoansLakh(DEFAULTS.loansLakh)
                    setCoverLakh(DEFAULTS.coverLakh)
                  }}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-2 text-xs font-bold text-ink/55 transition-colors hover:text-emerald-deep"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
