# treg SEO report — jigishakiranshah.in, 15 Dec 2026

Live-data run through **treg** (treg.to, "OpenRouter for agent tools"): one token, pay-per-call
provider data, no subscriptions. Team `superdevelopers-daring`, balance $0.9334 → **$0.9192**
(**$0.0142 total charged**). Raw JSON answers were saved under the agent temp dir for this run;
call IDs below retrieve them again via `treg call_result` / MCP `call_result` at no cost.

This report validates (with numbers) the December keyword research in `KEYWORD-RESEARCH-2026-12.md`,
which deliberately listed no volumes, and re-checks the diagnosis in `SEO-GEO-AEO-AUDIT.md` §9.

## 1. Keyword volumes — India (Serpstat `g_in`, via `serpstat.google.keywords.volume`, $0.0005/result)

24 candidate phrasings sent; **10 returned a volume row** ($0.005 charged, call `01a27a931d0b7150b0c92c338560ef5b`).
The 14 with no row are listed after the table — they are too local/thin for a national database,
which is itself a finding: hyper-local demand must be measured in Search Console / Keyword Planner,
not with national tools. (`child education plan lic` returning vol=1 is a Serpstat exact-phrase
artefact; treat the phrase as unmeasured, not as zero demand.)

| Keyword | Vol/mo (India) | Difficulty | CPC (USD) | Competition | Target already on site |
|---|---:|---:|---:|---|---|
| term insurance calculator | 22,200 | 26 | $0.79 | 52 | `/protection-check` |
| jeevan labh lic | 18,100 | 28 | $0.23 | 5 | plan/service pages |
| lic pension plan | 12,100 | 28 | $0.33 | 27 | `/services/retirement` |
| lic policy status check | 9,900 | 28 | $0.03 | 0 | `/resources` |
| lic agent near me | 4,400 | 39 | $0 | 0 | GBP + `/` (local, unranked — see §3) |
| pension plan lic calculator | 2,900 | **4** | $0.31 | 42 | `/calculators` |
| lic policy surrender value | 2,900 | 16 | $0 | 0 | `/services/lic-surrender` |
| lic policy renewal online | 880 | 51 | $0.04 | 3 | `/resources` |
| lic policy revival | 480 | 26 | $0 | 0 | `/services/lic-policy-revival` |
| child education plan lic | 1 (unreliable) | 4 | $0 | 0 | `/calculators` |

**No volume row (national DB):** `lic agent ahmedabad`, `best lic agent in ahmedabad`,
`lic agent ahmedabad contact number`, `lic agent shela ahmedabad`, `lic agent south bopal ahmedabad`,
`lic agent bopal ahmedabad`, `lic agent satellite ahmedabad`, `life insurance advisor ahmedabad`,
`insurance advisor ahmedabad`, `lic maturity claim documents`, `lic death claim documents`,
`lic nominee change`, `jeevan umang lic`, `retirement planning ahmedabad`.

**Priority read:** `pension plan lic calculator` (2,900/mo, difficulty **4**) is the single easiest
real win measured — nobody with authority is contesting it. `lic policy status check` (9,900/mo,
~$0 CPC) is informational; licindia.in will own the top slot, but a clear local help page can win
impressions and the "help me check" enquiry. `term insurance calculator` is the big number and the
hardest fight (ET Money, Policybazaar, HDFC Life — see §4).

## 2. Backlinks / authority (Serpstat `getSummaryV2`, $0.0025/domain)

| Domain | Referring domains | Backlinks | Charged |
|---|---:|---:|---|
| **jigishakiranshah.in** | **none recorded** | **none recorded** | $0 (empty result, call `01a27a932e1b77a99a7361858bb322ff`) |
| pratiklic.com | 2 | 13 | $0.0025 |
| ambikaassociates.co.in | 1 | 12 | $0.0025 |
| shashwatinvestment.com | 1 | 155 | $0.0025 |

Serpstat's index is thin for small Indian local sites (its measured hit-rate on this job is 0%),
so read this as "no indexed authority anywhere in this competitor set", not as a precise link count.
Directionally it confirms the audit: **off-site authority is effectively zero for everyone here,
including this site** — the differentiator will be whoever builds real citations first
(`docs/CITATIONS.md`, `docs/BACKLINK-PLAN-2026-12.md`).

## 3. Local pack — Google Maps/local results, Ahmedabad (Litescrape `$0.00015`/success)

Location bias note: queries ran with location "Ahmedabad, Gujarat, India", so results skew central
Ahmedabad; a Shela-pinned query would differ. **Jigisha Kiran Shah appears in none of the three
top-20/7 lists.**

- `LIC agent Ahmedabad` — #1 Ketav U Kantawala (4.9★, 22), #2 Nikhil Shah Insurance Advisor
  (4.9★, 94), #3 Ashok Prajapati LIC Advisor (5.0★, 99), #4 Sunil Thakur (4.3★, 176),
  #5 LIC: Dilip Detroja (5.0★, 93), #8 Rishi Parikh, Satellite (5.0★, 164).
- `LIC agent Shela Ahmedabad` — same central names again; no Shela-based listing in top 8.
- `LIC agent near South Bopal` — only 7 results; #1 "LIC Agent (Bopal, Ghuma, Ambali)" (4.9★, 15),
  #3 Mahesh Bhavsar LIC Insurance Advisor, South Bopal (5.0★, 1), #5 P P Acharya's (5.0★, 139).

**Read:** the local pack is decided by Google Business Profile presence + review count/rating in
the query's area. Rivals carry 15–176 reviews; the site's own claim ("5.0★") needs the GBP itself
to be claimed, correctly addressed (Orchid Legacy, Shela 380057 — as in schema), and review-fed.
No website change substitutes for this. See `docs/CITATIONS.md` GBP checklist.

## 4. AI visibility — Google AI Overview + AI Mode (Litescrape, `gl=in`, Ahmedabad)

| Query | AI Overview | AI Mode cites |
|---|---|---|
| best LIC agent in Ahmedabad | not served (desktop) | Rishi Parikh, Nikhil Shah, Jayesh B Patel (local profiles), licindia.in, JustDial Ahmedabad LIC agents. **Not this site.** |
| LIC advisor near South Bopal Ahmedabad | Dhara Raval, Rishi Parikh, JustDial Bopal. **Not this site.** | Mahesh Bhavsar, LIC Satellite Office, a South Bopal agent, JustDial South Bopal. **Not this site.** |
| how to revive a lapsed LIC policy in India | policybachat.com, Policybazaar, Moneylife, licindia.in, Instagram/Facebook reels | — |
| how much term insurance do I need in India | Aditya Birla Capital, Amplifi, Upstox, ET Money calculator, blogs. **Not this site.** | HDFC Life term calculator, Policybazaar term calculator. **Not this site.** |
| who is Jigisha Kiran Shah LIC advisor | **jigishakiranshah.in `/`, `/services`, `/contact`, `/areas/shela`**, LinkedIn, JustDial, idbf.in | — |

**Read:** (1) The **brand entity works** — a name query gets this domain cited four times plus
LinkedIn, exactly the entity graph doing its job. (2) **Category queries cite whoever has ratings,
profiles and national-tool authority** — JustDial/local GBP profiles for "best agent", national
calculators/portals for "how much cover". (3) AI Mode's answer explicitly says there is "no single
official ranking — local ratings reflect service", then lists rated locals. Getting into that list
is a GBP/review/JustDial-consistency job. Note the JustDial listing AI cites for Jigisha is under
an old Maninagar address ("Near Jayhind High School, Maninagar") while the site/schema use
Orchid Legacy, Shela — **fix that NAP inconsistency** (see `docs/CITATIONS.md`).

## 5. What Google's December 2026 guidance means for this site (no code needed)

Google's current AI-optimization guide (Search Central, Dec 2026): AEO/GEO **are** SEO; generative
features ground in the core index via RAG + query fan-out. Concretely for this repo:

- **Already doing the right things:** prerendered HTML for JS-ignoring crawlers, one entity with
  stable `@id`s, FAQ/Article/Service schema matching visible text, self-canonicals, generated
  sitemap, AI crawlers explicitly allowed in `robots.txt`, machine-readable `contactPoint`.
- **llms.txt:** Google confirms it neither helps nor hurts **Google** visibility. Keep generating
  it (other engines/agents may read it; cost is one build step), but spend no further effort on it.
- **No "chunking", no AI-rewritten prose, no special markup:** explicitly unnecessary. The
  answer-first blocks already on the site are good human writing, which is the point.
- **Don't manufacture fan-out pages:** Google warns that creating a page per query variation to
  chase AI answers is scaled-content territory. The existing rule (new wording → existing page's
  title/FAQ; new URL only for a new need) stays.
- **Measure where Google now reports it:** Search Console's Generative AI performance report +
  Insights (query groups, impression share) and platform properties for YouTube/social — a Search
  Console-side check the site owner runs; nothing in this repo can substitute for it.
- **Local detail for AI answers comes from GBP/Merchant-style listings** (Google's words) —
  reinforcing §3: the GBP and consistent directory NAPs are the AI-visibility lever for a local
  advisor, ahead of any on-site tweak.

## 6. Changes shipped with this report (15 Dec 2026)

Titles only, each tied to a measured volume above; no copy/design changes:

1. `/calculators`: title → `LIC Pension Plan Calculator & Child Education | Ahmedabad`
   (targets the diff-4 term); description's first clause now says "LIC pension plan calculator".
2. `/protection-check`: title → `Free Term Insurance Calculator — Protection Check`
   (22,200/mo term; the page already cross-links as the term calculator).
3. `/resources`: title → `LIC Policy Status Check, Renewal & Claim Forms | Ahmedabad`
   (9,900/mo status-check phrase).
4. `vercel.json`: added `Strict-Transport-Security: max-age=31536000; includeSubDomains`
   to the site-wide header block.

Verified: `npm run build` → prerender 73 routes, `check:seo` passed (73 URLs, 0 warnings);
new titles confirmed in `dist/` HTML.

**Deliberately not changed:** `/services/lic-surrender` already targets surrender value in title,
FAQ and keywords; `/` and area pages already target the local phrases that have no national
volume row (their measurement belongs in Search Console, not Serpstat).

## 7. Next actions, in order

1. **GBP (highest value, off-site):** claim/verify the Orchid Legacy, Shela profile; correct name,
   category, hours, WhatsApp number; then a steady review flow (rivals sit at 15–176 reviews).
   Every AI answer and local-pack list above is downstream of this.
2. **Fix the JustDial NAP** (Maninagar → Shela address) and work `docs/CITATIONS.md` through:
   LinkedIn (already cited by AI Overview — keep facts identical), directories, 2 local mentions.
3. **Search Console:** enable/read the Generative AI report + Insights; check impression share for
   "lic agent ahmedabad", "term insurance calculator", "pension plan lic calculator".
4. **Deploy, then ping Bing/Copilot:** `npm run indexnow` (submits the live sitemap; Bing's index
   feeds Copilot/ChatGPT search). Run only after the deploy is live — it reads the live sitemap.
5. **Re-run this treg batch in ~4 weeks** (~$0.02) to see if local/AI citations moved:
   the runner used here is reproducible from §8.

## 8. Reproduce (treg CLI is installed; MCP also registered in OpenCode)

```powershell
$treg = "$env:APPDATA\Python\Python313\Scripts\treg.exe"
& $treg catalog search "keyword search volume India"
& $treg catalog get serpstat.google.keywords.volume
& $treg --json call serpstat.google.keywords.volume --method POST --data @kw-body.json   # params.se = "g_in"
& $treg catalog get serpstat.web.backlinks.summary
& $treg catalog get litescrape.google.serp.ai_overview   # also: .serp.local, .serp.ai_mode (gl=in, location=Ahmedabad)
& $treg balance
```

Prices at time of run: keyword volume $0.0005/result, backlinks summary $0.0025/domain,
local/AI-Overview/AI-Mode $0.00015/success (AI Overview `not_served` is free). Pricier options
exist in the same catalog (e.g. DataForSEO LLM-mention tracking at ~$0.10/call) — worth it only
if a monthly AI-citation tracker is wanted; the cheap scrapes above were enough to answer the
questions this report asked.

## 9. Addendum — GBP/directory verification (same day, owner-confirmed)

Follow-up treg calls: Maps place lookup (routed, $0.00028, call
`01a27aa30b2e7585b25f68c1b41931f7`) and two routed web searches ($0.00099 each).

- **The Google listing exists and is strong:** "Jigisha Kiran Shah", Orchid Legacy Shela,
  **5.0★ · 77 reviews**, category "Life insurance agency", phone + website correct,
  CID `181314826673022619` matches the site schema, pin within ~10 m of the schema geo.
  The earlier "absent from local pack" result is therefore a proximity/relevance effect
  (queries were centred on Ahmedabad; the pin is in Shela), not a missing/weak profile.
- **Two listing errors** (owner confirmed 15 Dec that the website is right on both):
  hours show Mon–Sat 9–9 + Sun 9–2 (correct: **Mon–Sat 9–6, closed Sun**) and PIN shows
  **380057** (owner-confirmed 20 Dec 2026). Locality also reads "Sarkhej" in Google's address line.
- **JustDial** confirmed: old Maninagar address, 9–9 hours, **83 reviews** — edit the existing
  listing, never duplicate it. **IDBF** likewise still shows the Maninagar (Kalgi Apartments)
  address. LinkedIn profile is live and consistent.
- Owner manages the GBP personally. Field-by-field correction packet:
  `docs/GBP-FIX-PACKET-2026-12-15.md`; `docs/CITATIONS.md` rows 1/7, review count, name rule
  and NAP block updated to match. Code side fixed the now-stale listing name in
  `src/lib/seo.ts` (`alternateName`) and `src/lib/llms.ts` ("Name on Google Maps").

*Setup note:* treg CLI 0.33.0 installed via system Python 3.13 (`tools-registry[proxy]`);
signed in by browser; `treg mcp install` registered the MCP server (https://treg.to/mcp/)
in OpenCode/Claude Code/Cursor/Codex. The team token shared in chat is **not** recorded here —
rotate it if it was ever exposed beyond this session.
