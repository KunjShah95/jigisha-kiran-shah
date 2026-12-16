# Indexing diagnosis + keyword discovery — 16 Dec 2026

Companion to `GROWTH-EXECUTION-PACK-2026-12.md` and `GBP-FIX-PACKET-2026-12-15.md`.

## 1. Search Console "Why pages aren't indexed" — what each row actually is

Live audit (16 Dec): **all 73 sitemap URLs return HTTP 200, correct self-canonical,
exactly one `<h1>`, no noindex.** Internal-link audit of the built site: every indexable
page has ≥8 inbound internal links, most have 74 (header/footer/sitemap-page). So none of
the five rows below is a broken page. Each row, decoded:

| GSC row | Count | What it is | Action |
|---|---|---|---|
| Page with redirect | 4 | Variant URLs Google discovered that redirect to canonical pages: `http://` apex, `https://` apex, `http://www…`, and the old typo slug `/blog/jevan-labh-or-the-alarm-clock` (kept as a permanent redirect on purpose). All chains verified clean to a 200. | None in code. "Validate fix" on this row will keep showing Failed while the redirects exist — that is expected; Google drops these rows as variants age out. |
| Alternate page with proper canonical tag | 2 | Trailing-slash and/or query-string variants (e.g. `/contact/`, `/contact?objective=…`) whose canonical points to the clean URL. Same benign cause. | None. Canonical tags are correct per page (build-enforced). |
| Redirect error | 1 | Started validation. All live variant chains resolve cleanly to 200 today (apex = 2 hops: http→https→www). Likely a variant Google hit mid-change, or an old external URL with a dead target. | Owner: open the row in GSC and read the example URL. If it is an apex/http variant, ignore. If it is a `www` URL, send that exact URL back for a code fix. The 2-hop apex chain can only be shortened in Vercel → Domains (set apex to redirect to www at platform level) — screenshot step in `GROWTH-PLAYBOOK.md` §1b. |
| Crawled – currently not indexed | 1 | Google crawled one page and chose not to index it (quality/relevance judgement at crawl time). | Owner: open the row, note the URL, URL Inspection → Test Live URL → Request indexing. If it repeats after 2–3 weeks, that page needs differentiation (unique content), not more links. |
| Discovered – currently not indexed | 28 (validation: Passed) | Google knows 28 URLs (from sitemap/internal links) but has not spent crawl budget on them yet. This is an **authority** signal, not a technical defect: the domain has ~0 referring domains (Serpstat, 15 Dec), so Google crawls it rarely. | The fix is off-site: GBP corrections + citations + earned mentions (`BACKLINK-EXECUTION-2026-12-15.md` 14-day sprint), steady reviews, and time. Request-indexing the priority list in the execution pack §A2 spends crawl budget where it matters most. Code-side, accurate `lastmod` dates were added 16 Dec for pages changed 15–16 Dec (services, areas, calculators, resources, protection-check) to prioritise re-crawl of changed pages. |

**Do not** add `Disallow:` rules, remove the sitemap, or chase the redirect rows by
deleting redirects — the typo-slug and trailing-slash redirects are doing their job.

## 2. Keyword discovery (Google autocomplete, India, 16 Dec 2026)

Method: Google autocomplete (`suggestqueries`, gl=in) for 30 seed terms; ~258 unique
phrasings returned. Bing's suggest endpoint returned no parseable response and was
dropped. Autocomplete shows *phrasing*, not volume — volumes below are from the measured
treg/Serpstat run (`TREG-SEO-REPORT-2026-12-15.md`), anything else is unmeasured until
validated in Search Console/Keyword Planner.

### Dominant pattern: calculator intent on almost every seed

People search calculators per plan, not LIC generically: `jeevan labh premium calculator`
(+736/836/936 variants), `jeevan umang premium calculator` (+745/945, "premium chart pdf"),
`lic jeevan akshay calculator`, `lic jeevan tarun plan in hindi/gujarati`, `lic bima shree
948 maturity calculator`, `lic money back plan 720 maturity calculator`, `lic tech term
plan premium calculator`, `lic surrender value calculator jeevan labh 936`, `lic premium
calculator by policy number`, `lic pension plan calculator in hindi`, `term insurance
calculator without phone number` / `without personal information`.

**Honest limit:** exact per-plan premium/maturity calculators need current LIC premium
tables/brochure rates. Inventing rates would be wrong and a solicitation risk, so this
round instead put answer-first calculator FAQs (no invented figures) on the four plan
pages those queries land on — retirement (Jeevan Akshay VII), child-education (Jeevan
Tarun), wealth-creation (Jeevan Labh), money-back (maturity schedule from this site's own
plan summary) — and a corpus table + FAQ on `/calculators`. A real premium calculator is
a future build only with verified brochure rates in hand.

### Clusters mapped to existing pages (no new URLs justified)

| Cluster (real phrasing) | Measured volume | Target page | State after 16 Dec |
|---|---|---|---|
| term insurance calculator (+"without phone number", "based on salary", "lic") | 22,200/mo India | `/protection-check` | Title already targets it; share row added in report. "No phone number" angle: the check itself needs no phone number — only the optional WhatsApp handoff asks. Say so in posts. |
| pension plan lic calculator / lic pension calculator (+2025/2026, "in hindi") | 2,900/mo, difficulty 4 | `/calculators` | Corpus table + "how does an LIC pension calculator work" FAQ + schema added 16 Dec. |
| lic policy status check (+by policy number/mobile/name+DOB, "kaise kare") | 9,900/mo India | `/resources` | Exact-phrase heading + three-ways steps block added 16 Dec. |
| lic policy renewal (+grace period, status) | 880/mo | `/resources` | Task cards + FAQ live. |
| Jeevan Labh premium/maturity (18,100/mo for `jeevan labh lic`) | large | `/services/wealth-creation` + `/calculators` | Premium-calculator FAQ added (honest: exact quote needs age/term/SA). |
| lic surrender value (calculator) | 2,900/mo, difficulty 16 | `/services/lic-surrender` | Page live; surrender-value exact figure needs policy details — covered by review offer. |
| lic policy revival (+after 5 years, campaign 2026) | 480/mo | `/services/lic-policy-revival` + revival guide | Live. |
| lic agent near me (+contact number, open now, within 800m/1.6km) | 4,400/mo | GBP + `/` + `/areas/*` | Local pack, not web pages, decides this — GBP sprint is the lever. |
| lic agent ahmedabad / best lic agent in ahmedabad | no national volume row (hyper-local) | `/reviews`, `/contact`, GBP | GBP + reviews decide. |
| lic claim settlement ratio / process | unmeasured | `/services/policy-review-claims`, `/guides/lic-claim-documents-checklist` | Live. Never quote a settlement ratio for LIC that isn't in the current brochure/report. |
| lic death claim documents (+form 3783, annexure II, filled sample) | unmeasured | claim checklist guide | Live; form-number queries are served by the LIC forms link on `/resources`. |
| nri lic policy (+documents required, can NRI take LIC) | unmeasured | `/services/nri-lic-services` | Live. |
| lic health insurance plans (+premium chart, hospital list) | unmeasured | `/services/health-insurance` | Live; points to current LIC brochure wording. |
| Hindi variants ("lic pension plan calculator in hindi", "lic policy status check kaise kare", "lic jeevan tarun plan in hindi/kya hai", "lic money back plan kya hai") | Hindi term impressions ~55/mo measured earlier | `/hi`, `/calculators`, `/resources` | Hindi demand is real but a Hindi calculator/FAQ needs a native writer — do not machine-translate figures or terms. Flagged gap, not built. |
| senior citizens ("lic pension plan for senior citizens", "interest rate", "taxable") | unmeasured | `/services/retirement`, guides for senior citizens | Portfolio guide live; tax wording must be rechecked per budget before adding specifics. |

### False positives to ignore (autocomplete noise)

`license agent ahmedabad` (FSSAI/PSARA/driving licence), `lic agent income/salary per
month`, `lic agent recruitment/exam`, brand calculators (SBI/Groww/Ditto/Tata), app-download
queries.

## 3. What changed in code on 16 Dec

- `/calculators`: pension corpus table + LIC-pension-calculator FAQ (schema-fed).
- `/resources`: status-check three-ways steps block under the exact-phrase heading.
- Plan pages (retirement, child-education, wealth-creation, money-back): calculator-intent
  FAQ each, with exact-quote-via-illustration answers (no invented rates).
- `/protection-check`: share row in the report CTA card.
- Sitemap `lastmod`: 2026-12-16 for calculators/resources/protection-check and the four
  plan pages above; 2026-12-15 for remaining service/area pages (share-row change).

## 4. Validation routine (owner, monthly, 10 minutes)

Search Console → Performance → Queries: sort by impressions, 0 clicks, filter `lic`,
`calculator`, `pension`, `status`, `claim`. Any query landing on a page whose title does
not contain that phrasing is a title/heading fix on that page — not a new page. Pages
report: move priority URLs out of "Discovered" first (execution pack §A2 list); if a URL
stays "Crawled – currently not indexed" after a request-indexing, record it here and
differentiate its content before adding anything similar.
