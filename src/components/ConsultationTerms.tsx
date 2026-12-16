import { BadgeIndianRupee } from 'lucide-react';
import { CONSULTATION_TERMS } from '../lib/consultation-terms';

export default function ConsultationTerms({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-2xl bg-white border border-border p-5 ${className}`}>
      <h2 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-gold-dark mb-3">
        <BadgeIndianRupee className="w-4 h-4" aria-hidden="true" /> What it costs, honestly
      </h2>
      <ul className="space-y-2 text-sm text-gray-700 leading-relaxed list-disc pl-5">
        {CONSULTATION_TERMS.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}
