# Search Console: impressions without clicks — 20 December 2026

**Snapshot (owner, 3-month view to 18 Dec 2026):** 212 queries, very low click
volume. Only the branded query converts: `jigisha kiran shah` 9 clicks / 45
impressions. The zero-click queries with real impressions were:

| Query | Impr. | Clicks | Page that owns it |
|---|---:|---:|---|
| `lic office bopal` | 94 | 0 | `/areas/bopal` + offices guide |
| `health insurance in ahmedabad` | 86 | 0 | `/services/health-insurance` |
| `lic office chandkheda` | 70 | 0 | `/areas/chandkheda` + offices guide |
| `jeevan umang vs jeevan utsav` | 68 | 0 | `/guides/jeevan-utsav-vs-jeevan-umang` |
| `life insurance` | 65 | 0 | `/services/life-insurance` |
| `lic office gota` | 50 | 0 | `/areas/gota` + offices guide |

## Diagnosis

These are **not** missing pages. Each query already has a page whose title
contains the phrasing. Two defects were visible in the built HTML:

1. **Title/H1 mismatch on area pages.** The title promised "LIC Office in
   Bopal / Chandkheda / Gota" while the H1 said "LIC Advisor in …". A searcher
   looking for a branch sees "advisor" and does not click.
2. **The branch answer was buried in an FAQ**, and the Gota page said nothing
   about LIC's Gota office at all.

`life insurance` (national, no location) and the generic plan-name queries are
rank-limited, not copy-limited; `KEYWORD-MAP.md` §7 already says not to chase them.

## Changed in code

- `src/data/areas.ts`: optional `h1` on an area. Bopal, Chandkheda and Gota now
  lead with the office query and put the branch address in the first paragraph.
  Verified addresses (third-party branch directories, 20 Dec 2026, confirm on
  licindia.in/branch): Bopal SO **83ZT001** (Amrapali Complex, SP Ring Road),
  Chandkheda **85G** (Madhusudan Building, New CG Road), Gota SO **83TT002**
  (Saral Residency, Satyam Vista Road).
- `src/pages/AreaPage.tsx`: renders `area.h1` when present.
- `src/data/guides.ts`: `/guides/lic-offices-in-ahmedabad` now covers Gota,
  and its title/H1/FAQ match the office queries.
- `src/lib/pageDates.ts`: `AREA_UPDATED` → 2026-12-20.

## Validation

`npm run build` passes: 79 URLs, `SEO check passed — 79 URLs, 0 warning(s)`.

## What this cannot fix

Ranking position is not in the HTML. If these queries stay at 0 clicks after
recrawl, the next levers are off-site (Google Business Profile corrections,
citations, reviews) and more internal links, not more title edits.
