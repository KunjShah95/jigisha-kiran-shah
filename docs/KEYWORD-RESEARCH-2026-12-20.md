# Keyword research with measured volumes — 20 December 2026

**Method.** Serpstat keyword volumes pulled through the `treg` API on 20 Dec 2026 for Google **India**
(`g_in`), with search intent and difficulty (KD) included: 73 terms in the first batch, then 114 more
the same day (§5) — 187 in total, seeded from the existing clusters in `KEYWORD-MAP.md` and
`KEYWORD-RESEARCH-2026-12.md`. This is the first round in this repo where volumes are **measured**
rather than left "validate in Keyword Planner".

**Two caveats before reading the numbers.**

1. The figures are India-wide, not Gujarat-only. They describe how large a query is, not how many of
   those searchers are in Ahmedabad.
2. A term missing from this document (or a seed that returned no rows) means **Serpstat had no data**,
   not that nobody searches it. `best insurance advisor in gujarat`, `insurance advisor gujarat`,
   `lic agent gujarat`, `best insurance advisor in ahmedabad` and the Surat / Vadodara / Rajkot city
   terms all returned nothing. Do not read that as zero demand; read it as unmeasured.

---

## 1. Measured terms, grouped by the page that owns them

KD is Serpstat difficulty (0–100). Intent is Serpstat's own label.

### Find an agent (local money queries)

| Term | Vol/mo | KD | Intent | Target |
|---|---:|---:|---|---|
| lic agent | 12,100 | 37 | commercial | `/` |
| lic agent near me | 4,400 | 39 | — | `/` + Google Business Profile |
| lic agent in ahmedabad | 1,900 | 35 | commercial | `/` |

`lic agent in ahmedabad` is the only local Gujarat term with a measured volume. The homepage title now
leads with it. The generic `lic agent` is a national query the homepage can only compete for on brand
and location, which is why the GBP and reviews still matter more than any page change.

### LIC portal, premium and policy status (servicing)

| Term | Vol/mo | KD | Intent | Target |
|---|---:|---:|---|---|
| lic premium payment | 301,000 | 54 | transactional | `/resources` |
| lic policy details | 74,000 | 53 | informational | `/resources` |
| lic customer portal | 60,500 | 62 | transactional | `/resources` |
| lic policy status | 49,500 | 57 | informational | `/resources` |
| lic premium online | 33,100 | 50 | informational | `/resources` |
| how to check lic policy status | 14,800 | 53 | informational | `/resources` |
| lic policy status check | 9,900 | 28 | informational | `/resources` |
| how to pay lic premium online | 5,400 | 39 | informational | `/resources` |

This is the largest measured cluster on the list and by far the easiest to serve honestly: these people
are already LIC customers and need a clear answer plus a link to LIC's own portal. `/resources` is the
page `KEYWORD-MAP.md` §4 already assigns to premium payment. High KD means big sites hold page one; the
realistic goal is the AI answer, the long tail and the visit that ends in a WhatsApp message.

### Calculators and pension numbers

| Term | Vol/mo | KD | Intent | Target |
|---|---:|---:|---|---|
| pension plan lic | 12,100 | 23 | informational | `/calculators`, `/services/retirement` |
| lic pension plan | 12,100 | 28 | informational | `/calculators`, `/services/retirement` |
| lic retirement plan | 12,100 | 23 | informational | `/services/retirement` |
| lic premium calculator | 8,100 | 29 | informational | `/calculators` (FAQ, honest answer) |
| lic policy calculator | 5,400 | 11 | informational | `/calculators` (FAQ, honest answer) |
| lic pension plan calculator | 2,900 | 29 | informational | `/calculators` |
| term insurance calculator | 22,200 | 26 | informational | `/protection-check` |

`lic premium calculator` is a trap: LIC premiums depend on age, plan, term and sum assured, so no honest
calculator can quote them. `/calculators` now answers the query by explaining that and sizing the goal
instead. `term insurance calculator` stays on `/protection-check` (already cross-linked).

### Plan and product queries

| Term | Vol/mo | KD | Intent | Target |
|---|---:|---:|---|---|
| lic plans | 14,800 | 19 | informational | `/services` |
| lic term insurance plan | 14,800 | 33 | informational | `/services/term-insurance` |
| lic term plan | 5,400 | 32 | informational | `/services/term-insurance` |
| lic tech term | 390 | 12 | informational | `/services/term-insurance` |
| jeevan labh lic | 18,100 | 28 | informational | `/services/wealth-creation` |
| jeevan labh | 5,400 | 28 | informational | `/services/wealth-creation` |
| lic endowment plan | 2,900 | 24 | informational | `/services/wealth-creation` |
| new endowment plan lic | 2,400 | 16 | informational | `/services/wealth-creation` |
| lic jeevan umang | 6,600 | 23 | informational | `/services/retirement` + comparison guides |
| jeevan umang | 3,600 | 5 | informational | `/services/retirement` + comparison guides |
| lic health insurance | 8,100 | 18 | informational | `/services/health-insurance` |
| lic money back plan | 880 | 11 | informational | `/services/money-back` |
| lic jeevan tarun | 2,400 | 20 | informational | `/services/child-education` |

`Jeevan Umang` (KD 5) and `lic money back plan` (KD 11) are the lowest-difficulty plan terms with real
volume. Both already had a page; both pages now carry the exact phrasing.

### Claims, loans, surrender, revival, NRI

| Term | Vol/mo | KD | Intent | Target |
|---|---:|---:|---|---|
| lic surrender value | 4,400 | 17 | informational | `/services/lic-surrender` |
| lic policy surrender value | 2,900 | 16 | informational | `/services/lic-surrender` |
| lic policy loan | 2,400 | 21 | informational | `/services/lic-policy-loan` |
| lic claim status | 1,000 | 40 | informational | `/services/policy-review-claims`, `/resources` |
| lic claim | 480 | 50 | informational | `/services/policy-review-claims` |
| lic policy revival | 480 | 26 | informational | `/services/lic-policy-revival` |
| lic maturity claim | 390 | 12 | informational | `/guides/lic-maturity-claim-process` |
| lic policy for nri | 70 | 26 | informational | `/services/nri-lic-services` |

### Deliberately ignored

These are people who want to *become* or *understand* agents, not people who want insurance, and they
convert to nothing: `lic agent login` 8,100, `lic agent commission` 5,400, `lic agent exam` 2,900,
`lic agent salary` 2,400, `how to become lic agent` 1,300, `lic agent commission chart` 590,
`lic agent code check` 70, `lic agent customer care` 30. Also ignored: `lic agent customer care` and
`lic whole life plan` (90, no difficulty data), `lic group insurance` 260 (navigational),
`child education plan lic` and `lic child plan` (1 each), `jeevan umang in gujarati` (10).

---

## 2. Autocomplete findings (December)

- `best insurance advisor in gujarat` returns only generic completions ("how to become insurance
  advisor", "salary of insurance advisor in lic", "best insurance broker in gujarat"). There is no
  established phrase to target; the site should answer the question in its own words, not chase a
  completion that does not exist.
- `best insurance advisor in ahmedabad` returns `best insurance agent in ahmedabad`,
  `best insurance broker in ahmedabad`, `best health insurance agent in ahmedabad`.
- `lic agent in gujarat` returns `lic agent gujarat`, `lic agent gujarati`.

The "best …" phrasing is how people compare advisors, but it is decided by the map pack, directory
listings and reviews, not by a page that says "best". `/reviews` now answers *how to judge* the best
agent, with six checks that each link to the page that explains them.

---

## 3. What changed in code this round

No new URLs. Every term above was folded into a page that already owns the intent, per
`KEYWORD-MAP.md` §7.

1. **Homepage** (`src/pages/HomePage.tsx`, `src/components/Hero.tsx`): title now
   `LIC Agent in Ahmedabad | Jigisha Kiran Shah, 2x MDRT`; hero eyebrow says "LIC Agent & Life
   Insurance Advisor · Ahmedabad"; keywords include the measured local forms.
2. **`/resources`**: title now leads with *LIC Premium Payment, Policy Status & LIC Portal Help*;
   added two answer blocks (paying premium online, what the customer portal can and cannot do) and
   three FAQs (premium payment, portal, policy details) with FAQPage schema.
3. **`/calculators`**: added an honest "is there an LIC premium calculator?" FAQ and an "LIC policy
   calculator" FAQ; keyword list now covers the pension-calculator family.
4. **`/reviews`**: title targets `best LIC agent in Ahmedabad`; added the six-check comparison section.
5. **Service pages**: retirement (LIC retirement plan / pension plans), wealth creation (Jeevan Labh,
   new endowment), term (LIC term insurance plan), money back (LIC money back plan), policy review
   (claim status) each got the measured wording in their title or keywords.
6. **Home FAQ**: added "How do I find an LIC agent in Ahmedabad?" (visible + FAQPage schema).

Freshness dates for every edited page were moved to 20 Dec 2026 in `src/lib/pageDates.ts` and in each
service page's `updated` field.

---

## 4. What this cannot fix

Volumes are one half of the picture. `lic agent in ahmedabad`, `lic agent near me` and every "best …"
query are map-pack results. The levers for those remain off-site: the Google Business Profile, review
count and recency, and consistent NAP in directories (see `CITATIONS.md`, `BACKLINK-PLAN-2026-12.md`).
On-site work backs up the profile; it does not replace it.

The Gujarati and Hindi clusters are still thin, and still need a native writer before they grow
(`/gu`, `/hi`). Nothing here was machine-translated.

---

## 5. Third batch, same day (114 more terms)

Method as above. This batch deliberately covered terms the first two missed: portal and statement
queries, plan names, pension/annuity variants, loan and surrender long tails, and NRI terms. 70 terms
had data; 44 returned nothing (listed at the end).

### Largest finds

| Term | Vol/mo | KD | Intent | Target |
|---|---:|---:|---|---|
| lic premium payment online | 201,000 | 54 | transactional | `/resources` |
| lic office near me | 74,000 | 44 | commercial | `/guides/lic-offices-in-ahmedabad` + GBP |
| lic policy statement | 49,500 | 57 | informational | `/resources` |
| lic jeevan labh | 18,100 | 26 | informational | `/services/wealth-creation` |
| lic term insurance | 14,800 | 33 | informational | `/services/term-insurance` |
| lic jeevan utsav | 14,800 | 20 | informational | `/guides/jeevan-utsav-vs-jeevan-umang` |
| lic jeevan anand | 8,100 | 26 | informational | `/services/wealth-creation` (FAQ) |
| lic policy status by policy number | 6,600 | 43 | informational | `/resources` |
| lic loan | 5,400 | 33 | informational | `/services/lic-policy-loan` |
| lic term plan calculator | 5,400 | 34 | informational | `/protection-check` |
| lic policy loan interest rate | 2,900 | 19 | informational | `/services/lic-policy-loan` |
| lic advisor | 2,400 | 34 | commercial | `/` |
| lic new endowment plan | 2,400 | 16 | informational | `/services/wealth-creation` |
| lic jeevan shanti | 2,400 | 28 | informational | `/services/retirement` (FAQ) |
| lic premium receipt | 2,400 | 36 | informational | `/resources` |
| lic tech term plan | 2,400 | 27 | informational | `/services/term-insurance` |
| insurance advisor near me | 1,600 | 16 | commercial | `/` + `/contact` |
| lic policy cancellation | 1,600 | 22 | informational | `/services/lic-surrender` (FAQ) |
| lic annuity plan | 1,300 | 22 | informational | `/services/retirement` |
| lic jeevan akshay | 1,000 | 24 | informational | `/services/retirement` |
| lic health shield | 1,000 | 34 | informational | `/services/health-insurance` |
| lic policy surrender value calculator | 1,000 | 10 | informational | `/services/lic-surrender` |
| jeevan akshay vii | 880 | 13 | informational | `/services/retirement` |
| lic policy bond | 880 | 43 | informational | `/resources` |
| term insurance for nri | 720 | — | informational | `/services/nri-lic-services` |
| lic ulip | 720 | 19 | informational | `/services/wealth-creation` |
| jeevan akshay | 720 | 11 | informational | `/services/retirement` |
| lic jeevan amar | 590 | 8 | informational | `/services/term-insurance` |
| lic advisor near me | 590 | 14 | commercial | `/` + `/contact` |
| lic surrender | 480 | 27 | informational | `/services/lic-surrender` |
| lic education plan | 480 | 20 | informational | `/services/child-education` |
| lic policy lapse | 390 | 26 | informational | `/services/lic-policy-revival` |
| lic new money back plan | 320 | 14 | informational | `/services/money-back` |
| lic pension yojana | 320 | 23 | informational | `/services/retirement` |
| lic pension plan for senior citizens | 320 | 21 | informational | `/services/retirement` |
| lic endowment policy | 260 | 10 | informational | `/services/wealth-creation` |
| insurance agent in ahmedabad | 260 | 13 | commercial | `/` |
| lic bima shree | 170 | 2 | informational | `/services/money-back` |
| lic marriage plan | 140 | 2 | informational | `/services/money-back` |
| lic policy transfer | 70 | 2 | informational | `/services/lic-address-name-change` |
| lic duplicate policy | 40 | 4 | informational | `/services/lic-policy-tracing` |

The low-difficulty, high-fit finds are `lic policy surrender value calculator` (KD 10), `lic bima shree`
(KD 2), `lic marriage plan` (KD 2), `lic endowment policy` (KD 10) and `lic jeevan amar` (KD 8).

### No data returned (44)

`life insurance agent near me`, `lic claim process`, `lic nominee`, `lic nomination`, `lic policy
nomination`, `lic jeevan tarun maturity`, `lic children money back plan`, `lic policy status by mobile
number`, `lic autopay`, `lic grace period`, `lic nominee change online`, `lic name change`, every
`lic agent in <Ahmedabad area>` term (Shela, Bopal, Satellite, Vastrapur, Maninagar, Gota, Chandkheda,
Naranpura, Science City, SG Highway, South Bopal, Prahlad Nagar), `best insurance advisor ahmedabad`,
`lic policy assignment`, `lic death claim documents`, `lic agent contact number ahmedabad`, `lic agent
open now`, every `lic office <area>` term (Bopal, Gota, Chandkheda, Naranpura, Maninagar, main branch),
`lic premium payment through agent`, `lic policy active status`, `lic employer employee insurance`,
`lic keyman insurance`, `lic partnership insurance`, `huf insurance`, `nri insurance india`, `nri term
insurance`.

Again: no data is not zero demand. Area and office terms are exactly the kind of local query Serpstat
under-measures, and they are already judged by the map pack.

### What changed in code after this batch

- `/resources`: title now `LIC Premium Payment Online, Policy Status & Portal Help`; heading
  "Check LIC policy status by policy number or mobile number"; FAQ on policy statement / premium receipt.
- `/guides/lic-offices-in-ahmedabad`: title now `LIC Office Near Me in Ahmedabad: Bopal & Chandkheda
  Addresses`; new FAQ "How do I find the LIC office near me?".
- `/services/wealth-creation`: keyword `lic jeevan anand` + FAQ "Jeevan Labh or Jeevan Anand".
- `/services/retirement`: keyword `lic jeevan shanti` + FAQ "Jeevan Akshay VII or Jeevan Shanti".
- `/services/lic-surrender`: keyword `lic policy cancellation` + FAQ "Is cancelling a policy the same as
  surrendering it?".
- Keyword lists extended on term, money-back, child-education, health, loan, revival and NRI pages.
- Homepage keyword list extended with `lic advisor`, `lic advisor near me` and `insurance advisor near me`.

---

## 6. Three new guides (20 Dec 2026)

Written on request around AI, layoffs and protection. They are topic-led, not volume-led: no search
volumes are claimed for them, and none were measured.

| URL | What it answers |
|---|---|
| `/guides/ai-layoffs-why-life-insurance-matters` | What AI and layoffs actually change for a family; what life, health and emergency-fund money each covers; why employer cover disappears; the order to do things in when income becomes uncertain |
| `/guides/laid-off-lic-policy-what-to-do` | Laid off with an LIC policy: grace period and auto-debit, paid-up, policy loan, premium mode, revival, employer cover, when surrender is right |
| `/guides/term-insurance-freelancers-gig-workers` | No group cover: sizing term on irregular income, paying in lean months, income proof, health cover and the rest of the stack |

They link to each other and to the existing term, revival, loan and protection-check pages.
