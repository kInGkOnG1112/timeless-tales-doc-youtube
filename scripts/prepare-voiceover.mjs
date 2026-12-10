// Usage: npm run prepare-vo -- <slug> "<path to voiceover .mp3>"
// Copies (never edits) the voiceover to public/stories/<slug>/voiceover/voiceover.mp3 and clears the
// stale transcript. Then: npm run transcribe -- <slug> && npm run timeline -- <slug>
import fs from 'node:fs';
import path from 'node:path';
import {story} from './lib.mjs';

const S = story(process.argv[2]);
const src = process.argv[3];
if (!src || !fs.existsSync(src)) throw new Error('Pass the path to an existing voiceover file: npm run prepare-vo -- ' + S.slug + ' "<file.mp3>"');
if (path.extname(src).toLowerCase() !== '.mp3') throw new Error('Voiceover must be .mp3');
fs.mkdirSync(path.dirname(S.voiceover), {recursive: true});
fs.copyFileSync(src, S.voiceover);
if (fs.existsSync(S.stt)) fs.rmSync(S.stt);
console.log('Copied to', S.voiceover, `\nNext: npm run transcribe -- ${S.slug} && npm run timeline -- ${S.slug}`);
