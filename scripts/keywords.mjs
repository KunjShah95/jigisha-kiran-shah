/**
 * Keyword generator: what people in India actually type, and whether a page
 * on this site already answers it.
 *
 *   npm run build && npm run keywords            # default seeds
 *   npm run keywords -- "lic jeevan labh"        # your own seeds
 *
 * Source is Google autocomplete, which is free and shows real phrasing but NOT
 * search volume. Each phrase is matched against titles and headings in dist/:
 *   covered  one page has every meaningful word in its title or headings
 *   partial  one page has at least 60% of them (consider a heading or FAQ there)
 *   gap      nothing close (read it before writing a page: many are noise)
 *
 * Writes docs/keywords-latest.csv.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const OUT = join(process.cwd(), 'docs', 'keywords-latest.csv');
const CONCURRENCY = 4;

const SEEDS = [
  'lic agent ahmedabad', 'lic advisor ahmedabad', 'insurance advisor ahmedabad', 'lic office ahmedabad',
  'term insurance ahmedabad', 'health insurance ahmedabad', 'lic term insurance', 'lic pension plan',
  'lic child plan', 'lic jeevan utsav', 'lic jeevan umang', 'lic jeevan labh', 'lic surrender value',
  'lic policy revival', 'lic policy loan', 'lic death claim', 'lic maturity claim', 'lic nominee change',
  'lic policy for nri', 'term insurance or endowment',
];
const MODIFIERS = ['', 'how', 'what is', 'which', 'can', 'vs', 'for', 'best', 'without', 'in gujarati', 'in hindi'];
const PREFIX = new Set(['how', 'what is', 'which', 'can', 'best']);
// Job seekers, agent-portal logins and other insurers' tools: not clients.
const NOISE = /\b(login|salary|commission|exam|recruitment|vacancy|job|jobs|become|app|download|share price|sbi|hdfc|tata|icici|groww|ditto|max life|policybazaar)\b/;
const STOP = new Set('a an and are be by can do does for from has have how i if in is it lic my of on or the to vs what when which who with your 2024 2025 2026'.split(' '));

const args = process.argv.slice(2);
const seeds = args.length ? args : SEEDS;
const queries = seeds.flatMap((s) => MODIFIERS.map((m) => (!m ? s : PREFIX.has(m) ? `${m} ${s}` : `${s} ${m}`)));

const words = (s) => s.toLowerCase().normalize('NFKC').match(/[\p{L}\p{M}\p{N}]+/gu) ?? [];
const stem = (w) => (/^[a-z]{4,}$/.test(w) ? w.replace(/ies$/, 'y').replace(/s$/, '') : w);
const decode = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&#x27;|&quot;/g, "'");

// Listing pages repeat every other page's title, so they would match anything.
const HUBS = new Set(['/', '/blog', '/guides', '/services', '/areas', '/sitemap', '/gallery']);
const pages = Object.keys(JSON.parse(readFileSync(join(DIST, 'page-revisions.json'), 'utf8'))).filter((path) => !HUBS.has(path)).map((path) => {
  const html = readFileSync(join(DIST, path.slice(1), 'index.html'), 'utf8');
  // Only the page's own content: header and footer headings are on every page.
  const main = html.split('<main id="main-content">')[1] ?? '';
  const heads = [html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? '',
    ...[...main.matchAll(/<(h[1-4]|summary)\b[^>]*>([\s\S]*?)<\/\1>/g)].map((m) => m[2])];
  return { path, bag: new Set(words(decode(heads.join(' '))).map(stem)) };
});

async function suggest(q) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=in&oe=utf-8&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json())[1];
}

const found = new Map(); // phrase -> number of queries that returned it
let failed = 0;
let next = 0;
await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
  while (next < queries.length) {
    const q = queries[next++];
    try {
      for (const p of await suggest(q)) found.set(p, (found.get(p) ?? 0) + 1);
    } catch {
      failed++;
    }
    await new Promise((r) => setTimeout(r, 150));
  }
}));

const rows = [];
for (const [phrase, seen] of found) {
  if (NOISE.test(phrase)) continue;
  const need = [...new Set(words(phrase).filter((w) => !STOP.has(w)).map(stem))];
  if (!need.length) continue;
  let best = { path: '', score: 0 };
  for (const p of pages) {
    const score = need.filter((w) => p.bag.has(w)).length / need.length;
    if (score > best.score) best = { path: p.path, score };
  }
  rows.push({ phrase, seen, status: best.score === 1 ? 'covered' : best.score >= 0.6 ? 'partial' : 'gap', ...best });
}
const order = { gap: 0, partial: 1, covered: 2 };
rows.sort((a, b) => order[a.status] - order[b.status] || b.seen - a.seen || a.phrase.localeCompare(b.phrase));

if (!rows.length) {
  console.error(`keywords: no suggestions returned (${failed}/${queries.length} requests failed)`);
  process.exit(1);
}
const cell = (v) => `"${String(v).replace(/"/g, '""')}"`;
writeFileSync(OUT, ['phrase,times_suggested,status,closest_page,match', ...rows.map((r) =>
  [cell(r.phrase), r.seen, r.status, cell(r.path), r.score.toFixed(2)].join(','))].join('\n') + '\n');
const n = (s) => rows.filter((r) => r.status === s).length;
console.log(`keywords: ${rows.length} phrases (${n('covered')} covered, ${n('partial')} partial, ${n('gap')} gap), ${failed}/${queries.length} requests failed -> docs/keywords-latest.csv`);
