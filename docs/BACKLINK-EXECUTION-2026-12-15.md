# Backlink & domain-ranking execution pack — 15 December 2026

Companion to `BACKLINK-PLAN-2026-12.md` (strategy, NAP and anchor rules) and
`CITATIONS-TRACKING.csv` (the record). This file is the part that can be *sent*:
verified contacts, copy-paste messages, and a 14-day sprint in effort order.

> Honest limit, unchanged from the plan: backlinks are published by other
> people on their sites. This repo cannot create them. What it can do — and
> what was done today — is make the site worth linking to, trivially easy to
> cite correctly, and get every URL in front of Bing/Copilot today. The
> submissions below need Jigisha/Kunj's logins and one-time passwords; each
> takes under 30 minutes.

---

## 0. Done today (15 Dec 2026), in the repository

- **Press & media kit page: `/press`** — facts table, bio, verified profiles,
  citable NAP block and speaker topics, generated from the same data as the
  site's Person schema so a citation can never contradict the site. This is
  the page journalists, society editors and directory owners link to.
  Wired into the sitemap (73 URLs after deploy), footer, `/sitemap` page and
  `llms-full.txt`.
- **IndexNow submitted: 72 live URLs accepted (HTTP 200).** Bing, Yandex,
  Seznam and Naver re-crawl from that index; Bing's index also feeds Copilot
  and ChatGPT search. Re-run `npm run indexnow` after the next deploy so
  `/press` is included (the deploy workflow also submits automatically).
- **Mention audit re-run** (`"jigishakiranshah.in"`, `"Jigisha Kiran Shah" LIC
  Ahmedabad`): indexed results are still only this site's own pages plus
  `llms.txt`. No third-party mention surfaced — confirming the plan's finding
  that citations/earned mentions are the binding constraint, not on-page SEO.
- **Backlink-index baseline (Serpstat, 15 Dec 2026):** “No data found for
  requested domain” — the domain has no backlinks in Serpstat's index, i.e.
  treat the starting point as ~0 referring domains. Every Tier 0/1 listing
  and earned mention in §2 is therefore net-new signal, and the first
  Policylane/society/press link will be the domain's first real authority
  signal. Re-check monthly: a domain with data appearing in Serpstat is the
  earliest measurable proof the sprint is working.

Domain Ranking note: DR/Ahrefs-style scores move when earned links are
*indexed*, typically 4–12 weeks after publication. The fastest legitimate
levers available to this practice, in order: (1) a correct Google Business
Profile with steady reviews, (2) listicle inclusion (Policylane),
(3) society/press mentions, (4) consistent citations everywhere else.

---

## 1. New targets verified 15 Dec 2026 (not in the December plan)

| Platform | URL | Contact / route | Notes |
|---|---|---|---|
| Kaam.com | https://kaam.com/business | WhatsApp +91 74000 58118 | Free claim; Ahmedabad insurance-agency category already lists competitors, she is absent |
| Grotal | https://grotal.com/UserAccount/ConfirmAcc.aspx | Helpline 99 14 1111 22 | Free business listing; Ahmedabad insurance categories exist |
| LIC Agent Directory | http://agents.thelicindia.com | Enrol free online | **Unofficial lookalike domain (not licindia.in).** Enrol only with already-public business details (name, phone, email, address, website) — nothing private |
| Policylane (listicle) | https://www.policylane.in/blog/top-10-lic-advisors-in-ahemadabad/ | **info@policylane.in**, +91 92119 57666 | Email verified on their contact/legal pages. Use template §3b |
| MDRT Member Directory | https://mdrt.org/member-directory | Member login | Public web search did not surface her name. Log in, search the directory by name/city; complete the member profile field-by-field if a listing exists but is bare |
| Ahmedabad Mirror | https://www.ahmedabadmirror.com | Their civic "Write to us" WhatsApp is 08320530590 (for civic problems) | No public editorial email found (obfuscated). Pitch via the paper's Facebook page / city desk contact route, not the civic-problems number |

All rows above have been added to `CITATIONS-TRACKING.csv`.

---

## 2. 14-day sprint (in order — highest return per minute first)

- [ ] **Day 1 — Google Business Profile:** website field to
  `https://www.jigishakiranshah.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp`;
  pin and area to Shela; category *Insurance agency*; add the 9 services;
  post one update (link a guide). Then **Bing Places** (import from Google)
  and **Apple Business Connect** (claim the pin).
- [ ] **Day 2 — fix the wrong-address listings:** Justdial (claim via
  9824025435, change Maninagar → Shela NAP), LocalEye
  (contact@localeye.in), IDBF Ahmedabad (claim/correct or remove).
- [ ] **Day 3 — owned profiles:** LinkedIn person (website in Contact info +
  Featured, location Shela), YouTube About (address, phone, website), WhatsApp
  Business profile (category *Insurance agent*, catalogue of services).
- [ ] **Days 4–5 — new citations:** Sulekha, AskLaila, magicpin, GujjuTicks
  (info@gujjuticks.com), Kaam.com (WhatsApp template §3a), Grotal free listing,
  LIC Agent Directory (public details only).
- [ ] **Days 6–7 — B2B + earned:** IndiaMART/TradeIndia with the corporate/HUF
  description; **send the Policylane email (§3b)**; complete the MDRT member
  profile if one exists.
- [ ] **Days 8–14 — mentions that move DR:** book one society/PTA talk
  (pitch in the plan, §5c), send one press tip pitch, seed 5 real questions
  on the GBP Q&A, and ask for reviews only after real milestones (plan §5d).
- [ ] **Deploy, then re-run** `npm run indexnow` (73 URLs incl. `/press`) and
  update `CITATIONS-TRACKING.csv` status/listing_url for every row touched.

Weekly 10-minute check stays as in the plan: search the name and the phone
number; fix any stale listing the same day.

---

## 3. Ready-to-send messages

### 3a. Kaam.com / directory WhatsApp (short version)

> Namaste, please add/claim my free listing: JIGISHA KIRAN SHAH Life Insurance
> Advisor, Orchid Legacy D3-1303, Applewoods Township, Shela, Ahmedabad 380058.
> Phone/WhatsApp +91 98240 25435, website https://www.jigishakiranshah.in,
> hours Mon–Sat 9–6. Category: Insurance agency. LIC advisor since 2004,
> 2-time MDRT (2023, 2024). Thank you — Jigisha Kiran Shah

### 3b. Policylane listicle editor — info@policylane.in

> Subject: Addition request — your “Top LIC Advisors in Ahmedabad” list
>
> Hello,
> I read your list of LIC advisors in Ahmedabad. Jigisha Kiran Shah is not
> included, and she would be a useful addition for readers on the west side
> of the city: LIC agent code 01379839, practising since 2004, two-time MDRT
> qualifier (2023 and 2024), office at Orchid Legacy, Applewoods Township,
> Shela. She serves 2,700+ families and also helps owners of policies sold
> by other agents with claims and revivals.
> Website: https://www.jigishakiranshah.in · Press facts and verified
> profiles: https://www.jigishakiranshah.in/press
> Happy to send a short bio, photograph or anything else you need for the
> list. Thank you for considering it.
> — Jigisha Kiran Shah, LIC Advisor, Shela, Ahmedabad (+91 98240 25435)

### 3c. Follow-up bump (7 days after any unanswered pitch, once only)

> Namaste, just following up on my note below about [listing / the Ahmedabad
> list / the talk]. I can send a short bio or photograph if useful — the
> ready-made facts are here: https://www.jigishakiranshah.in/press
> Thank you for your time. — Jigisha Kiran Shah, +91 98240 25435

### 3d. Directory claim email (LocalEye, GujjuTicks, IDBF corrections)

Use the plan's §5a text verbatim with the §1 NAP block. One address, one
phone number, everywhere — that consistency is what Google and AI answer
engines use to merge the entity.

---

## 4. Anchor-text reminder (from the plan, do not relax)

Brand anchors first (**Jigisha Kiran Shah**, **Jigisha Kiran Shah – LIC
Advisor**), entity anchors second (*LIC advisor in Shela, Ahmedabad*), never
the same exact commercial phrase repeated across links. One link per mention.
No paid link packages, PBNs or exchanges — see the plan's §7.
