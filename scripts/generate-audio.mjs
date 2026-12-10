// Generates SFX + a score timed to the scenes, via the ElevenLabs API. Reads ELEVENLABS_API_KEY from .env.
// Prompts: stories/<slug>/audio-prompts.json. Music sections are timed to the scenes in timeline.json.
// Usage: npm run audio -- <slug>                    (skips files that already exist)
//        npm run audio -- <slug> --force            (regenerate everything)
//        npm run audio -- <slug> impact-1 music     (regenerate only these ids)
// Afterwards: npm run scan -- <slug>
import fs from 'node:fs';
import path from 'node:path';
import {loadEnv, story} from './lib.mjs';

const S = story(process.argv[2]);
const ASSETS = S.assets;

loadEnv();
const key = process.env.ELEVENLABS_API_KEY;
if (!key) {
  console.error('Missing ELEVENLABS_API_KEY. Copy .env.example to .env and paste your key.');
  process.exit(1);
}
const args = process.argv.slice(3);
const force = args.includes('--force');
const only = args.filter((a) => !a.startsWith('--'));
const want = (id) => only.length === 0 || only.includes(id);
const prompts = JSON.parse(fs.readFileSync(S.prompts, 'utf8'));
const timeline = S.tl();

async function save(url, body, out) {
  const res = await fetch(url, {
    method: 'POST',
    headers: {'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg'},
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  fs.writeFileSync(out, Buffer.from(await res.arrayBuffer()));
}

fs.mkdirSync(path.join(ASSETS, 'sound-effects'), {recursive: true});
fs.mkdirSync(path.join(ASSETS, 'music'), {recursive: true});
for (const s of prompts.sfx) {
  const out = path.join(ASSETS, 'sound-effects', s.id + '.mp3');
  if (!want(s.id) || (!force && !only.includes(s.id) && fs.existsSync(out))) continue;
  process.stdout.write(`SFX ${s.id} ... `);
  try {
    await save(
      'https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_128',
      {
        text: s.text,
        duration_seconds: s.seconds,
        prompt_influence: s.influence ?? 0.5,
        model_id: 'eleven_text_to_sound_v2',
        ...(s.loop ? {loop: true} : {}),
      },
      out,
    );
    console.log('ok');
  } catch (e) {
    console.log('FAILED', e.message);
  }
}

// Multi-track scores (long videos): music.tracks = [{id, span: [startSec, endSec], prompt?, sections: [{name, styles, span: [a, b]} | {name, styles, key}]}]
// Each track is one composition (≤ 5 min) saved as music/<id>.mp3 and placed at span[0] by the story's MUSIC.tracks.
const secSpan = (sec) => {
  if (sec.span) return sec.span;
  const sc = timeline.scenes.find((s) => s.id === sec.key);
  if (!sc) throw new Error(`music section "${sec.name}": unknown scene key "${sec.key}"`);
  return [sc.start, sc.end];
};
for (const tr of prompts.music.tracks ?? []) {
  const out = path.join(ASSETS, 'music', tr.id + '.mp3');
  if (!(want(tr.id) || want('music')) || (!force && !only.includes(tr.id) && fs.existsSync(out))) continue;
  const m = prompts.music;
  const sections = tr.sections.map((sec) => {
    const [a, b] = secSpan(sec);
    return {section_name: sec.name, positive_local_styles: sec.styles, negative_local_styles: sec.negative ?? [], duration_ms: Math.min(120000, Math.max(3000, Math.round((b - a) * 1000))), lines: []};
  });
  process.stdout.write(`Music ${tr.id} (${sections.map((s) => (s.duration_ms / 1000).toFixed(1)).join(' / ')} s) ... `);
  try {
    await save('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', {model_id: 'music_v1', composition_plan: {positive_global_styles: [...m.global, ...(tr.global ?? [])], negative_global_styles: m.negative, sections}}, out);
    console.log('ok');
  } catch (e) {
    console.log('composition plan failed (' + e.message.slice(0, 160) + '), trying prompt mode ... ');
    try {
      await save('https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128', {model_id: 'music_v1', prompt: tr.prompt ?? m.fallbackPrompt, music_length_ms: Math.round((tr.span[1] - tr.span[0]) * 1000), force_instrumental: true}, out);
      console.log('ok');
    } catch (e2) {
      console.log('FAILED', e2.message.slice(0, 200));
    }
  }
}

const musicOut = path.join(ASSETS, 'music', 'score.mp3');
if (!prompts.music.tracks && want('music') && (force || only.includes('music') || !fs.existsSync(musicOut))) {
  const m = prompts.music;
  const byKey = Object.fromEntries(timeline.scenes.map((s) => [s.id, s]));
  const sections = m.sections.map((sec) => {
    const sc = byKey[sec.key];
    if (!sc) throw new Error(`audio-prompts.json music section "${sec.name}": unknown scene key "${sec.key}"`);
    const ms = Math.round((sc.end - sc.start) * 1000);
    return {
      section_name: sec.name,
      positive_local_styles: sec.styles,
      negative_local_styles: [],
      duration_ms: Math.min(120000, Math.max(3000, ms)),
      lines: [],
    };
  });
  process.stdout.write(`Music (${sections.map((s) => (s.duration_ms / 1000).toFixed(1)).join(' / ')} s) ... `);
  try {
    await save(
      'https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128',
      {
        model_id: 'music_v1',
        composition_plan: {positive_global_styles: m.global, negative_global_styles: m.negative, sections},
      },
      musicOut,
    );
    console.log('ok');
  } catch (e) {
    console.log('composition plan failed (' + e.message.slice(0, 120) + '), trying prompt mode ... ');
    await save(
      'https://api.elevenlabs.io/v1/music?output_format=mp3_44100_128',
      {
        model_id: 'music_v1',
        prompt:
          m.fallbackPrompt ??
          'Instrumental cinematic documentary score. Opens with dark mysterious drones and sparse piano, curious pulses, shimmering wonder, driving tension, a sudden hush, then a warm orchestral reveal and a gentle hopeful piano ending.',
        music_length_ms: Math.round(timeline.duration * 1000),
        force_instrumental: true,
      },
      musicOut,
    );
    console.log('ok');
  }
}
console.log(`Done. Files in public/stories/${S.slug}/{sound-effects,music}/ — now: npm run scan -- ${S.slug}`);
