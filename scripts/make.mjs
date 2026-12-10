// Usage: npm run make -- <slug> [--no-audio] [--no-stills]
// Everything before the final render, in order, each step skipping work already done:
//   transcribe (once) → timeline → audio (missing files only) → photos → scan → typecheck → stills → contact sheet
// Runs without an ElevenLabs key too: transcription falls back to pause detection and audio is skipped.
import fs from 'node:fs';
import {loadEnv, run, story} from './lib.mjs';

const S = story(process.argv[2]);
const flags = process.argv.slice(3);
if (!fs.existsSync(S.voiceover)) {
  console.error(`No voiceover yet: npm run prepare-vo -- ${S.slug} "<voiceover.mp3>"`);
  process.exit(1);
}
loadEnv();
const hasKey = !!process.env.ELEVENLABS_API_KEY;
const step = (name, cmd, args) => {
  console.log(`\n=== ${name}`);
  run(cmd, args);
};
step('transcribe', 'node', ['scripts/transcribe.mjs', S.slug]);
step('timeline', 'node', ['scripts/build-timeline.mjs', S.slug]);
if (flags.includes('--no-audio') || !hasKey) console.log('\n=== audio: skipped' + (hasKey ? '' : ' (no ELEVENLABS_API_KEY in .env)'));
else step('audio', 'node', ['scripts/generate-audio.mjs', S.slug]);
const photos = fs.existsSync(S.photos) ? JSON.parse(fs.readFileSync(S.photos, 'utf8')) : [];
if (photos.length) step('photos', 'node', ['scripts/fetch-photos.mjs', S.slug]);
step('scan', 'node', ['scripts/scan-audio.mjs', S.slug]);
step('typecheck', 'npx', ['tsc', '--noEmit']);
if (!flags.includes('--no-stills')) {
  step('stills', 'node', ['scripts/stills.mjs', S.slug]);
  step('contact sheet', 'node', ['scripts/contact-sheet.mjs', S.slug]);
}
console.log(`\nReady. Review out/${S.slug}/stills/index.html or npm run studio, then: npm run render -- ${S.slug}`);
