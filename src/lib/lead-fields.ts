import { OBJECTIVES } from './contact';
import { firstTouchSummary } from './attribution';

/**
 * Non-component lead-form data and helpers, kept out of the .tsx component
 * file so Fast Refresh stays scoped to components (react-refresh lint rule).
 */

export const INCOME_OPTIONS = [
  { value: 'below-10l', label: 'Below ₹10 Lakhs' },
  { value: '10l-25l', label: '₹10 - 25 Lakhs' },
  { value: '25l-50l', label: '₹25 - 50 Lakhs' },
  { value: 'above-50l', label: 'Above ₹50 Lakhs' },
];

// Call-back windows within office hours — shared by /book and the contact form.
export const TIME_OPTIONS = [
  { value: 'morning', label: 'Morning (9 AM–12 PM)' },
  { value: 'afternoon', label: 'Afternoon (12–3 PM)' },
  { value: 'late-afternoon', label: 'Late afternoon (3–6 PM)' },
  { value: 'evening', label: 'Evening (6–9 PM, Mon–Sat)' },
];

// Objective-first funnel: same list powers the homepage picker and WhatsApp prefill.
export const INTEREST_OPTIONS = OBJECTIVES.map((o) => ({ value: o.value, label: o.label }));

export const inputClass =
  'w-full min-w-0 px-4 py-3 rounded-xl border border-border focus:border-gold focus:ring-2 focus:ring-gold/40 outline-none transition-ui bg-gray-50 hover:bg-white text-midnight font-medium min-h-11';

/** Map a select value back to its human label for the WhatsApp message. */
export function optionLabel(options: Array<{ value: string; label: string }>, value: string) {
  return options.find((o) => o.value === value)?.label ?? value;
}

/** Build a WhatsApp lead message from only the fields the visitor filled. */
export function leadMessage(heading: string, rows: Array<[string, string]>) {
  // Called at submit time (client only). The channel line lets Jigisha log
  // the lead's source in the lead sheet — see docs/LEAD-CAPTURE.md.
  const all: Array<[string, string]> = [...rows, ['How I found you', firstTouchSummary()]];
  return [heading, ...all.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`)].join('\n');
}
