import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { inputClass } from '../lib/lead-fields';

// Option lists, inputClass, optionLabel and leadMessage live in
// src/lib/lead-fields.ts (non-component data stays out of component files).

export function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-1">
      <label
        htmlFor={id}
        className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider ml-1"
      >
        {label} {required ? <span aria-hidden="true">*</span> : null}
      </label>
      {children}
    </div>
  );
}

export function SelectField({
  id,
  name,
  value,
  onChange,
  placeholder,
  options,
  required,
}: {
  id: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  placeholder: string;
  options: Array<{ value: string; label: string }>;
  required?: boolean;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className={`${inputClass} appearance-none pr-10`}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="w-4 h-4 text-gray-400 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
      />
    </div>
  );
}

/** Sets expectations before submit — what happens after the visitor reaches out. */
export function NextSteps({ dark = false }: { dark?: boolean }) {
  const steps = [
    'WhatsApp opens with your name, phone and goal filled in — press send there to reach Jigisha.',
    'You get a reply on WhatsApp or a call back, Mon–Sat 9 AM–9 PM, Sun 9 AM–2 PM.',
    'First consultation is free — by phone, on WhatsApp, or in person at the Shela office.',
  ];
  return (
    <div className={dark ? 'text-gray-300' : 'text-gray-600'}>
      <p className={`text-[11px] font-bold uppercase tracking-wider mb-2 ${dark ? 'text-gold' : 'text-gold-dark'}`}>
        What happens next
      </p>
      <ol className="space-y-1.5 text-xs leading-relaxed list-decimal pl-4">
        {steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <ConsentNote className="mt-3" />
    </div>
  );
}

/**
 * Consent notice shown under every enquiry form. Must stay true to what the
 * form does: nothing is stored by the website; WhatsApp carries the message.
 */
export function ConsentNote({ className = '', dark = false }: { className?: string; dark?: boolean }) {
  return (
    <p className={`text-[11px] leading-relaxed ${dark ? 'text-white/45' : 'text-gray-500'} ${className}`}>
      By submitting, you agree to be contacted about your enquiry by WhatsApp or phone. Nothing is stored on
      this website. Please don’t share policy numbers, bank or medical details here.{' '}
      <Link to="/privacy" className="underline underline-offset-2 hover:text-gold-dark">
        Privacy policy
      </Link>
    </p>
  );
}
