// Run from the project root. Only files listed in the manifest can be uploaded.
import { readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { parseEnv } from 'node:util';

const config = parseEnv(readFileSync('.env.example', 'utf8'));
const cloud = config.VITE_CLOUDINARY_CLOUD_NAME;
const preset = config.VITE_CLOUDINARY_UPLOAD_PRESET;
if (!cloud || !preset || !/^[\w-]+$/.test(cloud)) {
  throw new Error('Set the Cloudinary cloud name and unsigned upload preset in .env.example.');
}

const manifest = 'src/data/gallery-urls.json';
const urls = JSON.parse(readFileSync(manifest, 'utf8'));
for (const [file, url] of Object.entries(urls)) {
  if (url) continue;
  if (basename(file) !== file || !/\.jpe?g$/i.test(file)) throw new Error('Invalid gallery filename');

  const body = new FormData();
  body.set('upload_preset', preset);
  body.set('file', new Blob([readFileSync('public/gallery/' + file)], { type: 'image/jpeg' }), file);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, {
    method: 'POST', body, signal: AbortSignal.timeout(45000),
  });
  const result = await response.json();
  if (!response.ok) {
    const reason = result.error?.message?.replaceAll(preset, '[preset]') ?? response.statusText;
    throw new Error(`Cloudinary rejected ${file} (${response.status}): ${reason}`);
  }
  if (!result.secure_url?.startsWith(`https://res.cloudinary.com/${cloud}/image/upload/`)) {
    throw new Error('Unexpected Cloudinary image location. Check the upload before retrying.');
  }
  // Record each success immediately so interrupted runs can resume.
  urls[file] = result.secure_url;
  writeFileSync(manifest, JSON.stringify(urls, null, 2) + '\n');
  console.log(file, result.secure_url);
}
