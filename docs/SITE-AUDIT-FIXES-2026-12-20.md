# Site-audit fixes — 20 December 2026

Source: Ahrefs Site Audit snapshot pasted by the owner (20 Dec 2026). This
records what was fixed in code, what is intentional, and what only the owner
or the hosting platform can fix.

## Fixed in code

### Structured data validation errors (35 pages)

The `Service` node on every area page (14) and service page (21) carried
`author` and `dateModified`. Neither is a property of `Service` in schema.org
(`Service` is not a `CreativeWork`), so every one of those pages had invalid
structured data. Both properties now live on a separate `WebPage` node:

- `src/pages/AreaPage.tsx` and `src/pages/ServicePage.tsx`
- `WebPage` carries `author` (`#person`), `dateModified`, `about` (pointing at
  the `Service` `@id`) and `isPartOf` (`#website`).
- `scripts/check-seo.mjs` still enforces a visible author, a visible `<time>`
  and that sitemap `lastmod` agrees with `dateModified`.

`Article`/`BlogPosting` also used plain strings for `about` and `mentions`,
which expect `Thing` values. They are now objects:

- `about: { "@type": "Thing", name: targetQuery }`
- `mentions: [ Organization(LIC of India), City(Ahmedabad) ]`
- `src/pages/GuidePage.tsx`, `src/pages/BlogPostPage.tsx`

### Organization schema missing/incomplete (1)

`src/lib/seo.ts`: the single `#business` entity now lists `Organization`
explicitly alongside `LocalBusiness`, `ProfessionalService`, `FinancialService`
and `InsuranceAgency`. `LocalBusiness` is an `Organization` subtype, but
validators and AI engines look for the literal type. The entity already has
`name`, `url`, `logo`, `sameAs`, `contactPoint` and `address`.

### Article page missing Article schema (1)

`/press` renders an `<article>` but only had `Person` + `WebPage`. It now emits
an `Article` with `headline`, `description`, `image`, `datePublished`
(2026-12-15, first commit), `dateModified`, `author` and `publisher`
(`src/pages/PressPage.tsx`).

### Freshness signals (7 pages)

`src/lib/pageDates.ts`: `/about`, `/contact`, `/gu`, `/hi` and `/press` were
content-changed with stale dates; all are now 2026-12-20. `AREA_UPDATED` moved
to 2026-12-20 for the office-address H1 work.

### Gujarati guide route

The new Gujarati guide at `/gu/guides/<slug>` is in the sitemap, but
`llms.txt` / `llms-full.txt` were generated from English guides only, so the
build's own SEO gate failed. `src/lib/llms.ts` now enumerates `ALL_GUIDES` with
a `/gu` prefix for Gujarati entries.

## Intentional or not code-fixable

| Audit row | Verdict |
|---|---|
| 3XX redirect (4), HTTP→HTTPS (2), redirect chain (1) | Platform-level. The rules are in `vercel.json`; the apex→www chain is shortened only in Vercel → Domains (see `GROWTH-PLAYBOOK.md` §1b). |
| Sitemap in the wrong format (1) | `feed.xml` is deliberately declared as a second sitemap in `robots.txt`. Google accepts RSS feeds as sitemaps and re-reads them more often; Ahrefs flags the non-XML format. Keep. |
| Changed pages not submitted to IndexNow (69) | Run `npm run indexnow` **after** the production deploy is live (it reads the live sitemap). No deploy workflow exists yet. |
| Title tag changed (29), meta description (9), word count (3), H1 (1) | Expected after the December content edits. They clear on the next crawl; not defects. |
| Pages dropped from Top 10 | Needs the query/page list from Ahrefs to act on. Rank volatility is not a code defect. |

## Validation

`npm run build` → `prerender: 79 routes …` and
`SEO check passed — 79 URLs, 0 warning(s)`.

Checked in the built HTML: homepage `Organization` type, `Service` free of
`author`/`dateModified`, area/service `WebPage` nodes present, `/press`
`Article`, guide `about` as `Thing`, and the Gujarati guide's self-canonical.
