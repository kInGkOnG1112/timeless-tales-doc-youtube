// Usage: npm run transcribe -- <slug> [--force]
// Word-level timestamps for the story's supplied voiceover via ElevenLabs Speech-to-Text.
// Nothing is re-voiced: the file is only transcribed. Output: public/stories/<slug>/captions/stt-raw.json
// Skips if stt-raw.json already exists (pass --force to redo, e.g. after replacing the voiceover).
import fs from 'node:fs';
import path from 'node:path';
import {loadEnv, story} from './lib.mjs';

const S = story(process.argv[2]);
if (fs.existsSync(S.stt) && !process.argv.includes('--force')) {
  console.log(`[${S.slug}] stt-raw.json exists — skipping (use --force to redo)`);
  process.exit(0);
}

loadEnv();
const key = process.env.ELEVENLABS_API_KEY;
if (!key) {
  console.log('No ELEVENLABS_API_KEY in .env — skipping. build-timeline will use pause detection instead.');
  process.exit(0);
}
const file = S.voiceover;
const form = new FormData();
form.append('model_id', process.env.ELEVENLABS_STT_MODEL || 'scribe_v1');
form.append('timestamps_granularity', 'word');
form.append('language_code', 'en');
form.append('file', new Blob([fs.readFileSync(file)]), path.basename(file));
const res = await fetch('https://api.elevenlabs.io/v1/speech-to-text', {
  method: 'POST',
  headers: {'xi-api-key': key},
  body: form,
});
if (!res.ok) {
  console.error('STT failed', res.status, await res.text());
  process.exit(1);
}
const json = await res.json();
fs.mkdirSync(S.captions, {recursive: true});
fs.writeFileSync(S.stt, JSON.stringify(json, null, 2));
console.log('Transcript:', json.text);
