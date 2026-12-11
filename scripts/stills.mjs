// Fast preview: bundle once, render frames of Reel-<slug> as small JPGs into out/<slug>/stills/.
// Usage: npm run stills -- <slug>                 (4 key frames per scene)
//        npm run stills -- <slug> 30 120 400      (these frames)
//        npm run stills -- <slug> --scale=1       (full size)
// Then: npm run sheet -- <slug>   (one HTML contact sheet of all stills)
import path from 'node:path';
import fs from 'node:fs';
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {ROOT, FPS, story} from './lib.mjs';

const S = story(process.argv[2]);
const rest = process.argv.slice(3);
const scale = Number(rest.find((a) => a.startsWith('--scale='))?.slice(8) ?? 0.4);
let frames = rest.filter((a) => !a.startsWith('--')).map(Number).filter((n) => !Number.isNaN(n));
const tl = S.tl();
if (!frames.length) frames = tl.scenes.flatMap((s) => [0.15, 0.4, 0.65, 0.9].map((k) => Math.round((s.start + (s.end - s.start) * k) * FPS)));
const serveUrl = await bundle({entryPoint: path.join(ROOT, 'src/index.ts')});
const comp = await selectComposition({serveUrl, id: S.reelId});
const dir = path.join(S.out, rest.find((a) => a.startsWith('--dir='))?.slice(6) ?? 'stills');
fs.mkdirSync(dir, {recursive: true});
for (const frame of frames) {
  if (frame < 0 || frame >= comp.durationInFrames) {
    console.log('skip', frame, `(outside 0..${comp.durationInFrames - 1})`);
    continue;
  }
  const output = path.join(dir, `f${String(frame).padStart(4, '0')}.jpg`);
  await renderStill({serveUrl, composition: comp, frame, output, imageFormat: 'jpeg', jpegQuality: 80, scale, chromiumOptions: {gl: 'angle'}});
  console.log('ok', frame);
}
console.log(`Stills in ${path.relative(ROOT, dir)} — npm run sheet -- ${S.slug}`);
