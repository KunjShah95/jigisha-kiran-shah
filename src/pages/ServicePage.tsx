import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { trackEvent } from '../lib/analytics';
import { Phone, MessageCircle, ArrowRight, CheckCircle2, Star, ExternalLink, } from 'lucide-react';
import { pageWhatsAppText, whatsappUrl } from '../lib/contact';
import { NextSteps } from '../components/lead-fields';
import ScrollProgress from '../components/ScrollProgress';
import CallbackCard from '../components/CallbackCard';
import ShareButtons from '../components/ShareButtons';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSEO } from '../hooks/useSEO';
import { SITE_URL, PHONE_DISPLAY, REVIEW_URL } from '../lib/seo';
import { serviceUpdated, formatPageDate } from '../lib/pageDates';
import { services } from '../data/services';
import { SERVICE_PAGES, getServicePage } from '../data/servicePages';
import { MOMENTS } from '../data/moments';

const OFFICIAL_SOURCES = [
  { label: 'LIC of India — plans & brochures', href: 'https://licindia.in/' },
  { label: 'IRDAI — insurance regulator', href: 'https://irdai.gov.in/' },
  { label: 'Bima Bharosa — IRDAI grievance portal', href: 'https://bimabharosa.irdai.gov.in/' },
];

/**
 * Service slug → page-specific Open Graph image (1200×630 cards in public/og/).
 * Absolute URLs because crawlers and social scrapers resolve og:image against
 * their own request, not the page's base. Slugs not listed fall back to the
 * site-wide default in useSEO.
 */
const OG_BY_SLUG: Record<string, string> = {
  retirement: 'https://www.jigishakiranshah.in/og/services-retirement.png',
  'term-insurance': 'https://www.jigishakiranshah.in/og/services-term-insurance.png',
  'child-education': 'https://www.jigishakiranshah.in/og/services-child-education.png',
  'health-insurance': 'https://www.jigishakiranshah.in/og/services-health-insurance.png',
  'life-insurance': 'https://www.jigishakiranshah.in/og/services-life-insurance.png',
};

/** Service slug → contact-form objective, so "Book" preselects the right goal. */
const CONTACT_OBJECTIVE: Record<string, string> = {
  kanyadaan: 'child',
  'life-insurance': 'term',
  'family-financial-protection': 'review',
  'term-insurance': 'term',
  retirement: 'retirement',
  'child-education': 'child',
  'wealth-creation': 'savings',
  'health-insurance': 'health',
  'money-back': 'savings',
  'corporate-insurance': 'business',
  'keyman-insurance': 'business',
  'partnership-insurance': 'business',
  'employer-employee-insurance': 'business',
  'business-insurance-gidc-vatva': 'business',
  'policy-review-claims': 'review',
  // Servicing pages: the visitor already owns a policy and wants a review.
  'lic-policy-revival': 'review',
  'nominee-change': 'review',
  'lic-policy-tracing': 'claim',
  'nri-lic-services': 'review',
  'lic-policy-loan': 'review',
  'lic-address-name-change': 'review',
  'lic-surrender': 'review',
};

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const meta = getServicePage(slug);
  const service = services.find((s) => s.id === (meta?.productsFrom ?? slug));
  // Same date as sitemap lastmod (lib/pageDates) — schema and byline agree.
  const pageUpdated = meta ? serviceUpdated(meta) : undefined;

  useSEO({
    title: meta ? meta.title : 'Service not found',
    description: meta
      ? meta.description
      : 'The requested LIC plan page does not exist.',
    path: meta ? `/services/${meta.slug}` : '/services',
    // Shared card per service; undefined keeps useSEO's site-wide default.
    ogImage: meta ? OG_BY_SLUG[meta.slug] : undefined,
    keywords: meta ? meta.keywords : undefined,
    breadcrumbLabel: meta ? meta.h1 : undefined,
    noindex: !meta,
    jsonLd: meta
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: meta.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${SITE_URL}/services/${meta.slug}#service`,
            name: `${meta.h1} — Jigisha Kiran Shah, LIC Advisor`,
            serviceType: meta.targetQuery,
            description: meta.description,
            url: `${SITE_URL}/services/${meta.slug}`,
            provider: { '@id': `${SITE_URL}/#business` },
            areaServed: { '@type': 'City', name: 'Ahmedabad' },
            offers: {
              '@type': 'Offer',
              price: '0',
              priceCurrency: 'INR',
              description: 'Free initial consultation',
            },
          },
          // `author` and `dateModified` are WebPage (CreativeWork) properties;
          // Service does not define them, so they live on their own node.
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${SITE_URL}/services/${meta.slug}#webpage`,
            url: `${SITE_URL}/services/${meta.slug}`,
            name: meta.title,
            inLanguage: 'en-IN',
            dateModified: pageUpdated,
            author: { '@id': `${SITE_URL}/#person` },
            about: { '@id': `${SITE_URL}/services/${meta.slug}#service` },
            isPartOf: { '@id': `${SITE_URL}/#website` },
          },
        ]
      : [],
  });
  useScrollReveal();

  // One event per service page view, so enquiries can be compared with the
  // traffic each service page actually receives.
  useEffect(() => {
    if (meta) trackEvent('service_page_view', { service: meta.slug });
  }, [meta]);

  if (!meta) {
    return (
      <main style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h1>Service not found</h1>
        <p><Link to="/services">Compare all LIC plans</Link></p>
      </main>
    );
  }

  const others = SERVICE_PAGES.filter((s) => s.slug !== meta.slug);
  const moment = MOMENTS.find((m) => m.to === `/services/${meta.slug}`);

  return (
    <>
      <ScrollProgress />
      <section className="pt-24 lg:pt-32 pb-14 lg:pb-20 bg-paper relative overflow-hidden">
        <div className="container relative z-10 text-center">
          <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-6">
            <Link to="/" className="hover:text-gold-dark">Home</Link>
            {' · '}
            <Link to="/services" className="hover:text-gold-dark">Services</Link>
            {' · '}
            <span aria-current="page">{meta.h1}</span>
          </nav>
          <p className="mb-3 text-center text-base font-medium text-emerald">
            {moment ? (
              <span lang="gu" className="block text-5xl font-bold leading-[1.3] lg:text-7xl">{moment.gu}</span>
            ) : (
              meta.tagline ?? service?.tagline ?? 'Policy servicing'
            )}
          </p>
          <h1 className="mx-auto mb-5 max-w-5xl text-balance text-center font-display text-4xl font-extrabold leading-[1.04] tracking-[-0.03em] text-ink lg:text-6xl">
            {meta.h1}
          </h1>
          <p className="mb-8 text-center text-sm text-gray-500">
            By <Link rel="author" to="/about" className="font-semibold text-gold-dark underline underline-offset-2">Jigisha Kiran Shah</Link>, LIC advisor since 2004
            {pageUpdated && <> · Updated <time dateTime={pageUpdated}>{formatPageDate(pageUpdated)}</time></>}
          </p>
          {meta.intro.map((p, i) => (
            <p key={i} className={`mx-auto mb-4 max-w-3xl text-center leading-relaxed ${i === 0 ? 'text-xl font-medium text-ink lg:text-2xl' : 'text-base text-ink/75 lg:text-lg'}`}>
              {p}
            </p>
          ))}
          {meta.answer && (
            <div className="mx-auto mt-8 max-w-4xl rounded-3xl bg-white px-6 py-6 lg:px-10">
              <h2 className="mb-1 text-center text-sm font-bold text-emerald">In short</h2>
              <p className="text-center text-base leading-relaxed text-ink lg:text-lg">{meta.answer}</p>
            </div>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="tel:+919824025435"
              data-cta="service-call"
              className="inline-flex items-center gap-2 bg-midnight text-white font-bold py-3 px-6 rounded-full text-sm hover:bg-midnight-light transition-colors min-h-11"
            >
              <Phone className="w-5 h-5" aria-hidden="true" /> Call {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappUrl(pageWhatsAppText(`/services/${meta.slug}`))}
              data-cta="service-whatsapp"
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
          <div className="flex justify-center">
            <ShareButtons
              url={`${SITE_URL}/services/${meta.slug}`}
              text={`${meta.h1} — Jigisha Kiran Shah, LIC advisor in Ahmedabad:`}
            />
          </div>
        </div>
      </section>

      {service && service.id === 'policy-review-claims' && (
        <section className="py-10 lg:py-14 bg-white">
          <div className="container max-w-4xl">
            <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-6">
              What the review &amp; claim help includes
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              {service.products.map((p) => (
                <div key={p.name} className="p-6 bg-cream rounded-2xl border border-border">
                  <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark mb-1">
                    {p.type}
                  </div>
                  <h3 className="font-bold text-midnight text-lg mb-2">{p.name}</h3>
                  <p className="text-sm text-gray-600 mb-4 leading-relaxed">{p.description}</p>
                  <ul className="space-y-2">
                    {p.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" aria-hidden="true" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {meta.officialSources && meta.officialSources.length > 0 && (
        <section className="py-8 bg-white" aria-labelledby="official-product-sources">
          <div className="container max-w-4xl rounded-2xl border border-border bg-cream/60 p-5 sm:p-6">
            <h2 id="official-product-sources" className="text-lg font-display font-bold text-midnight mb-2">Check LIC’s current product documents</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">Plan availability and conditions can change. Confirm the latest brochure and policy wording before applying.</p>
            <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-x-5 gap-y-2">
              {meta.officialSources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-dark underline underline-offset-4 hover:text-midnight">
                    {source.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Process pages (revival, nominee, claims) explain how something is done;
          they have no plan cards to show, so they use these blocks instead. */}
      {meta.sections?.length ? (
        <section className="py-10 lg:py-14 bg-white">
          <div className="container max-w-3xl space-y-14">
            {meta.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-4 text-center">{sec.heading}</h2>
                {sec.intro && (
                  <p className="mx-auto mb-4 max-w-3xl text-center text-base leading-relaxed text-ink/75 lg:text-lg">{sec.intro}</p>
                )}
                {sec.items && (
                  <ul className={meta.slug === 'kanyadaan' ? 'grid gap-3 md:grid-cols-3' : 'mx-auto max-w-3xl space-y-3'}>
                    {sec.items.map((item, i) => (
                      <li key={item} className={meta.slug === 'kanyadaan' ? 'flex flex-col items-center gap-4 rounded-3xl bg-paper px-6 py-8 text-center text-base leading-relaxed text-ink' : 'flex items-start gap-3 text-sm text-gray-700 leading-relaxed'}>
                        <span className="shrink-0 w-6 h-6 rounded-full bg-gold/10 text-gold-dark text-xs font-bold flex items-center justify-center mt-0.5">
                          {sec.numbered ? i + 1 : '·'}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.links && (
                  <ul className="grid sm:grid-cols-2 gap-3">
                    {sec.links.map((l) => (
                      <li key={l.to}>
                        <Link
                          to={l.to}
                          data-cta={`service-hub-${meta.slug}`}
                          className="group flex h-full flex-col gap-1 rounded-2xl border border-border bg-cream p-5 hover:border-gold/50 transition-colors"
                        >
                          <span className="flex items-center justify-between gap-2 font-bold text-midnight">
                            {l.label}
                            <ArrowRight className="w-4 h-4 text-gold-dark shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                          </span>
                          <span className="text-sm text-gray-600 leading-relaxed">{l.note}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {(moment || service) && service?.id !== 'policy-review-claims' && (
        <section className="on-forest bg-forest py-14 text-white lg:py-20">
          <div className="container text-center">
            <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-5xl">
              Which plan fits you? That depends on three things.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-center text-base text-white/80 lg:text-lg">
              Your age, the amount and the year you need it. Send them to Jigisha and get a clear answer, with the official plan document to read.
            </p>
            <a
              href={whatsappUrl(`Hi Jigisha ben, I read about "${meta.h1}" on your website. My age is __, I need about ₹__ and I need it by the year __. Which plan fits me?`)}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="service-which-plan"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-whatsapp px-7 text-sm font-bold transition-ui hover:bg-whatsapp-dark active:scale-[0.98]"
            >
              <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" /> Ask which plan fits me
            </a>
          </div>
        </section>
      )}

      <section className="py-8 lg:py-10 bg-white">
        <div className="container max-w-4xl">
          <CallbackCard
            objective={CONTACT_OBJECTIVE[meta.slug]}
            context={`${meta.h1} — /services/${meta.slug}`}
          />
        </div>
      </section>

      <section className="py-10 lg:py-14 bg-cream">
        <div className="container max-w-3xl">
          <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-6 text-center">
            Common questions
          </h2>
          <div className="space-y-4">
            {meta.faqs.map((f) => (
              <div key={f.q} className="bg-white rounded-2xl border border-border p-5">
                <h3 className="font-bold text-midnight mb-2">{f.q}</h3>
                <p className="prose-justify text-sm text-gray-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          {meta.relatedPost && (
            <Link
              to={meta.relatedPost.to}
              className="group flex items-center justify-between gap-4 mt-6 p-5 bg-midnight rounded-2xl border border-white/10 hover:border-gold/40 transition-colors"
            >
              <span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-bright mb-1">
                  Related reading
                </span>
                <span className="font-bold text-white group-hover:text-emerald-bright transition-colors">
                  {meta.relatedPost.label}
                </span>
              </span>
              <ArrowRight className="w-5 h-5 text-emerald-bright shrink-0 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
          )}
          {meta.articles && (
            <nav aria-label="Articles on this topic" className="mt-6 rounded-2xl border border-border bg-white p-5">
              <h2 className="font-display text-lg font-bold text-midnight">Read more on this topic</h2>
              <ul className="mt-2">
                {meta.articles.map((a) => (
                  <li key={a.to}>
                    <Link to={a.to} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold-dark underline underline-offset-4 hover:text-midnight">
                      {a.label}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            <div className="bg-white rounded-2xl border border-border p-5">
              <NextSteps />
              <Link
                to="/contact"
                state={{ objective: CONTACT_OBJECTIVE[meta.slug] ?? '' }}
                data-cta="service-book"
                className="mt-4 inline-flex items-center gap-2 bg-midnight text-white font-bold py-3 px-5 rounded-full text-sm hover:bg-gold transition-colors min-h-11"
              >
                Book a free consultation <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="bg-white rounded-2xl border border-border p-5">
              <p className="text-[11px] font-bold uppercase tracking-wider mb-2 text-gold-dark">Check the official terms</p>
              <p className="text-xs text-gray-600 leading-relaxed mb-3">
                Plan features on this page are simplified summaries. Benefits, bonus rates, eligibility and
                exclusions are set by LIC and can change — always read the current sales brochure and policy
                document before you buy.
              </p>
              <ul className="space-y-2 text-sm">
                {OFFICIAL_SOURCES.map((src) => (
                  <li key={src.href}>
                    <a href={src.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-midnight hover:text-gold-dark">
                      {src.label} <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <h2 className="text-xl font-display font-bold text-midnight mt-10 mb-4 text-center">More ways Jigisha can help</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/services/${o.slug}`}
                className="px-4 py-2 bg-white border border-border rounded-full text-sm font-bold text-midnight hover:border-gold/40 transition-colors"
              >
                {o.h1}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
