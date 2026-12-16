import { Link } from 'react-router-dom';
import { FileText, ExternalLink, Download, ArrowRight } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useSEO } from '../hooks/useSEO';
import { useSpotlight } from '../hooks/useSpotlight';
import { SITE_URL, faqJsonLd } from '../lib/seo';
import ShareButtons from '../components/ShareButtons';

const IMPORTANT_LINKS: { label: string; href: string; note: string }[] = [
  { label: 'LIC of India — official website', href: 'https://licindia.in/', note: 'Plan brochures, premium payment, branch locator' },
  { label: 'LIC Premium Pay Direct', href: 'https://licindia.in/premium-payment', note: 'Pay your LIC premium online' },
  { label: 'LIC Forms', href: 'https://licindia.in/Bottom-Links/Download-Forms', note: 'Nomination, address change, revival, claim forms' },
  { label: 'LIC NRI Center', href: 'https://licindia.in/NRI', note: 'NRI policy servicing and remittance' },
  { label: 'IRDAI (regulator)', href: 'https://irdai.gov.in/', note: 'Regulator, product rules, grievance redressal' },
  { label: 'Bima Bharosa (grievances)', href: 'https://bimabharosa.irdai.gov.in/', note: 'Lodge an insurance grievance' },
  { label: 'MDRT (Million Dollar Round Table)', href: 'https://www.mdrt.org/', note: 'International association of life-insurance professionals' },
  { label: 'Update Aadhaar / PAN to policy', href: 'https://licindia.in/', note: 'Keep KYC current to avoid claim delays' },
];

const FORMS: { label: string; href: string; note: string }[] = [
  { label: 'LIC claim forms (death / maturity / survival)', href: 'https://licindia.in/Bottom-Links/Download-Forms', note: 'Form 3783 death · 3825 maturity · 5180 survival benefit' },
  { label: 'Nomination change form', href: 'https://licindia.in/Bottom-Links/Download-Forms', note: 'Form 3750 — register or update a nominee, free' },
  { label: 'Address / name correction', href: 'https://licindia.in/Bottom-Links/Download-Forms', note: 'Keep policy records current' },
  { label: 'Policy revival (lapsed policy)', href: 'https://licindia.in/Bottom-Links/Download-Forms', note: 'Forms 680 / 700 / 720 — revive with arrears + interest' },
  { label: 'Jigisha\'s contact card (vCard)', href: '/jigisha-kiran-shah.vcf', note: 'Save her number to your phone' },
];

// The tasks people actually type into Google ("lic policy renewal", "lic policy
// status check", "lic nominee change", "lic claim status"), each with the
// official link and the page that explains it in plain language.
const TASKS: { label: string; href: string; note: string; to: string }[] = [
  { label: 'Pay or renew a LIC premium', href: 'https://licindia.in/premium-payment', note: 'Pay before the grace period ends and the policy stays in force.', to: '/services/lic-policy-revival' },
  { label: 'Check LIC policy status', href: 'https://licindia.in/', note: 'In force, lapsed, paid-up, surrendered or matured.', to: '/guides/lic-revival-vs-surrender-vs-paid-up' },
  { label: 'Change the nominee', href: 'https://licindia.in/Bottom-Links/Download-Forms', note: 'One form, registered at the servicing branch.', to: '/services/nominee-change' },
  { label: 'Check a claim status', href: 'https://licindia.in/', note: 'Portal, branch reference number, or an advisor.', to: '/services/policy-review-claims' },
  { label: 'Find an LIC office in Ahmedabad', href: 'https://licindia.in/branch', note: 'Bopal and Chandkheda branch addresses, plus how to find your servicing branch.', to: '/guides/lic-offices-in-ahmedabad' },
  { label: 'File a maturity claim', href: 'https://licindia.in/Bottom-Links/Download-Forms', note: 'Form 3825 plus NEFT details.', to: '/guides/lic-maturity-claim-process' },
  { label: 'Trace a lost policy', href: 'https://licindia.in/', note: 'Start with PAN and date of birth.', to: '/services/lic-policy-tracing' },
  { label: 'Surrender a policy', href: 'https://licindia.in/Bottom-Links/Download-Forms', note: 'Compare surrender, paid-up and revival first.', to: '/services/lic-surrender' },
];

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is the difference between LIC policy renewal and revival?',
    a: 'Renewal means paying the next premium by its due date, or within the grace period, so the policy stays in force. Revival is for a policy that has already lapsed: you pay the missed premiums with interest and usually complete a health declaration. The first unpaid premium date on your policy schedule decides which one applies.',
  },
  {
    q: 'How do I check my LIC policy status online?',
    a: 'Register on LIC’s customer portal at licindia.in, or use the LIC app, with your policy number. The status shows in force, lapsed, paid-up, surrendered or matured. A lapsed policy can often still be revived; a paid-up policy keeps a reduced cover with no further premiums.',
  },
  {
    q: 'How do I check my LIC claim status?',
    a: 'Keep the policy number and claim reference ready, then check the LIC portal, the servicing branch that holds the file, or ask your advisor to query the branch. If the claim has run past the expected turnaround, Bima Bharosa, IRDAI’s grievance portal, is the escalation route.',
  },
];

export default function ResourcesPage() {
  const onMove = useSpotlight();
  useSEO({
    title: 'LIC Policy Status Check, Renewal & Claim Forms | Ahmedabad',
    description:
      'LIC premium payment, policy status, nominee change, revival and claim forms in one place, with help from Jigisha Kiran Shah, LIC advisor in Ahmedabad.',
    path: '/resources',
    keywords:
      'LIC policy renewal, LIC policy status check, LIC claim status, LIC premium pay direct, LIC nominee change form, LIC forms Ahmedabad, LIC policy revival, Bima Bharosa',
    breadcrumbLabel: 'Resources',
    jsonLd: [faqJsonLd(FAQS)],
  });
  useScrollReveal();

  return (
    <section className="pt-20 lg:pt-24 pb-16 lg:pb-24 bg-cream relative overflow-hidden">
      <div className="container relative z-10">
        <h1 className="text-3xl md:text-4xl font-display font-medium text-midnight mb-4">
          Useful Links &amp; Forms for LIC Policyholders
        </h1>
        <p className="text-base lg:text-lg text-gray-600 mb-8 leading-relaxed font-light max-w-3xl">
          <strong className="text-midnight font-semibold">Jigisha Kiran Shah, LIC advisor in Shela, Ahmedabad, maintains this page as a single place for the links and forms LIC policyholders need most.</strong>{' '}
          It covers premium payment, nomination, revival, claims, and grievances — and she has personally guided
          1,000+ claims to settlement, so she can also handle any of these with you directly; just call or WhatsApp.
        </p>
        <div className="-mt-4 mb-6">
          <ShareButtons
            url={`${SITE_URL}/resources`}
            text="LIC premium payment, policy status, nominee change, revival and claim forms in one place:"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-display font-bold text-midnight mb-4 flex items-center gap-2">
              <ExternalLink className="w-5 h-5 text-gold-dark" aria-hidden="true" /> Important links
            </h2>
            <div className="space-y-3">
              {IMPORTANT_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseMove={onMove}
                  className="spotlight-card group flex items-start gap-4 p-4 bg-white rounded-2xl border border-border shadow-sm hover:shadow-lg hover:border-gold/40 transition-ui min-h-11 relative overflow-hidden"
                >
                  <span className="relative z-10 w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors">
                    <ExternalLink className="w-4 h-4 text-gold-dark group-hover:text-white transition-colors" aria-hidden="true" />
                  </span>
                  <span className="relative z-10 flex-1 min-w-0">
                    <span className="block font-bold text-midnight text-[15px] group-hover:text-gold-dark transition-colors">{l.label}</span>
                    <span className="block text-xs text-gray-500 font-light">{l.note}</span>
                  </span>
                  <ArrowRight className="relative z-10 w-4 h-4 text-gold-dark shrink-0 self-center group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-display font-bold text-midnight mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-gold-dark" aria-hidden="true" /> Forms &amp; documents
            </h2>
            <div className="space-y-3">
              {FORMS.map((f) => {
                const isDownload = f.href.endsWith('.vcf');
                return (
                  <a
                    key={f.label}
                    href={f.href}
                    download={isDownload ? 'jigisha-kiran-shah.vcf' : undefined}
                    target={isDownload ? undefined : '_blank'}
                    rel={isDownload ? undefined : 'noopener noreferrer'}
                    onMouseMove={onMove}
                    className="spotlight-card group flex items-start gap-4 p-4 bg-white rounded-2xl border border-border shadow-sm hover:shadow-lg hover:border-gold/40 transition-ui min-h-11 relative overflow-hidden"
                  >
                    <span className="relative z-10 w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors">
                      {isDownload ? (
                        <Download className="w-4 h-4 text-gold-dark group-hover:text-white transition-colors" aria-hidden="true" />
                      ) : (
                        <FileText className="w-4 h-4 text-gold-dark group-hover:text-white transition-colors" aria-hidden="true" />
                      )}
                    </span>
                    <span className="relative z-10 flex-1 min-w-0">
                      <span className="block font-bold text-midnight text-[15px] group-hover:text-gold-dark transition-colors">{f.label}</span>
                      <span className="block text-xs text-gray-500 font-light">{f.note}</span>
                    </span>
                    <ArrowRight className="relative z-10 w-4 h-4 text-gold-dark shrink-0 self-center group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <div className="mt-6 p-5 bg-white rounded-2xl border border-border">
              <p className="text-sm text-gray-600 font-light leading-relaxed mb-4">
                New to LIC paperwork? The{' '}
                <Link to="/glossary" className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold">
                  plain-English glossary
                </Link>{' '}
                explains sum assured, nominee, revival, surrender value and 35 other terms in one sentence each.
              </p>
              <p className="text-sm text-gray-600 font-light leading-relaxed">
                Need a form filled or a claim filed? Jigisha handles the paperwork end to end —
                intimation, documents, branch follow-up.{' '}
                <Link to="/services/policy-review-claims" className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold">
                  See claim assistance
                </Link>{' '}
                or{' '}
                <Link to="/contact" className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold">
                  book a free consultation
                </Link>.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 lg:mt-16">
          <h2 className="text-2xl font-display font-bold text-midnight mb-2">
            LIC policy status check, renewal, claim status &amp; nominee change
          </h2>
          <p className="mb-6 max-w-3xl text-sm font-light leading-relaxed text-gray-600">
            These are the things policyholders ask about most: renewing a premium, checking a
            policy or claim status, changing a nominee, tracing a lost policy. Start with the
            official link, then read the plain-language page if the answer is not obvious.
          </p>
          <div className="mb-6 max-w-3xl rounded-2xl border border-border bg-white p-5">
            <h3 className="font-display font-bold text-midnight mb-2">Checking LIC policy status: the three ways</h3>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm font-light leading-relaxed text-gray-600">
              <li><strong className="font-semibold text-midnight">By policy number</strong> — register on LIC&rsquo;s customer portal at licindia.in (or the LIC app) with your policy number; the status shows in force, lapsed, paid-up, surrendered or matured.</li>
              <li><strong className="font-semibold text-midnight">By mobile number</strong> — the same portal login works with the mobile number registered on the policy.</li>
              <li><strong className="font-semibold text-midnight">By name and date of birth, or through an advisor</strong> — the servicing branch can trace a policy from PAN/DoB when the number itself is lost; an advisor can make that enquiry for a policy sold by anyone.</li>
            </ol>
            <p className="text-sm font-light leading-relaxed text-gray-600 mt-3">
              &ldquo;In force&rdquo; means premiums are paid up to date. &ldquo;Reduced paid-up&rdquo; means cover
              continues at a lower sum assured with no further premiums — and a lapsed policy can often
              still be revived. If your status shows anything other than in force, read the revival vs
              surrender vs paid-up guide below before paying arrears.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TASKS.map((t) => (
              <div key={t.label} className="flex flex-col rounded-2xl border border-border bg-white p-5">
                <a
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-midnight transition-colors hover:text-gold-dark"
                >
                  {t.label}
                </a>
                <p className="mt-1.5 text-xs font-light leading-relaxed text-gray-500">{t.note}</p>
                <Link
                  to={t.to}
                  className="group/link mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-gold-dark"
                >
                  Read the guide <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover/link:translate-x-0.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 max-w-3xl">
          <h2 className="text-2xl font-display font-bold text-midnight mb-6">
            Renewal, status and claims
          </h2>
          <div className="space-y-4">
            {FAQS.map((f) => (
              <div key={f.q} className="rounded-2xl border border-border bg-white p-5">
                <h3 className="mb-2 font-bold text-midnight">{f.q}</h3>
                <p className="prose-justify text-sm leading-relaxed text-gray-600">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
