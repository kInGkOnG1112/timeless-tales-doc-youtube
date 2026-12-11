// Usage: npm run render -- <slug>
// Full render of one story, then verification:
//   timeline → audio manifest → Reel-<slug> MP4 (H.264 CRF 17 / AAC 320k, 1920x1080, 30 fps)
//   → Thumb-<slug> PNG + thumbnail-youtube.jpg (1280x720, under YouTube's 2 MB limit) → extra stills (character sheets…) → upload copy (CRF 21, faststart)
//   → check-audio (fails above -1 dBFS) → ffprobe check (duration matches the timeline, both streams present)
// Output: out/<slug>/<slug>.mp4, <slug>-upload.mp4, thumbnail.png, thumbnail-youtube.jpg, reference/*.png
import fs from 'node:fs';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {getCompositions, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {FFMPEG, FFPROBE, ROOT, capture, run, story} from './lib.mjs';

const S = story(process.argv[2]);
run('node', ['scripts/build-timeline.mjs', S.slug]);
run('node', ['scripts/scan-audio.mjs', S.slug]);
fs.mkdirSync(path.join(S.out, 'reference'), {recursive: true});
const rel = (p) => path.relative(ROOT, p);
const mp4 = path.join(S.out, `${S.slug}.mp4`);
const upload = path.join(S.out, `${S.slug}-upload.mp4`);
const thumb = path.join(S.out, 'thumbnail.png');
const ytThumb = path.join(S.out, 'thumbnail-youtube.jpg');

console.log('Bundling…');
const serveUrl = await bundle({entryPoint: path.join(ROOT, 'src/index.ts')});
const comp = await selectComposition({serveUrl, id: S.reelId});
let last = -1;
await renderMedia({
  serveUrl,
  composition: comp,
  codec: 'h264',
  crf: 17,
  audioCodec: 'aac',
  audioBitrate: '320k',
  outputLocation: mp4,
  chromiumOptions: {gl: 'angle'},
  concurrency: Number(process.env.RENDER_CONCURRENCY ?? 4),
  onProgress: ({progress}) => {
    const pct = Math.floor(progress * 100);
    if (pct >= last + 10) {
      last = pct;
      console.log(`  render ${pct}%`);
    }
  },
});
console.log('Video:', rel(mp4));

await renderStill({serveUrl, composition: await selectComposition({serveUrl, id: S.thumbId}), output: thumb, chromiumOptions: {gl: 'angle'}});
fs.mkdirSync(path.join(S.assets, 'thumbnails'), {recursive: true});
fs.copyFileSync(thumb, path.join(S.assets, 'thumbnails', 'thumbnail.png'));
console.log('Thumbnail:', rel(thumb));
run(FFMPEG, ['-y', '-v', 'error', '-i', rel(thumb), '-vf', 'scale=1280:720:flags=lanczos', '-q:v', '2', rel(ytThumb)]);
console.log('YouTube thumbnail:', rel(ytThumb), `(${(fs.statSync(ytThumb).size / 1024 / 1024).toFixed(2)} MB)`);

const extras = (await getCompositions(serveUrl)).filter((c) => c.id.endsWith('-' + S.slug) && c.id !== S.reelId && c.id !== S.thumbId);
for (const c of extras) {
  const out = path.join(S.out, 'reference', c.id.slice(0, -(S.slug.length + 1)) + '.png');
  await renderStill({serveUrl, composition: c, output: out, chromiumOptions: {gl: 'angle'}});
  console.log('Still:', rel(out));
}

run(FFMPEG, ['-y', '-v', 'error', '-i', rel(mp4), '-c:v', 'libx264', '-crf', '21', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', rel(upload)]);
console.log('Upload copy:', rel(upload));

// Verify
let ok = true;
const probe = capture(FFPROBE, ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type,codec_name,width,height,r_frame_rate', '-of', 'json', rel(mp4)]);
const info = JSON.parse(probe.stdout);
const dur = +info.format.duration;
const want = comp.durationInFrames / comp.fps;
const v = info.streams.find((s) => s.codec_type === 'video');
const a = info.streams.find((s) => s.codec_type === 'audio');
console.log(`ffprobe: ${dur.toFixed(2)}s (expected ${want.toFixed(2)}s), video ${v?.codec_name} ${v?.width}x${v?.height} @ ${v?.r_frame_rate}, audio ${a?.codec_name ?? 'MISSING'}`);
if (!v || !a || Math.abs(dur - want) > 0.1 || v.width !== 1920 || v.height !== 1080) {
  console.error('FAIL: unexpected streams or duration');
  ok = false;
}
try {
  run('node', ['scripts/check-audio.mjs', S.slug]);
} catch {
  ok = false;
}
console.log(ok ? `\nDone: ${rel(S.out)}` : '\nRendered, but verification FAILED (see above).');
process.exit(ok ? 0 : 1);
