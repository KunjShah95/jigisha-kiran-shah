# Why the website is not producing calls or follow-ups — 20 December 2026

**Question:** customers are not seeing us and not calling. **Short answer:** the site is
reachable and full of call/WhatsApp buttons; the problem is (1) almost nobody finds it,
(2) the people who did interact were being counted as "shares", not enquiries, and
(3) four forms literally navigated the visitor's own tab away to WhatsApp, so the
confirmation and the "one tap to finish" step never appeared. (1) needs owner logins;
(2) and (3) are fixed in code this round.

## What the numbers say (measured, not guessed)

| Signal | Value | Source |
|---|---|---|
| Page views, last 30 days | **249** (≈ 8/day) | Vercel Web Analytics API, 20 Dec 2026 |
| Contact/WhatsApp events visible | **none queryable** | custom events need Pro/Enterprise in the API; dashboard only |
| Organic search baseline | ~16 clicks / ~430 impressions per 28 days, ~86 % branded ("jigisha") | Search Console reports in repo (`GROWTH-PLAYBOOK.md` §1a) |
| URLs "Discovered – currently not indexed" | 28 | Search Console (reported by owner) |
| Google Business Profile hours | shows **9 AM–9 PM** and **Sunday 9–2** (real: Mon–Sat 9–6, Sunday closed) | Maps mirror, 5 Nov 2026 |
| Google Business Profile PIN | **380057** (office is 380058) | Maps mirror |
| Google reviews | 73, 5.0★ | Google Maps |

**Reading:** with ~8 page views a day, even a perfect conversion rate produces almost no
calls. Traffic is the first limit. But the second limit was real too: the site could not
tell you *which* button a visitor pressed, and the forms pushed visitors off the page.

## Causes, in order of impact

1. **Nobody finds the site yet.** The domain had ~0 referring domains and 28 pages not
   indexed. The people who know Jigisha find her on Google Maps / by name, then use the
   site as a credibility check. Fixing this is off-site work (GBP, citations, links,
   reviews), not more pages.
2. **Google Maps sends mixed signals.** Wrong hours and a wrong PIN make "Open now"
   wrong and weaken local ranking; a visitor who sees 9 PM may call after she has left.
3. **Contact intent was invisible in analytics.** Every `wa.me` link with a prefilled
   text was counted as `share_whatsapp` (a share), so header, hero, sticky bar and
   objective clicks all looked like forwards and `contact_whatsapp` stayed near zero.
   Fixed: only links tagged `data-cta="…share"` count as shares; everything else is a
   contact event.
4. **Form submits navigated the visitor away from the site.** `window.open(url, '_blank',
   'noopener')` always returns `null` by spec, so the `if (!window.open(...)) location = url`
   fallback fired on *every* submit in `/contact`, `/book`, the call-back card and the
   homepage assessment form. The visitor's own tab jumped to WhatsApp, the confirmation
   ("press send in WhatsApp") was never seen, and the call-back card's "one tap to finish"
   view never appeared. On a desktop without WhatsApp this landed them on a dead wa.me
   page. Fixed with `openLinkInNewTab()` (`src/lib/contact.ts`): open, drop `opener`, and
   navigate only when a popup blocker really refused the window.
5. **The call-back form failed silently.** A 9-digit number or an empty name did nothing
   at all — no message, no error. Now it explains what to fix and marks the field
   `aria-invalid`.
6. **No stored leads (a documented decision).** Forms open WhatsApp and nothing is saved;
   a visitor who closes the WhatsApp tab without pressing send is lost
   (`docs/LEAD-CAPTURE.md`). If that gap matters, bring back a server-side capture with a
   `lead_saved` event.
7. **No GA4 / Clarity.** Drop-off on the forms cannot be seen beyond page views. Two env
   vars away (§ below).

## Fixed in code this round

- `src/lib/analytics.ts` — correct `share_whatsapp` vs `contact_whatsapp` classification.
- `src/lib/contact.ts` + `Contact.tsx`, `BookPage.tsx`, `CallbackCard.tsx`,
  `Calculator.tsx` — `openLinkInNewTab()`, no more tab hijack on submit.
- `CallbackCard.tsx` — visible validation message instead of a silent return.
- `Contact.tsx` — submit label no longer sticks on "Opening WhatsApp…"; the confirmation's
  phone number is now a tappable `tel:` link.
- `Header.tsx`, `Footer.tsx` — call links tagged (`header-call`, `footer-call`) so calls
  can be attributed per placement.

## Owner actions that actually move calls (needs her logins)

1. **Google Business Profile** (10 min): hours Mon–Sat 9–6, Sunday closed; PIN 380058;
   add services and 3–5 photos; website = `https://www.jigishakiranshah.in/`. The full
   field-by-field packet is `docs/GBP-FIX-PACKET-2026-12-15.md`.
2. **Search Console** (10 min): URL Inspection → Request indexing for the priority URLs
   in `docs/INDEXING-AND-KEYWORDS-2026-12-16.md`; resubmit `sitemap.xml`.
3. **Measurement** (15 min): create GA4 + Clarity, then
   `npx vercel env add VITE_GA4_ID production` and `VITE_CLARITY_ID`, redeploy. Mark
   `whatsapp_click`, `phone_click`, `generate_lead` as key events in GA4.
4. **Citations** (one hour): JustDial, LocalEye (still the old Maninagar address),
   LinkedIn, YouTube About, WhatsApp Business profile — same name/address/phone.
5. **Reviews and referrals** (`docs/GROWTH-EXECUTION-PACK-2026-12.md` §D–E) are the engine
   that turns 73 existing reviews into more Maps visibility.

## How to tell it is working

Watch, in this order: Google Business Profile calls/website clicks → `contact_whatsapp`
and `contact_call` in Vercel Analytics → actual WhatsApp messages received →
`docs/lead-sheet-template.csv` outcomes. Calls should appear in Maps performance before
organic search, because that is where her audience already is.
