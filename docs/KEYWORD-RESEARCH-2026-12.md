# Keyword research — December 2026

**Method.** Google and Bing autocomplete (India, English) for ~35 seed terms on 11 Dec 2026, a competitor SERP
review, and the data already in this repo (`KEYWORD-MAP.md` §10–12, Search Console queries to 7 Nov 2026).
Autocomplete shows *how people phrase a need*, not how many people type it.

**No search volumes are listed here.** Keyword Planner and Search Console are not reachable from this
environment, and a guessed number is worse than none. Validate every cluster below in Keyword Planner
(Gujarat, English + Gujarati) or Search Console before ranking them by size.

---

## 1. What autocomplete actually returned

Selected real completions (nothing paraphrased):

| Seed | Completions worth targeting |
|---|---|
| `lic agent ahmedabad` | `lic agent ahmedabad contact number`, `best lic agent in ahmedabad` |
| `lic agent near me` | `lic agent near me contact number`, `lic agent near me open now`, `lic office near me` |
| `lic agent contact number ahmedabad` | `lic agent ahmedabad contact number`, `lic agent helpline number` |
| `life insurance agent ahmedabad` | `life insurance agent in ahmedabad` |
| `insurance consultant ahmedabad` | `insurance agent ahmedabad`, `insurance advisor ahmedabad` |
| `lic office bopal` | `lic office bopal ahmedabad`, `lic office bopal address`, `lic office bopal timings`, `lic branch bopal` |
| `lic office gota` | `lic office gota`, `lic branch gota`, `lic office near gota ahmedabad` |
| `best lic agent` | `best lic agent near me` |
| `lic policy renewal` | `lic policy renewal online`, `lic policy renewal premium payment`, `lic policy renewal grace period`, `lic policy renewal status` |
| `lic policy status` | `lic policy status check by mobile number`, `lic policy status check by policy number`, `lic policy status in force meaning`, `lic policy status reduced paid-up means` |
| `lic policy surrender` | `lic policy surrender value`, `lic policy surrender value calculator`, `lic policy surrender status`, `lic policy surrender process` |
| `lic maturity claim` | `lic maturity claim online`, `lic maturity claim form 3825`, `lic maturity claim documents required`, `lic maturity claim process` |
| `lic death claim` | `lic death claim form`, `lic death claim status`, `lic death claim documents`, `lic death claim calculator` |
| `lic nominee change` | `lic nominee change form`, `lic nominee change online`, `lic nominee change charges` |
| `lic claim help` | `lic claim helpline number`, `lic death claim helpline number`, `lic claim process` |
| `lic policy review` | `lic policy review online`, `lic policy review checklist` |
| `pension plan lic` | `pension plan lic calculator`, `pension plan lic single premium`, `pension plan lic jeevan umang` |
| `child education plan lic` | `child education plan lic`, `child education plan calculator lic`, `best child education plan lic` |
| `term insurance` | `term insurance calculator`, `term insurance plan`, `term insurance vs life insurance` |

### False positives to ignore

`lic` also matches *licence*: `fssai license agent ahmedabad`, `psara license agent`, `driving license
agent`. Also ignore `lic agent recruitment`, `lic agent income per month`, `lic agent exam paper` (people
who want to *become* agents, not buy insurance), and `lic office bhopal` (Bhopal, not Bopal).

### Language note

Gujarati and Hindi seeds (`LIC એજન્ટ અમદાવાદ`, `LIC एजेंट अहमदाबाद`, `ટર્મ ઇન્શ્યોરન્સ`) returned no
autocomplete suggestions, which usually means thin data, not zero demand. Search Console already showed
Hindi term-insurance impressions (~55/month) before `/hi` existed, so `/gu` and `/hi` stay justified. Keep
them and expand them only with a native writer.

---

## 2. Cluster → page map

| Cluster | Real phrasing | Target URL | State |
|---|---|---|---|
| Find an agent | `lic agent ahmedabad contact number`, `best lic agent in ahmedabad`, `lic agent near me open now` | `/` + `/contact` + GBP | LIVE; GBP is the bottleneck |
| Compare agents | `best lic agent in ahmedabad`, `how to choose lic agent` | `/reviews` + `/guides/how-to-choose-lic-agent` | `/reviews` section added Dec 2026 |
| Area + agent | `lic agent shela/bopal/south bopal/satellite/...` | `/areas/<area>` | LIVE |
| LIC office lookup | `lic office bopal address/timings`, `lic branch gota` | `/areas/bopal`, `/areas/gota` | LIVE (honest "not a branch" answer) |
| Premium / renewal | `lic policy renewal online`, `renewal grace period`, `renewal status` | `/resources` (tasks + FAQ) | Added Dec 2026 |
| Policy status | `lic policy status check by policy number`, `in force meaning`, `reduced paid-up means` | `/resources` + `/services/lic-revival-vs-surrender-vs-paid-up` | Added Dec 2026 |
| Claim status | `lic claim status`, `death claim status`, `claim helpline number` | `/services/policy-review-claims` + `/resources` | LIVE |
| Maturity claim | `lic maturity claim form 3825`, `documents required` | `/services/lic-maturity-claim-process` + guide | LIVE |
| Death claim documents | `lic death claim documents` | `/guides/lic-claim-documents-checklist` | LIVE |
| Nominee | `lic nominee change form/online` | `/services/nominee-change` | LIVE |
| Surrender | `lic policy surrender value calculator/process` | `/services/lic-surrender` | LIVE |
| Revival | `lic policy revival online` | `/services/lic-policy-revival` | LIVE |
| Pension calculator | `pension plan lic calculator` | `/calculators` | FAQ + targeting added Dec 2026 |
| Child education calculator | `child education plan calculator lic` | `/calculators` | FAQ + targeting added Dec 2026 |
| Term calculator | `term insurance calculator` | `/protection-check` | LIVE; now cross-linked from `/calculators` |
| Gujarati / Hindi | `LIC એજન્ટ અમદાવાદ`, `बीमा एजेंट अहमदाबाद` | `/gu`, `/hi` | LIVE, thin; needs a native writer |

**Rule from `KEYWORD-MAP.md` §7 still applies:** a new wording goes into an existing page's title, FAQ or
heading. A new URL only when the *need* is different. Nothing in this research justified a new URL.

---

## 3. What changed in code this round

1. **`/areas` area count fixed.** The copy said "12 Ahmedabad areas" while 14 area pages existed
   (Prahlad Nagar and Gandhinagar were added later). The count and list now derive from `AREAS`, so they
   cannot drift again.
2. **`/resources` became the servicing hub.** Added a "Common LIC tasks" block (renewal, status check,
   nominee, claim status, maturity, lost policy, surrender) with the official link and the internal guide,
   plus three answer-first FAQs and FAQPage schema.
3. **`/calculators` targets the real phrasing.** Title now leads with *LIC pension & child education
   calculators*; added four FAQs (pension corpus, education SIP, "is this a term calculator?", official vs
   illustrative) with FAQPage schema, and a link to the Protection Check as the term-cover calculator.
4. **`/reviews` answers `best LIC agent in Ahmedabad`.** Added a six-point comparison section that links to
   the choosing guide instead of simply claiming the title.

---

## 4. How to validate and prioritise

1. **Keyword Planner** → Gujarat, English and Gujarati. Group by the clusters above, not by single words.
2. **Search Console → Performance → Queries.** Filter for `lic`, `insurance`, `term`, `pension`, `claim`,
   `policy`. Sort by impressions with 0 clicks: those are title/description problems, not content gaps.
3. **Search Console → Pages.** Any target page stuck in "Discovered / Crawled – currently not indexed" needs
   internal links and external mentions, not more words.
4. **Recheck in four weeks.** Only the priority-1 local money keywords decide whether this worked.
