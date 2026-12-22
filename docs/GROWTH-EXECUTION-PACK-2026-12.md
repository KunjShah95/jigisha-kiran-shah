# Growth execution pack — 15 December 2026

**Goal:** more qualified enquiries (call / WhatsApp / booked consultation), not traffic for its own sake.

> **Correction (later on 15 Dec, live Maps lookup in `GBP-FIX-PACKET-2026-12-15.md`):** the Google
> profile's website field is **already correct** (bare domain). The real GBP errors are hours
> (shows 9–9 + Sunday 9–2; should be Mon–Sat 9–6, Sunday closed), PIN 380057 (owner-confirmed 20 Dec 2026),
> JustDial/IDBF still showing the old Maninagar address, and missing services/photos/description.
> §A1's UTM-tagged website URL is optional, for measurement only.

This pack turns the existing strategy docs (`GROWTH-PLAYBOOK.md`, `BACKLINK-PLAN-2026-12.md`,
`DISTRIBUTION-PLAYBOOK.md`, `PRODUCT-INTELLIGENCE-REPORT.md`) into copy-paste steps. Everything that
needs Jigisha's logins is written as exact field values and ready-to-send text. Nothing here needs a
developer except the two env vars in §A3, and even those have the exact CLI commands.

## Verified live state (checked 15 Dec 2026)

| Fact | Evidence |
|---|---|
| Google Business Profile website still points to the **LIC Saathi page, not this website**; service area reads **Sarkhej** | Public listing mirror, checked today |
| LocalEye listing still shows the **old Maninagar address** | localeye.in listing, checked today |
| GA4 and Clarity are **off** — no production env vars exist in Vercel | `vercel env ls production` → "No Environment Variables found" (Vercel CLI is logged in as kkshah2005-4679) |
| Bing/Copilot indexing pinged today | IndexNow submitted all 72 sitemap URLs, HTTP 200 |
| Search baseline (Oct–Nov, from Search Console reports in the repo) | ~16 clicks / ~430 impressions per 28 days; 86% of clicks were people typing her name; plan-comparison (Jeevan Utsav vs Umang) and policyholder-servicing queries carry the non-brand impressions |
| Vercel Analytics (12 months to 9 Nov) | 378 visitors ≈ 1/day; Google 63 sessions, Facebook 27, LinkedIn 23 — social already rivals search |

**Reading:** the website is currently a credibility check for people who found Jigisha elsewhere
(Maps, referrals, social). The cheapest new users come from fixing the places those people start —
Maps first — not from more pages. Code-side, this round added the missing viral loop: forward/copy
buttons on every service and area page (guides/stories already had them), and a "forward to family"
ask in the booking/contact success states. Forwards on `wa.me/?text=` links already fire the
`share_whatsapp` analytics event, so they are measurable from day one.

---

## A. Today — three fixes, ~45 minutes total (owner logins)

### A1. Google Business Profile — point it at this website (5 min, highest leverage)

business.google.com → **JIGISHA KIRAN SHAH Life Insurance Advisor** → Info:

| Field | Set exactly to |
|---|---|
| Website | `https://www.jigishakiranshah.in/?utm_source=google&utm_medium=organic&utm_campaign=gbp` |
| Primary category | Insurance agency |
| Service areas | Shela, South Bopal, Bopal, Satellite, SG Highway, Science City, Vastrapur, Ambawadi, Maninagar, Naranpura, Gota, Chandkheda, Prahlad Nagar, Gandhinagar |
| Hours | Mon–Sat 09:00–18:00 |
| Phone | +91 98240 25435 |
| Description | "LIC advisor in Shela, Ahmedabad since 2004. Term insurance, pension and retirement plans, child education plans, policy review, revival and claim help — including for policies sold by another agent. Free first consultation by phone, WhatsApp video or at the Orchid Legacy, Shela office. 2-time MDRT (2023, 2024)." |

Then: **Products/Services** tab → add the 9 services named on `/services` (term insurance, retirement &
pension, child education, savings/endowment, money-back, health cover, business/keyman, partnership,
policy review & claims). Add 3–5 real office/client-session photos. This is the change that connects
her strongest asset (the Maps listing + reviews) to the website.

### A2. Search Console — request indexing for the priority URLs (15 min)

search.google.com/search-console → URL Inspection → paste each URL → **Request indexing**:
`/`, `/services/term-insurance`, `/services/retirement`, `/services/child-education`,
`/services/policy-review-claims`, `/guides/jeevan-utsav-vs-jeevan-umang`, `/areas/shela`,
`/areas/bopal`, `/sitemap`, `/protection-check`. Also Sitemaps → resubmit `sitemap.xml`.
Pages report → if a URL sits in "Discovered – currently not indexed", note it in
`SEO-PROPOSAL-TRACKER.md`; the fix is links/mentions (§C), not more content.

### A3. Switch on measurement (15 min, one-time)

1. **GA4:** analytics.google.com → create property "Jigisha Kiran Shah Website" (Asia/Kolkata) →
   Admin → Data streams → Web → copy the Measurement ID (`G-XXXXXXX`).
2. **Clarity:** clarity.microsoft.com → New project → copy the Project ID. Settings → Masking =
   **Strict** (form input must never be recorded; `/privacy` describes this).
3. Set both in Vercel (CLI is already logged in on this machine):

```powershell
npx vercel env add VITE_GA4_ID production   # paste the G- ID when prompted
npx vercel env add VITE_CLARITY_ID production # paste the Clarity project ID
npx vercel --prod   # redeploy so the IDs are baked in
```

4. In GA4 → Admin → Key events, mark `whatsapp_click`, `phone_click` and `generate_lead` as key events.
5. On your own phone and laptop, open `https://www.jigishakiranshah.in/?notrack=1` once, so your own
   visits stop polluting the data.
6. **Bing Webmaster Tools** (bing.com/webmasters): Import from Search Console. This feeds Copilot/ChatGPT
   search; IndexNow (already submitted today) complements it.

---

## B. This week — identity fixes (30–60 min total)

Same NAP everywhere: `JIGISHA KIRAN SHAH Life Insurance Advisor · Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad, Gujarat 380057 · +91 98240 25435 · jkshahlic@gmail.com · https://www.jigishakiranshah.in`

1. **LocalEye** (still shows Maninagar): email contact@localeye.in —
   "Please correct the address on the listing 'JIGISHA KIRAN SHAH Life Insurance Advisor, Ahmedabad' to
   Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad, Gujarat 380057, phone +91 98240 25435,
   website https://www.jigishakiranshah.in. The Maninagar address is old. Thank you."
2. **Justdial:** search 9824025435 → claim listing → replace any Maninagar address with the NAP above.
3. **LinkedIn:** add the website to Contact info + Featured section; location Shela, Ahmedabad.
   Always the full name "Jigisha Kiran Shah" (plain "Jigisha Shah" collides with other agents).
4. **YouTube About:** add NAP + website; pin the best intro video.
5. **WhatsApp Business profile** (app): business name, category "Insurance agent", address, hours,
   website, and a catalogue entry per service linking the matching `/services/...` page.
6. Track every change in `CITATIONS-TRACKING.csv` the same day.

## C. Four weeks of ready-to-post distribution (one URL per week)

Rule from the distribution playbook: one page per week, every post that week links to it, UTM-tagged,
request indexing same day. Copy-paste ready:

### Week 1 — `/areas/shela?utm_source=<src>&utm_medium=social&utm_campaign=w01`
- **GBP post (button: Learn more):** "Our office is in Shela, at Orchid Legacy, Applewoods Township.
  Families in Shela and Applewoods can meet in person, Monday to Saturday, 9 AM–6 PM, for new LIC
  policies, policy reviews, nominee changes and claim help. First consultation is free."
- **LinkedIn:** "22 years of advising families from Shela. The question I hear most: 'We bought these
  policies years ago — are we actually covered?' A free review lists every policy, its maturity date
  and nominee on one page. Details: <link>"
- **WhatsApp Status:** photo of the office + "LIC help in Shela — many errands handled without a
  branch visit. Free first consultation." + link.

### Week 2 — `/guides/jeevan-utsav-vs-jeevan-umang` (campaign w02)
- **LinkedIn/Status:** "Jeevan Utsav pays a fixed 10% income with no bonus; Jeevan Umang pays 8% plus
  bonuses that are not guaranteed. Which suits you depends on when you need the income and how long
  you can pay. Side-by-side comparison: <link>"

### Week 3 — `/services/policy-review-claims` (campaign w03) + review drive (§D)
- **GBP post (Learn more):** "Hold LIC policies bought years ago, from different agents? A free review
  lists every policy's cover, maturity date and nominee on one page — help is available even if
  another agent sold the policy."
- **LinkedIn:** aimed at policyholders whose agent retired/moved: "Your policy still stands even if
  your agent doesn't. Nominee update, revival and claims can be picked up by another agent: <link>"

### Week 4 — `/protection-check` (campaign w04)
- **Status/LinkedIn:** "Is your family's life cover actually enough? A 3-minute check — income, loans,
  existing cover — gives a plain answer, in English or Gujarati: <link>"

Every month: two new/corrected citations from `CITATIONS-TRACKING.csv`; check the Search Console
Pages report; re-run the AI-visibility questions in `GROWTH-PLAYBOOK.md` §7 and log them.

## D. Reviews — the steady engine (10 min/week)

Send **only after a real milestone**, never with gifts/discounts, never ask only happy clients for 5★.
Get the one-tap link from GBP → Ask for reviews.

- **Policy delivered:** "Namaste {name}, thank you for trusting me with your family's planning. If you
  were happy with the help, a short Google review would mean a lot: {link} — please don't mention
  policy numbers or amounts."
- **Claim settled:** "I'm glad the claim came through. If you have two minutes, honest words about how
  it was handled help other families in a hard week find the right help: {link}"
- **Reply template (positive):** "Thank you, {name}. It has been a privilege looking after your
  family's policies — I am one message away when you need anything. — Jigisha"
- **Reply template (negative):** "I'm sorry we fell short, {name}. Please call me on +91 98240 25435 so
  I can understand and put it right. — Jigisha Kiran Shah" (then actually fix it offline).

## E. Referral ask — at the moment of trust (no incentives, ever)

At policy delivery and at the annual review, one sentence:

> "Most of my practice comes from families like yours. If someone in your circle is unsure about a
> policy they bought years ago, I'm happy to look at it free — just WhatsApp me their number, or
> forward this: {link to /contact}"

The website now supports this loop itself: service/area pages carry Forward-on-WhatsApp + Copy-link,
and booking/contact success states ask visitors to forward the booking/contact link to a spouse or
parent. Those forwards fire `share_whatsapp` in Vercel Analytics per page.

## F. Partner channels (one conversation each)

1. **Housing society / RWA (Shela, Applewoods, South Bopal towers):** offer the free 30-minute
   no-selling session (nominee + pension checklist) — template already in `BACKLINK-PLAN-2026-12.md` §5c.
   Leave-behind: the Family Policy Card printout (`/policy-card`).
2. **School PTA / coaching-class parents' meets:** "Planning school-to-college money before Class 10"
   child-education session; leave-behind: `/calculators` child-education calculator.
3. **Chartered accountants / tax consultants (SG Highway, Prahlad Nagar):** one short intro —
   "I handle the LIC side for families and proprietorship firms — keyman, partnership and HUF cover,
   and claim paperwork their clients' old agents have left behind. Happy to be a reference when a
   client asks." Leave-behind: `/services/corporate-insurance` link.
4. **Home-loan advisors / DSAs:** "When you close a home loan, my free cover check sizes term insurance
   to the outstanding loan so the EMI dies with the borrower, not the family." → `/protection-check`.
5. **Employer HR / GIDC Vatva unit owners:** employer-employee group cover briefing; link
   `/services/business-insurance-gidc-vatva`. WhatsApp-first, one-page summary, no obligation.

WhatsApp society/group etiquette: value first (one genuinely useful checklist), your identity and
number visible, link once. Never bulk-forward promotional messages — groups remove senders for that,
and it is the fastest way to lose the audience this practice was built on.

## G. Users you already have — the cheapest growth

1. **Orphan-policy allotment (ask the branch):** LIC portability lets eligible agents be allotted
   lapsed orphan policies (renewal income + revival arrears). Ask your development officer:
   "Am I eligible as an allottee agent, how many lapsed orphan policies does the branch hold, and
   what is the allotment process?" (Verify current criteria with the branch; see the product
   intelligence report §8.)
2. **Maturity moments:** sort your client list by maturity date, next 12 months. Two weeks before
   each maturity: "Your {plan} matures on {date}. Before it pays out, let's plan where that money
   should work next — most families turn it into monthly pension income. Shall we meet?"
3. **Annual review rhythm:** once a year per family, WhatsApp: "Here's your updated one-page policy
   summary — please check the nominee names. Anything changed this year (new child, home loan,
   retirement)?" Link: `/policy-card`. This is also the natural referral moment (§E).

## H. Weekly 10-minute scorecard

| Look at | Where | Healthy signal |
|---|---|---|
| `share_whatsapp`, `contact_whatsapp`, `consultation_form_submit`, `booking_completed` | Vercel → Analytics → Events (last 7 days) | Forwards and enquiries trending up; which page gets forwarded |
| Non-brand clicks + impressions | Search Console → Performance (filter out "jigisha") | Any non-brand click is progress vs the Oct baseline (2 in 8 weeks) |
| Calls / directions / website clicks | Google Business Profile → Performance | Website clicks should appear once §A1 is done |
| New reviews + replies sent | GBP | Steady trickle, every review answered within a week |
| Enquiries logged | `docs/lead-sheet-template.csv` | Every WhatsApp enquiry has a source line ("How I found you" arrives in the message) |

## Do not do

- Paid ads before GA4/Clarity (§A3) are live — unmeasured spend on a site with ~1 visitor/day is waste.
- Lead marketplaces (Policybazaar/InsuranceDekho-style agent programmes) as citations or lead sources.
- Paid link packages, review incentives, or referral gifts/discounts.
- A second phone number, virtual office, or fake second location per platform.
- More new pages until the core pages are indexed — authority first (links, citations, reviews, forwards).
