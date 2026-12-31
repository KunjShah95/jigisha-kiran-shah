/**
 * Post-build SEO integrity check.
 *
 * Every failure here is a bug that was live at some point:
 *   - literal `\u2605` rendered on all 12 area pages
 *   - /gallery linked in the footer but 404ing and missing from the sitemap
 *   - llms.txt listing 6 of 12 area pages
 *   - malformed JSON-LD taking a page out of rich results
 *
 * Runs at the end of `npm run build`, after prerender. Exits non-zero so a
 * broken deploy never reaches production.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const DIST = join(process.cwd(), 'dist');
const SITE = 'https://www.jigishakiranshah.in';

const failures = [];
const warnings = [];
const fail = (m) => failures.push(m);
const warn = (m) => warnings.push(m);

const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
if (!sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">') || !sitemap.trimEnd().endsWith('</urlset>')) {
  fail('sitemap.xml must be an XML sitemap URL set');
}
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (locs.length === 0) fail('sitemap.xml has no <loc> entries');
const lastmodByPath = new Map(
  [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => {
    const loc = block.match(/<loc>([^<]+)<\/loc>/)?.[1];
    const lm = block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
    const p = loc ? new URL(loc).pathname.replace(/\/$/, '') || '/' : null;
    return [p, lm];
  }),
);

const fileFor = (pathname) =>
  pathname === '/' ? join(DIST, 'index.html') : join(DIST, pathname.slice(1), 'index.html');

const seenPaths = new Set();
// Every sitemap path up front, so cross-page link checks below do not depend
// on loop order.
const allSitemapPaths = new Set(
  locs.map((l) => {
    const { pathname } = new URL(l);
    return pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  }),
);
const seenTitles = new Map();
const seenCanonicals = new Map();

for (const loc of locs) {
  const { pathname } = new URL(loc);
  const clean = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  if (loc !== SITE + clean) fail(`sitemap: noncanonical URL ${loc}`);
  if (seenPaths.has(clean)) fail(`sitemap: duplicate URL ${clean}`);
  seenPaths.add(clean);

  const file = fileFor(clean);
  if (!existsSync(file)) {
    fail(`sitemap lists ${clean} but ${file} was not prerendered`);
    continue;
  }
  const html = readFileSync(file, 'utf8');

  const title = html.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
  if (!title) fail(`${clean}: missing <title>`);
  else {
    if (seenTitles.has(title)) fail(`${clean}: title duplicates ${seenTitles.get(title)}`);
    seenTitles.set(title, clean);
    if (title.length > 70) warn(`${clean}: title is ${title.length} chars (will truncate): ${title}`);
    if (title.length < 15) warn(`${clean}: title is very short: ${title}`);
  }

  const desc = html.match(/<meta\s+name="description"\s+content="([^"]*)"/)?.[1];
  if (!desc) fail(`${clean}: missing meta description`);
  else if (desc.length < 100 || desc.length > 175) {
    warn(`${clean}: description is ${desc.length} chars (aim 100–160)`);
  }

  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== `${SITE}${clean === '/' ? '/' : clean}`) {
    fail(`${clean}: canonical is ${canonical || 'missing'}, expected ${SITE}${clean}`);
  }
  if (canonical) {
    if (seenCanonicals.has(canonical)) fail(`${clean}: canonical duplicates ${seenCanonicals.get(canonical)}`);
    seenCanonicals.set(canonical, clean);
  }

  const h1s = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (h1s !== 1) fail(`${clean}: ${h1s} <h1> tags (expected exactly 1)`);

  // Broken text encoding: a NUL byte or U+FFFD means a character was split
  // or mis-decoded (this shipped on /gu until 9 Nov 2026).
  if (html.includes('\u0000')) fail(`${clean}: NUL byte in rendered HTML (encoding damage)`);
  if (html.includes('\uFFFD')) fail(`${clean}: replacement character in rendered HTML (encoding damage)`);

  // Escape sequences belong in code, never in rendered text.
  const escapes = html.match(/\\u[0-9a-fA-F]{4}/g);
  if (escapes) fail(`${clean}: literal escape ${escapes[0]} in rendered HTML`);

  for (const [, raw] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(raw);
    } catch (e) {
      fail(`${clean}: invalid JSON-LD (${e.message})`);
    }
  }

  // A share card that 404s shows an empty preview on WhatsApp and LinkedIn.
  const ogImage = html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/)?.[1];
  if (!ogImage) fail(`${clean}: missing og:image`);
  else if (ogImage.startsWith(SITE) && !existsSync(join(DIST, decodeURIComponent(new URL(ogImage).pathname)))) {
    fail(`${clean}: og:image ${ogImage} does not exist (for blog posts run: node scripts/og-cards.mjs)`);
  }

  if (html.includes('name="robots" content="noindex')) fail(`${clean}: sitemap URL is marked noindex`);

  // Authorship (E-E-A-T, and how AI engines attribute advice): every guide and
  // story names its author and points at the page that describes her.
  if (/^\/(guides|blog)\/[^/]+$/.test(clean)) {
    const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
      .map((m) => { try { return JSON.parse(m[1]); } catch { return {}; } });
    const article = blocks.find((b) => b['@type'] === 'Article' || b['@type'] === 'BlogPosting');
    if (!article) fail(`${clean}: no Article/BlogPosting schema`);
    else if (article.author?.url !== `${SITE}/about`) fail(`${clean}: author.url should be ${SITE}/about`);
    if (!/rel="author"/.test(html)) fail(`${clean}: byline does not link to the author page`);
  }
  if (clean === '/about' && !html.includes('"@type":"ProfilePage"')) fail('/about: missing ProfilePage schema');

  // Every indexable page carries structured data — it is how answer engines
  // attribute facts to the business and the person behind it.
  if (!/<script type="application\/ld\+json"/.test(html)) fail(`${clean}: no JSON-LD structured data`);

  // Internal links must use clean canonical URLs. Query variants
  // (/contact?objective=…, /protection-check?lang=gu) canonicalize to the
  // clean page and read as non-indexable duplicates in audits; pass such
  // state through the router instead of the URL.
  const queryLinks = [...html.matchAll(/href="(\/[^"#]*\?[^"]*)"/g)].map((m) => m[1]);
  if (queryLinks.length) fail(`${clean}: internal query-variant links (${queryLinks.slice(0, 3).join(', ')})`);

  // Every internal page link on every page must resolve to a sitemap URL.
  // (The homepage-only link check below missed broken links on area pages.)
  for (const [, href] of html.matchAll(/href="(\/[^"#?]*)/g)) {
    if (/\.[a-z0-9]{2,5}$/i.test(href)) continue; // files: feed.xml, llms.txt, .vcf, assets
    const target = href === '/' ? '/' : href.replace(/\/$/, '');
    if (href !== target) fail(`${clean}: link to redirecting URL ${href}`);
    if (!allSitemapPaths.has(target)) fail(`${clean}: internal link to non-sitemap ${href}`);
  }

  // Advice pages name their author in schema and in a visible byline, so the
  // guidance is attributable — and citable — not anonymous marketing copy.
  if (/^\/(services|areas)\/[^/]+$/.test(clean)) {
    if (!html.includes(`"author":{"@id":"${SITE}/#person"}`)) fail(`${clean}: missing schema author (#person)`);
    if (!/rel="author"/.test(html)) fail(`${clean}: missing visible author byline`);
  }
  // Freshness: sitemap lastmod, JSON-LD dateModified and (on advice pages)
  // the visible <time> date must all exist and agree — audits flag pages
  // where they drift or are missing (Ahrefs AI, 16 Dec 2026). All three
  // read from lib/pageDates, so this holds them to that single source.
  const lastmod = lastmodByPath.get(clean);
  if (!lastmod) fail(`${clean}: sitemap entry has no <lastmod>`);
  // A list page can also have nested article dates. Only the page's own
  // top-level date counts, even if a child happens to have the same date.
  const schemaModified = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([, raw]) => { try { return JSON.parse(raw)?.dateModified; } catch { return undefined; } })
    .find(Boolean);
  if (!schemaModified) fail(`${clean}: no dateModified in JSON-LD`);
  else if (lastmod && schemaModified.slice(0, 10) !== lastmod.slice(0, 10)) {
    fail(`${clean}: schema dateModified ${schemaModified} disagrees with sitemap lastmod ${lastmod}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(lastmod) || !Number.isFinite(Date.parse(lastmod)) ||
      new Date(lastmod).toISOString().slice(0, 10) !== lastmod) fail(`${clean}: invalid lastmod ${lastmod}`);
  const times = [...html.matchAll(/<time\b[^>]*\bdatetime="([^"]+)"/gi)];
  if (!times.some(([, value]) => value === lastmod)) fail(`${clean}: visible date does not match lastmod ${lastmod}`);
  if (!html.includes(`<meta property="og:updated_time" content="${lastmod}"`)) fail(`${clean}: og:updated_time disagrees with lastmod`);
  const metaModified = html.match(/<meta property="article:modified_time" content="([^"]+)"/)?.[1];
  if (!metaModified) fail(`${clean}: no article:modified_time meta`);
  else if (lastmod && metaModified.slice(0, 10) !== lastmod.slice(0, 10)) {
    fail(`${clean}: article:modified_time ${metaModified} disagrees with sitemap lastmod ${lastmod}`);
  }
}

// llms.txt must describe the whole site, not a subset. Service pages are
// included now: a new service page that never reaches llms.txt is invisible to
// the answer engines that read this file as the site's map.
const llmsPath = join(DIST, 'llms.txt');
const llmsFullPath = join(DIST, 'llms-full.txt');
if (!existsSync(llmsPath)) fail('llms.txt was not generated');
else {
  const llms = readFileSync(llmsPath, 'utf8');
  const expected = [...seenPaths].filter((p) => /\/(areas|guides|blog|services)\/[^/]+$/.test(p));
  for (const p of expected) {
    if (!llms.includes(`${SITE}${p}`)) fail(`llms.txt does not list ${p}`);
  }
  // The summary file is the map AI engines read first — hold it to the same
  // completeness bar as llms-full.txt: every sitemap URL, no exceptions.
  for (const p of seenPaths) {
    if (!llms.includes(`${SITE}${p === '/' ? '/' : p}`)) fail(`llms.txt does not list ${p}`);
  }
  if (/\\uFFFD/.test(llms) || llms.includes('\uFFFD')) fail('llms.txt contains a replacement character (encoding damage)');
  if (/\\u[0-9a-fA-F]{4}/.test(llms)) fail('llms.txt contains a literal escape sequence');
  if (!existsSync(llmsFullPath)) fail('llms-full.txt was not generated');
}

// llms-full.txt claims to be the complete reference. Hold it to that: every URL
// in the sitemap must appear in it.
if (existsSync(llmsFullPath)) {
  const full = readFileSync(llmsFullPath, 'utf8');
  for (const p of seenPaths) {
    if (!full.includes(`${SITE}${p}`)) fail(`llms-full.txt does not list ${p}`);
  }
  if (full.includes('\uFFFD')) fail('llms-full.txt contains a replacement character (encoding damage)');
}

// The RSS feed doubles as a sitemap. Every guide and story must be in it,
// and every item must point at a URL that is in sitemap.xml.
const feedPath = join(DIST, 'feed.xml');
if (!existsSync(feedPath)) fail('feed.xml was not generated');
else {
  const feed = readFileSync(feedPath, 'utf8');
  const links = [...feed.matchAll(/<link>([^<]+)<\/link>/g)].map((m) => m[1]).slice(1);
  const articles = [...seenPaths].filter((p) => /^\/(guides|blog)\/[^/]+$/.test(p));
  for (const p of articles) if (!links.includes(`${SITE}${p}`)) fail(`feed.xml does not list ${p}`);
  for (const l of links) if (!seenPaths.has(new URL(l).pathname)) fail(`feed.xml links to ${l}, not in sitemap`);
}

// AI crawlers must be explicitly allowed. A later `User-agent: *` Disallow
// would otherwise cut the site out of citations without anyone noticing.
const robotsPath = join(DIST, 'robots.txt');
if (!existsSync(robotsPath)) fail('robots.txt was not copied into dist/');
else {
  const robots = readFileSync(robotsPath, 'utf8');
  /** Split robots.txt into { agents, rules } groups. */
  const groups = [];
  let current = null;
  for (const rawLine of robots.split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) { current = null; continue; }
    const m = line.match(/^([A-Za-z-]+):\s*(.*)$/);
    if (!m) continue;
    const key = m[1].toLowerCase();
    const value = m[2].trim();
    if (key === 'user-agent') {
      if (!current || current.rules.length) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value);
    } else if (current) {
      current.rules.push({ key, value });
    }
  }

  const REQUIRED_BOTS = [
    'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
    'ClaudeBot', 'Claude-SearchBot',
    'PerplexityBot',
    'Googlebot', 'Google-Extended',
    'Bingbot', 'Applebot', 'Applebot-Extended', 'CCBot',
  ];
  const has = (g, k, v) => g.rules.some((r) => r.key === k && r.value === v);
  for (const bot of REQUIRED_BOTS) {
    const group = groups.find((g) => g.agents.some((a) => a.toLowerCase() === bot.toLowerCase()));
    if (!group) fail(`robots.txt has no explicit group for ${bot}`);
    else if (has(group, 'disallow', '/')) fail(`robots.txt blocks ${bot} with "Disallow: /"`);
    else if (!has(group, 'allow', '/')) fail(`robots.txt group for ${bot} is missing "Allow: /"`);
  }
  for (const g of groups) {
    if (!has(g, 'content-signal', 'search=yes, ai-input=yes, ai-train=yes')) {
      fail(`robots.txt group for ${g.agents.join(', ')} is missing its Content-Signal`);
    }
  }
  const advertised = [...robots.matchAll(/^Sitemap:[ \t]*(\S+)/gim)].map(([, url]) => url);
  if (advertised.length !== 1 || advertised[0] !== SITE + '/sitemap.xml') {
    fail('robots.txt must advertise only the canonical XML sitemap');
  }
}

// The homepage Link header (RFC 8288) points agents at these files. A target
// that is not in dist/ would advertise a 404.
const vercel = JSON.parse(readFileSync(join(process.cwd(), 'vercel.json'), 'utf8'));
const linkHeader = vercel.headers.find((h) => h.source === '/')?.headers.find((h) => h.key === 'Link')?.value ?? '';
const linkTargets = [...linkHeader.matchAll(/<([^>]+)>/g)].map((m) => m[1]);
if (!linkTargets.includes('/llms.txt')) fail('homepage Link header does not advertise /llms.txt');
for (const t of linkTargets) if (!existsSync(join(DIST, t))) fail(`homepage Link header points to missing ${t}`);

// Every service page must be discoverable from the one business entity:
// the homepage OfferCatalog is what search engines and LLMs read as the menu.
const home = readFileSync(join(DIST, 'index.html'), 'utf8');
for (const p of seenPaths) {
  if (!p.startsWith('/services/')) continue;
  if (!home.includes(`${SITE}${p}"`)) fail(`OfferCatalog on the homepage does not list ${p}`);
}

// Ahrefs Web Analytics must survive the prerender template on every page.
// Its dashboard verifies by fetching the live HTML for this exact tag, so a
// silent drop here reads as "not installed" over there.
if (!home.includes('<script src="https://analytics.ahrefs.com/analytics.js" data-key="TaiRd3lxEdAMi29NKyjGig" async></script>')) {
  fail('Ahrefs Web Analytics snippet missing from homepage <head>');
}

// A link to a route that does not exist is a 404 for a user and a dead end for a crawler.
const internal = new Set(
  [...home.matchAll(/href="(\/[^"#?]*)/g)].map((m) => (m[1] === '/' ? '/' : m[1].replace(/\/$/, ''))),
);
for (const link of internal) {
  if (link.startsWith('/assets') || link.startsWith('/api')) continue;
  // Files (llms.txt, og-image.jpg, .vcf, svg icons) are not routes.
  if (/\.[a-z0-9]{2,5}$/i.test(link)) continue;
  if (!seenPaths.has(link)) fail(`homepage links to ${link}, which is not in the sitemap`);
}

for (const w of warnings.slice(0, 15)) console.warn(`  warn  ${w}`);
if (warnings.length > 15) console.warn(`  … and ${warnings.length - 15} more warning(s)`);
if (failures.length) {
  console.error(`\nSEO check FAILED — ${failures.length} problem(s):`);
  for (const f of failures) console.error(`  fail  ${f}`);
  process.exitCode = 1;
} else {
  console.log(`SEO check passed — ${seenPaths.size} URLs, ${warnings.length} warning(s).`);
}
