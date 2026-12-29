import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Mail, Loader2 } from 'lucide-react';
import { trackEvent } from '../lib/analytics';
import { CONSULTATION_TERMS_SHORT } from '../lib/consultation-terms';
import { firstTouchSummary } from '../lib/attribution';
import { whatsappUrl, emailUrl, objectiveWhatsAppText, objectiveShortLabel, openLinkInNewTab } from '../lib/contact';
import { PHONE_DISPLAY } from '../lib/seo';

/**
 * Two-field call-back request for high-intent pages (services, areas, guides).
 *
 * Why this exists: the only conversion on those pages used to be "Call" or
 * "open WhatsApp". A visitor who is at work, on a desktop, or simply doesn't
 * want to compose a message had nowhere to go. Name + phone is the lowest
 * friction that still produces a usable lead.
 *
 * Nothing is stored on the server — the form composes the message and hands
 * the visitor to WhatsApp, which is where the enquiry actually reaches Jigisha.
 */
export default function CallbackCard({
  objective,
  context,
  className = '',
}: {
  /** One of OBJECTIVES values, so the lead arrives tagged with intent. */
  objective?: string;
  /** Short page label, e.g. "Term insurance in Ahmedabad". */
  context?: string;
  className?: string;
}) {
  const [form, setForm] = useState({ name: '', phone: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'manual'>('idle');
  const [error, setError] = useState('');

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('');
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const waText = objective
    ? objectiveWhatsAppText(objective)
    : "Hi Jigisha ben, I found you on your website. Please call me back about LIC insurance.";

  // Full message: the greeting, who is asking, which page they asked from, and
  // how they found the site. The message is never rendered before submit, so
  // reading sessionStorage here cannot cause a hydration mismatch.
  const source = firstTouchSummary();
  const message = [
    waText,
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    ...(context ? [`Page: ${context}`] : []),
    ...(source ? [`How I found you: ${source}`] : []),
  ].join('\n');

  // Same details, plain text, for visitors who cannot use WhatsApp.
  const emailBody = [
    waText,
    form.name.trim() && `Name: ${form.name.trim()}`,
    form.phone.trim() && `Phone: ${form.phone.trim()}`,
    context && `Page: ${context}`,
    source && `How I found you: ${source}`,
  ]
    .filter((line): line is string => Boolean(line))
    .join('\n');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = form.phone.replace(/\D/g, '');
    // Say why instead of silently doing nothing: a 9-digit number used to
    // look like a submitted form that never reached anyone.
    if (!form.name.trim()) {
      setError('Please add your name so Jigisha knows who to ask for.');
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setError('Please enter a valid mobile number (10 digits, or with country code).');
      return;
    }
    setError('');

    setState('sending');
    trackEvent('consultation_form_submit', {
      form: 'callback',
      objective: objective || 'unspecified',
    });

    // Opened synchronously inside the handler so popup blockers allow it;
    // helper falls back to navigating only if the window was really blocked.
    openLinkInNewTab(whatsappUrl(message));
    setState('manual');
  };

  if (state === 'manual') {
    return (
      <div className={`rounded-2xl border border-border bg-white p-6 md:p-7 ${className}`}>
        <p className="font-display font-bold text-lg text-midnight mb-2">One tap to finish</p>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          WhatsApp is open with your enquiry ready. Press send and it reaches Jigisha
          immediately. Prefer to talk now? Call {PHONE_DISPLAY}.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl(message)}
            data-cta="callback-whatsapp-fallback"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-whatsapp text-white font-bold py-3 px-6 rounded-full text-sm hover:bg-whatsapp-dark transition-colors min-h-11"
          >
            <MessageCircle className="w-5 h-5" aria-hidden="true" /> Send on WhatsApp
          </a>
          <a
            href={emailUrl('Call-back request from your website', emailBody)}
            className="inline-flex items-center gap-2 border border-border bg-white text-midnight font-bold py-3 px-6 rounded-full text-sm hover:border-gold transition-colors min-h-11"
          >
            <Mail className="w-5 h-5" aria-hidden="true" /> Email instead
          </a>
        </div>
        <p className="text-sm text-gray-600 mt-4">
          A spouse or parent should hear this too?{' '}
          <a
            href={`https://wa.me/?text=${encodeURIComponent('LIC advisor in Ahmedabad who explains plans in plain words — first consultation free, no obligation: https://www.jigishakiranshah.in/contact')}`}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="callback-sent-share"
            className="font-semibold text-gold-dark underline underline-offset-2 hover:text-gold"
          >
            Forward her contact page to them
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl border border-border bg-midnight p-6 md:p-7 ${className}`}>
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-bright mb-2">
        Free call back
      </p>
      <p className="font-display font-bold text-xl text-white mb-1">
        Prefer to talk? Leave your number.
      </p>
      <p className="text-sm text-white/60 leading-relaxed mb-5">
        {objective
          ? `Jigisha will call you about ${objectiveShortLabel(objective).toLowerCase()} — no obligation, no sales script.`
          : 'Jigisha will call you back — no obligation, no sales script.'}
      </p>
      <p className="-mt-3 mb-5 text-xs text-white/55 leading-relaxed">{CONSULTATION_TERMS_SHORT}</p>

      <form onSubmit={onSubmit} className="grid sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
        <div>
          <label htmlFor="cb-name" className="block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1.5">
            Your name
          </label>
          <input
            id="cb-name"
            name="name"
            value={form.name}
            onChange={onChange}
            required
            autoComplete="name"
            placeholder="Name"
            className="w-full px-4 py-3 rounded-xl bg-white text-midnight text-sm font-medium min-h-11 outline-none focus:ring-2 focus:ring-gold"
          />
        </div>
        <div>
          <label htmlFor="cb-phone" className="block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1.5">
            Mobile number
          </label>
          <input
            id="cb-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={onChange}
            required
            autoComplete="tel"
            placeholder="10-digit mobile"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'cb-error' : undefined}
            className="w-full px-4 py-3 rounded-xl bg-white text-midnight text-sm font-medium min-h-11 outline-none focus:ring-2 focus:ring-gold"
          />
        </div>
        <button
          type="submit"
          disabled={state === 'sending'}
          className="inline-flex items-center justify-center gap-2 bg-gold text-white font-bold py-3 px-6 rounded-full text-sm hover:bg-gold-dark transition-colors min-h-11 disabled:opacity-60"
        >
          {state === 'sending' ? (
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
          ) : (
            <Phone className="w-4 h-4" aria-hidden="true" />
          )}
          {state === 'sending' ? 'Sending' : 'Call me back'}
        </button>
        {error && (
          <p id="cb-error" role="alert" className="sm:col-span-3 text-sm font-semibold text-gold-light">
            {error}
          </p>
        )}
      </form>

      <p className="mt-3 text-[11px] text-white/45 leading-relaxed">
        Opens WhatsApp with your name and number — nothing is stored on this website. Mon–Sat 9 AM–9 PM, Sun 9 AM–2 PM IST.{' '}
        <Link to="/privacy" className="underline underline-offset-2 hover:text-white">Privacy</Link>
        {' · '}Prefer to chat?{' '}
        <a
          href={whatsappUrl(waText)}
          data-cta="callback-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          className="text-emerald-bright underline underline-offset-2 hover:text-white"
        >
          WhatsApp instead
        </a>
        {' · '}No WhatsApp?{' '}
        <a
          href={emailUrl('Call-back request from your website', emailBody)}
          className="text-emerald-bright underline underline-offset-2 hover:text-white"
        >
          Email your number
        </a>{' '}
        or{' '}
        <a href="tel:+919824025435" className="text-emerald-bright underline underline-offset-2 hover:text-white">
          call {PHONE_DISPLAY}
        </a>
        .
      </p>
    </div>
  );
}
