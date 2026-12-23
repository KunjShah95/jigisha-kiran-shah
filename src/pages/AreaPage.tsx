import { Link, useParams } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Star, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSpotlight } from '../hooks/useSpotlight';
import { useSEO } from '../hooks/useSEO';
import { SITE_URL, PHONE_DISPLAY, ADDRESS, REVIEW_URL } from '../lib/seo';
import { AREA_UPDATED, formatPageDate } from '../lib/pageDates';
import { AREAS, getArea } from '../data/areas';
import { whatsappUrl } from '../lib/contact';
import CallbackCard from '../components/CallbackCard';
import { AREA_PLANS } from '../data/areaPlans';
import ShareButtons from '../components/ShareButtons';

const SERVICES = [
  'Term Life Insurance (Tech Term, Jeevan Amar)',
  'Retirement & Pension (Jeevan Akshay VII, Jeevan Umang)',
  'Child Education (Jeevan Tarun, Children\u2019s Money Back)',
  'Endowment & Money-Back (Jeevan Labh, Bima Shree)',
  'Health & Cancer Cover (Health Shield 907, New Cancer Cover 908)',
  'Claims assistance & policy servicing',
];

export default function AreaPage() {
  const { slug } = useParams<{ slug: string }>();
  const area = getArea(slug);
  const onMove = useSpotlight();

  useSEO({
    title: area
      ? area.seoTitle ?? `LIC Advisor in ${area.name}, Ahmedabad | Term, Pension, Child Plans`
      : 'Area not found',
    description: area
      ? area.seoDescription ?? `LIC advisor in ${area.name}, Ahmedabad for term, pension, child plans and claim help — Jigisha Kiran Shah, 22+ yrs, 2x MDRT. Free call: ${PHONE_DISPLAY}.`
      : 'The requested area page does not exist.',
    path: area ? `/areas/${area.slug}` : '/areas',
    keywords: area
      ? `LIC advisor ${area.name}, LIC agent ${area.name} Ahmedabad, life insurance ${area.name}, term insurance ${area.name}, pension plans ${area.name}`
      : undefined,
    breadcrumbLabel: area ? `LIC Advisor ${area.name}` : undefined,
    noindex: !area,
    jsonLd: area
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: area.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
          // One canonical business entity lives on the homepage
          // (`#business`). Area pages describe the *service* and point back to
          // it, so 12 pages don't invent 12 competing agencies for Google and
          // AI answer engines to reconcile.
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${SITE_URL}/areas/${area.slug}#service`,
            name: `LIC advisory in ${area.name}, Ahmedabad`,
            serviceType: `LIC agent and life insurance advisory in ${area.name}`,
            url: `${SITE_URL}/areas/${area.slug}`,
            description: area.intro,
            provider: { '@id': `${SITE_URL}/#business` },
            areaServed: { '@type': 'Place', name: `${area.name}, Ahmedabad` },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
              description: 'Free first consultation',
            },
          },
          // `author` and `dateModified` belong to the WebPage (a
          // CreativeWork), not to Service, which has neither property.
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${SITE_URL}/areas/${area.slug}#webpage`,
            url: `${SITE_URL}/areas/${area.slug}`,
            name: `LIC advisor in ${area.name}, Ahmedabad`,
            inLanguage: 'en-IN',
            dateModified: AREA_UPDATED,
            author: { '@id': `${SITE_URL}/#person` },
            about: { '@id': `${SITE_URL}/areas/${area.slug}#service` },
            isPartOf: { '@id': `${SITE_URL}/#website` },
          },
        ]
      : [],
  });
  useScrollReveal();

  if (!area) {
    return (
      <main className="pt-20 lg:pt-24 pb-16 lg:pb-24 bg-cream">
        <div className="container relative z-10 max-w-xl mx-auto text-center">
          <h1 className="text-center text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4">Area not found</h1>
          <p className="text-base text-gray-600 font-light mb-8">That service area does not exist.</p>
          <Link to="/areas" className="inline-flex items-center justify-center px-6 py-3 bg-midnight text-white text-sm font-bold rounded-full hover:bg-gold active:scale-[0.98] transition-ui min-h-11">See all areas served</Link>
        </div>
      </main>
    );
  }

  const others = AREAS.filter((a) => a.slug !== area.slug);

  return (
    <>
      <section className="pt-20 lg:pt-24 pb-10 lg:pb-14 bg-cream relative overflow-hidden">
        <div className="container relative z-10">
          <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-4">
            <Link to="/" className="hover:text-gold-dark">Home</Link>
            {' \u00b7 '}
            <Link to="/areas" className="hover:text-gold-dark">Areas Served</Link>
            {' \u00b7 '}
            <span aria-current="page">{area.name}</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4">
            {area.h1 ?? `LIC Advisor in ${area.name}, Ahmedabad`}
          </h1>
          <p className="text-sm text-gray-500 mb-4">
            By <Link rel="author" to="/about" className="font-semibold text-gold-dark underline underline-offset-2">Jigisha Kiran Shah</Link>, LIC advisor since 2004
            {' · '}Updated <time dateTime={AREA_UPDATED}>{formatPageDate(AREA_UPDATED)}</time>
          </p>
          <p className="prose-justify text-base lg:text-lg text-gray-600 leading-relaxed font-light">
            {area.intro}
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="tel:+919824025435"
              className="inline-flex items-center gap-2 bg-midnight text-white font-bold py-3 px-6 rounded-full text-sm hover:bg-midnight-light transition-colors min-h-11"
            >
              <Phone className="w-5 h-5" aria-hidden="true" /> Call {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappUrl(`Hi Jigisha ben, I live in ${area.name} and found you on your website. I'd like to discuss LIC insurance for my family.`)}
              data-cta="area-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-whatsapp text-white font-bold py-3 px-6 rounded-full text-sm hover:bg-whatsapp-dark transition-colors min-h-11"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" /> WhatsApp
            </a>
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white border border-border text-midnight font-bold py-3 px-6 rounded-full text-sm hover:border-gold/40 transition-colors min-h-11"
            >
              <Star className="w-5 h-5 text-gold-dark" aria-hidden="true" /> 5.0★ Google Reviews
            </a>
          </div>
          <ShareButtons
            url={`${SITE_URL}/areas/${area.slug}`}
            text={`LIC advisor in ${area.name}, Ahmedabad — Jigisha Kiran Shah:`}
          />
        </div>
      </section>

      <section className="py-8 lg:py-10 bg-white">
        <div className="container max-w-4xl">
          <CallbackCard context={`LIC advisor ${area.name} — /areas/${area.slug}`} />
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-white">
        <div className="container grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-4">
              LIC plans for {area.name} families
            </h2>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s} className="flex items-start gap-3 text-gray-600">
                  <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
            <Link
              to="/services"
              className="group/link inline-flex items-center gap-2 mt-6 text-sm font-bold text-gold-dark"
            >
              Compare all LIC plans <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5" aria-hidden="true" />
            </Link>
            {AREA_PLANS[area.slug]?.length ? (
              <>
                <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mt-10 mb-4">
                  What {area.name} families ask about most
                </h2>
                <ul className="space-y-4">
                  {AREA_PLANS[area.slug].map((plan) => (
                    <li key={plan.label} className="flex items-start gap-3 text-gray-600">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                      <span>
                        <Link to={plan.to} className="font-bold text-midnight hover:text-gold-dark underline-offset-2 hover:underline">
                          {plan.label}
                        </Link>{' '}
                        — <span className="font-light">{plan.why}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mt-10 mb-4">
              {area.name}: nearby landmarks & reach
            </h2>
            <ul className="flex flex-wrap gap-2 mb-4">
              {area.landmarks.map((l) => (
                <li key={l} className="px-3 py-1.5 bg-cream border border-border rounded-full text-sm text-gray-600">
                  {l}
                </li>
              ))}
            </ul>
            <p className="prose-justify text-gray-600 leading-relaxed font-light">{area.commute}</p>
          </div>
          <div>
            <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-4">
              Office &amp; directions
            </h2>
            <div className="rounded-2xl overflow-hidden border border-border shadow-sm">
              <iframe
                title={`Map of ${area.name}, Ahmedabad`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(area.mapQuery)}&output=embed`}
                width="100%"
                height="320"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="mt-4 p-5 bg-cream rounded-2xl border border-border">
              <p className="flex items-start gap-2 text-sm text-gray-600 mb-3">
                <MapPin className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                {ADDRESS}
              </p>
              <p className="text-sm text-gray-600 mb-4">Open Monday–Saturday, 9:00 AM–6:00 PM IST</p>
              <a
                href={REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-bold text-gold-dark hover:underline"
              >
                Get directions & read Google reviews →
              </a>
            </div>
            <p className="mt-4 text-sm text-gray-600">
              Need the LIC branch instead?{' '}
              <Link
                to="/guides/lic-offices-in-ahmedabad"
                className="font-bold text-gold-dark hover:underline underline-offset-2"
              >
                LIC office in {area.name}
              </Link>{' '}
              — address and how to find your servicing branch.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-cream">
        <div className="container max-w-3xl">
          <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-6">
            {area.name} — common questions
          </h2>
          <div className="space-y-4">
            {area.faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-2xl border border-border p-5">
                <h3 className="font-bold text-midnight mb-2">{f.q}</h3>
                <p className="prose-justify text-sm text-gray-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <h2 className="text-xl font-display font-bold text-midnight mt-10 mb-4">Also serving nearby</h2>
          <div className="flex flex-wrap gap-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/areas/${o.slug}`}
                onMouseMove={onMove}
                className="spotlight-card px-4 py-2 bg-white border border-border rounded-full text-sm font-bold text-midnight hover:border-gold/40 transition-colors relative overflow-hidden"
              >
                <span className="relative z-10">LIC Advisor {o.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
