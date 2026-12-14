// Stage the authorized PARALLAX commercial for the public site.
//   node scripts/prepare-parallax.mjs /absolute/path/PARALLAX-Final-Music-and-Mechanical-Foley.mp4
// Copies the exact bytes (no re-encode) after checking size, SHA-256 and streams, and extracts
// a poster frame at 6 s. Output stays out of Git (.gitignore); Pages serves it from dist/.
import { readFileSync, mkdirSync, copyFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';

const manifest = JSON.parse(readFileSync('src/data/publicManifest.json'));
const asset = manifest.public.find((a) => a.key === 'parallax-commercial');
const input = process.argv[2];
assert(input, 'Pass the absolute path of the downloaded film');
assert.equal(statSync(input).size, asset.source.bytes, 'Length differs from the authorized film');
const sha = createHash('sha256').update(readFileSync(input)).digest('hex');
assert.equal(sha, asset.source.sha256, 'SHA-256 differs from the authorized film');
const { streams } = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries',
  'stream=codec_type,codec_name,width,height,avg_frame_rate,nb_frames,channels,duration,start_time', '-of', 'json', input]));
const video = streams.find((s) => s.codec_type === 'video');
const audio = streams.find((s) => s.codec_type === 'audio');
assert.equal(video.codec_name, 'h264');
assert.equal(video.width, asset.video.width);
assert.equal(video.height, asset.video.height);
assert.equal(video.avg_frame_rate, `${asset.video.fps}/1`);
assert.equal(Number(video.nb_frames), asset.video.frames);
assert(audio && audio.codec_name === 'aac' && audio.channels === 2, 'Expected stereo AAC');
assert(Math.abs(Number(audio.duration) - asset.video.seconds) < 0.05, 'Audio length');
assert(Math.abs(Number(audio.start_time)) < 0.05 && Math.abs(Number(video.start_time)) < 0.05, 'Stream start');
const out = 'public' + asset.path;
mkdirSync(out.slice(0, out.lastIndexOf('/')), { recursive: true });
copyFileSync(input, out);
execFileSync('ffmpeg', ['-nostdin', '-v', 'error', '-y', '-ss', '6', '-i', input, '-frames:v', '1',
  '-vf', 'scale=540:960:flags=lanczos', '-c:v', 'libwebp', '-quality', '86', 'public' + asset.poster]);
console.log('PARALLAX staged:', out, sha.slice(0, 12), '+ poster');
