import { Link } from 'react-router-dom'
import { ArrowRight, MessageCircle, Phone, Clock } from 'lucide-react'
import Hero from '../components/Hero'
import ScrollProgress from '../components/ScrollProgress'
import AdvisorProcess from '../components/AdvisorProcess'
import WhyUs from '../components/WhyUs'
import VerifyAdvisor from '../components/VerifyAdvisor'
import Calculator from '../components/Calculator'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import LifeMoments from '../components/LifeMoments'
import { useScrollReveal } from '../hooks/useScrollReveal'
import { useSEO } from '../hooks/useSEO'
import { faqJsonLd, localBusinessJsonLd, websiteJsonLd, personJsonLd } from '../lib/seo'
import { whatsappUrl } from '../lib/contact'
import { POST_INDEX } from '../data/postIndex'

export default function HomePage() {
  useSEO({
    title: 'LIC Agent in Ahmedabad | Jigisha Kiran Shah, 2x MDRT',
    description:
      'LIC agent in Ahmedabad since 2004. Life, pension and family protection advice from Jigisha Kiran Shah. Free to ask: WhatsApp or call +91 98240 25435.',
    ogTitle: 'Jigisha Kiran Shah — LIC Agent in Ahmedabad, Shela',
    ogDescription:
      'Trusted LIC advisor in Ahmedabad: term insurance, retirement & pension plans, child education. 22+ yrs, 2x MDRT, 5.0★ rated. Free consultation.',
    path: '/',
    htmlLang: 'en-IN',
    alternateLanguages: { 'en-IN': '/', 'gu-IN': '/gu', 'hi-IN': '/hi', 'x-default': '/' },
    keywords:
      'LIC agent in Ahmedabad, LIC agent Ahmedabad, LIC agent near me, LIC advisor, LIC advisor near me, insurance advisor near me, insurance agent in Ahmedabad, life insurance advisor Ahmedabad, life insurance consultant Ahmedabad, insurance advisor Ahmedabad, insurance agent Ahmedabad, financial protection advisor Ahmedabad, LIC advisor Ahmedabad, life insurance agent Ahmedabad, life insurance agency Shela, LIC agent Shela, life insurance agent Shela, best LIC agent Ahmedabad, retirement planning Ahmedabad, term insurance Ahmedabad, pension plans Gujarat, Jigisha Kiran Shah',
    jsonLd: [websiteJsonLd(), localBusinessJsonLd(), personJsonLd(), faqJsonLd()],
  })
  useScrollReveal()

  return (
    <>
      <ScrollProgress />
      <Hero />
      <LifeMoments />
      <WhyUs />
      <Testimonials />
      <AdvisorProcess />
      <VerifyAdvisor />
      <Calculator />

      {/* Stories & guides preview — internal linking: lifts pages/visit and
          distributes homepage authority to blog posts */}
      <section aria-label="Stories and guides" className="py-14 lg:py-24 bg-paper border-t border-border">
        <div className="container">
          <div className="mb-8 flex flex-col items-center gap-4 text-center lg:mb-12">
            <h2 className="font-display text-4xl font-extrabold tracking-[-0.03em] text-ink lg:text-6xl leading-[1] max-w-3xl text-center">
              22 years of lessons, <span className="text-emerald">plainly told.</span>
            </h2>
            <Link
              to="/blog"
              className="group/link hidden sm:inline-flex items-center gap-2 text-sm font-bold text-emerald-deep shrink-0"
            >
              All stories
              <ArrowRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
          <Link
            to="/services/kanyadaan"
            data-cta="home-kanyadaan"
            className="group flex min-h-60 flex-col justify-between gap-8 rounded-3xl bg-emerald p-6 text-white transition-ui hover:bg-emerald-deep lg:p-8"
          >
            <span className="text-sm text-white/85">For your daughter</span>
            <span className="flex items-end justify-between gap-4">
              <span className="font-display text-3xl font-extrabold leading-[1.02] tracking-tight lg:text-4xl">Kanyadaan: her day should not need a loan</span>
              <ArrowRight className="h-6 w-6 shrink-0 transition-transform duration-200 ease-out group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
          <div className="border-t border-ink/15">
            {POST_INDEX.filter((p) => p.kind === 'story' && !p.title.includes('Jeevan')).slice(0, 4).map((post, i) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                data-cta={`home-story-${post.slug}`}
                className={`group flex items-start gap-4 border-b border-ink/15 py-5 ${
                  i === 3 ? 'hidden sm:flex' : 'flex'
                }`}
              >
                <span className="hidden font-display tabular-nums shrink-0 pt-0.5" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-display text-lg font-bold tracking-tight text-ink leading-snug lg:text-xl group-hover:text-emerald-deep transition-colors">
                    {post.title}
                  </span>
                  <span className="mt-1.5 flex items-center gap-2 text-sm text-ink/65">
                    <span className="text-emerald-deep">{post.targetQuery}</span>
                    <span aria-hidden="true">·</span>
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {post.readMinutes} min read
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 text-emerald-deep shrink-0 mt-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-ui" aria-hidden="true" />
              </Link>
            ))}
          </div>
          </div>
          <Link
            to="/blog"
            className="mt-5 sm:hidden inline-flex items-center gap-2 text-sm font-bold text-emerald-deep"
          >
            All stories
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <FAQ searchable />

      <section aria-label="Book a consultation" className="on-forest bg-forest text-white py-16 lg:py-28">
        <div className="container">
          <div className="flex flex-col items-center gap-8 text-center">
            <div>
              <h2 className="text-center font-display text-5xl font-extrabold tracking-[-0.035em] leading-[0.98] lg:text-[5.25rem]">
                Talk to Jigisha <span className="text-marigold">today.</span>
              </h2>
              <p className="mx-auto mt-5 max-w-md text-base text-white/75">
                Free to ask. Open Mon–Sat 9 AM–9 PM, Sun 9 AM–2 PM. Office at Orchid Legacy, Shela, Ahmedabad.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl("Hi Jigisha ben, I found you on your website. I'd like to book a free consultation.")}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="final-whatsapp"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-whatsapp-dark active:scale-[0.98]"
              >
                <MessageCircle className="h-5 w-5 fill-current" aria-hidden="true" />
                Chat on WhatsApp
              </a>
              <a
                href="tel:+919824025435"
                data-cta="final-call"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:border-marigold hover:text-marigold"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call +91 98240 25435
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}