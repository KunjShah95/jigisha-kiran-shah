import { Link, useParams, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Phone, MessageCircle, Calendar, Clock, Linkedin, Link2, Share2, Check, Plus } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ScrollProgress from '../components/ScrollProgress';
import { useSpotlight } from '../hooks/useSpotlight';
import { useSEO } from '../hooks/useSEO';
import { SITE_URL, OG_IMAGE, PHONE_DISPLAY, REVIEW_URL } from '../lib/seo';
import { getGuide, ALL_GUIDES } from '../data/guides';
import { whatsappUrl } from '../lib/contact';
import ShareButtons from '../components/ShareButtons';

const fmt = (iso: string, locale = 'en-IN') =>
  new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });

// Freshness signal (AEO): LLMs and readers weight "Month Year" recency over
// an exact day when judging whether advice on a comparison/checklist is current.
const fmtMonthYear = (iso: string, locale = 'en-IN') =>
  new Date(iso).toLocaleDateString(locale, { month: 'long', year: 'numeric' });

export default function GuidePage() {
  const { slug } = useParams<{ slug: string }>();
  const { pathname } = useLocation();
  // Gujarati guides live at /gu/guides/<slug> with the same slug as the
  // English guide, so the two are a reciprocal hreflang pair.
  const isGu = pathname.startsWith('/gu/');
  const locale = isGu ? 'gu-IN' : 'en-IN';
  const guide = getGuide(slug, isGu ? 'gu' : 'en');
  const base = isGu ? '/gu/guides' : '/guides';
  const guVersion = ALL_GUIDES.some((g) => g.slug === slug && g.lang === 'gu');
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const onMove = useSpotlight();

  const pageUrl = guide ? `${SITE_URL}${base}/${guide.slug}` : SITE_URL;

  // UI chrome in the guide's language; the guide body itself is data-driven.
  const L = isGu
    ? {
        home: 'હોમ',
        guidesCrumb: 'માર્ગદર્શિકા',
        notFoundH1: 'ગાઇડ મળી નથી',
        notFoundP: 'આ ગાઇડ અસ્તિત્વમાં નથી અથવા ખસેડાઈ છે.',
        allGuides: 'બધી સરખામણી અને માર્ગદર્શિકા',
        by: 'લેખક:',
        byline: 'અમદાવાદમાં 2004થી LIC સલાહકાર · MDRT 2023 અને 2024',
        published: 'પ્રકાશિત',
        updated: 'અપડેટ',
        minRead: 'મિનિટ વાંચન',
        share: 'શેર કરો',
        shareLinkedIn: 'LinkedIn પર શેર કરો',
        shareWhatsApp: 'WhatsApp પર શેર કરો',
        copied: 'કોપી થયું!',
        copyLink: 'લિંક કોપી કરો',
        faq: 'વારંવાર પૂછાતા પ્રશ્નો',
        ctaH2: 'મફતમાં સલાહકાર સાથે વાત કરો',
        ctaP: 'દરેક સલાહ એક કાગળ અને પ્રામાણિક ગણતરી છે. શેલા, સાઉથ બોપલ, બોપલ, સેટેલાઇટ, SG હાઇવે અને આખા અમદાવાદમાં સેવા.',
        reviews: '5.0★ Google સમીક્ષાઓ',
        disclaimer:
          'અહીં દર્શાવેલા પ્રીમિયમ, પેઆઉટ અને ઉદાહરણો નમૂના છે, ભાવપત્રક નથી; ખરી રકમ ઉંમર, આરોગ્ય અને પ્લાનની શરતો પર આધારિત હોય છે. ઉલ્લેખિત પ્લાન LIC ઓફ ઇન્ડિયાના ઉત્પાદનો છે; આ પાનું સ્વતંત્ર સલાહકારની ટીકા છે, LICનો સત્તાવાર સંદેશ નથી.',
        sourcesH2: 'સત્તાવાર પ્લાન દસ્તાવેજો',
        checkedOn: 'ઉત્પાદનની વિગતો આ તારીખે ચકાસાઈ:',
        keepReading: 'આગળ વાંચો',
        moreGuides: 'વધુ ગાઇડ',
        shareTitle: 'કોઈને આ જરૂરી લાગે તો?',
        shareP: 'WhatsApp પર ફોરવર્ડ કરો — મિત્ર, સંબંધી કે સહકર્મીને આ કામ લાગી શકે.',
        forwardWhatsApp: 'WhatsApp પર મોકલો',
      }
    : {
        home: 'Home',
        guidesCrumb: 'Comparisons & Guides',
        notFoundH1: 'Guide not found',
        notFoundP: 'That guide does not exist or was moved.',
        allGuides: 'All comparisons & guides',
        by: 'By',
        byline: 'LIC Advisor in Ahmedabad since 2004 · MDRT 2023 & 2024',
        published: 'Published',
        updated: 'Updated',
        minRead: 'min read',
        share: 'Share',
        shareLinkedIn: 'Share on LinkedIn',
        shareWhatsApp: 'Share on WhatsApp',
        copied: 'Copied!',
        copyLink: 'Copy link',
        faq: 'Frequently asked questions',
        ctaH2: 'Talk to an advisor, free of charge',
        ctaP: 'Every consultation is a sheet of paper and honest arithmetic. Serving Shela, South Bopal, Bopal, Satellite, SG Highway & all Ahmedabad.',
        reviews: '5.0★ Google Reviews',
        disclaimer:
          'Premiums, payouts and illustrations mentioned are examples, not quotations; actual figures depend on age, health and plan terms. Plans referenced are LIC of India products; this page is an independent advisor’s commentary and not an official LIC communication.',
        sourcesH2: 'Official plan documents',
        checkedOn: 'Product details checked on',
        keepReading: 'Keep reading',
        moreGuides: 'More guides',
        shareTitle: 'Know someone who needs this?',
        shareP: 'Forward it on WhatsApp — it may help a friend, colleague or family member.',
        forwardWhatsApp: 'Forward on WhatsApp',
      };
  const shareText = guide
    ? isGu
      ? `${guide.title} — જિગિષા કિરણ શાહ:`
      : `${guide.title} — by Jigisha Kiran Shah:`
    : '';
  const linkedInUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
  const whatsAppUrl = `https://wa.me/?text=${encodeURIComponent(`${shareText} ${pageUrl}`)}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  useSEO({
    title: guide ? guide.seoTitle : 'Guide not found',
    description: guide ? guide.metaDescription : 'The requested guide does not exist.',
    path: guide ? `${base}/${guide.slug}` : base,
    keywords: guide ? `${guide.targetQuery}, LIC advisor Jigisha Kiran Shah` : undefined,
    breadcrumbLabel: guide ? guide.title : undefined,
    noindex: !guide,
    htmlLang: locale,
    // Reciprocal pair only when both language versions exist.
    alternateLanguages:
      guide && guVersion
        ? {
            'en-IN': `/guides/${guide.slug}`,
            'gu-IN': `/gu/guides/${guide.slug}`,
            'x-default': `/guides/${guide.slug}`,
          }
        : undefined,
    jsonLd: guide
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            '@id': `${pageUrl}#article`,
            mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
            headline: guide.title,
            description: guide.metaDescription,
            image: OG_IMAGE,
            datePublished: guide.date,
            dateModified: guide.updated,
            // url must be a page about the author (Google's article guidelines);
            // /about carries the full Person entity as a ProfilePage.
            author: {
              '@type': 'Person',
              '@id': `${SITE_URL}/#person`,
              name: 'Jigisha Kiran Shah',
              jobTitle: 'LIC Advisor',
              url: `${SITE_URL}/about`,
            },
            publisher: { '@id': `${SITE_URL}/#business` },
            inLanguage: locale,
            about: { '@type': 'Thing', name: guide.targetQuery },
            mentions: [
              { '@type': 'Organization', name: 'LIC of India', url: 'https://licindia.in/' },
              { '@type': 'City', name: 'Ahmedabad' },
            ],
          },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            '@id': `${pageUrl}#faq`,
            mainEntity: guide.faqs.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          },
        ]
      : [],
  });
  useScrollReveal();

  if (!guide) {
    return (
      <main className="pt-20 lg:pt-24 pb-16 lg:pb-24 bg-cream">
        <div className="container relative z-10 max-w-xl mx-auto text-center">
          <h1 className="text-center text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4">{L.notFoundH1}</h1>
          <p className="text-base text-gray-600 font-light mb-8">{L.notFoundP}</p>
          <Link to={isGu ? '/gu' : '/guides'} className="inline-flex items-center justify-center px-6 py-3 bg-midnight text-white text-sm font-bold rounded-full hover:bg-gold active:scale-[0.98] transition-ui min-h-11">{L.allGuides}</Link>
        </div>
      </main>
    );
  }

  // There are 20+ guides in each language. Keep the bottom list to five
  // same-format reads; curated links in `guide.related` already cover the
  // exact comparisons, and a 20-link wall buries the next useful click.
  const others = ALL_GUIDES.filter(
    (g) => g.slug !== guide.slug && (g.lang ?? 'en') === (guide.lang ?? 'en'),
  )
    .sort((a, b) => Number(b.kind === guide.kind) - Number(a.kind === guide.kind))
    .slice(0, 5);

  return (
    <article lang={isGu ? 'gu' : undefined} className="pt-20 lg:pt-24 pb-16 lg:pb-24 bg-cream relative overflow-hidden">
      <ScrollProgress />
      <div className="container relative z-10 max-w-3xl">
        <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-6">
          <Link to={isGu ? '/gu' : '/'} className="hover:text-gold-dark">{L.home}</Link>
          {' · '}
          <Link to="/guides" className="hover:text-gold-dark">{L.guidesCrumb}</Link>
          {' · '}
          <span aria-current="page" className="line-clamp-1">{guide.title}</span>
        </nav>

        <header className="mb-10">
          <h1 className="text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-5">
            {guide.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-500">
            <span>
              {L.by}{' '}
              <Link to="/about" rel="author" className="font-bold text-midnight underline-offset-4 hover:underline hover:text-gold-dark">
                Jigisha Kiran Shah
              </Link>
            </span>
            <span className="text-gray-400">{L.byline}</span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-gold-dark" aria-hidden="true" />
              {L.published} <time dateTime={guide.date}>{fmt(guide.date, locale)}</time> · <span className="text-gray-400">{L.updated} <time dateTime={guide.updated}>{fmtMonthYear(guide.updated, locale)}</time></span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-gold-dark" aria-hidden="true" /> {guide.readMinutes} {L.minRead}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-widest mr-1">
              <Share2 className="w-4 h-4" aria-hidden="true" /> {L.share}
            </span>
            <a href={linkedInUrl} target="_blank" rel="noopener noreferrer" aria-label={L.shareLinkedIn} title={L.shareLinkedIn} className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-[#0A66C2] text-white hover:opacity-90 hover:-translate-y-0.5 active:scale-95 transition-ui min-h-11">
              <Linkedin className="w-4 h-4" aria-hidden="true" /> LinkedIn
            </a>
            <a href={whatsAppUrl} data-cta="share-whatsapp" target="_blank" rel="noopener noreferrer" aria-label={L.shareWhatsApp} title={L.shareWhatsApp} className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-whatsapp text-white hover:bg-whatsapp-dark hover:-translate-y-0.5 active:scale-95 transition-ui min-h-11">
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
            </a>
            <button type="button" onClick={copyLink} aria-label={L.copyLink} title={L.copyLink} className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-white border border-border text-midnight hover:border-gold/50 hover:-translate-y-0.5 active:scale-95 transition-ui min-h-11">
              {copied ? <Check className="w-4 h-4 text-green-600" aria-hidden="true" /> : <Link2 className="w-4 h-4" aria-hidden="true" />}
              {copied ? L.copied : L.copyLink}
            </button>
          </div>
        </header>

        {guide.intro.map((p, i) => (
          <p key={i} className="prose-justify text-base lg:text-lg text-gray-700 leading-relaxed font-light mb-5">
            {p}
          </p>
        ))}

        {/* Phones: one card per row, so every column is visible without a
            sideways scroll most readers never notice. The table below takes
            over from sm (640px) up. */}
        {guide.comparison && (
          <div className="sm:hidden space-y-3 mb-10">
            {guide.comparison.rows.map((row) => (
              <div key={row.label} className="rounded-2xl border border-border bg-white p-4">
                <p className="font-semibold text-midnight mb-2">{row.label}</p>
                <dl className="space-y-1.5 text-sm leading-relaxed">
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">{guide.comparison!.columns[1]}</dt>
                    <dd className="text-gray-700">{row.first}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-gold-dark">{guide.comparison!.columns[2]}</dt>
                    <dd className="text-gray-700">{row.second}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        )}

        {guide.comparison && (
          <div className="hidden sm:block overflow-x-auto rounded-2xl border border-border bg-white mb-10">
            <table className="w-full min-w-[660px] border-collapse text-left text-sm">
              <caption className="sr-only">Side-by-side comparison of {guide.comparison.columns[1]} and {guide.comparison.columns[2]}</caption>
              <thead className="bg-sage/60 text-midnight">
                <tr>
                  {guide.comparison.columns.map((column) => (
                    <th key={column} scope="col" className="px-4 py-3 font-bold">{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {guide.comparison.rows.map((row) => (
                  <tr key={row.label} className="transition-colors hover:bg-sage/30">
                    <th scope="row" className="px-4 py-3 align-top font-semibold text-midnight">{row.label}</th>
                    <td className="px-4 py-3 align-top leading-relaxed text-gray-700">{row.first}</td>
                    <td className="px-4 py-3 align-top leading-relaxed text-gray-700">{row.second}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {guide.whatsapp && (
          <aside aria-labelledby="guide-illustration-heading" className="rounded-2xl border border-emerald/30 bg-sage/40 p-5 sm:p-6 mb-10">
            <h2 id="guide-illustration-heading" className="text-xl font-display font-bold text-midnight mb-2">{guide.whatsapp.heading}</h2>
            <p className="text-[15px] text-gray-700 leading-relaxed mb-4">{guide.whatsapp.body}</p>
            <a href={whatsappUrl(guide.whatsapp.message)} data-cta="guide-illustration" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp text-white font-bold py-3 px-5 rounded-xl text-sm hover:bg-whatsapp-dark active:scale-[0.98] transition-ui min-h-11">
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> {guide.whatsapp.button}
            </a>
          </aside>
        )}

        {guide.sections.map((sec, i) => (
          <section key={i} className="mb-10">
            <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-4 mt-2">{sec.heading}</h2>
            {sec.paras.map((p, j) => (
              <p key={j} className="prose-justify text-[15px] lg:text-base text-gray-700 leading-relaxed font-light mb-5">
                {p}
              </p>
            ))}
            {sec.items && (
              <ul className="space-y-2.5 mb-5">
                {sec.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] lg:text-base text-gray-700 leading-relaxed font-light">
                    <span aria-hidden="true" className="shrink-0 w-1.5 h-1.5 rounded-full bg-gold mt-2.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section aria-labelledby="guide-faq-heading" className="mb-10">
          <h2 id="guide-faq-heading" className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-4">
            {L.faq}
          </h2>
          <div className="space-y-3">
            {guide.faqs.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={i}
                  className={`border rounded-2xl transition-ui ${
                    isOpen ? 'border-emerald/40 bg-sage/30' : 'border-gray-200 bg-white hover:border-emerald/30'
                  }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`guide-faq-panel-${i}`}
                    className="w-full flex items-center justify-between gap-4 text-left px-4 sm:px-5 py-4 min-h-11"
                  >
                    <h3 className="font-bold text-midnight text-[15px] lg:text-base wrap-anywhere">{f.q}</h3>
                    <span
                      aria-hidden="true"
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-ui ${
                        isOpen ? 'bg-gold text-white rotate-45' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                  <div id={`guide-faq-panel-${i}`} hidden={!isOpen} className="px-5 pb-5">
                    <p className="prose-justify text-sm lg:text-base text-gray-600 leading-relaxed font-light">{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className="rounded-2xl bg-midnight text-white p-7 md:p-8 my-10">
          <h2 className="text-xl font-display font-bold mb-2">{L.ctaH2}</h2>
          <p className="text-sm text-white/70 font-light mb-5 leading-relaxed">
            {L.ctaP}
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+919824025435" className="inline-flex items-center gap-2 bg-gold text-midnight font-bold py-2.5 px-5 rounded-xl text-sm hover:bg-gold-light active:scale-[0.98] transition-ui min-h-11">
              <Phone className="w-4 h-4" aria-hidden="true" /> {PHONE_DISPLAY}
            </a>
            <a href={whatsappUrl(guide.whatsapp ? guide.whatsapp.message : isGu ? `નમસ્તે જિગિષા બેન, મેં તમારી ગાઇડ "${guide.title}" વાંચી અને એક પ્રશ્ન છે.` : `Hi Jigisha ben, I read your guide "${guide.title}" and have a question.`)} data-cta="guide-whatsapp" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-whatsapp text-white font-bold py-2.5 px-5 rounded-xl text-sm hover:bg-whatsapp-dark active:scale-[0.98] transition-ui min-h-11">
              <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp
            </a>
            <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-white/10 text-white font-bold py-2.5 px-5 rounded-xl text-sm hover:bg-white/20 active:scale-[0.98] transition-ui min-h-11">
              {L.reviews}
            </a>
          </div>
        </div>

        <p className="text-xs text-gray-400 leading-relaxed mb-10">
          {L.disclaimer}
        </p>

        <div className="border-t border-border pt-8 mb-10">
          <p className="font-display text-xl font-bold text-midnight">{L.shareTitle}</p>
          <p className="mt-1 text-sm leading-relaxed text-gray-600">{L.shareP}</p>
          <ShareButtons
            url={pageUrl}
            text={shareText}
            shareLabel={L.share}
            whatsappLabel={L.forwardWhatsApp}
            copyLabel={L.copyLink}
            copiedLabel={L.copied}
          />
        </div>

        {guide.sources && guide.sources.length > 0 && (
          <section aria-labelledby="guide-sources-heading" className="border-t border-border pt-7 mt-8">
            <h2 id="guide-sources-heading" className="text-lg font-display font-bold text-midnight mb-3">{L.sourcesH2}</h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-3">{L.checkedOn} {fmt(guide.updated, locale)}. LIC may revise brochures and plan terms; use the latest document for a purchase decision.</p>
            <ul className="space-y-2">
              {guide.sources.map((source) => (
                <li key={source.url}>
                  <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-gold-dark underline underline-offset-4 hover:text-midnight">{source.label}</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {guide.related.length > 0 && (
          <div className="border-t border-border pt-8">
            <h2 className="text-lg font-display font-bold text-midnight mb-4">{L.keepReading}</h2>
            <div className="flex flex-col gap-3">
              {guide.related.map((r) => (
                <Link
                  key={r.to}
                  to={r.to}
                  onMouseMove={onMove}
                  className="spotlight-card group flex items-center justify-between gap-4 p-4 bg-white rounded-xl border border-border hover:border-gold/40 hover:-translate-y-0.5 active:scale-[0.99] transition-ui relative overflow-hidden"
                >
                  <span className="relative z-10 font-bold text-midnight text-sm group-hover:text-gold-dark transition-colors">{r.label}</span>
                  <span className="relative z-10 text-gold-dark font-bold" aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {others.length > 0 && (
          <div className="border-t border-border pt-8 mt-8">
            <h2 className="text-lg font-display font-bold text-midnight mb-4">{L.moreGuides}</h2>
            <div className="flex flex-col gap-3">
              {others.map((p) => (
                <Link
                  key={p.slug}
                  to={`${base}/${p.slug}`}
                  onMouseMove={onMove}
                  className="spotlight-card group flex items-center justify-between gap-4 p-4 bg-white rounded-xl border border-border hover:border-gold/40 transition-colors relative overflow-hidden"
                >
                  <span className="relative z-10 font-bold text-midnight text-sm group-hover:text-gold-dark transition-colors">{p.title}</span>
                  <span className="relative z-10 text-xs text-gray-400 shrink-0">{p.readMinutes} min</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
