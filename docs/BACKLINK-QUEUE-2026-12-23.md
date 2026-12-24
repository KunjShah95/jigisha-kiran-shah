# Backlink queue: 23 December 2026

Start here. This replaces the submission order in the three earlier backlink
docs; their templates and NAP block still apply. Status lives in
`CITATIONS-TRACKING.csv`.

## Baseline

Ahrefs Domain Rating (DR), 23 Dec 2026:

| Site | DR | Referring domains (SE Ranking) |
|---|---:|---|
| jigishakiranshah.in | 0 | 0 |
| ambikaassociates.co.in | 0.2 | 1 editorial link (Finance Outlook India); the rest of the 15 sampled look like spam |
| pratiklic.com | 0 | all 15 sampled look like link-seller spam |
| shashwatinvestment.com | 0 | not checked |

Nobody in this local set has real authority. DR is Ahrefs' own estimate, not a
Google ranking factor: use it to choose between targets, not as the goal.
Do not copy the spam links. Directory links are often nofollow, so they mainly
help Google match the business to one name, address and phone.

## Fixed today

- IndexNow had not run on any production deploy after 16 Dec: Vercel renamed
  the environment and the workflow matched the old name exactly. Fixed in
  `.github/workflows/indexnow.yml`; takes effect once merged to `main`.
  91 live URLs were submitted by hand and accepted (HTTP 200).
- `/press` now has a downloadable photo, two bios and paste-ready link HTML.
- The tracker CSV had broken rows (magicpin was swallowed by another row).
  Repaired, with a `domain_rating` column.

## Do these, in order

Each needs Jigisha's login, OTP or licence number.

1. **Google Business Profile**: correct the hours (`GBP-FIX-PACKET-2026-12-15.md`).
2. **AdvisorKhoj** (DR 66, new): https://www.advisorkhoj.com/advisor/register/step1
   Free basic profile. Have the IRDA licence number ready.
3. **LinkedIn and YouTube**: add the website link to both profiles.
4. **Old Maninagar address**: Justdial (claim by OTP), then IDBF and LocalEye.
   LocalEye email is below.
5. **Bing Places** (import from Google) and **Apple Business Connect**.
6. **IndiaMART, TradeIndia, Brownbook, Sulekha, magicpin, Hotfrog, AskLaila, Grotal**.
7. **Guest articles**: send the two pitches below.

Skip agents.thelicindia.com (DR 0, unofficial LIC lookalike).

## Messages

### LocalEye: contact@localeye.in

> Subject: Address correction for Jigisha Kiran Shah
>
> Hello,
> Your listing for Jigisha Kiran Shah, life insurance advisor, shows an old
> address in Maninagar (Kalgi Apartments, Daxini Society). Please change it to:
>
> JIGISHA KIRAN SHAH Life Insurance Advisor
> Orchid Legacy, D3-1303, Applewoods Township, Shela, Ahmedabad, Gujarat 380057
> +91 98240 25435
> https://www.jigishakiranshah.in
> Mon-Sat 9:00 AM-6:00 PM
>
> Thank you,
> Jigisha Kiran Shah

### Fincover: Marketing@fincover.com

> Subject: Guest Post Submission – Nominee mistakes that delay life insurance claims
>
> Hello,
> I am an LIC advisor in Ahmedabad, practising since 2004, and have supported
> more than 1,000 claims. I would like to write an original article for
> Fincover on the nominee and paperwork mistakes that delay life insurance
> claims, and how a family can check for them in one evening.
>
> It would cover outdated nominees, minor nominees without an appointee, name
> mismatches with KYC documents, and missing policy bonds, with IRDAI and LIC
> sources. If you prefer, I can write on reviving, surrendering or making a
> lapsed policy paid-up instead.
>
> Bio and photo: https://www.jigishakiranshah.in/press
>
> Thank you,
> Jigisha Kiran Shah

Fincover refuses AI-written articles. Jigisha should write this one from her
own cases, without client names. Do not reuse text from this website.

### NiftyTrader: contact form on their site

> Hello, I am an LIC advisor in Ahmedabad, practising since 2004. I would like
> to offer an original personal finance article. Two topics: (1) turning a
> retirement corpus into monthly income: annuity choices compared; (2) how much
> life cover a home-loan borrower needs. Which suits your readers, and could you
> send your guidelines? Bio: https://www.jigishakiranshah.in/press
> Jigisha Kiran Shah

### Finance Outlook India or BITV: ask about cost first

> Hello, I am Jigisha Kiran Shah, an LIC advisor in Ahmedabad since 2004 and
> MDRT qualifier in 2023 and 2024. I saw your features on advisors from our
> city. How do you select people, and is there any fee? My details are at
> https://www.jigishakiranshah.in/press

If there is a fee, decline, or treat it as advertising and ask for a
`rel="sponsored"` link. Paid links that pass ranking credit break Google's
spam policy.

## Check monthly

Free: Ahrefs DR for the domain, and Search Console > Links. Record each live
listing's URL in the tracker the day it appears.
