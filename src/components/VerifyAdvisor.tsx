import { Link } from 'react-router-dom';
import { BadgeCheck, ExternalLink, MapPin, ShieldCheck, Star } from 'lucide-react';
import {
  ADDRESS,
  GOOGLE_MAPS_URL,
  HOURS,
  IRDAI_AGENT_LOCATOR,
  LIC_SAATHI_URL,
  REVIEW_URL,
} from '../lib/seo';

/**
 * Anti-scam credibility block.
 *
 * Why this exists: a visitor cannot tell a genuine LIC agent from a lead farm by
 * the design alone. What they can do is check four public records in two minutes.
 * So this section links out to the records instead of adding another badge:
 * LIC's own agent page, the Google reviews, IRDAI's agent locator and the office.
 *
 * Keep every link here pointing at an official third party. A self-referential
 * "verified" badge is exactly the pattern this section is meant to avoid.
 */

const CHECKS = [
  {
    icon: BadgeCheck,
    title: 'LIC’s own agent page',
    text: 'My agent page is on LIC’s website. Anyone can look it up, and any LIC branch can confirm it.',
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
        <ul className="mx-auto max-w-3xl border-t border-ink/15">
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

        <p className="mx-auto mt-8 max-w-3xl text-xs leading-relaxed text-ink/65">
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
