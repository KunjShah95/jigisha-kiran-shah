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
 * Only URLs whose sitemap <lastmod> falls in the last SINCE_DAYS days (default
 * 2) are submitted: IndexNow wants changed URLs, not the whole site on every
 * deploy. Pass --all to resubmit everything.
 *
 * Run manually: npm run indexnow            (recent changes)
 *               npm run indexnow -- --all   (every sitemap URL)
 */
const SITE = 'https://www.jigishakiranshah.in';
const KEY = 'a5538c0fd1c13580df3ed215c9ca6396';

const res = await fetch(`${SITE}/sitemap.xml`);
if (!res.ok) throw new Error(`indexnow: sitemap fetch failed (${res.status})`);
const entries = [...(await res.text()).matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, block]) => ({
  loc: block.match(/<loc>([^<]+)<\/loc>/)?.[1],
  lastmod: block.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1],
}));
if (!entries.length) throw new Error('indexnow: sitemap has no URLs');

const all = process.argv.includes('--all');
const sinceDays = Number(process.env.SINCE_DAYS ?? 2);
const cutoff = new Date(Date.now() - sinceDays * 86_400_000).toISOString().slice(0, 10);
// A URL with no lastmod has no known change date: treat it as changed.
const urls = entries.filter((e) => all || !e.lastmod || e.lastmod >= cutoff).map((e) => e.loc);
if (!urls.length) {
  console.log(`indexnow: no sitemap URLs changed since ${cutoff}, nothing to submit`);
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
console.log(`indexnow: submitted ${urls.length} URLs (HTTP ${submit.status})`);
