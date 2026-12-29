/**
 * Single source of truth for per-page freshness dates.
 *
 * One date per route feeds three surfaces that must never disagree:
 *   1. sitemap.xml <lastmod>            (scripts/prerender.mjs, via ROUTES)
 *   2. JSON-LD `dateModified`           (useSEO WebPage block / page schema)
 *   3. the visible "Updated <time>" line on advice pages
 *
 * Dates are when the page's CONTENT last changed — update the entry here
 * when you edit that page's content, never stamp the build/deploy date:
 * a lastmod that moves on every deploy teaches crawlers to ignore it
 * (Google has said exactly this), and Ahrefs' AI "Freshness signals"
 * score checks that 1–3 above agree.
 */
import { GALLERY } from '../data/gallery';
import { SITE_URL } from './seo';

// Applies only where the hours are part of the page content or its callback form.
const HOURS_UPDATED = '2026-12-28';

/** Static (hub) routes, in sitemap order, with content-change dates. */
export const STATIC_ROUTES: Array<{ path: string; updated: string; priority: number }> = [
  { path: '/', updated: '2026-12-29', priority: 1.0 },
  { path: '/gu', updated: HOURS_UPDATED, priority: 0.9 },
  { path: '/hi', updated: HOURS_UPDATED, priority: 0.9 },
  { path: '/services', updated: '2026-12-29', priority: 0.9 },
  { path: '/contact', updated: HOURS_UPDATED, priority: 0.9 },
  { path: '/book', updated: HOURS_UPDATED, priority: 0.9 },
  { path: '/protection-check', updated: HOURS_UPDATED, priority: 0.9 },
  { path: '/about', updated: '2026-12-29', priority: 0.8 },
  { path: '/reviews', updated: '2026-12-24', priority: 0.7 },
  { path: '/areas', updated: '2026-12-20', priority: 0.8 },
  { path: '/guides', updated: '2026-12-28', priority: 0.8 },
  { path: '/resources', updated: '2026-12-23', priority: 0.7 },
  { path: '/calculators', updated: '2026-12-29', priority: 0.7 },
  { path: '/policy-card', updated: '2026-11-10', priority: 0.8 },
  { path: '/blog', updated: '2026-12-23', priority: 0.7 },
  { path: '/glossary', updated: '2026-12-23', priority: 0.7 },
  ...GALLERY.map(({ id }) => ({ path: '/gallery/' + id, updated: '2026-12-29', priority: 0.4 })),
  { path: '/gallery', updated: '2026-12-29', priority: 0.5 },
  { path: '/sitemap', updated: '2026-12-29', priority: 0.6 },
  { path: '/press', updated: '2026-12-29', priority: 0.6 },
  { path: '/privacy', updated: '2026-12-24', priority: 0.3 },
];

/** path → content-change date, for useSEO's automatic WebPage stamp. */
export const PAGE_UPDATED: Record<string, string> = Object.fromEntries(
  STATIC_ROUTES.map((r) => [r.path, r.updated]),
);

export const AREA_UPDATED = HOURS_UPDATED;

/**
 * Every service renders the callback form. Its hours, page edits and the
 * policy review are independent. ISO calendar dates sort chronologically.
 */
export function serviceUpdated(service: { updated?: string; edited?: string }): string {
  return [HOURS_UPDATED, service.updated ?? '', service.edited ?? ''].sort().pop()!;
}

/** `{ path, updated }` → canonical URL, for WebPage schema ids. */
export const pageUrl = (path: string) => `${SITE_URL}${path}`;

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/**
 * '2026-12-15' → '15 December 2026'. Built from the ISO parts only, so the
 * prerendered HTML and the hydrated client render identical text in every
 * timezone (Date parsing + toLocaleDateString can shift a day).
 */
export function formatPageDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
