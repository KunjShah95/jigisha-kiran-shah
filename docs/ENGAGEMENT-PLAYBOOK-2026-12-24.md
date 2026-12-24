# Engagement & bounce pass — 24 December 2026

**Goal:** more real visitors, more pages per visit, and more qualified WhatsApp conversations.
Views alone are not the target.

## Read the dashboard carefully first

The 30-day dashboard numbers the owner shared (169 visitors, 298 page views, ~85% bounce,
US 27%, China 24%) are mostly **bot noise**, not Ahmedabad families bouncing. Clean the
measurement before chasing the percentage:

1. **Vercel → Analytics → Hostname → `www.jigishakiranshah.in`** so previews and aliases stay out.
2. **Vercel → Firewall → Bot Management:** enable Bot Protection in **Challenge** mode.
   Use **Log** first on AI Bots if ChatGPT/Perplexity citations matter; deny only clear junk
   paths or ASNs. Keep a country/ASN rule narrow — the site already sees spam from US/China.
3. Code already excludes preview hosts, `?notrack=1` devices, and (from this pass) headless /
   crawler User-Agents from Vercel, GA4 and Clarity (WhatsApp in-app visitors stay counted).
   On each phone/laptop used by the owner or family, open
   `https://www.jigishakiranshah.in/?notrack=1` once.
4. **Vercel Events** are Pro-only on this account. Until GA4 (`VITE_GA4_ID`) or Clarity is
   switched on, treat WhatsApp messages, calls and booked conversations as the real scorecard.
   See `docs/GROWTH-EXECUTION-PACK-2026-12.md` §A3.

## What changed in the code this pass

- **Homepage cover-gap estimator (replaces the old name/phone assessment form).**
  Four sliders — monthly expenses, years of support, loans, existing cover — give an instant
  gap using the same maths as `/protection-check` (`src/lib/protection.ts`). No sign-up, no
  stored data. The primary CTA opens WhatsApp with the visitor's own figures prefilled.
  This is the low-friction "excitement" hook: it gives value before asking for a conversation.
- **Hero entry point.** "Not ready to chat? See your cover gap in 10 seconds" jumps straight
  to `#cover-gap`, so cold visitors have a path that is not "message a stranger".
- **Share prompt at the end of every story, article and guide.** "Know someone who needs this?"
  with a WhatsApp forward button and copy-link. Every forward is a new visit and fires
  `share_whatsapp`; guides also get localized labels on Gujarati pages.
- **Related reads that actually relate.** Blog "More to read" now ranks posts by topic overlap
  and same format instead of latest five. Guides cap the bottom list at five same-format
  guides after the curated links, so the next click is not buried under 20 cards.

## Weekly rhythm (30 minutes, owner + one helper)

| Week | Do this | Why |
|---|---|---|
| 1 | Fix Google Business Profile hours/description/services; publish one GBP post linking to `/` with UTM tags; resubmit sitemap in Search Console | GBP is the existing discovery point and the cheapest source of real local visits |
| 2 | Send the homepage estimator link (`https://www.jigishakiranshah.in/#cover-gap`) in WhatsApp status and one local group; ask 5 happy clients for an honest Google review (no gifts) | Referral traffic already converts; reviews lift Maps rank |
| 3 | Forward one useful guide or story per day on WhatsApp/LinkedIn, using the new bottom-share button's link; post the instant estimator link on LinkedIn | Each forward is a view from someone who knows Jigisha; no ad spend |
| 4 | Publish one new first-hand story or guide from `docs/GROWTH-PLAYBOOK.md` §8; check Search Console queries and double down on the page getting non-branded impressions | Compounding search/AI visibility instead of one-off spikes |

## What to look at after 30 days

- Real WhatsApp enquiries and calls (primary)
- Pages per visit and share clicks (secondary)
- Non-branded organic clicks in Search Console (leading indicator)
- Bounce only after host/bot filters are applied — and never at the cost of removing useful
  one-page answers; for an insurance site a visitor who reads one article and calls is a win.

## Guardrails

No clickbait, no guaranteed-return or "best" claims, no invented client stories, no gifts for
reviews. Insurance is the subject matter of solicitation; every tool stays illustrative and
links to a conversation for advice.
