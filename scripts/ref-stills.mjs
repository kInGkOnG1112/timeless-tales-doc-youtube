// Usage: npm run refs -- <slug> [id-filter]
// Renders the story's reference stills (character sheets, jump strips…) and its thumbnail into out/<slug>/reference/.
import fs from 'node:fs';
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {getCompositions, renderStill} from '@remotion/renderer';
import {ROOT, story} from './lib.mjs';

const S = story(process.argv[2]);
const filter = process.argv[3];
const serveUrl = await bundle({entryPoint: path.join(ROOT, 'src/index.ts')});
const dir = path.join(S.out, 'reference');
fs.mkdirSync(dir, {recursive: true});
const comps = (await getCompositions(serveUrl)).filter((c) => c.id.endsWith('-' + S.slug) && c.id !== S.reelId && (!filter || c.id.includes(filter)));
for (const c of comps) {
  const out = path.join(dir, c.id.slice(0, -(S.slug.length + 1)) + '.png');
  await renderStill({serveUrl, composition: c, output: out, chromiumOptions: {gl: 'angle'}});
  console.log('ok', path.relative(ROOT, out));
}
