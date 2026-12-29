/**
 * Submit every URL in the live sitemap to IndexNow (Bing, Yandex, Seznam,
 * Naver; Bing's index also feeds Copilot and ChatGPT search).
 *
 * Google does not use IndexNow — it reads sitemap.xml via Search Console.
 *
 * The key is the existing verification file public/<key>.txt, which IndexNow
 * fetches from the live site to prove ownership. Run AFTER a production
 * deploy is live (the GitHub workflow does this on Vercel's deployment
 * success), never at build time: the key file must already be served.
 *
 * Production compares live page revisions with the last successful submission.
 * On a cache miss or manual run, use recent sitemap dates. Pass --all to
 * resubmit everything, or --dry-run to preview without submitting or saving.
 *
 * Run manually: npm run indexnow            (recent changes)
 *               npm run indexnow -- --all   (every sitemap URL)
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const SITE = 'https://www.jigishakiranshah.in';
const KEY = 'a5538c0fd1c13580df3ed215c9ca6396';

const res = await fetch(`${SITE}/sitemap.xml`, { cache: 'no-store' });
if (!res.ok) throw new Error(`indexnow: sitemap fetch failed (${res.status})`);
const entries = [...(await res.text()).matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
  loc: block.match(/<loc>([^<]+)<\/loc>/)?.[1],
  lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
}));
if (!entries.length) throw new Error('indexnow: sitemap has no URLs');

const all = process.argv.includes('--all');
const state = process.env.INDEXNOW_STATE;
const previous = state && existsSync(state) ? JSON.parse(readFileSync(state, 'utf8')) : null;
const sinceDays = Number(process.env.SINCE_DAYS ?? (state ? 7 : 2));
if (!Number.isFinite(sinceDays) || sinceDays < 0) throw new Error('Invalid SINCE_DAYS');
const cutoff = new Date(Date.now() - sinceDays * 86_400_000).toISOString().slice(0, 10);
let revisions;
if (state) {
  const response = await fetch(`${SITE}/page-revisions.json`, { cache: 'no-store' });
  if (!response.ok) throw new Error(`indexnow: revisions unavailable (${response.status})`);
  revisions = await response.json();
}

const urls = [];
for (const { loc, lastmod } of entries) {
  const path = new URL(loc).pathname;
  if (loc !== SITE + path) throw new Error(`Unexpected sitemap URL: ${loc}`);
  const current = revisions?.[path];
  if (state && (!current?.hash || current.updated !== lastmod)) {
    throw new Error(`indexnow: live sitemap and page revisions disagree for ${path}`);
  }
  const before = previous?.[path];
  const changed = previous
    ? !before || before.updated !== lastmod || before.hash !== current.hash
    : !lastmod || lastmod >= cutoff;
  if (changed && before && before.updated === lastmod && lastmod < new Date().toISOString().slice(0, 10)) {
    console.warn(`::warning::${path} changed with an older date (${lastmod}). Check the page modification date.`);
  }
  if (all || changed) urls.push(loc);
}
if (process.argv.includes('--dry-run')) {
  console.log('indexnow: dry run', urls);
  process.exit(0);
}
if (!urls.length) {
  console.log('indexnow: no changed URLs to submit');
  if (state) writeFileSync(state, JSON.stringify(revisions));
  process.exit(0);
}

const submit = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: new URL(SITE).host,
    key: KEY,
    keyLocation: `${SITE}/${KEY}.txt`,
    urlList: urls,
  }),
});
// 200 = accepted, 202 = accepted, key validation pending. Anything else is a failure.
if (submit.status !== 200 && submit.status !== 202) {
  throw new Error(`indexnow: submission failed (${submit.status}) ${await submit.text()}`);
}
if (state) writeFileSync(state, JSON.stringify(revisions));
console.log(`indexnow: submitted ${urls.length} URLs (HTTP ${submit.status})`);
console.log(urls.join('\n'));
