import { Fragment, useSyncExternalStore } from 'react'
import { ArrowRight, MessageCircle, Phone, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import CoverSkyline from './CoverSkyline'
import { whatsappUrl } from '../lib/contact'
import { REVIEW_URL } from '../lib/seo'

// WhatsApp is the primary CTA: it was the only path that converted in the
// first year's analytics, while 0 completed the booking flow.
const HERO_WA_TEXT = "Hi Jigisha ben, I found you on your website. I'd like to check if my family's life cover is enough."

const HEADLINE = ['Is', 'your', 'family’s', 'life', 'cover', 'enough?']

// One number per idea, each checkable. Family and claim counts live once on
// /about and /reviews instead of being repeated in every section.
const PROOF = [
  { value: '2004', label: 'LIC agent since' },
  { value: '2×', label: 'MDRT · 2023 & 2024' },
  { value: '70+', label: 'Google reviews' },
] as const

/** Office hours are Mon–Sat 9 AM–6 PM IST (see seo.ts HOURS). Computed in
 *  Asia/Kolkata so it is right wherever the visitor is; rendered only after
 *  mount so prerendered HTML stays neutral. */
function officeStatus(): { open: boolean; text: string } {
  const parts = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const wd = parts.find((p) => p.type === 'weekday')?.value ?? ''
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0)
  const dayIdx = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(wd)
  const isWorkday = dayIdx >= 1 && dayIdx <= 6
  if (isWorkday && hour >= 9 && hour < 18) return { open: true, text: 'Open now · office hours till 6 PM' }
  if (isWorkday && hour < 9) return { open: false, text: 'Closed now · opens today at 9 AM' }
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const next = dayIdx === 6 || dayIdx === 0 ? 1 : dayIdx + 1
  return { open: false, text: `Closed now · opens ${names[next]} at 9 AM` }
}

type OfficeStatus = ReturnType<typeof officeStatus>

// Cached per hour so useSyncExternalStore's snapshot keeps a stable identity
// between renders (a fresh object every call would loop).
let statusCache: { key: string; value: OfficeStatus } | null = null
function officeStatusSnapshot(): OfficeStatus {
  const now = new Date()
  const key = `${now.toDateString()}-${now.getHours()}`
  if (!statusCache || statusCache.key !== key) statusCache = { key, value: officeStatus() }
  return statusCache.value
}
const emptySubscribe = () => () => {}

export default function Hero() {
  // Client-only value (office hours right now): null on the server/prerender,
  // real status after hydration — no effect, no hydration mismatch.
  const status = useSyncExternalStore<OfficeStatus | null>(
    emptySubscribe,
    officeStatusSnapshot,
    () => null,
  )

  return (
    <section className="on-forest relative isolate overflow-hidden bg-forest pt-24 text-white lg:pt-28">
      <div className="container">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,1.45fr)_minmax(420px,1fr)] lg:items-end lg:gap-14">
          <div>
            <p className="mb-4 text-left text-sm font-medium text-white/75">
              Life Insurance Advisor in Ahmedabad since 2004
            </p>
            <h1 className="font-display text-[2.9rem] font-extrabold leading-[0.98] tracking-[-0.035em] text-white sm:text-7xl lg:text-[5.25rem]" aria-label="Is your family's life cover enough?">
              <span aria-hidden="true">
                {HEADLINE.map((word, i) => (
                  <Fragment key={word}>
                    <span
                      className={`hero-word ${i === HEADLINE.length - 1 ? 'text-marigold' : ''}`}
                      style={{ '--hero-delay': `${i * 60}ms` } as React.CSSProperties}
                    >
                      {word}
                    </span>{' '}
                  </Fragment>
                ))}
              </span>
            </h1>
          </div>

          <div className="grid grid-cols-[9.5rem_minmax(0,1fr)] items-end gap-5 sm:grid-cols-[13rem_minmax(0,1fr)] lg:gap-6">
            <img
              src="/jigisha-portrait.webp"
              decoding="async"
              alt="Jigisha Kiran Shah, LIC advisor"
              width={528}
              height={660}
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
            <div>
            <p className="text-left text-base leading-snug text-white/85">
              Get a straight answer on WhatsApp from Jigisha Kiran Shah. Free to ask, no forms, no pressure.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={whatsappUrl(HERO_WA_TEXT)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="hero-whatsapp"
                className="cta-depth inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-whatsapp px-3 text-sm font-bold transition-ui hover:bg-whatsapp-dark active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href="tel:+919824025435"
                data-cta="hero-call"
                aria-label="Call +91 98240 25435"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-bold text-white transition-ui hover:border-white active:scale-[0.98]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call
              </a>
            </div>
            <p className="mt-3 flex items-center gap-2 text-left text-xs text-white/70">
              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 rounded-full ${status?.open ? 'bg-emerald-bright' : 'bg-white/40'}`}
              />
              {status ? status.text : 'Office hours: Monday–Saturday, 9 AM–6 PM'}
            </p>
            <a
              href="#cover-gap"
              data-cta="hero-cover-gap"
              className="mt-3 inline-flex items-center gap-1.5 text-left text-sm font-bold text-marigold underline decoration-marigold/50 underline-offset-4 transition-colors hover:decoration-marigold"
            >
              Not ready to chat? See your cover gap in 10 seconds
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-12">
          <CoverSkyline />
        </div>
      </div>

      {/* Credentials, stated once, each one checkable */}
      <div className="mt-10 border-t border-white/15 bg-forest-light/60 lg:mt-12">
        <div className="container flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <dl className="flex justify-between gap-6 sm:justify-start sm:gap-12">
            {PROOF.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs text-white/70">{label}</dt>
                <dd className="font-display text-2xl font-extrabold leading-none tracking-tight text-white sm:text-3xl">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-col gap-2 text-sm text-white/75 lg:items-end">
            <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
              <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium transition-colors hover:text-white">
                <span className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3.5 w-3.5 fill-marigold text-marigold" aria-hidden="true" />
                  ))}
                </span>
                5.0 on Google
              </a>
              <Link to="/reviews" className="font-medium underline underline-offset-2 transition-colors hover:text-white">Client stories</Link>
              <span>Licensed LIC agent</span>
            </span>
            <span>
              Already have an LIC policy, even from another agent?{' '}
              <Link to="/services/policy-review-claims" data-cta="hero-policy-review" className="font-bold text-white underline underline-offset-2 hover:text-marigold">
                Get it checked free
              </Link>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
