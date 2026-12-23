import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { OBJECTIVES, objectiveWhatsAppText, whatsappUrl, type ObjectiveValue } from '../lib/contact';
import { trackEvent } from '../lib/analytics';

const PICKS: Array<{ value: ObjectiveValue; title: string; hint: string }> = [
  { value: 'term', title: 'Protect my family', hint: 'How much cover is enough?' },
  { value: 'review', title: 'Check my existing policies', hint: 'Find gaps, lapsed policies, wrong nominees' },
  { value: 'child', title: 'Save for my child’s education', hint: 'School, college or studying abroad' },
  { value: 'retirement', title: 'Plan my retirement income', hint: 'Turn savings into a monthly pension' },
  { value: 'claim', title: 'Claims & policy paperwork', hint: 'Claims, nominee changes, address updates' },
  { value: 'business', title: 'Insurance for my business', hint: 'For owners, partners and staff' },
];

/**
 * Objective-first entry point, set as a sentence the visitor finishes:
 * "I want to… protect my family". Each row opens the page that answers it,
 * or WhatsApp with the goal prefilled.
 */
export default function ObjectivePicker() {
  return (
    <section aria-labelledby="objective-heading" className="bg-paper py-16 lg:py-28">
      <div className="container grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id="objective-heading" className="font-display text-4xl font-extrabold leading-[1] tracking-[-0.03em] text-ink lg:text-6xl">
            What would you like help with?
          </h2>
          <p className="mt-4 max-w-sm text-base text-ink/70">
            Pick your goal and read a simple guide, or tap the chat icon and ask Jigisha directly.
          </p>
          <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-sm font-bold text-emerald-deep">
            <Link to="/services" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-emerald">All LIC plans</Link>
            <Link to="/calculators" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-emerald">Free calculators</Link>
            <Link to="/guides" data-cta="home-compare-guides" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-emerald">Compare plans</Link>
          </p>
        </div>

        <ul className="border-t border-ink/15">
          {PICKS.map(({ value, title, hint }) => {
            const to = OBJECTIVES.find((o) => o.value === value)!.to;
            return (
              <li key={value} className="group relative flex items-center gap-3 border-b border-ink/15">
                <Link
                  to={to}
                  onClick={() => trackEvent('objective_select', { objective: value, action: 'read' })}
                  className="flex min-w-0 flex-1 items-center gap-4 py-5 lg:py-7"
                >
                  <span className="min-w-0 flex-1 transition-transform duration-200 ease-out group-hover:translate-x-2">
                    <span className="block font-display text-xl font-bold leading-tight tracking-tight text-ink transition-colors group-hover:text-emerald sm:text-2xl lg:text-[2rem]">{title}</span>
                    <span className="mt-1 block text-sm text-ink/65 lg:text-base">{hint}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-emerald-deep transition-transform duration-200 ease-out group-hover:translate-x-1" aria-hidden="true" />
                </Link>
                <a
                  href={whatsappUrl(objectiveWhatsAppText(value))}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cta={`objective-${value}`}
                  aria-label={`${title}: ask on WhatsApp`}
                  title="Ask on WhatsApp"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-emerald-deep transition-ui hover:border-whatsapp hover:bg-whatsapp hover:text-ink active:scale-95"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
