import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { useSEO } from '../hooks/useSEO'
import {
  ADDRESS,
  EMAIL,
  FACEBOOK_URL,
  GOOGLE_MAPS_URL,
  HOURS,
  LIC_SAATHI_URL,
  OG_IMAGE,
  PHONE,
  PHONE_DISPLAY,
  REVIEW_URL,
  IRDAI_AGENT_LOCATOR,
  SITE_URL,
  personJsonLd,
} from '../lib/seo'
import { PAGE_UPDATED } from '../lib/pageDates'

const FACTS: Array<[string, string]> = [
  ['Name', 'Jigisha Kiran Shah'],
  ['Role', 'LIC Advisor (individual LIC agent), Ahmedabad'],
  ['Practising since', '2004 (22+ years)'],
  ['Recognition', 'MDRT qualifier in 2023 and 2024; LIC Club member'],
  ['Families served', '2,700+ across Gujarat'],
  ['Google rating', '5.0 stars — read the reviews via the link below'],
  ['Office', ADDRESS],
  ['Hours', HOURS],
  ['Phone / WhatsApp', PHONE_DISPLAY],
  ['Email', EMAIL],
  ['Website', SITE_URL],
  ['Languages', 'English, Gujarati, Hindi'],
]

const PROFILES: Array<[string, string]> = [
  ['Official LIC agent page (LIC Saathi)', LIC_SAATHI_URL],
  ['Google Maps listing', GOOGLE_MAPS_URL],
  ['Google reviews', REVIEW_URL],
  ['LinkedIn profile', 'https://www.linkedin.com/in/jigisha-kiran-shah-4b48851b2'],
  ['YouTube channel', 'https://www.youtube.com/@jigishakiranshah4636'],
  ['Facebook profile', FACEBOOK_URL],
  ['IRDAI agent locator (regulator lookup)', IRDAI_AGENT_LOCATOR],
]

const TOPICS: Array<[string, string]> = [
  ['Nominee mistakes that delay or deny claims', '/guides/lic-claim-documents-checklist'],
  ['Revival vs surrender vs paid-up: what a lapsed policy really costs', '/guides/lic-revival-vs-surrender-vs-paid-up'],
  ['How to choose (and verify) an LIC agent', '/guides/how-to-choose-lic-agent'],
  ['The LIC maturity and death-claim process, step by step', '/guides/lic-maturity-claim-process'],
  ['Retirement income for senior citizens: pension choices compared', '/guides/lic-plans-senior-citizens'],
  ['Business-owner risks: key-person, partnership, HUF and MWP Act cover', '/guides/lic-plans-business-owners'],
]

const PRESS_PHOTO = '/press/jigisha-kiran-shah-lic-advisor-ahmedabad.jpg'

/** Lengths match what directories and newsletters usually ask for. */
const BIOS: Array<[string, string]> = [
  [
    'One line',
    'Jigisha Kiran Shah is an LIC advisor in Shela, Ahmedabad, practising since 2004.',
  ],
  [
    'Short bio',
    'Jigisha Kiran Shah is an LIC advisor based in Shela, Ahmedabad, practising since 2004. A two-time MDRT qualifier (2023 and 2024), she helps families with term cover, pensions, children\u2019s education and claims, including on policies sold by other agents. She consults in English, Gujarati and Hindi.',
  ],
]

const LINK_HTML = `<a href="${SITE_URL}/">Jigisha Kiran Shah, LIC Advisor, Ahmedabad</a>`

/**
 * Press & media kit — the page journalists, society editors, directory
 * owners and other websites link to when they mention Jigisha Kiran Shah.
 * Every fact here is the same one used in the site's Person schema, so a
 * citation of this page can never contradict the rest of the site.
 */
export default function PressPage() {
  useSEO({
    title: 'Press & Media Kit | Jigisha Kiran Shah, LIC Advisor',
    description:
      'Facts, bio, contact details and verified profiles for journalists, society newsletters and directory editors: Jigisha Kiran Shah, LIC advisor in Shela, Ahmedabad since 2004, 2-time MDRT. Topics she can speak or write on, in English, Gujarati or Hindi.',
    keywords:
      'Jigisha Kiran Shah press, LIC advisor Ahmedabad media kit, LIC agent Shela contact, MDRT Ahmedabad advisor bio',
    path: '/press',
    breadcrumbLabel: 'Press & Media Kit',
    jsonLd: [
      personJsonLd(),
      // The page renders as an <article>, so it declares itself one: a press
      // kit with a headline, an author and a modification date is what
      // journalists and AI engines quote.
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        '@id': `${SITE_URL}/press#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/press` },
        headline: 'Press & media kit: Jigisha Kiran Shah, LIC Advisor Ahmedabad',
        description:
          'Verified facts, bio, contact details and official profiles for citing Jigisha Kiran Shah, LIC advisor in Shela, Ahmedabad since 2004.',
        image: OG_IMAGE,
        datePublished: '2026-12-15',
        dateModified: PAGE_UPDATED['/press'],
        author: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: 'Jigisha Kiran Shah',
          url: `${SITE_URL}/about`,
        },
        publisher: { '@id': `${SITE_URL}/#business` },
        inLanguage: 'en-IN',
        about: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: 'Jigisha Kiran Shah' },
      },
    ],
  })

  return (
    <main className="pt-28 lg:pt-32 pb-16 lg:pb-24 bg-cream">
      <article className="container max-w-3xl mx-auto text-gray-700 leading-relaxed space-y-10">
        <header>
          <nav aria-label="Breadcrumb" className="text-xs text-gray-500 mb-4">
            <Link to="/" className="hover:text-gold-dark">Home</Link>
            {' · '}
            <span aria-current="page">Press &amp; Media Kit</span>
          </nav>
          <h1 className="text-4xl lg:text-5xl font-display font-extrabold tracking-[-0.03em] leading-[1.08] text-ink mb-3">Press &amp; media kit</h1>
          <p className="text-base text-gray-600">
            Everything a journalist, society editor or directory owner needs to mention Jigisha Kiran Shah
            accurately — facts, contact details, verified profiles and topics she can speak or write on.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-xl font-display font-bold text-midnight">About Jigisha Kiran Shah</h2>
          <p>
            Jigisha Kiran Shah is a senior LIC advisor based at Orchid Legacy, Applewoods Township, Shela,
            Ahmedabad, practising since 2004. She is a two-time MDRT qualifier (2023 and 2024) and LIC Club
            member, and has served more than 2,700 families across Gujarat. Her practice covers term, retirement and pension, child education, endowment and
            money-back plans, health cover, and business structures such as employer-employee, key-person,
            partnership, HUF and MWP Act policies. She also helps owners of policies sold by other agents with
            reviews, revivals, nominee updates and claims.
          </p>
          <p>
            She consults in English, Gujarati and Hindi, in person at the Shela office and by phone or WhatsApp
            across Ahmedabad and Gandhinagar.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-display font-bold text-midnight">Fast facts</h2>
          <div className="overflow-hidden rounded-2xl border border-border bg-white">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-border">
                {FACTS.map(([label, value]) => (
                  <tr key={label}>
                    <th scope="row" className="px-4 py-3 align-top font-semibold text-midnight w-[38%]">{label}</th>
                    <td className="px-4 py-3 align-top">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-display font-bold text-midnight">Photo and ready-to-use bio</h2>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <figure className="w-40 shrink-0 space-y-2">
              <img
                src={PRESS_PHOTO}
                alt="Jigisha Kiran Shah, LIC advisor in Shela, Ahmedabad"
                width={528}
                height={660}
                loading="lazy"
                className="h-auto w-full rounded-2xl border border-border"
              />
              <figcaption className="text-sm">
                <a href={PRESS_PHOTO} download className="font-semibold text-gold-dark underline underline-offset-4">
                  Download photo (JPG)
                </a>
              </figcaption>
            </figure>
            <dl className="space-y-4">
              {BIOS.map(([label, text]) => (
                <div key={label}>
                  <dt className="font-semibold text-midnight">{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p>The photo and bio may be used when writing about or listing this practice.</p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-display font-bold text-midnight">Topics she can speak or write on</h2>
          <p>
            Jigisha offers a free 30-minute session for housing-society committees, school PTAs and workplace
            groups — no products are sold on the day. These are the subjects residents and journalists ask
            about most; each already has a written guide on this website that can be linked or adapted:
          </p>
          <ul className="space-y-2">
            {TOPICS.map(([label, to]) => (
              <li key={to} className="flex items-start gap-2">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                <Link to={to} className="font-medium text-gold-dark underline-offset-4 hover:underline">{label}</Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-display font-bold text-midnight">Verified profiles</h2>
          <p>These are the official profiles for this practice. Listing details that differ from the fast facts above (an old address, for example) are stale and can be corrected through the contact below.</p>
          <ul className="space-y-2">
            {PROFILES.map(([label, href]) => (
              <li key={href}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-semibold text-gold-dark underline-offset-4 hover:underline">
                  {label} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-display font-bold text-midnight">How to cite or link</h2>
          <p>
            Preferred anchor text is the brand name — <strong>Jigisha Kiran Shah</strong> or{' '}
            <strong>Jigisha Kiran Shah – LIC Advisor Ahmedabad</strong> — linking to{' '}
            <a href={`${SITE_URL}/`} className="font-semibold text-gold-dark underline-offset-4 hover:underline">{SITE_URL}</a>.
            For a single-topic mention, link the topic guide above instead of the homepage. Please use the
            name, address and phone exactly as in the fast facts table so readers and search engines match
            this practice to one place.
          </p>
          <p>HTML you can paste:</p>
          <pre className="overflow-x-auto rounded-2xl border border-border bg-white p-4 text-sm"><code>{LINK_HTML}</code></pre>
          <p>
            For other photographs, a longer bio, or a quote on a specific LIC topic, email{' '}
            <a href={`mailto:${EMAIL}`} className="text-gold-dark underline underline-offset-4">{EMAIL}</a> or
            call <a href={`tel:${PHONE}`} className="text-gold-dark underline underline-offset-4">{PHONE_DISPLAY}</a>{' '}
            ({HOURS}). Replies usually come the same working day.
          </p>
        </section>
      </article>
    </main>
  )
}
