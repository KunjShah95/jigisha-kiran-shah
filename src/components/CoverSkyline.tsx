import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { DEFAULT_ASSUMPTIONS, formatINR, growingAnnuityPV, yearsCovered } from '../lib/protection'
import { whatsappUrl } from '../lib/contact'

/**
 * The hero's answer to its own question. Thirty bars, one per year of household
 * bills, each taller than the last because prices rise. Marigold bars are the
 * years the visitor's current cover would pay for.
 *
 * Same formulas and default assumptions as /protection-check. Deliberately
 * partial (no loans, savings or education goal), and the caption says so.
 */

const LAKH = 100_000
const YEARS = 30
const ADULT = 21
const { inflation, returnRate } = DEFAULT_ASSUMPTIONS

/** Slider values are round numbers, so drop the trailing zeros: ₹50 L, ₹1.5 Cr. */
const inr = (n: number) => formatINR(n).replace(/\.?0+(?= (?:L|Cr)$)/, '')

const HEIGHTS = Array.from({ length: YEARS }, (_, i) => {
  const max = (1 + inflation) ** (YEARS - 1)
  return ((1 + inflation) ** i / max) * 100
})

function Dial({
  id, label, value, display, min, max, step, onChange,
}: {
  id: string; label: string; value: number; display: string
  min: number; max: number; step: number; onChange: (n: number) => void
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm text-white/75">{label}</label>
        <output htmlFor={id} className="font-display text-lg font-bold tabular-nums text-white">{display}</output>
      </div>
      <input
        id={id}
        type="range"
        className="sky-range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={display}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--pct': `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties}
      />
    </div>
  )
}

export default function CoverSkyline() {
  const [coverLakh, setCoverLakh] = useState(50)
  const [monthly, setMonthly] = useState(40_000)
  const [childAge, setChildAge] = useState(4)

  const cover = coverLakh * LAKH
  const exact = yearsCovered(cover, monthly * 12, inflation, returnRate)
  // The epsilon keeps a cover that exactly funds N years from showing N-1.
  const years = Math.floor(exact + 1e-6)
  const beyond = years >= YEARS
  const yearsToAdult = ADULT - childAge
  const needed = growingAnnuityPV(monthly * 12, yearsToAdult, inflation, returnRate)
  const reaches = years >= yearsToAdult

  const yearText = years === 0 && cover > 0 ? 'under 1 year' : beyond ? `${YEARS}+ years` : `${years} ${years === 1 ? 'year' : 'years'}`
  const coverText = cover > 0 ? inr(cover) : 'no cover'
  const ageText = childAge === 0 ? 'under 1' : String(childAge)

  const message =
    `Hi Jigisha ben, I tried the cover check on your website. ` +
    `Life cover: ${coverText}. Monthly expenses: ${inr(monthly)}. Youngest child: ${ageText}. ` +
    `It says the money would last about ${yearText}. Can you check this properly for my family?`

  return (
    <div role="group" aria-label="Check how long your life cover would last">
      <div className="relative">
        <div className="lg:absolute lg:left-0 lg:top-0 lg:z-10 lg:max-w-md" aria-live="polite">
          <p className="text-left text-base text-white/75">
            {cover > 0 ? `${coverText} would run your home for` : 'With no cover, your home would run for'}
          </p>
          <p className="mt-1 text-left font-display text-6xl font-extrabold leading-none tracking-[-0.03em] tabular-nums text-marigold lg:text-7xl">
            {yearText}
          </p>
          <p className="mt-3 text-left text-base leading-snug text-white">
            {reaches
              ? `That takes your youngest child past ${ADULT}.`
              : years === 0
                ? `To see your youngest child to ${ADULT}, you need about ${inr(needed)}.`
                : `Your youngest child would be ${childAge + years}. To reach ${ADULT}, you need about ${inr(needed)}.`}
          </p>
        </div>

        <div aria-hidden="true" className="mt-6 flex h-36 items-end gap-[3px] sm:h-48 sm:gap-1.5 lg:mt-0 lg:h-[17rem] lg:gap-2">
          {HEIGHTS.map((h, i) => (
            <div key={i} className="sky-bar" style={{ height: `${h}%` }}>
              <div
                className="sky-lit"
                style={{ '--fill': Math.max(0, Math.min(1, exact - i)), '--i': i } as React.CSSProperties}
              />
            </div>
          ))}
        </div>

        {/* Child's age under the street, so the gap reads as a moment in life */}
        <div aria-hidden="true" className="relative h-9 border-t border-white/25 text-xs text-white/70">
          <span className="absolute left-0 top-2">Today</span>
          {[18, ADULT].map((age) => {
            const at = age - childAge
            if (at < 4) return null
            return (
              <span
                key={age}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center whitespace-nowrap transition-[left] duration-300 ease-out"
                style={{ left: `${(at / YEARS) * 100}%` }}
              >
                <span className="h-2 w-px bg-white/60" />
                <span className="font-medium text-white">
                  {age === 18 ? <><span className="hidden sm:inline">Child turns </span>18</> : age}
                </span>
              </span>
            )
          })}
          <span className="absolute right-0 top-2">{YEARS} yrs</span>
        </div>
      </div>

      <div className="mt-4 grid gap-x-10 gap-y-2 sm:grid-cols-3">
        <Dial id="sky-cover" label="Life cover you have" value={coverLakh} display={cover > 0 ? inr(cover) : 'None'} min={0} max={300} step={5} onChange={setCoverLakh} />
        <Dial id="sky-monthly" label="Monthly home expenses" value={monthly} display={inr(monthly)} min={10_000} max={200_000} step={5_000} onChange={setMonthly} />
        <Dial id="sky-child" label="Youngest child’s age" value={childAge} display={ageText} min={0} max={17} step={1} onChange={setChildAge} />
      </div>

      <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        <p className="max-w-2xl text-left text-xs leading-relaxed text-white/65">
          Rough estimate, not a quote. Assumes expenses rise 6% a year and the money earns 7%. Loans, savings
          and college fees are not counted here.{' '}
          <Link to="/protection-check" data-cta="skyline-full-check" className="font-bold text-white underline underline-offset-2 hover:text-marigold">
            Do the full check <ArrowRight className="inline h-3 w-3" aria-hidden="true" />
          </Link>
        </p>
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          data-cta="skyline-whatsapp"
          className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-bold text-white transition-ui hover:border-marigold hover:text-marigold active:scale-[0.98]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send these numbers to Jigisha
        </a>
      </div>
    </div>
  )
}
