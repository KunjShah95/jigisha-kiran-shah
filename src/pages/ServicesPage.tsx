import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import LifeMoments from '../components/LifeMoments'
import FAQ from '../components/FAQ'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'
import { useSpotlight } from '../hooks/useSpotlight'
import { SITE_URL, FAQS, faqJsonLd } from '../lib/seo'
import { MessageCircle } from 'lucide-react'
import { whatsappUrl } from '../lib/contact'
import { SERVICE_PAGES } from '../data/servicePages'

/** Jobs on a policy someone already owns. Everything else here is new cover. */
const SERVICING = new Set([
  'policy-review-claims',
  'lic-policy-revival',
  'nominee-change',
  'lic-policy-tracing',
  'nri-lic-services',
  'lic-policy-loan',
  'lic-address-name-change',
  'lic-surrender',
])

const DETAILED = SERVICE_PAGES.filter((p) => p.sections?.length)
const GROUPS = [
  {
    heading: 'Servicing an existing LIC policy',
    intro:
      'Already hold a LIC policy — yours, a parent’s, or one whose agent has disappeared? These are the jobs that decide whether a claim is paid in weeks or in months, and they are handled for any LIC policy regardless of who sold it.',
    pages: DETAILED.filter((p) => SERVICING.has(p.slug)),
  },
  {
    heading: 'Cover for your family and business',
    intro: 'Starting something new? Each page explains one goal in plain words before you talk about a plan.',
    pages: DETAILED.filter((p) => !SERVICING.has(p.slug)),
  },
]

export default function ServicesPage() {
  const onMove = useSpotlight()
  useSEO({
    title: 'Life Insurance Advice in Ahmedabad | Family Goals Explained',
    description:
      'Kanyadaan, college fees, family cover, pension and savings, explained in plain words by Jigisha Kiran Shah, LIC advisor in Ahmedabad. Free first chat.',
    ogTitle: 'LIC Insurance Plans & Services Ahmedabad',
    ogDescription:
      'Term life, retirement, ULIP, pension, child education & health insurance in Ahmedabad. Compare LIC plans with expert advisor Jigisha Kiran Shah. Free consultation.',
    path: '/services',
    keywords:
      'life insurance advice Ahmedabad, kanyadaan planning, child education planning, pension planning, term insurance Ahmedabad',
    breadcrumbLabel: 'Services',
    jsonLd: [
      faqJsonLd(FAQS.slice(0, 5)),
      {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'LIC Insurance Services in Ahmedabad',
        itemListElement: SERVICE_PAGES.map((p, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: p.h1,
          url: `${SITE_URL}/services/${p.slug}`,
        })),
      },
    ],
  })
  useScrollReveal()

  return (
    <>
      <LifeMoments page />

      {/* Servicing work for policies already owned. Kept separate from the plan
          cards above because the visitor is not shopping for a product —
          they are trying to fix, find or claim something. */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container">
          {GROUPS.map((group) => (
          <div key={group.heading} className="mb-16 last:mb-0">
            <h2 className="text-4xl lg:text-5xl font-display font-extrabold leading-[1.05] tracking-[-0.03em] text-ink mb-4">
              {group.heading}
            </h2>
            <p className="text-base text-gray-600 font-light leading-relaxed max-w-3xl mb-8">{group.intro}</p>
            <div className="grid md:grid-cols-2 gap-4">
              {group.pages.map((p) => (
                <Link
                  key={p.slug}
                  to={`/services/${p.slug}`}
                  onMouseMove={onMove}
                  className="spotlight-card group flex flex-col justify-between bg-white rounded-2xl border border-border p-6 hover:border-gold/40 hover:shadow-lg transition-ui relative overflow-hidden"
                >
                  <div className="relative z-10">
                    <h3 className="font-display font-bold text-lg text-midnight mb-2 group-hover:text-gold-dark transition-colors">
                      {p.h1}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed font-light">{p.description}</p>
                  </div>
                  <span className="relative z-10 inline-flex items-center gap-2 mt-4 text-sm font-bold text-gold-dark">
                    What it involves <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
          ))}
        </div>
      </section>

      <section className="on-forest py-14 lg:py-20 bg-forest text-white">
        <div className="container flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="text-center sm:text-left font-display text-3xl font-extrabold tracking-[-0.03em] lg:text-5xl">Not sure which one you need?</h2>
            <p className="mt-3 max-w-xl text-base text-white/75">Tell Jigisha about your family in a message. She will point you to the right plan, or tell you if you don’t need one.</p>
          </div>
          <a
            href={whatsappUrl('Hi Jigisha ben, I am not sure which cover my family needs. Can you help?')}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="services-whatsapp"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-whatsapp-dark"
          >
            <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>
      </section>

      <FAQ compact />
    </>
  )
}
