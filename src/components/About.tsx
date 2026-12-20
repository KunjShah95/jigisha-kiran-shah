import { Award, Star, Users, ArrowRight, CheckCircle, ChevronLeft, ChevronRight, ZoomIn, ExternalLink, MapPin, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import aboutImage from '../assets/images/about.webp';
import { LIC_AGENT_CODE, LIC_SAATHI_URL, REVIEW_URL } from '../lib/seo';

// ─── Gallery: one real photo + one branded office card ──────────────────────
// NOTE: only one photo asset exists in the repo, so the second slide is an
// honest styled card (address / hours / CTA) — not a duplicated photo.
type GallerySlide =
  | { kind: 'photo'; src: string; label: string; caption: string }
  | { kind: 'office'; label: string; caption: string };

const gallerySlides: GallerySlide[] = [
  {
    kind: 'photo',
    src: aboutImage,
    label: 'Advisory Office',
    caption: 'Comprehensive LIC advisory — life, health & wealth',
  },
  {
    kind: 'office',
    label: 'Visit Us',
    caption: 'Orchid Legacy, Shela, Ahmedabad',
  },
];


// ─── Highlights & Stats ───────────────────────────────────────────────────────
const highlights = [
  'MDRT top-advisor award, 2023 and 2024',
  '22+ Years in LIC Insurance Advisory',
  'LIC agent code 01379839',
  'Office at Orchid Legacy, Shela, Ahmedabad',
];

const stats = [
  { icon: Award, value: '2×', label: 'MDRT top-advisor award' },
  { icon: Star, value: '5.0★', label: 'Google Rating' },
  { icon: Users, value: '2,700+', label: 'Families Served' },
];

// ─────────────────────────────────────────────────────────────────────────────

const About = () => {
  const [activeImg, setActiveImg] = useState(0);
  const [lightbox, setLightbox] = useState(false);

  const prev = () => setActiveImg(i => (i - 1 + gallerySlides.length) % gallerySlides.length);
  const next = () => setActiveImg(i => (i + 1) % gallerySlides.length);
  const activeSlide = gallerySlides[activeImg];

  return (
    <>
      {/* ── Lightbox ─────────────────────────────────────────────────────────── */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[999] bg-midnight/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeSlide.label}: ${activeSlide.caption}`}
        >
          <button
            className="absolute top-5 right-6 w-11 h-11 flex items-center justify-center rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
            onClick={() => setLightbox(false)}
            aria-label="Close image viewer"
          >
            <span aria-hidden="true" className="text-2xl font-light leading-none">✕</span>
          </button>
          <button
            className="absolute left-4 w-11 h-11 flex items-center justify-center text-white/60 hover:text-white bg-white/10 rounded-full"
            onClick={e => { e.stopPropagation(); prev(); }}
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>
          {activeSlide.kind === 'photo' ? (
            <img
              src={activeSlide.src}
              alt={activeSlide.caption}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-2xl object-contain"
              onClick={e => e.stopPropagation()}
            />
          ) : (
            <div
              className="max-h-[85vh] max-w-[90vw] w-full sm:w-[420px] rounded-2xl shadow-2xl bg-midnight border border-gold/30 p-8 text-white"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-midnight" aria-hidden="true" />
              </div>
              <p className="text-[11px] font-bold uppercase tracking-widest text-gold mb-2">{activeSlide.label}</p>
              <p className="text-lg font-semibold leading-snug mb-4">{activeSlide.caption}</p>
              <p className="text-sm text-white/70 leading-relaxed">Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad, Gujarat 380057 · Mon–Sat, 9am–6pm</p>
            </div>
          )}
          <button
            className="absolute right-4 w-11 h-11 flex items-center justify-center text-white/60 hover:text-white bg-white/10 rounded-full"
            onClick={e => { e.stopPropagation(); next(); }}
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
          <p className="absolute bottom-6 left-0 right-0 text-center text-white/60 text-sm px-4">
            {activeSlide.caption}
          </p>
        </div>
      )}

      {/* ── Main Section ──────────────────────────────────────────────────────── */}
      <section className="pt-28 lg:pt-32 pb-16 lg:pb-24 bg-[#faf6f0] relative overflow-hidden">
        {/* Background accents */}

        <div className="container relative z-10 w-full">

          {/* Section label */}
          <div className="flex items-center gap-3 mb-12 lg:mb-16 reveal">
            <div aria-hidden="true" className="h-px w-12 bg-gold" />
            <span className="text-[11px] font-bold text-gold-dark uppercase tracking-[0.3em]">About Jigisha Ben</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

            {/* ── LEFT: Image switcher ─────────────────────────────────────────── */}
            <div className="reveal-left">

              {/* Main image card */}
              <div className="relative group cursor-pointer max-w-md w-full mx-auto lg:mx-0" onClick={() => setLightbox(true)}>
                {/* Tilt background */}
                <div aria-hidden="true" className="absolute inset-2 bg-gradient-to-br from-midnight/10 to-gold/10 rounded-[2rem] rotate-2 scale-100 pointer-events-none" />

                {/* Image frame */}
                <div className="relative rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white ring-1 ring-gold/20 aspect-[4/5] max-h-[480px] bg-midnight">
                  {activeSlide.kind === 'photo' ? (
                    <img
                      key={activeImg}
                      src={activeSlide.src}
                      alt={activeSlide.caption}
                      loading={activeImg === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                      style={{ animation: 'fadeIn 0.4s ease' }}
                    />
                  ) : (
                    <div key={activeImg} className="w-full h-full flex flex-col justify-end p-6 sm:p-8 bg-gradient-to-br from-midnight via-midnight-light to-gold-dark" style={{ animation: 'fadeIn 0.4s ease' }}>
                      <div className="w-12 h-12 rounded-xl bg-gold flex items-center justify-center mb-4">
                        <MapPin className="w-6 h-6 text-midnight" aria-hidden="true" />
                      </div>
                      <p className="text-[11px] font-bold uppercase tracking-widest text-gold-light mb-2">{activeSlide.label}</p>
                      <p className="font-display text-2xl font-bold text-white leading-tight mb-3">{activeSlide.caption}</p>
                      <p className="text-sm text-white/70 leading-relaxed">Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad 380057</p>
                      <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-gold-light"><Clock className="w-3.5 h-3.5" aria-hidden="true" /> Mon–Sat · 9:00am–6:00pm</p>
                    </div>
                  )}

                  {/* Gradient + caption overlay */}
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-midnight/80 via-midnight/10 to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 pointer-events-none">
                    <span className="inline-block px-3 py-1 bg-gold text-white text-[11px] font-bold tracking-widest uppercase rounded mb-3">
                      {activeSlide.label}
                    </span>
                    <p className="text-white text-sm font-medium">{activeSlide.caption}</p>
                  </div>

                  {/* Zoom hint */}
                  <div aria-hidden="true" className="absolute top-4 right-4 w-9 h-9 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4 text-white" />
                  </div>

                  {/* Prev / Next arrows */}
                  <button
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-white/40"
                    onClick={e => { e.stopPropagation(); prev(); }}
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-4 h-4 text-white" aria-hidden="true" />
                  </button>
                  <button
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-white/40"
                    onClick={e => { e.stopPropagation(); next(); }}
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-4 h-4 text-white" aria-hidden="true" />
                  </button>
                </div>

                {/* Floating badges */}
                <div className="absolute top-2 -left-2 sm:-top-4 sm:-left-4 z-20 bg-midnight text-white rounded-2xl px-4 py-2.5 shadow-xl border border-white/10 flex items-center gap-2.5 pointer-events-none">
                  <div className="w-7 h-7 rounded-lg bg-gold flex items-center justify-center shrink-0">
                    <Award className="w-3.5 h-3.5 text-midnight" aria-hidden="true" />
                  </div>
                  <div>
                    <div className="text-[11px] text-white/50 uppercase tracking-widest">Serving Since</div>
                    <div className="text-sm font-bold font-display leading-none">2004</div>
                  </div>
                </div>

                <div className="absolute -bottom-4 right-2 sm:-right-4 z-20 bg-white rounded-2xl px-5 py-3.5 shadow-xl border border-gold/20 flex items-center gap-3 animate-float pointer-events-none hidden md:flex" aria-hidden="true">
                  <div className="text-3xl font-extrabold font-display text-midnight leading-none">
                    22<span className="text-gold">+</span>
                  </div>
                  <div className="text-[11px] font-bold text-gray-400 uppercase tracking-wider leading-snug">
                    Years of<br />Excellence
                  </div>
                </div>
              </div>

              {/* Thumbnail strip */}
              <div className="flex gap-3 mt-8 justify-center" role="tablist" aria-label="About photos">
                {gallerySlides.map((slide, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={activeImg === i}
                    onClick={() => setActiveImg(i)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-ui shadow-md hover:scale-105 focus-visible:ring-2 focus-visible:ring-gold ${activeImg === i
                        ? 'border-gold ring-2 ring-gold/40 scale-105'
                        : 'border-white/50 opacity-60 hover:opacity-90'
                      }`}
                    aria-label={`View: ${slide.label}`}
                  >
                    {slide.kind === 'photo' ? (
                      <img src={slide.src} alt="" aria-hidden="true" loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
                    ) : (
                      <span aria-hidden="true" className="w-full h-full flex items-center justify-center bg-midnight">
                        <MapPin className="w-6 h-6 text-gold" />
                      </span>
                    )}
                    {activeImg === i && (
                      <div aria-hidden="true" className="absolute bottom-0 inset-x-0 bg-gold/90 text-white text-[11px] font-bold text-center py-0.5 uppercase tracking-wide truncate px-1">
                        {slide.label}
                      </div>
                    )}
                  </button>
                ))}
              </div>
              <p className="text-center text-xs text-gray-400 mt-3">Tap image to zoom · Use arrows to browse</p>
            </div>

            {/* ── RIGHT: Bio content ───────────────────────────────────────────── */}
            <div className="reveal-right">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-semibold text-midnight mb-4 leading-[1.1]">
                LIC Advisor in Ahmedabad,<br />
                Dedicated to Your Family's <span className="text-gold italic">Security</span>
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <div className="h-0.5 w-16 bg-gold" />
                <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">Jigisha Kiran Shah</span>
              </div>

              <p className="prose-justify text-base lg:text-lg text-gray-600 mb-5 leading-relaxed font-light">
                For over two decades, I've been building futures — not just selling policies. Since 2004, I've served families across Gujarat from my office at <strong className="text-midnight font-medium">Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad</strong> — helping them navigate life's biggest financial decisions with confidence.
              </p>

              <p className="prose-justify text-base lg:text-lg text-gray-600 mb-8 leading-relaxed font-light">
                As a <strong className="text-midnight font-semibold">2-time MDRT achiever (2023 &amp; 2024)</strong>, I help families protect their income, plan for retirement and look after their children’s future, from pension plans to everyday life insurance. I explain every option plainly and recommend only what fits your situation.
              </p>

              {/* Highlights */}
              <ul className="space-y-3 mb-10">
                {highlights.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-700 font-medium">
                    <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mb-10 p-5 bg-white rounded-2xl border border-border shadow-sm">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center group">
                    <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center mx-auto mb-2 group-hover:bg-gold transition-ui">
                      <stat.icon className="w-5 h-5 text-gold-dark group-hover:text-white transition-colors" aria-hidden="true" />
                    </div>
                    <div className="text-xl font-extrabold text-midnight font-display leading-none mb-1">{stat.value}</div>
                    <div className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Recognition & credentials strip */}
              <div className="mb-10 p-5 bg-white rounded-2xl border border-border shadow-sm">
                <p className="text-[11px] font-bold text-gold-dark uppercase tracking-[0.2em] mb-3">Recognition &amp; credentials</p>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" /> MDRT (Million Dollar Round Table) qualifier — 2023 &amp; 2024</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" /> LIC Club member (Life Insurance Corporation of India)</li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" /> Licensed LIC agent since 2004 (22+ years of continuous practice) — <a href={LIC_SAATHI_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gold-dark">agent code {LIC_AGENT_CODE}</a></li>
                  <li className="flex items-start gap-2"><CheckCircle className="w-4 h-4 text-gold shrink-0 mt-0.5" /> 1,000+ LIC claims supported to settlement</li>
                </ul>
                <p className="text-[11px] text-gray-400 mt-3 font-light">Certificate copies available on request. Claims are decided by LIC; figures are from Jigisha's practice records.</p>
              </div>

              {/* Google trust badge */}
              <a
                href={REVIEW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3 mb-8 bg-white border border-gray-200 rounded-xl hover:shadow-lg hover:border-gold/40 transition-ui group"
              >
                <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <div className="text-left">
                  <div className="text-sm font-bold text-midnight flex items-center gap-1.5 group-hover:text-gold transition-colors">
                    View Google Business Reviews
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="text-xs text-gray-500 mt-0.5">
                    Read the rating and every review on Google
                  </div>
                </div>
              </a>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-midnight text-white font-semibold rounded-xl hover:bg-gold transition-ui shadow-lg hover:shadow-gold/30 hover:-translate-y-1 group min-h-11 w-full sm:w-auto"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </Link>
                <a
                  href="tel:+919824025435"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-midnight/20 text-midnight font-semibold rounded-xl hover:border-gold hover:text-gold-dark transition-ui min-h-11 w-full sm:w-auto"
                >
                  +91 98240 25435
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Google Business Sample Photos Strip ──────────────────────────────── */}
      {/* ── Buying alone vs with an advisor ─────────────────────────────── */}
      <section aria-labelledby="alone-vs-advisor-heading" className="py-14 lg:py-20 bg-paper border-t border-border">
        <div className="container w-full max-w-4xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-dark mb-3">The difference is in the years after</p>
          <h2 id="alone-vs-advisor-heading" className="font-display text-2xl font-bold text-midnight sm:text-3xl tracking-tight mb-8">
            Buying alone, or with an advisor who stays?
          </h2>

          <div className="hidden md:grid grid-cols-[1fr_1fr_1.15fr] gap-px overflow-hidden rounded-2xl border border-border bg-border text-sm">
            <div className="bg-white p-4" aria-hidden="true" />
            <div className="bg-sage/50 p-4 font-bold text-midnight">On your own</div>
            <div className="bg-emerald p-4 font-bold text-white">With Jigisha, since 2004</div>

            <div className="bg-white p-4 font-bold text-midnight">Choosing a plan</div>
            <div className="bg-white p-4 text-gray-600">Hundreds of plans to compare yourself — the lowest premium usually wins the argument.</div>
            <div className="bg-white p-4 text-gray-700">Two or three options explained in plain words, sized to dependants, loans and goals first.</div>

            <div className="bg-white p-4 font-bold text-midnight">Buying it</div>
            <div className="bg-white p-4 text-gray-600">Forms, medical tests and disclosures are your own homework, done once and rarely rechecked.</div>
            <div className="bg-white p-4 text-gray-700">Application filled carefully with you — declarations checked before LIC sees them, because a wrong answer today becomes a claim problem tomorrow.</div>

            <div className="bg-white p-4 font-bold text-midnight">For the years after</div>
            <div className="bg-white p-4 text-gray-600">Servicing means branch queues or a helpline that does not know your file.</div>
            <div className="bg-white p-4 text-gray-700">One person who knows your policies: nominee updates, revival, maturity tracking and claim paperwork — 1,000+ claims supported to settlement.</div>
          </div>

          <div className="space-y-3 md:hidden">
            {[
              {
                aspect: 'Choosing a plan',
                alone: 'Hundreds of plans to compare yourself — the lowest premium usually wins the argument.',
                with: 'Two or three options explained in plain words, sized to dependants, loans and goals first.',
              },
              {
                aspect: 'Buying it',
                alone: 'Forms, medical tests and disclosures are your own homework, done once and rarely rechecked.',
                with: 'Application filled carefully with you — declarations checked before LIC sees them, because a wrong answer today becomes a claim problem tomorrow.',
              },
              {
                aspect: 'For the years after',
                alone: 'Servicing means branch queues or a helpline that does not know your file.',
                with: 'One person who knows your policies: nominee updates, revival, maturity tracking and claim paperwork — 1,000+ claims supported to settlement.',
              },
            ].map((row) => (
              <div key={row.aspect} className="rounded-2xl border border-border bg-white p-4">
                <p className="font-bold text-midnight mb-2">{row.aspect}</p>
                <p className="text-sm leading-relaxed text-gray-600"><span className="font-bold text-gold-dark">On your own: </span>{row.alone}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-700"><span className="font-bold text-emerald-deep">With Jigisha: </span>{row.with}</p>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs leading-relaxed text-gray-500">
            Either way the policy is LIC&rsquo;s and every claim is LIC&rsquo;s decision. This is a service difference, not a product one — and Jigisha&rsquo;s agent code {LIC_AGENT_CODE} can be verified on LIC Saathi before you decide anything.
          </p>
        </div>
      </section>

      <section className="py-12 bg-white border-t border-gray-100">
        <div className="container w-full">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-xl font-display font-semibold text-midnight">
                From Our <span className="text-gold">Google Business</span> Page
              </h3>
              <p className="text-sm text-gray-400 mt-1">Real photos from our office and client sessions</p>
            </div>
            <a
              href="https://share.google/VQAFgVhdk114U2ozd"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-gold-dark hover:text-midnight transition-colors group min-h-11"
            >
              See all on Google
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {gallerySlides.map((slide, i) => (
              <button
                key={i}
                onClick={() => { setActiveImg(i); setLightbox(true); }}
                className="group relative rounded-2xl overflow-hidden border border-border aspect-[4/3] focus-visible:ring-2 focus-visible:ring-gold bg-midnight"
                aria-label={`Open: ${slide.label}`}
              >
                {slide.kind === 'photo' ? (
                  <img
                    src={slide.src}
                    alt={slide.caption}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <span aria-hidden="true" className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-midnight to-gold-dark p-4 text-center">
                    <MapPin className="w-6 h-6 text-gold" />
                    <span className="text-white text-xs font-bold leading-snug">{slide.caption}</span>
                  </span>
                )}
                <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-midnight/70 backdrop-blur-sm text-white text-[11px] font-semibold rounded">
                  {slide.label}
                </span>
              </button>
            ))}
            <a
              href="https://share.google/VQAFgVhdk114U2ozd"
              target="_blank"
              rel="noopener noreferrer"
              className="relative rounded-2xl overflow-hidden border border-dashed border-gold/40 bg-gold/5 aspect-[4/3] flex flex-col items-center justify-center gap-2 text-gold-dark hover:bg-gold/10 transition-colors min-h-11"
            >
              <span className="text-sm font-bold">View all photos</span>
              <span className="text-[11px] text-gray-500">on Google Business</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
