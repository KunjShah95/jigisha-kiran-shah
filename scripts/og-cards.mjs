/**
 * Draws the 1200×630 share card for every blog post into public/og/.
 *
 * Run by hand after adding a post or changing a title:
 *   node scripts/og-cards.mjs            all posts
 *   node scripts/og-cards.mjs <slug>     one post
 * Needs Chrome or Edge; set CHROME_PATH if it is not in a usual place.
 */
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { promisify } from 'node:util';
import { transformWithEsbuild } from 'vite';

const run = promisify(execFile);
const root = process.cwd();
const chrome = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Chrome not found. Set CHROME_PATH.');

const work = mkdtempSync(join(tmpdir(), 'og-cards-'));
try {
  const source = readFileSync(join(root, 'src/data/postIndex.ts'), 'utf8');
  const { code } = await transformWithEsbuild(source, 'postIndex.ts');
  writeFileSync(join(work, 'postIndex.mjs'), code);
  const { POST_INDEX } = await import(pathToFileURL(join(work, 'postIndex.mjs')).href);
  const only = process.argv[2];
  const queue = POST_INDEX.filter((p) => !only || p.slug === only);
  if (!queue.length) throw new Error(`No post with slug ${only}`);

  const font = (file) => pathToFileURL(join(root, 'public/fonts', file)).href;
  const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const draw = async (post) => {
    const page = join(work, `${post.slug}.html`);
    writeFileSync(page, `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:C;src:url(${font('cabinet-grotesk-800.woff2')})}
@font-face{font-family:S;src:url(${font('satoshi-500.woff2')})}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#0b3024;color:#fff;padding:72px 80px;display:flex;flex-direction:column;justify-content:space-between;font-family:S}
h1{font:800 ${post.title.length > 75 ? 62 : 72}px/1.08 C;letter-spacing:-.03em;text-wrap:balance}
p{font-size:30px;color:#cfe3d8}b{color:#fff;font-weight:500}</style>
<h1>${escape(post.title)}</h1><p><b>Jigisha Kiran Shah</b><br>LIC Advisor, Ahmedabad</p>`);
    const out = join(root, 'public/og', `blog-${post.slug}.png`);
    await run(chrome, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
      `--user-data-dir=${join(work, `profile-${post.slug}`)}`,
      '--window-size=1200,630', '--virtual-time-budget=2000', `--screenshot=${out}`, pathToFileURL(page).href,
    ], { timeout: 60_000 });
    console.log(`og: ${post.slug}`);
  };
  // Four browsers at a time: quick without starving the machine.
  await Promise.all(Array.from({ length: 4 }, async () => {
    for (let post = queue.shift(); post; post = queue.shift()) await draw(post);
  }));
} finally {
  rmSync(work, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
