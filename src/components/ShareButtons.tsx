import { useState } from 'react';
import { MessageCircle, Link2, Check, Share2 } from 'lucide-react';

/**
 * Forward-this-page row for plan/area pages. Guides and stories already carry
 * their own share rows; these pages didn't, yet they are the ones a spouse,
 * parent or business partner is most likely to be sent. The anchor's
 * `data-cta="share-whatsapp"` makes the delegated analytics listener count
 * it as `share_whatsapp`, so forwards are measurable without new wiring.
 *
 * Labels are optional so Gujarati guides can localize the same row without
 * a second component.
 */
export default function ShareButtons({
  url,
  text,
  shareLabel = 'Share',
  whatsappLabel = 'Forward on WhatsApp',
  copyLabel = 'Copy link',
  copiedLabel = 'Copied!',
}: {
  url: string;
  text: string;
  shareLabel?: string;
  whatsappLabel?: string;
  copyLabel?: string;
  copiedLabel?: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyLink = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      // In-app browsers often deny async clipboard: fall back to a temp textarea.
      try {
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        ta.remove();
      } catch {
        ok = false;
      }
    }
    setCopied(ok);
    if (ok) setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-wrap items-center gap-2 mt-5">
      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-500 uppercase tracking-widest mr-1">
        <Share2 className="w-4 h-4" aria-hidden="true" /> {shareLabel}
      </span>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        data-cta="share-whatsapp"
        aria-label={whatsappLabel}
        className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-whatsapp text-white hover:bg-whatsapp-dark hover:-translate-y-0.5 active:scale-95 transition-all min-h-11"
      >
        <MessageCircle className="w-4 h-4 fill-current" aria-hidden="true" /> {whatsappLabel}
      </a>
      <button
        type="button"
        onClick={copyLink}
        aria-label={copyLabel}
        className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-3 rounded-lg bg-white border border-border text-midnight hover:border-gold/50 hover:-translate-y-0.5 active:scale-95 transition-all min-h-11"
      >
        {copied ? <Check className="w-4 h-4 text-green-600" aria-hidden="true" /> : <Link2 className="w-4 h-4" aria-hidden="true" />}
        {copied ? copiedLabel : copyLabel}
      </button>
      <span role="status" className="sr-only">{copied ? copiedLabel : ''}</span>
    </div>
  );
}
