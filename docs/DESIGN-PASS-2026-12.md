# Design-engineering pass — Dec 2026

Applied the Manu Arora design-engineering method (§8 workflow: tokens first,
hero signature second, quiet rest, then review + a11y pass) to the existing
evergreen system from `docs/DESIGN-BENCHMARK-2026.md`. No copy, routes, SEO
or lead-capture behaviour changed; the H1/H2 text is identical.

## What already fit (kept, not churned)

- Per-product brand colour: evergreen emerald (trust/money), not a default hue.
- Two fonts: Cabinet Grotesk display + Satoshi body, self-hosted.
- Job-led H1 ("Is your family's life cover enough?") with the real product —
  Jigisha's photo — above the fold; proof stated once in the strip below.
- Reduced-motion handling, visible focus, lazy routes, `.reveal` visible
  without JS.

## What changed

| Area | Before | After |
| --- | --- | --- |
| Shadows | `shadow-lg/xl/2xl` defaults on small cards | Layered ink-tinted "shadow-as-border" tokens (`--shadow-card/lg/xl/2xl` in `src/index.css`); legacy classes inherit the softer values site-wide |
| Motion presets | `src/lib/animations.ts` (223 lines, bounce ease, infinite pulse), zero importers | Deleted; `src/lib/motion.ts` is the single preset source mirroring live CSS values |
| Section reveals | 1s, 30px travel | 0.65s ease-out `[0.22,1,0.36,1]`, 18px |
| Transitions | `transition-all duration-300` on CTAs/cards (animates layout props) | `.transition-ui`: transform/colours/shadow only, 200ms ease-out — applied to hero/header CTAs, homepage bento cards, footer links, `ui/button` |
| Hero signature | Static headline | Word-by-word blur-in (`.hero-word`, 60ms stagger, pure CSS so words ship in prerendered HTML; real text kept via `aria-label`) |
| Hero CTA depth | Flat fill | `.cta-depth`: inset top highlight + soft drop, shadow only |
| Nested radius | Photo `rounded-xl` inside `rounded-2xl`/`p-2` card | `rounded-lg` (inner = outer − padding) |
| Button system | `ui/button` sizes mixed `rounded-xl/md/lg` | One pill radius at every size, shared heights, system transition/shadow |
| Icons | Lucide 2px default stroke | 1.5px sitewide (`svg.lucide` in CSS) |
| Contrast | Hero proof labels `ink/55–60`, footer disclaimer `white/40` (11px) | `ink/70`, `white/60` — clears 4.5:1 for small text |
| Footer | Plain link columns | Oversized low-contrast wordmark line (decorative, `aria-hidden`) |
| Mobile sticky bar | `shadow-2xl` | `shadow-card` |
| Glass card | `shadow-xl` | `shadow-card` |

## Verified

- `npm run build` — tsc, client + SSR builds, prerender of 71 routes and the
  SEO gate all pass (0 warnings).
- Production preview screenshotted (desktop): hero headline/photo card,
  services cards (softened shadows, 1.5px icon strokes), footer wordmark and
  disclaimer contrast.

## Follow-ups resolved (same day)

- All remaining `transition-all` instances swept to `.transition-ui`
  (57 replacements + manual specials): protection-check progress bar keeps
  an explicit `transition-[width]`, the mobile menu keeps
  `transition-[transform,opacity,visibility]`, and the About slideshow
  image's dead transition was removed (its `fadeIn` animation does the work).
- Arrow gap-creep (`group-hover:gap-3` / `hover:gap-3`) eliminated at all
  11 sites: the gap is now static and only the icon translates
  (`group-hover:translate-x-0.5`, or named `group-hover/link:` on
  self-hovering links).
- Dead code and dependencies removed: unused `components/ui/*` (9 files)
  and unused `aceternity/*` components (8 files; `InfiniteMovingCards`
  kept — testimonials marquee is live). Uninstalled `motion`,
  `@radix-ui/*` (5), `class-variance-authority`, `tailwindcss-animate`.
  Production dependencies: 17 → 9.

## Per-page taste & signature effects (second pass)

One signature per template, chosen for that page's job (explain / reveal
gradually / delight-once). Shared toolkit in `index.css`: `.beam-light`
(light travelling a connector, 2.8s loop), `.step-enter` (step/tab settle),
`.scales-strip` (hatch divider), `.dot-grid`; `useAnimatedNumber` hook for
live-changing numbers; `CountUp` (revived from dead code) for
once-on-view numbers.

| Template | Job | Signature |
| --- | --- | --- |
| Home | Convert | Hero word blur-in (pass 1); process steps now joined by a travelling-light connector + staggered reveals (`AdvisorProcess`) |
| Protection Check | Tool: compute a gap | Every step settles in with `.step-enter`; result gap/shortfall count up in INR (`CountUp format={formatINR}`) |
| Calculators | Tool: size a goal | Dot-grid backdrop; tab swap settles; result numbers tween to new values (`useAnimatedNumber`, 350ms) with `tabular-nums` |
| Reviews | Trust | Stats count up (5.0★ / 70+ / 2×); review + video cards stagger in (page previously had no reveal hook at all) |
| Areas index | Local directory | Hub-and-spoke constellation (one dot per area around the Shela office node, light travelling 3 spokes), dot-grid, scales divider before FAQs |
| Service / Guide / BlogPost | Reading | Thin reading-progress bar (editorial taste); guide table gains sage header + row hover |
| About | Trust | Existing slideshow + reveals kept — already the richest page; no duplicate trick added |
| Gallery | Proof | Existing hover zoom kept |
| Book / Contact / forms | Convert quietly | Existing left/right reveals kept; deliberately no signature — anything touched 50×/day stays instant |
| Glossary / Resources / SiteMap / GU / HI / 404 / PolicyCard | Reference | Spotlight cards + existing reveals; deliberately quiet — directories should not perform |

Verified: full build green; production preview screenshotted (home
process beam, areas constellation, calculators, reviews stats) and the
protection-check flow driven end-to-end in a browser (goal → steps →
report, gap counted to ₹27.5 L on test inputs).

## Competitor pass (Dec 2026, live re-check)

Benchmarked against Ditto, Policybazaar advisor pages, and Ahmedabad LIC
agents (Pratik Patel, Ajay Pandey, Ambika Associates, Shubh, P. H. Dudhat,
Shah Consultants). Full detail in `docs/COMPETITOR-BENCHMARK.md` (Oct 2026,
still accurate: our AEO, local-area depth, worked-number content, tools and
measurement lead every Tier-B agent site; Ditto remains the design bar).

Adopted from competitors:
- **Broken-link fix (ours was worse than theirs):** Resources pointed at
  `licindia.in/Forms`, which returns 404. All 8 links now use the verified
  canonical `licindia.in/Bottom-Links/Download-Forms` (200, updated
  27 Apr 2026) with real form numbers in the notes (3783 death, 3825
  maturity, 5180 survival, 3750 nomination, 680/700 revival). Premium
  links moved to the canonical lowercase `/premium-payment`.
- **Live office status in the hero** (Policybazaar/Google-listing pattern):
  "Closed now · opens Wednesday at 9 AM" / "Open now…" computed in
  Asia/Kolkata from the sitewide Mon–Sat 9–6 hours; SSR-neutral.
- **Video proof on the homepage** (Ditto pattern): the two client videos
  from /reviews now also sit under the home testimonials marquee, lazy.
- **"Buying alone vs with an advisor" table on About** (Ditto-vs-platforms
  pattern, inverted honestly): choosing / buying / the years after,
  service differences only, no competitor named, footnote states LIC
  issues and decides either way.
- Deleted dead `src/data/stats.ts` + orphaned `Stat` type (zero importers;
  its numbers live on in About/seo/llms where they are actually rendered).

Deliberately not copied:
- Premium calculators / "starting at ₹10,000/yr" claims (Policybazaar,
  Dudhat): we will not publish premium figures we cannot source from LIC.
- Plan-number chips (Dudhat cards): only the two health plans carry
  verified numbers in our data (907/908, already in their names); mapping
  numbers for the other ~19 services from scattered brochure labels would
  be guesswork, so chips were not added.
- FAQ-search assistant shipped instead of a chatbot (Ajay's "Ask Ajay
  AI"): header search button opens a lazy dialog indexing every published
  FAQ (home, services, guides, stories) with source attribution and a
  WhatsApp handoff carrying the typed question. No invented answers.
- Multi-insurer / general-insurance bundling (Ambika, Shubh): life-only,
  LIC-focused positioning stays.
- Chatbot: superseded by the FAQ-search assistant above.
- Vanity counters and "happy claims" boasts: kept the compliant wording.

Numbers audit: 2,700+ families / 1,000+ claims / 5.0★ (70+) / 2× MDRT are
consistent across hero, About, SEO schema, llms.txt and area pages.
