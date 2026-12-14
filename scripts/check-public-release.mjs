// Public-safety gate for dist/ before any ziggurat.pages.dev deployment.
//   node scripts/check-public-release.mjs [--release]
// Fails if dist/ holds any audio/stem/master file, any media not in publicManifest.json, any
// reference to private experience media routes, or more than one GA4 loader per page.
// --release also requires every public manifest asset to be present with its exact bytes.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const release = process.argv.includes('--release');
const manifest = JSON.parse(readFileSync('src/data/publicManifest.json'));
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
assert(existsSync('dist/index.html'), 'Run the build first');
const files = walk('dist');
const banned = /\.(wav|flac|aiff?|mid|rpp|zip|gpg|bundle|webm|ogg|m4a|mp3)$|stems?\/|master|music-only|vocal|talkbox|\/private\//i;
for (const f of files) assert(!banned.test(f), `Restricted file type or name in public build: ${f}`);
const allowedMedia = new Set(manifest.public.flatMap((a) => [a.path, a.poster]));
for (const f of files.filter((f) => f.endsWith('.mp4'))) {
  const route = f.slice('dist'.length);
  const known = route.startsWith('/media/parallax/') ? allowedMedia.has(route) : true;
  assert(known, `Unlisted PARALLAX-area media: ${route}`);
}
for (const f of files.filter((f) => /\.(html|js|css|json|txt|xml)$/.test(f))) {
  const text = readFileSync(f, 'utf8');
  assert(!/workers\.dev\/(m|catalog)\b|\/m\/[0-9a-f]{48}/.test(text), `Private media route referenced in ${f}`);
  if (f.endsWith('.html')) {
    const loaders = (text.match(/<script src="\/ga\.js"><\/script>/g) || []).length;
    assert(loaders <= 1, `GA4 loaded ${loaders}× in ${f}`);
    assert(!/gtag\/js\?id=/.test(text), `Inline GA tag bypasses ga.js in ${f}`);
  }
}
for (const page of ['index.html', 'partners/index.html', 'work/shoot-the-moon/index.html', 'work/dead-channel/index.html']) {
  assert(readFileSync(`dist/${page}`, 'utf8').includes('<script src="/ga.js"></script>'), `GA4 missing on ${page}`);
}
assert(readFileSync('dist/ga.js', 'utf8').includes("'G-QBSGMKSJLT'"), 'Measurement ID changed');
if (release) {
  for (const a of manifest.public) {
    const path = `dist${a.path}`;
    assert(existsSync(path), `Missing public asset ${a.path}: run scripts/prepare-parallax.mjs`);
    assert(existsSync(`dist${a.poster}`), `Missing poster ${a.poster}`);
    assert.equal(createHash('sha256').update(readFileSync(path)).digest('hex'), a.source.sha256, a.path);
  }
}
console.log(`Public release check passed (${files.length} files${release ? ', public media verified' : ''})`);
