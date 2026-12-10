// Usage: npm run new -- <slug> ["<path to voiceover.mp3>"]
// Starts a new video: copies stories/_template to stories/<slug>, creates public/stories/<slug>/…,
// copies the voiceover in (unchanged), registers the story in src/stories.ts and, if a voiceover was
// given, builds a first timeline from its pauses so Studio can play the placeholder cut immediately.
import fs from 'node:fs';
import path from 'node:path';
import {ROOT, run, story} from './lib.mjs';

const slug = process.argv[2];
const vo = process.argv[3];
if (!slug || !/^[a-z][a-z0-9-]*[a-z0-9]$/.test(slug)) {
  console.error('Usage: npm run new -- <slug> ["<voiceover.mp3>"]   (slug: lowercase letters, digits, dashes, e.g. light-bulb-invention)');
  process.exit(1);
}
const S = story(slug, {mustExist: false});
if (fs.existsSync(S.dir)) {
  console.error(`stories/${slug} already exists.`);
  process.exit(1);
}
if (vo && (!fs.existsSync(vo) || path.extname(vo).toLowerCase() !== '.mp3')) {
  console.error('Voiceover not found or not an .mp3: ' + vo);
  process.exit(1);
}

// 1. story folder from the template, slug filled in
fs.cpSync(path.join(ROOT, 'stories', '_template'), S.dir, {recursive: true});
const fill = (dir) => {
  for (const e of fs.readdirSync(dir, {withFileTypes: true})) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) fill(p);
    else if (/\.(tsx?|json|md)$/.test(e.name)) {
      const s = fs.readFileSync(p, 'utf8');
      if (s.includes('__SLUG__')) fs.writeFileSync(p, s.replaceAll('__SLUG__', slug));
    }
  }
};
fill(S.dir);

// 2. asset folders + voiceover
for (const d of ['voiceover', 'captions', 'music', 'sound-effects', 'historical-photos', 'thumbnails']) fs.mkdirSync(path.join(S.assets, d), {recursive: true});
if (vo) fs.copyFileSync(vo, S.voiceover);

// 3. registry
const reg = path.join(ROOT, 'src', 'stories.ts');
const ident = slug.replace(/-/g, '_');
let src = fs.readFileSync(reg, 'utf8');
if (!src.includes('// @new-story-import') || !src.includes('// @new-story-entry')) throw new Error('src/stories.ts lost its marker comments');
src = src
  .replace('// @new-story-import', `import {entry as ${ident}} from '../stories/${slug}';\n// @new-story-import`)
  .replace('  // @new-story-entry', `  ${ident},\n  // @new-story-entry`);
fs.writeFileSync(reg, src);

// 4. first timeline (pause detection; no API call)
if (vo) run('node', ['scripts/build-timeline.mjs', slug]);

console.log(`
Created stories/${slug} and public/stories/${slug}/.
Next:
  1. Paste the exact narration into stories/${slug}/story.json (scenes → phrases), set the title,
     highlights and cues. Rename scene ids if you like (also in timing.ts, beats.ts, Reel.tsx, audio-prompts.json).${vo ? '' : `\n     Add the voiceover: npm run prepare-vo -- ${slug} "<voiceover.mp3>"`}
  2. npm run make -- ${slug}        transcribe, timeline, audio, photos, typecheck, stills, contact sheet
  3. Write scenes in stories/${slug}/scenes/ (start from src/library), replace the placeholders in Reel.tsx.
  4. npm run studio                 preview Reel-${slug}
  5. npm run render -- ${slug}      MP4 + thumbnail + checks
See STORY_GUIDE.md.`);
