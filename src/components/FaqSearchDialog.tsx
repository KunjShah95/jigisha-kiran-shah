import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X, MessageCircle, ArrowRight } from 'lucide-react'
import { FAQS } from '../lib/seo'
import { SERVICE_PAGES } from '../data/servicePages'
import { GUIDES } from '../data/guides'
import { POSTS } from '../data/posts'
import { whatsappUrl } from '../lib/contact'
import { trackEvent } from '../lib/analytics'

type Entry = { q: string; a: string; path: string; source: string }

/** Every FAQ already published on the site, indexed locally. Built once on
 *  first open (this component is lazy-loaded from the header, so no page
 *  pays for the data until someone actually searches). */
const INDEX: Entry[] = [
  ...FAQS.map((f) => ({ q: f.q, a: f.a, path: '/', source: 'Homepage answers' })),
  ...SERVICE_PAGES.flatMap((s) =>
    s.faqs.map((f) => ({ q: f.q, a: f.a, path: `/services/${s.slug}`, source: s.h1 })),
  ),
  ...GUIDES.flatMap((g) =>
    g.faqs.map((f) => ({ q: f.q, a: f.a, path: `/guides/${g.slug}`, source: g.title })),
  ),
  ...POSTS.flatMap((p) =>
    p.faqs.map((f) => ({ q: f.q, a: f.a, path: `/blog/${p.slug}`, source: p.title })),
  ),
]

const SUGGESTIONS = ['claim documents', 'change nominee', 'how much term cover', 'revive lapsed policy']

function search(query: string): Entry[] {
  const tokens = query.toLowerCase().split(/[^a-z0-9]+/).filter((t) => t.length > 2)
  if (!tokens.length) return []
  return INDEX.map((e) => {
    const q = e.q.toLowerCase()
    const a = e.a.toLowerCase()
    let score = 0
    for (const t of tokens) {
      if (q.includes(t)) score += 3
      if (a.includes(t)) score += 1
    }
    return { e, score }
  })
    .filter((x) => x.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, 8)
    .map((x) => x.e)
}

export default function FaqSearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const results = useMemo(() => search(query), [query])
  const waHref = whatsappUrl(
    query.trim()
      ? `Hi Jigisha ben, I have a question: ${query.trim()}`
      : 'Hi Jigisha ben, I have a question about LIC insurance.',
  )

  useEffect(() => {
    trackEvent('faq_search_open')
    inputRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-ink/60 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search answers"
        className="step-enter relative mx-auto mt-[6vh] w-[calc(100%-2rem)] max-w-xl rounded-3xl bg-paper p-5 shadow-card sm:p-6"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-extrabold tracking-tight text-ink">Search answers</h2>
            <p className="mt-0.5 text-sm text-ink/60">From Jigisha&rsquo;s own guides and FAQs — no chatbot guessing.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-ui hover:border-emerald hover:text-emerald-deep"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-border bg-white px-4 focus-within:border-emerald focus-within:ring-2 focus-within:ring-emerald/30 transition-ui">
          <Search className="h-5 w-5 shrink-0 text-ink/40" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="search"
            placeholder="Try: claim documents, nominee change…"
            aria-label="Search answers"
            className="min-h-12 w-full bg-transparent text-base text-ink placeholder:text-ink/40 focus:outline-none"
          />
        </div>

        {!query.trim() ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setQuery(s)}
                className="rounded-full border border-border bg-white px-3.5 py-2 text-xs font-bold text-ink/70 transition-ui hover:border-emerald hover:text-emerald-deep"
              >
                {s}
              </button>
            ))}
          </div>
        ) : results.length ? (
          <ul className="mt-4 max-h-[45vh] space-y-2 overflow-y-auto pr-1">
            {results.map((r, i) => (
              <li key={`${r.path}-${i}`}>
                <Link
                  to={r.path}
                  onClick={onClose}
                  className="group block rounded-2xl border border-border bg-white p-4 transition-ui hover:border-emerald/50"
                >
                  <span className="block font-bold text-ink group-hover:text-emerald-deep">{r.q}</span>
                  <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-ink/65">{r.a}</span>
                  <span className="mt-2 block text-[11px] font-bold uppercase tracking-[0.1em] text-emerald-deep/80">{r.source}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-sm leading-relaxed text-ink/65">
            No exact answer for &ldquo;{query}&rdquo; yet. Ask Jigisha directly — she replies herself, Mon–Sat morning to evening.
          </p>
        )}

        <div className="mt-5 border-t border-border pt-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="faq-search-whatsapp"
            onClick={() => trackEvent('faq_search_whatsapp')}
            className="cta-depth inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-whatsapp px-6 py-3 text-sm font-bold text-white transition-ui hover:bg-whatsapp-dark active:scale-[0.98] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 fill-current" aria-hidden="true" />
            Ask this on WhatsApp
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  )
}
