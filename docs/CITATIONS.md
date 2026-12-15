# Citations and local listings

A citation is any mention of the practice's **name, address and phone (NAP)** on another site. Google uses them to
confirm a business is real and located where it says. AI answer engines use the same signals to decide which
"LIC agent in Ahmedabad" to name — one consistent entity across ten sources beats ten blog posts.

The goal is not "as many listings as possible". It is **the same eleven facts, everywhere, forever.**

---

## Citation audit — 6 November 2026

Found by searching for her name and her phone number (9824025435). Fix the red rows first: an old address on a
listing tells Google there are two businesses, and the map pack splits its trust between them.

| # | Where | What it shows | Status | Fix |
|---|---|---|---|---|
| 1 | **Google Maps / Business Profile** — "Jigisha Kiran Shah" | Orchid Legacy, D3-1303, Applewoods Twp Main Rd, Shela · **PIN now shows 380057 (wrong — confirmed 380058, 15 Dec 2026)** · locality labelled **Sarkhej** · hours now show **Mon–Sat 9–9 + Sun 9–2 (wrong — confirmed Mon–Sat 9–6, closed Sun)** · 5.0★ from **77 reviews** (verified live 15 Dec 2026 via treg Maps; was 73 on 8 Nov) · website → **this site** ✅ (fixed since November; was the LIC Saathi page) | 🔴 hours/PIN only | Owner (manages the profile, confirmed 15 Dec): in the GBP dashboard set **hours Mon–Sat 9:00 AM–6:00 PM, Sunday closed** and **PIN 380058**; check the pin sits on Orchid Legacy and the area reads Shela. Field-by-field packet: `docs/GBP-FIX-PACKET-2026-12-15.md` |
| 2 | **LocalEye** (localeye.in) | E Block, Kalgi Apartments, Daxini Society, **Maninagar** 380008 · 9824025435 | 🔴 old address | Edit to the Shela NAP, or ask them to update it: contact@localeye.in / WhatsApp 9137002424 (the number on their site) |
| 3 | **IDBF** (ahmedabad.idbf.in) | Same old **Maninagar** address | 🔴 old address | Claim and edit to the Shela NAP, or request removal |
| 4 | **LIC Saathi** (official LIC agent page, code 01379839) | Her LIC agent microsite | ✅ | Ask the development officer whether the Saathi page can show the website link. Now in the site's `sameAs` |
| 5 | **LinkedIn** profile + posts | Name, phone, "Ahmedabad", recent posts link www.jigishakiranshah.in | ✅ | Add the website to the profile's Contact info and Featured section; add the Shela location |
| 6 | **YouTube** @jigishakiranshah4636 | Channel | ⚪ unchecked | Put the website and NAP in About |
| 7 | **Justdial** | **Confirmed 15 Dec 2026:** listing at "Near Jayhind High School, Maninagar, Daxini Society" (old address), **83 reviews**, hours shown 9:00 AM–9:00 PM (wrong — confirmed Mon–Sat 9–6, closed Sun) | 🔴 old address + wrong hours | Claim/edit the existing listing (do **not** create a duplicate — the 83 reviews are the asset): address → Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad 380058; hours → Mon–Sat 9:00 AM–6:00 PM, Sunday closed; name → the Google Maps name "Jigisha Kiran Shah". Steps in `docs/GBP-FIX-PACKET-2026-12-15.md` |
| 8 | Sulekha, AskLaila | Both list Ahmedabad LIC agents; **she is not listed** | ⬜ missing | Create listings with the NAP block below |
| 9 | Policylane "Top 10+ LIC Advisors in Ahmedabad" (Dec 2025) | Ranks for "best LIC advisor Ahmedabad"; **she is not included** | ⬜ outreach | Email the editor with MDRT 2023/2024 and the website; ask to be added. This is an earned mention, not a paid link |
| 10 | Bing Places | — | ⬜ missing | Import from Google once row 1 is fixed |

**Review count — resolved (8 Nov 2026), re-verified 15 Dec 2026.** The Google listing shows 5.0★ from
**77 reviews** (verified live via treg Maps place lookup, place `ChIJRUiWe8SbXjkRm2ZbzN8ohAI`, CID
181314826673022619 — matches the schema), so the site's "70+ Google reviews" is accurate. Update the site
wording if the count passes 100. (A September third-party snapshot had shown 29; it was stale.)

**Name — updated 15 Dec 2026.** Google now displays the listing as simply **"Jigisha Kiran Shah"** (it was
"JIGISHA KIRAN SHAH Life Insurance Advisor" at the November audit; someone simplified it since, and the
website field was also pointed at this site in the same edit — but hours and PIN were broken in the process,
see row 1). Keep the Google name as it is — plain, no keywords stuffed in — and use it **exactly** on every
new listing. The website's first `alternateName` now matches it; the old all-caps form stays as a variant so
older citations still resolve.

---

## 0. The shortlist — do these 12, in this order

Everything else in this document is detail. If only twelve listings ever get built, these are the twelve, because
they are the ones that feed Google's local index and the answer engines rather than just existing.

| Order | Do this | Time | Why it is on the shortlist |
|---|---|---|---|
| 1 | **Google Business Profile** — complete every field | 60 min | The map pack is the answer for "LIC agent near me". The website only backs it up. |
| 2 | **Google Business Profile** — 10 real photos | 30 min | Profiles with photos get materially more calls. Cheapest conversion gain available. |
| 3 | **Google Business Profile** — 5 Q&A entries | 20 min | These are quoted verbatim by AI Overviews and by ChatGPT. |
| 4 | **Bing Places** | 20 min | Feeds Bing, Copilot and ChatGPT search. One import from Google. |
| 5 | **Apple Business Connect** | 25 min | Apple Maps and Siri. Unclaimed pins get filled by aggregators. |
| 6 | **LinkedIn person profile** | 20 min | The profile AI engines read to confirm she is a real, current practitioner. |
| 7 | **YouTube channel About** | 15 min | Entity confirmation plus a second surface for the same NAP. |
| 8 | **WhatsApp Business profile** | 20 min | Where most enquiries actually land; the catalogue is free real estate. |
| 9 | **Facebook page** | 20 min | Pure citation. No posting required. |
| 10 | **LinkedIn company page** | 20 min | Reconciles the person entity with the practice entity. |
| 11 | **Justdial** | 30 min | The one Indian directory that still ranks and gets crawled. |
| 12 | **Sulekha** | 30 min | Second Indian directory worth the time; skip the rest. |

Running total: **about 5 hours**, spread over a week, and it moves more than any on-page change left on this site.

Track it in `docs/CITATIONS-TRACKING.csv` — one row per listing, with the date submitted and the login email. The
only failure mode that matters is a listing with an **old phone number or old address** sitting on page one of
Google for her name. Recheck that monthly (§7).

---

## 1. The NAP block — copy this exactly, never retype it

```
Jigisha Kiran Shah
Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad, Gujarat 380058
+91 98240 25435
jkshahlic@gmail.com
https://www.jigishakiranshah.in
Mon–Sat 9:00 AM–6:00 PM
```

Rules:

- **Name:** `Jigisha Kiran Shah` everywhere (the live Google Maps name, verified 15 Dec 2026; it was the
  all-caps "…Life Insurance Advisor" form at the Nov 2026 audit). Do not alternate between "Jigisha Shah",
  "JKS LIC", "Jigisha Kiran Shah Insurance" and "Shah Insurance". Pick one and never vary it.
- **Phone:** one number. `+91 98240 25435` is the only number on the site, the GBP, and every listing.
- **Address:** the full string above. If a platform only accepts a locality, use `Shela, Ahmedabad, Gujarat 380058`
  — never a different address.
- **One office only (confirmed by Jigisha, Nov 2026):** the Shela office is the only office. Clients are served
  across all of Ahmedabad, and in Gandhinagar, by phone, WhatsApp and visits. Any listing that shows a **Maninagar** (or other) address
  as her office must be edited to the Shela address, or closed if it cannot be edited. Maninagar and other
  localities go in *service areas*, never in the address field.
- **Website:** always `https://www.jigishakiranshah.in` — with `www`, `https`, no trailing slash.
  On Google Business Profile only, use the UTM version so she can see GBP traffic in analytics:
  `https://www.jigishakiranshah.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp`

### Short description (≈200 characters)

> LIC advisor in Shela, Ahmedabad since 2004. 2x MDRT, 5.0-star rated. Term, pension, child education, health and
> claim support for 2,700+ families. Free consultation.

### Long description (≈750 characters)

> Jigisha Kiran Shah is a senior LIC advisor based in Shela, Ahmedabad, practising since 2004. She is a two-time
> MDRT achiever (2023 and 2024), an LIC Club member, and has served more than 2,700 families with a 5.0-star Google
> rating. The practice is life-insurance-only: term cover (Tech Term, Jeevan Amar), retirement and pension
> (Jeevan Akshay VII, Jeevan Umang), child education (Jeevan Tarun), endowment and money-back, health and cancer
> cover, and corporate / HUF / MWP policies. She also reviews existing LIC policies, helps revive lapsed policies,
> and supports families through claims — including policies sold by another agent. First consultation is free, by
> phone, WhatsApp, video or at the Shela office, Monday to Saturday, 9 AM to 6 PM.

### Categories

- **Primary:** Insurance agency
- **Secondary:** Life insurance agency · Insurance consultant · Financial consultant
- **Do not use:** "Insurance broker" (she is a LIC agent, not a broker), "Bank", "Loan agency".

### Services to add on every platform that allows them

Use the same nine names as the website so the profile and the site reinforce each other:

1. Term life insurance
2. Retirement and pension plans
3. Child education plans
4. Endowment and savings plans
5. Money-back plans
6. Health and cancer cover
7. Corporate, HUF and MWP insurance
8. Business insurance — GIDC Vatva
9. Policy review and claims help

### Service areas

Office: Shela only. Service area: all of Ahmedabad plus Gandhinagar, including
Shela · South Bopal · Bopal · Satellite · Prahlad Nagar · SG Highway · Science City · Vastrapur · Ambawadi ·
Maninagar · Naranpura · Gota · Chandkheda · Gandhinagar

### Attributes

Online appointments · Onsite services · Appointment required · Languages: English, Hindi, Gujarati

---

## 2. Tier 1 — do these first (this week)

These are the ones that actually move the local pack and AI answers.

| # | Platform | Where | What to do | Status |
|---|---|---|---|---|
| 1 | **Google Business Profile** | <https://business.google.com/> | Verify, complete every field, add 10+ photos, post weekly. See §5. | ☐ |
| 2 | **Bing Places** | <https://www.bingplaces.com/> | Import from Google. Feeds Copilot and ChatGPT search results. | ☐ |
| 3 | **Apple Business Connect** | <https://businessconnect.apple.com/> | Claim the Apple Maps pin and add hours/photos. Siri and Apple Maps answers. | ☐ |
| 4 | **LinkedIn (person)** | Existing profile | Add the practice as current role with the full address, phone, website and the long description. | ☐ |
| 5 | **LinkedIn (company page)** | <https://www.linkedin.com/company/setup/new/> | Create "Jigisha Kiran Shah - LIC Advisor" — same NAP, logo, description. | ☐ |
| 6 | **YouTube channel** | Existing channel | Add the address, phone and website to channel "About"; pin a 60-second intro video. | ☐ |
| 7 | **Facebook page** | <https://www.facebook.com/pages/create> | Create the page even if she never posts — it is an entity citation. | ☐ |
| 8 | **WhatsApp Business profile** | WhatsApp app → Business tools | Set business name, category (Insurance agent), address, hours, website, catalogue of the 9 services. | ☐ |

---

## 3. Tier 2 — Indian directories (next 30 days)

Submit only to directories that are still maintained. Check each one loads and shows other Ahmedabad businesses
before spending time. Do not pay for "premium placement" on any of them.

| # | Platform | URL | Notes | Status |
|---|---|---|---|---|
| 9 | **Justdial** | <https://www.justdial.com/> → List your business | The largest Indian directory. Category: Insurance Agents. Expect a sales call — decline paid plans. | ☐ |
| 10 | **Sulekha** | <https://www.sulekha.com/> | Category: Insurance agents / LIC agents. | ☐ |
| 11 | **IndiaMART** | <https://www.indiamart.com/> | B2B angle: corporate/HUF/employer-employee cover. Use the business description, not the consumer one. | ☐ |
| 12 | **TradeIndia** | <https://www.tradeindia.com/> | Same B2B angle as IndiaMART. | ☐ |
| 13 | **Yellow Pages India** | Verify the live domain before submitting | If it loads and lists Ahmedabad insurance agents, add it. If it looks abandoned, skip. | ☐ |
| 14 | **Local Ahmedabad business directory** | Search "Ahmedabad business directory" and pick 2 that are actively maintained | One or two are enough; skip aggregator farms. | ☐ |
| 15 | **MDRT member directory** | <https://www.mdrt.org/> | If a public member profile exists, make sure it names the practice and city. A high-trust citation. | ☐ |
| 16 | **Shela / Applewoods society directory** | Society office or newsletter | The single most credible local citation available to her — residents, not algorithms. | ☐ |

---

## 4. Tier 3 — earned mentions (continuous)

These are worth more than every directory above combined, because they are not self-published.

- A talk at a Shela/Bopal society AGM or a school PTA on child-education planning (the host page then links to her).
- A quote in a local Gujarati news outlet or a Divya Bhaskar / Ahmedabad Mirror community piece.
- A LIC branch or club newsletter mention.
- A guest article on a local personal-finance blog or YouTube channel (she already has a channel — collaborate).
- A sponsor slot at a community event with the website printed on the banner.

Each one should link to `https://www.jigishakiranshah.in/` with the practice name as the anchor text — not "click
here", not "best LIC agent Ahmedabad".

---

## 5. Google Business Profile — the highest-return asset

If she does only one thing from this document, it is this. For "LIC agent near me" queries, the map pack is the
answer; the website is what people check afterwards.

**Setup**

- [ ] Primary category **Insurance agency**. Secondary: Life insurance agency, Insurance consultant.
- [ ] Business name exactly `Jigisha Kiran Shah - LIC Advisor` — no keyword stuffing (it gets profiles suspended).
- [ ] Address verified. If she works from home and does not want the flat number public, switch to a **service-area
      business** and hide the street address — but then the address must be removed from every citation too. Decide
      once, apply everywhere.
- [ ] Phone `+91 98240 25435`, website with the GBP UTM.
- [ ] Hours Mon–Sat 09:00–18:00. Mark Indian public holidays as special hours.
- [ ] Appointment link → `https://www.jigishakiranshah.in/book`.
- [ ] All 9 services, each with a short description and a price of "Free consultation" where allowed.
- [ ] Service areas: Ahmedabad as a whole, plus the area pages' localities (Shela, South Bopal, Bopal, Satellite,
      Prahlad Nagar, SG Highway, Science City, Vastrapur, Ambawadi, Maninagar, Naranpura, Gota, Chandkheda),
      plus Gandhinagar.
      The Shela address stays visible — it is a real office clients visit.
- [ ] Attributes: online appointments, onsite services, languages English/Hindi/Gujarati.
- [ ] 10+ photos: exterior with signage, entrance, office interior, desk, certificates/MDRT, a consultation in
      progress (with permission). Replace the cover photo with the clearest exterior shot.
- [ ] Q&A: seed 5 real questions and answer them from the owner account — "Do you help with claims for policies
      bought elsewhere?" → "Yes…". These show in the profile and are quoted by AI engines.
- [ ] Products: one entry per LIC plan family, each linking to the matching service page.

**Ongoing (15 minutes a week)**

- [ ] One post per week, rotated: a guide link, an FAQ answer, a client story (anonymised), a seasonal reminder
      (tax saving deadline, premium due dates).
- [ ] Reply to every review within 48 hours, by name, without mentioning policy details.
- [ ] Ask 2 clients per week for a review (see §6).
- [ ] Check Performance monthly: calls, direction requests, website clicks, discovery vs direct searches.

**Never**

- Never buy reviews, never offer a gift or discount for one, never write one on a client's behalf. Google detects
  the pattern and suspends profiles; it is also an IRDAI conduct issue.

---

## 6. Review engine (ethical)

Ask after a real milestone: policy delivered, claim settled, a review meeting finished well. One message, sent
personally on WhatsApp:

> Thank you for trusting me with your family's planning. If I was able to help, a short Google review would mean a
> lot — it helps other families in Shela find me: https://share.google/VQAFgVhdk114U2ozd
> Please don't mention policy numbers, amounts or medical details.

Target: 2 new reviews a week for 13 weeks → ~95 reviews. That is the number that changes map-pack position more
than any on-page change. Keep `reviewCount` in `src/lib/seo.ts` in sync (currently 73).

---

## 7. Tracking sheet

Copy this into a Google Sheet and keep it as the single record. One row per listing.

| Platform | Listing URL | Date submitted | NAP matches? | Phone matches? | Website matches? | Login email | Renewal / recheck |
|---|---|---|---|---|---|---|---|
| Google Business Profile | | | | | | | monthly |
| Bing Places | | | | | | | 6 months |
| Apple Business Connect | | | | | | | 6 months |
| Justdial | | | | | | | 6 months |
| Sulekha | | | | | | | 6 months |

**Monthly verification (10 minutes):** search `"Jigisha Kiran Shah" LIC Ahmedabad` and `"98240 25435"` in Google.
Open the first two pages of results. Any listing with an old address, an old number, or a different business name
gets corrected or removed that day. A wrong number on a top listing is worse than no listing.

---

## 8. Do not do these

- **Do not use lead-marketplace listings** (Policybazaar, InsuranceDekho, BankBazaar agent programmes) as
  "citations". They are competitors for the same enquiry and route it to a call centre. Different business model.
- **Do not buy a "100 directory submission" package.** Most are dead sites; the few live ones look like spam to
  Google and dilute the entity.
- **Do not use a virtual office or a PO box** to fake a second location. Suspension risk with no upside.
- **Do not vary the phone number per platform** "for tracking". It splits the entity. Track with UTMs and GBP
  performance instead.
- **Do not let a directory auto-generate a listing** from scraped data and then leave it unclaimed. Claim it or
  remove it.
