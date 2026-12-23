import { Link } from 'react-router-dom';
import { BadgeCheck, ExternalLink, MapPin, MessageCircle, Phone, ShieldCheck, Star, X } from 'lucide-react';
import { whatsappUrl } from '../lib/contact';
import {
  ADDRESS,
  EMAIL,
  GOOGLE_MAPS_URL,
  HOURS,
  IRDAI_AGENT_LOCATOR,
  LIC_AGENT_CODE,
  LIC_SAATHI_URL,
  PHONE_DISPLAY,
  REVIEW_URL,
} from '../lib/seo';

/**
 * Anti-scam credibility block.
 *
 * Why this exists: a visitor cannot tell a genuine LIC agent from a lead farm by
 * the design alone. What they can do is check four public records in two minutes.
 * So this section links out to the records instead of adding another badge:
 * LIC's own agent page, the Google reviews, IRDAI's agent locator and the office.
 * The "never" list is the other half: it names the things a fraudulent agent does.
 *
 * Keep every link here pointing at an official third party. A self-referential
 * "verified" badge is exactly the pattern this section is meant to avoid.
 */

const CHECKS = [
  {
    icon: BadgeCheck,
    title: `LIC agent code ${LIC_AGENT_CODE}`,
    text: 'The code is on LIC’s own agent page. Anyone can look it up, and any LIC branch can confirm it.',
    href: LIC_SAATHI_URL,
    cta: 'Open LIC Saathi',
  },
  {
    icon: Star,
    title: '5.0 on Google · 70+ reviews',
    text: 'Written by clients on Google. Read the words, not just the stars.',
    href: REVIEW_URL,
    cta: 'Read on Google',
  },
  {
    icon: ShieldCheck,
    title: 'A licensed agent',
    text: 'Insurance agents are regulated by IRDAI. Look up any agent on the regulator’s locator.',
    href: IRDAI_AGENT_LOCATOR,
    cta: 'IRDAI agent locator',
  },
  {
    icon: MapPin,
    title: 'A real office',
    text: `${ADDRESS} · ${HOURS}`,
    href: GOOGLE_MAPS_URL,
    cta: 'Open in Maps',
  },
];

const NEVER = [
  'Ask you to pay a premium into my personal account. Premiums go to LIC.',
  'Promise guaranteed returns, or “double your money” schemes.',
  'Ask for policy numbers, bank details or medical records through this website.',
  'Charge for the first consultation, or pressure you to buy the same day.',
];

export default function VerifyAdvisor() {
  return (
    <section aria-labelledby="verify-heading" className="border-t border-border bg-white py-16 lg:py-28">
      <div className="container">
        <div className="mb-10 lg:mb-14">
          <h2 id="verify-heading" className="text-center font-display text-4xl font-extrabold leading-[1] tracking-[-0.03em] text-ink lg:text-6xl">
            Don’t take my word for it. <span className="text-emerald">Verify.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-base text-ink/70">
            Two minutes of checking is worth more than any badge on a website. These four checks
            work for any LIC agent, including me.
          </p>
        </div>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <ul className="mt-8 border-t border-ink/15">
            {CHECKS.map(({ icon: Icon, title, text, href, cta }) => (
              <li key={title} className="border-b border-ink/15">
                <a href={href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 py-5">
                  <Icon className="mt-0.5 h-6 w-6 shrink-0 text-emerald" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg font-bold leading-snug tracking-tight text-ink">{title}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-ink/70">{text}</span>
                    <span className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-emerald-deep underline-offset-4 group-hover:underline">
                      {cta}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="self-start rounded-3xl bg-paper p-6 sm:p-8 lg:sticky lg:top-28 lg:p-10">
          <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink lg:text-3xl">What I never do</h3>
          <ul className="mt-5 space-y-4">
            {NEVER.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-snug text-ink lg:text-lg lg:leading-snug">
                <X aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                <span className="text-left">{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-relaxed text-ink/70">
            <strong className="font-semibold text-ink">How I’m paid:</strong> LIC pays me a
            commission when a policy is issued. You pay no advisory fee, and the first
            consultation is free.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-emerald/15 pt-4 text-sm font-semibold">
            <a href="tel:+919824025435" className="inline-flex items-center gap-2 text-ink hover:text-emerald-deep">
              <Phone className="h-4 w-4" aria-hidden="true" /> {PHONE_DISPLAY}
            </a>
            <a
              href={whatsappUrl('Hi Jigisha ben, I checked your credentials on your website and would like to ask a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-ink hover:text-emerald-deep"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-2 text-ink hover:text-emerald-deep">
              {EMAIL}
            </a>
          </div>
        </div>
        </div>

        <p className="mt-8 max-w-3xl text-xs leading-relaxed text-ink/65">
          This is my own website, not LIC’s official website. Policies are issued by Life Insurance
          Corporation of India, and claims are decided by LIC. Pay premiums only through LIC’s
          official channels, never into an agent’s personal account.{' '}
          <Link to="/privacy" className="underline underline-offset-2 hover:text-ink">
            Privacy policy
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
