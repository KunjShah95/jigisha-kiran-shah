import { useSyncExternalStore } from 'react'
import { ArrowRight, BadgeCheck, MessageCircle, Phone, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { whatsappUrl } from '../lib/contact'
import { LIC_AGENT_CODE, REVIEW_URL } from '../lib/seo'

// WhatsApp is the primary CTA: it was the only path that converted in the
// first year's analytics, while 0 completed the booking flow.
const HERO_WA_TEXT = "Hi Jigisha ben, I found you on your website. I'd like to check if my family's life cover is enough."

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
    <section className="relative isolate overflow-hidden bg-paper pt-24 lg:pt-28">
      {/* Quiet depth: one soft sage wash behind the photo column, no blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-y-0 right-0 hidden w-[44%] bg-sage/40 lg:block" />
      </div>

      <div className="container relative">
        <div className="grid items-center gap-10 pb-14 lg:grid-cols-[minmax(0,1.1fr)_minmax(360px,0.9fr)] lg:gap-16 lg:pb-20">
          <div className="max-w-2xl">
            <p className="mb-5 text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-deep">
              LIC Agent &amp; Life Insurance Advisor · Ahmedabad · Since 2004 · Agent {LIC_AGENT_CODE}
            </p>
            <h1 className="font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink sm:text-6xl lg:text-[4.2rem]" aria-label="Is your family's life cover enough?">
              <span aria-hidden="true"><span className="hero-word" style={{ '--hero-delay': '0ms' } as React.CSSProperties}>Is</span>{' '}<span className="hero-word" style={{ '--hero-delay': '60ms' } as React.CSSProperties}>your</span>{' '}<span className="hero-word" style={{ '--hero-delay': '120ms' } as React.CSSProperties}>family&rsquo;s</span>{' '}<span className="hero-word" style={{ '--hero-delay': '180ms' } as React.CSSProperties}>life</span>{' '}<span className="hero-word" style={{ '--hero-delay': '240ms' } as React.CSSProperties}>cover</span>{' '}<span className="hero-word text-emerald" style={{ '--hero-delay': '300ms' } as React.CSSProperties}>enough?</span></span>
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-ink/65 sm:text-lg">
              Get a straight answer on WhatsApp from Jigisha Kiran Shah. Free to ask, no forms, no pressure.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={whatsappUrl(HERO_WA_TEXT)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="hero-whatsapp"
                className="cta-depth inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-bold text-white transition-ui hover:bg-whatsapp-dark active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href="tel:+919824025435"
                data-cta="hero-call"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-ink/15 bg-white px-6 py-3.5 text-sm font-bold text-ink transition-colors hover:border-emerald hover:text-emerald-deep"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call +91 98240 25435
              </a>
            </div>
            <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-ink/70">
              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 rounded-full ${status?.open ? 'bg-emerald' : 'bg-ink/30'}`}
              />
              {status ? status.text : 'Office hours: Monday–Saturday, 9 AM–6 PM'}
            </p>
          </div>

          <figure className="relative mx-auto w-full max-w-[30rem] lg:ml-auto">
            <div className="relative overflow-hidden rounded-2xl bg-white p-2 shadow-card ring-1 ring-border">
              {/* The MDRT felicitation frame, cropped to Jigisha, the certificate
                  and the LIC official. WebP copy is ~50% smaller. */}
              <picture className="block overflow-hidden rounded-lg">
                <source srcSet="/hero-mrdt.webp" type="image/webp" />
                <img
                  src="/hero-mrdt.jpg"
                  alt="Jigisha Kiran Shah, holding a bouquet, beside the MDRT 2023 certificate at the LIC felicitation in Ahmedabad"
                  width={610}
                  height={762}
                  loading="eager"
                  decoding="async"
                  className="aspect-[5/4] w-full object-cover object-center sm:aspect-[4/5]"
                />
              </picture>
              <figcaption className="flex items-center gap-2.5 px-3 py-3 sm:px-4">
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-sage px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-emerald-deep">
                  <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  2× MDRT
                </span>
                <span className="text-[11px] leading-snug text-ink/70">
                  Felicitated by LIC, Ahmedabad · 2023 &amp; 2024
                </span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>

      {/* Proof strip — the credentials, stated once, directly under the hero */}
      <div className="border-t border-border bg-white/60">
        <div className="container">
          <dl className="grid grid-cols-3 divide-x divide-border">
            {PROOF.map(({ value, label }) => (
              <div key={label} className="py-5 pl-4 first:pl-0 sm:px-6">
                <dt className="font-display text-2xl font-extrabold leading-none tracking-tight text-ink sm:text-[1.75rem]">{value}</dt>
                <dd className="mt-1.5 text-xs text-ink/70">{label}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border py-3.5 text-xs text-ink/70">
            <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium transition-colors hover:text-emerald-deep">
              <span className="flex gap-0.5" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-3 w-3 fill-emerald text-emerald" aria-hidden="true" />
                ))}
              </span>
              5.0 on Google
              <ArrowRight className="h-3 w-3" aria-hidden="true" />
            </a>
            <span className="hidden sm:inline text-ink/30" aria-hidden="true">·</span>
            <Link to="/reviews" className="font-medium underline underline-offset-2 transition-colors hover:text-emerald-deep">
              Client stories
            </Link>
            <span className="hidden sm:inline text-ink/30" aria-hidden="true">·</span>
            <span>
              Already have an LIC policy, even from another agent?{' '}
              <Link to="/services/policy-review-claims" data-cta="hero-policy-review" className="font-bold text-emerald-deep underline underline-offset-2 hover:text-emerald">
                Get it checked free
              </Link>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}