/**
 * Post-build prerenderer for SEO / GEO / AEO.
 *
 * The site is a React SPA. Google runs JavaScript, but most AI answer
 * engines (GPTBot, ClaudeBot, PerplexityBot, CCBot) do not — they read the
 * raw HTML. This script server-renders every route with the SSR bundle
 * (dist-ssr/entry-server.js) so each URL ships its full content, its own
 * title/description/canonical, and its own JSON-LD. The client then
 * hydrates the same markup (see src/main.tsx).
 *
 * Route list and meta come from the app itself (entry-server ROUTES +
 * each page's useSEO call) — nothing is duplicated here.
 *
 * Also writes dist/404.html (served with a real 404 status by Vercel)
 * and dist/sitemap.xml.
 *
 * Run: wired into `npm run build` after the client and SSR builds.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const DIST = join(ROOT, 'dist');
const SITE = 'https://www.jigishakiranshah.in';

const { render, ROUTES, buildLlmsTxt, buildLlmsFullTxt, POSTS, GUIDES } = await import(
  pathToFileURL(join(ROOT, 'dist-ssr', 'entry-server.js')).href
);

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
// JSON inside <script> must not be able to close the tag.
const safeJson = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

// Pristine client shell. The static homepage JSON-LD is stripped: every
// page (home included) now injects its own blocks from useSEO.
const shell = readFileSync(join(DIST, 'index.html'), 'utf8');
// A second pass must start from the Vite shell, not the previous homepage.
const shellPath = join(ROOT, 'dist-ssr', 'client-shell.html');
if (shell.includes('<div id="root"></div>')) writeFileSync(shellPath, shell);
const template = readFileSync(shellPath, 'utf8').replace(
  /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g,
  '',
);

const setTag = (html, re, tag) => {
  if (!re.test(html)) throw new Error(`prerender: template is missing ${re}`);
  return html.replace(re, tag);
};

function buildPage(body, head) {
  let html = template;
  html = setTag(html, /<html[^>]*>/, `<html lang="${esc(head.htmlLang)}">`);
  html = setTag(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(head.title)}</title>`);
  html = setTag(html, /<meta\s+name="description"[\s\S]*?>/, `<meta name="description" content="${esc(head.description)}" />`);
  html = setTag(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${head.canonical}" />`);
  html = setTag(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(head.ogTitle)}" />`);
  html = setTag(html, /<meta property="og:description"[\s\S]*?>/, `<meta property="og:description" content="${esc(head.ogDescription)}" />`);
  html = setTag(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${head.canonical}" />`);
  html = setTag(html, /<meta property="og:locale"[^>]*>/, `<meta property="og:locale" content="${head.htmlLang.replace('-', '_')}" />`);
  html = setTag(html, /<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(head.ogTitle)}" />`);
  html = setTag(html, /<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(head.ogDescription)}" />`);
  // Per-page share card (services have their own 1200×630 images); every page
  // rendered so far ships the same generic og-image.jpg otherwise.
  html = setTag(html, /<meta property="og:image"[^>]*>/, `<meta property="og:image" content="${esc(head.ogImage)}" />`);
  html = setTag(html, /<meta name="twitter:image"[^>]*>/, `<meta name="twitter:image" content="${esc(head.ogImage)}" />`);
  if (head.keywords) {
    html = setTag(html, /<meta\s+name="keywords"[\s\S]*?>/, `<meta name="keywords" content="${esc(head.keywords)}" />`);
  }
  if (head.noindex) {
    html = setTag(html, /<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex, nofollow" />');
  }
  const alternates = head.alternateLanguages.map(({ hreflang, href }) => `  <link rel="alternate" hreflang="${esc(hreflang)}" href="${esc(href)}" />`).join('\n');
  const ld = head.jsonLd
    .map((b) => `  <script type="application/ld+json" data-page-jsonld="true">${safeJson(b)}</script>`)
    .join('\n');
  // Freshness meta, same date as sitemap lastmod and JSON-LD dateModified.
  const modified = head.updated
    ? `  <meta property="article:modified_time" content="${esc(head.updated)}" />\n  <meta property="og:updated_time" content="${esc(head.updated)}" />\n`
    : '';
  html = html.replace('</head>', `${modified}${alternates}\n${ld}\n</head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  return html;
}

// Compare published page content across deployments, ignoring CSS, hashed
// bundles and site-wide navigation. Only public paths and hashes are emitted.
const revisions = {};
let count = 0;
for (const r of ROUTES) {
  const { html: body, head } = await render(r.path);
  if (!head) throw new Error(`prerender: ${r.path} rendered without calling useSEO`);
  if (head.noindex) throw new Error(`prerender: ${r.path} rendered as noindex (missing data?)`);
  if (!/<h1[\s>]/.test(body)) throw new Error(`prerender: ${r.path} has no <h1>`);
  const main = body.split('<main id="main-content">')[1]?.split('</main>').slice(0, -1).join('</main>');
  if (!main) throw new Error(`prerender: ${r.path} has no main content`);
  const text = main.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const references = [...main.matchAll(/\s(?:href|alt|src)="[^"]+"/g)].map(m => m[0]);
  revisions[r.path] = {
    updated: r.updated,
    hash: createHash('sha256').update(JSON.stringify([head.title, head.description, text, references])).digest('hex'),
  };
  const outDir = join(DIST, r.path.slice(1));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), buildPage(body, head));
  count++;
}
writeFileSync(join(DIST, 'page-revisions.json'), JSON.stringify(revisions));

// Real 404 page — Vercel serves dist/404.html with status 404 for unknown URLs.
{
  const { html: body, head } = await render('/__not-found__');
  writeFileSync(join(DIST, '404.html'), buildPage(body, head));
}

// Sitemap generated from the same route list, so it can never drift.
const today = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map(
  (r) =>
    // lastmod only when the content has a real date. Stamping every URL with
    // the build date on each deploy teaches Google to ignore lastmod entirely.
    `  <url>\n    <loc>${SITE}${r.path === '/' ? '/' : r.path}</loc>\n${r.updated ? `    <lastmod>${r.updated.slice(0, 10)}</lastmod>\n` : ''}    <priority>${r.priority.toFixed(1)}</priority>\n  </url>`,
).join('\n');
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

// RSS feed of guides and stories. Google accepts an RSS feed as a sitemap and
// re-reads it more often than sitemap.xml, so new and updated articles get
// noticed sooner. Feed tools (LinkedIn/WhatsApp auto-posters, readers) use
// the same file — distribution and crawling from one source.
{
  const rfc822 = (iso) => new Date(`${iso.slice(0, 10)}T09:00:00+05:30`).toUTCString();
  const items = [
    ...GUIDES.map((g) => ({ path: `/guides/${g.slug}`, title: g.seoTitle, desc: g.metaDescription, date: g.date, updated: g.updated })),
    ...POSTS.map((p) => ({ path: `/blog/${p.slug}`, title: p.seoTitle, desc: p.metaDescription, date: p.date, updated: p.updated })),
  ].sort((a, b) => (b.updated || b.date).localeCompare(a.updated || a.date));
  const xml = items
    .map(
      (i) =>
        `    <item>\n      <title>${esc(i.title)}</title>\n      <link>${SITE}${i.path}</link>\n      <guid isPermaLink="true">${SITE}${i.path}</guid>\n      <description>${esc(i.desc)}</description>\n      <pubDate>${rfc822(i.updated || i.date)}</pubDate>\n      <dc:creator>Jigisha Kiran Shah</dc:creator>\n    </item>`,
    )
    .join('\n');
  writeFileSync(
    join(DIST, 'feed.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">\n  <channel>\n    <title>Jigisha Kiran Shah — LIC guides and client stories</title>\n    <link>${SITE}/</link>\n    <atom:link href="${SITE}/feed.xml" rel="self" type="application/rss+xml" />\n    <description>Plain-language LIC plan comparisons, checklists and client stories from an LIC advisor in Ahmedabad.</description>\n    <language>en-IN</language>\n    <lastBuildDate>${rfc822(items[0].updated || items[0].date)}</lastBuildDate>\n${xml}\n  </channel>\n</rss>\n`,
  );
}

// llms.txt / llms-full.txt are generated from the same content the pages use,
// so the AI-facing map cannot drift from the site. The citation list in
// docs/CITATIONS.md assumes these URLs exist.
writeFileSync(join(DIST, 'llms.txt'), buildLlmsTxt(today));
writeFileSync(join(DIST, 'llms-full.txt'), buildLlmsFullTxt(today));

console.log(
  `prerender: ${count} routes + 404.html + sitemap.xml (${ROUTES.length} URLs) + feed.xml (${GUIDES.length + POSTS.length} items) + llms.txt + llms-full.txt`,
);
