import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone, Search, X } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSEO } from '../hooks/useSEO';
import { whatsappUrl, WHATSAPP_DISPLAY } from '../lib/contact';
import { SERVICE_PAGES } from '../data/servicePages';
import { GUIDES } from '../data/guides';
import { POSTS } from '../data/posts';
import { AREAS } from '../data/areas';
import { GALLERY } from '../data/gallery';

/**
 * Human-readable map of the whole site. The footer already links most pages,
 * but a visitor who landed on a guide, story or plan page had no single place
 * to see everything — or search it. Every group below is generated from the
 * same data arrays that create the routes, so a new plan, guide, story or
 * area appears here automatically and can never drift out of date.
 */
interface PageLink {
  label: string;
  to: string;
  note: string;
}

const START_HERE: PageLink[] = [
  { label: 'Book a free consultation', to: '/book', note: 'Pick a day and time; Jigisha confirms on WhatsApp. Phone, video or at the Shela office.' },
  { label: 'Contact details & enquiry form', to: '/contact', note: `Call, WhatsApp, email ${'jkshahlic@gmail.com'}, office address and hours.` },
  { label: 'Protection Check', to: '/protection-check', note: 'A 3-minute check of whether your family cover is enough. English and Gujarati.' },
  { label: 'Free calculators', to: '/calculators', note: 'Retirement corpus and child-education corpus calculators.' },
  { label: 'Family policy card', to: '/policy-card', note: 'One printable page listing every LIC policy; flags missing nominees and due maturities.' },
  { label: 'Resources, LIC forms & official links', to: '/resources', note: 'Premium payment, policy status, nominee change, revival and claim forms in one place.' },
  { label: 'Plain-English LIC glossary', to: '/glossary', note: 'Sum assured, nominee, revival, surrender value and 35+ terms in one sentence each.' },
  { label: 'About Jigisha Kiran Shah', to: '/about', note: 'LIC advisor since 2004, 2-time MDRT. Her history, awards and how she works.' },
  { label: 'Reviews', to: '/reviews', note: '5.0 stars on Google — read client reviews and watch video testimonials.' },
  { label: 'Gallery', to: '/gallery', note: 'Illustrated stories about family finances.' },
  { label: 'ગુજરાતી માર્ગદર્શન', to: '/gu', note: 'LIC guidance in Gujarati for Ahmedabad and Gujarat families.' },
  { label: 'हिंदी में सलाह', to: '/hi', note: 'LIC term insurance advice in Hindi — cover size, family goals, nominee.' },
  { label: 'Privacy policy', to: '/privacy', note: 'What this website does and does not store. Forms open WhatsApp; nothing is saved here.' },
  { label: 'Press & media kit', to: '/press', note: 'Facts, bio, contact details and verified profiles for journalists, society editors and directory owners.' },
];

const GROUPS: Array<{ heading: string; intro: string; links: PageLink[] }> = [
  {
    heading: 'Start here — talk to Jigisha',
    intro: 'Book, contact, check your cover, and the tools that take a few minutes.',
    links: START_HERE,
  },
  {
    heading: 'Gallery',
    intro: 'Family milestones and everyday expenses in pictures.',
    links: GALLERY.map(({ id, title, story }) => ({ label: title, to: '/gallery/' + id, note: story })),
  },
  {
    heading: 'LIC plans & advice',
    intro: 'One page per goal: family protection, term cover, pension, child education, savings, health and business cover.',
    links: [
      { label: 'All LIC plans & services', to: '/services', note: 'The full index — plan cards above, servicing jobs below, with FAQs.' },
      ...SERVICE_PAGES.filter((p) => !p.sections?.length).map((p) => ({
        label: p.h1,
        to: `/services/${p.slug}`,
        note: p.description,
      })),
    ],
  },
  {
    heading: 'Servicing an existing LIC policy',
    intro: 'Already hold a policy — yours, a parent’s, or one whose agent has disappeared? These are the jobs that decide whether a claim is paid in weeks or months.',
    links: SERVICE_PAGES.filter((p) => p.sections?.length).map((p) => ({
      label: p.h1,
      to: `/services/${p.slug}`,
      note: p.description,
    })),
  },
  {
    heading: 'Guides & plan comparisons',
    intro: 'Side-by-side comparisons and step-by-step checklists, in plain words.',
    links: [
      { label: 'All guides & comparisons', to: '/guides', note: 'The full index of comparison and checklist guides.' },
      ...GUIDES.map((g) => ({
        label: g.title,
        to: `/guides/${g.slug}`,
        note: `${g.targetQuery} · ${g.readMinutes} min read`,
      })),
    ],
  },
  {
    heading: 'Stories and articles',
    intro: 'Client cases with names changed, and detailed articles on claims, nominees, loans and policy papers.',
    links: [
      { label: 'All stories and articles', to: '/blog', note: 'The full index, with reading time on each.' },
      ...POSTS.map((p) => ({
        label: p.title,
        to: `/blog/${p.slug}`,
        note: `${p.targetQuery} · ${p.readMinutes} min read`,
      })),
    ],
  },
  {
    heading: 'Areas served',
    intro: 'Local pages for Ahmedabad, Gandhinagar and nearby areas she serves from the Shela office.',
    links: [
      { label: 'All areas served', to: '/areas', note: 'Every locality with its own guide, map and local FAQs.' },
      ...AREAS.map((a) => ({
        label: `LIC advisor in ${a.name}`,
        to: `/areas/${a.slug}`,
        note: a.commute,
      })),
    ],
  },
];

const GROUPED_PAGES = GROUPS.reduce((n, g) => n + g.links.length, 0);

function matches(link: PageLink, tokens: string[]) {
  const haystack = `${link.label} ${link.note} ${link.to}`.toLowerCase();
  return tokens.every((t) => haystack.includes(t));
}

export default function SiteMapPage() {
  useSEO({
    title: 'Browse all pages',
    description:
      'Every LIC plan, guide, story and area page on this website in one place, with search. Looking for something specific? Call or WhatsApp +91 98240 25435.',
    path: '/sitemap',
    keywords:
      'LIC plans Ahmedabad list, site map Jigisha Kiran Shah, LIC guides, term insurance pension child education Ahmedabad',
    breadcrumbLabel: 'Browse all pages',
  });
  useScrollReveal();

  const [query, setQuery] = useState('');
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);

  const visibleGroups = useMemo(
    () =>
      GROUPS.map((g) => ({
        ...g,
        links: tokens.length ? g.links.filter((l) => matches(l, tokens)) : g.links,
      })).filter((g) => g.links.length > 0),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [query],
  );
  const visibleCount = visibleGroups.reduce((n, g) => n + g.links.length, 0);

  return (
    <section className="pt-28 lg:pt-32 pb-16 lg:pb-24 bg-cream relative overflow-hidden">
      <div className="container relative z-10">
        <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-4">
          <Link to="/" className="hover:text-gold-dark">Home</Link>
          {' · '}
          <span aria-current="page">Browse all pages</span>
        </nav>

        <h1 className="mx-auto text-center text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-4 max-w-3xl">
          Browse every page on this website
        </h1>
        <p className="text-base lg:text-lg text-gray-600 mb-6 leading-relaxed font-light max-w-3xl mx-auto text-center">
          Every other page on this website — {GROUPED_PAGES} LIC plans, policy-servicing help,
          guides, client stories and area pages, grouped below, plus the homepage above. Type a
          word or two to narrow the list, or start with one of the quick actions.
        </p>

        <div className="flex flex-wrap gap-3 mb-8">
          <Link
            to="/book"
            data-cta="sitemap-book"
            className="inline-flex items-center gap-2 bg-midnight text-white font-bold py-3 px-6 rounded-full text-sm hover:bg-gold transition-colors min-h-11"
          >
            Book a free consultation <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappUrl("Hi Jigisha ben, I found you on your website. I'd like to book a free consultation.")}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="sitemap-whatsapp"
            className="inline-flex items-center gap-2 bg-whatsapp text-white font-bold py-3 px-6 rounded-full text-sm hover:bg-whatsapp-dark transition-colors min-h-11"
          >
            <MessageCircle className="w-5 h-5 fill-current" aria-hidden="true" /> WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a
            href="tel:+919824025435"
            data-cta="sitemap-call"
            className="inline-flex items-center gap-2 bg-white border border-border text-midnight font-bold py-3 px-6 rounded-full text-sm hover:border-gold/40 transition-colors min-h-11"
          >
            <Phone className="w-5 h-5" aria-hidden="true" /> Call {WHATSAPP_DISPLAY}
          </a>
        </div>

        <div className="max-w-2xl mb-10">
          <label htmlFor="sitemap-search" className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1 mb-2">
            Search pages
          </label>
          <div className="relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              id="sitemap-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try “term insurance”, “claim”, “/shela” or “pension”…"
              autoComplete="off"
              className="w-full rounded-xl border border-border bg-white py-3.5 pl-12 pr-12 text-base text-midnight shadow-sm focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30 min-h-11"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-lg text-gray-500 hover:text-midnight"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
          </div>
          <p role="status" className="mt-2 text-sm text-gray-500 ml-1">
            {tokens.length
              ? `${visibleCount} ${visibleCount === 1 ? 'page matches' : 'pages match'} “${query.trim()}”.`
              : `Showing all ${visibleCount} pages, grouped below.`}
          </p>
        </div>

        {visibleGroups.length === 0 ? (
          <div className="max-w-2xl rounded-2xl border border-border bg-white p-6">
            <h2 className="text-xl font-display font-bold text-midnight mb-2">
              No page matches “{query.trim()}”
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed mb-4">
              Try fewer words — for example “term”, “claim”, “pension” or an area name like “Bopal”.
              Or just ask: a message on WhatsApp reaches Jigisha directly, and there is no obligation.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setQuery('')}
                className="inline-flex items-center gap-2 bg-midnight text-white font-bold py-3 px-5 rounded-full text-sm hover:bg-gold transition-colors min-h-11"
              >
                Show all pages
              </button>
              <a
                href={whatsappUrl(`Hi Jigisha ben, I was browsing your website and could not find a page about: ${query.trim()}`)}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="sitemap-empty-whatsapp"
                className="inline-flex items-center gap-2 bg-whatsapp text-white font-bold py-3 px-5 rounded-full text-sm hover:bg-whatsapp-dark transition-colors min-h-11"
              >
                <MessageCircle className="w-5 h-5 fill-current" aria-hidden="true" /> Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          visibleGroups.map((group) => (
            <div key={group.heading} className="mb-10">
              <h2 className="text-2xl lg:text-3xl font-display font-extrabold tracking-tight text-ink mb-2">
                {group.heading}{' '}
                <span className="text-sm font-sans font-medium text-gray-500">({group.links.length})</span>
              </h2>
              <p className="text-sm font-light text-gray-600 max-w-3xl mb-4">{group.intro}</p>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      data-cta="sitemap-link"
                      className="group flex h-full flex-col gap-1.5 rounded-2xl border border-border bg-white p-5 shadow-sm transition-ui hover:border-gold/40 hover:shadow-lg min-h-11"
                    >
                      <span className="flex items-start justify-between gap-2 font-bold text-midnight group-hover:text-gold-dark">
                        {link.label}
                        <ArrowRight className="w-4 h-4 text-gold-dark shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                      <span className="text-sm text-gray-600 leading-relaxed font-light">{link.note}</span>
                      <span className="mt-auto pt-1 text-[11px] font-medium text-gray-400 break-all">{link.to}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}

        <p className="text-sm text-gray-600 max-w-3xl mt-4">
          Still looking for something?{' '}
          <Link to="/contact" data-cta="sitemap-contact" className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold">
            Contact page
          </Link>{' '}
          has the phone number, email, office address, hours and a short enquiry form — or call{' '}
          <a href="tel:+919824025435" data-cta="sitemap-call-text" className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold">
            +91 98240 25435
          </a>{' '}
          (Mon–Sat 9 AM–9 PM, Sun 9 AM–2 PM).
        </p>
      </div>
    </section>
  );
}
