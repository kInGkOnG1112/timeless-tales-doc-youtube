// Usage: npm run scan -- <slug>
// Lists the story's available SFX/music so the composition only schedules files that exist, and measures
// loudness in dB: SFX by their loudest 300 ms (what masks a word), music and voiceover by their typical level,
// plus the music's loudness over time (`profiles`). AudioBed uses them to keep every SFX, bed and the music
// under the narration (see the ceilings in src/engine/AudioBed.tsx).
import fs from 'node:fs';
import path from 'node:path';
import {activeLevel, ensureStereoVoiceover, levelProfile, story} from './lib.mjs';

const S = story(process.argv[2]);
const files = [];
for (const d of ['sound-effects', 'music']) {
  const dir = path.join(S.assets, d);
  if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).sort()) if (/\.(mp3|wav)$/i.test(f)) files.push(`${d}/${f}`);
}
// The mix plays the voiceover from its dual-mono stereo copy (original level); list it so the engine uses it.
if (ensureStereoVoiceover(S)) files.push('voiceover/voiceover-stereo.wav');
const levels = {};
for (const f of [...files.filter((x) => !x.startsWith('voiceover/')), 'voiceover/voiceover.mp3']) {
  const p = path.join(S.assets, f);
  if (fs.existsSync(p)) levels[f] = activeLevel(p, {average: !f.startsWith('sound-effects/')});
}
// The score is timed to the video, so its loudness over time (every 0.1 s) lets the mixer follow its hits.
const profiles = {};
for (const f of files.filter((x) => x.startsWith('music/'))) profiles[f] = levelProfile(path.join(S.assets, f));
const json = JSON.stringify({files, levels, profiles}, null, 2).replace(/\[\s*(-?[\d.]+(?:,\s*-?[\d.]+)*)\s*\]/g, (m, x) => '[' + x.replace(/\s+/g, ' ') + ']');
fs.writeFileSync(S.manifest, json + '\n');
console.log(`[${S.slug}] audio manifest: ${files.length} files, voiceover ${levels['voiceover/voiceover.mp3'] ?? '?'} dB`);
