// Shared helpers for every pipeline script. Every script takes the story slug as its first argument.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync, execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BIN = 'node_modules/@remotion/compositor-win32-x64-msvc';
const exe = (n) => path.join(process.platform === 'win32' ? BIN : BIN.replace('win32-x64-msvc', `${process.platform}-${process.arch}`), process.platform === 'win32' ? `${n}.exe` : n);
/** Remotion's bundled ffmpeg/ffprobe, relative to ROOT: spawn with {cwd: ROOT} (Windows long-path safe). Limited build: no stack/volumedetect filters. */
export const FFMPEG = exe('ffmpeg');
export const FFPROBE = exe('ffprobe');
export const FPS = 30;

export const listStories = () =>
  fs.existsSync(path.join(ROOT, 'stories'))
    ? fs.readdirSync(path.join(ROOT, 'stories')).filter((d) => !d.startsWith('_') && fs.existsSync(path.join(ROOT, 'stories', d, 'story.json')))
    : [];

/** All paths for one story. Throws with the list of stories if the slug is missing/unknown. */
export function story(slug, {mustExist = true} = {}) {
  if (!slug || slug.startsWith('-')) {
    console.error(`Usage: <command> <slug> [...]\nStories: ${listStories().join(', ') || '(none yet — npm run new -- <slug> "<voiceover.mp3>")'}`);
    process.exit(1);
  }
  const dir = path.join(ROOT, 'stories', slug);
  if (mustExist && !fs.existsSync(path.join(dir, 'story.json'))) {
    console.error(`Unknown story "${slug}". Stories: ${listStories().join(', ')}`);
    process.exit(1);
  }
  const assets = path.join(ROOT, 'public', 'stories', slug);
  const out = path.join(ROOT, 'out', slug);
  const s = {
    slug,
    dir,
    assets,
    out,
    storyJson: path.join(dir, 'story.json'),
    timeline: path.join(dir, 'timeline.json'),
    manifest: path.join(dir, 'audio-manifest.json'),
    prompts: path.join(dir, 'audio-prompts.json'),
    photos: path.join(dir, 'photos.json'),
    voiceover: path.join(assets, 'voiceover', 'voiceover.mp3'),
    /** dual-mono stereo copy the mix plays (same samples, no gain change): see ensureStereoVoiceover */
    voiceoverStereo: path.join(assets, 'voiceover', 'voiceover-stereo.wav'),
    captions: path.join(assets, 'captions'),
    stt: path.join(assets, 'captions', 'stt-raw.json'),
    reelId: `Reel-${slug}`,
    thumbId: `Thumb-${slug}`,
  };
  s.data = () => JSON.parse(fs.readFileSync(s.storyJson, 'utf8'));
  s.tl = () => JSON.parse(fs.readFileSync(s.timeline, 'utf8'));
  return s;
}

/**
 * The voiceover is played from a dual-mono stereo copy so it lands in the stereo mix at exactly its supplied level
 * (a mono file would be panned in at -3 dB). The copy duplicates the decoded samples into both channels with no gain
 * change (pan=stereo|c0=c0|c1=c0, 16-bit PCM). Rebuilt when missing or older than voiceover.mp3. Returns true if present.
 */
export function ensureStereoVoiceover(s) {
  if (!fs.existsSync(s.voiceover)) return false;
  const fresh = fs.existsSync(s.voiceoverStereo) && fs.statSync(s.voiceoverStereo).mtimeMs >= fs.statSync(s.voiceover).mtimeMs;
  if (fresh) return true;
  const r = capture(FFMPEG, ['-y', '-v', 'error', '-i', path.relative(ROOT, s.voiceover), '-af', 'pan=stereo|c0=c0|c1=c0', '-c:a', 'pcm_s16le', path.relative(ROOT, s.voiceoverStereo)]);
  if (r.status !== 0) throw new Error('ffmpeg stereo voiceover failed: ' + r.stderr);
  console.log(`[${s.slug}] voiceover: dual-mono stereo copy written (original level, no gain change)`);
  return true;
}

export function loadEnv() {
  const p = path.join(ROOT, '.env');
  if (!fs.existsSync(p)) return;
  for (const line of fs.readFileSync(p, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}

export const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Run a command from ROOT, inheriting output. Throws on non-zero exit. */
export const run = (cmd, args) => execFileSync(cmd, args, {cwd: ROOT, stdio: 'inherit', shell: process.platform === 'win32' && cmd === 'npx'});
/** Run and capture (no throw). */
export const capture = (cmd, args) => spawnSync(cmd, args, {cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28});

/** Read a 16-bit PCM WAV: {sampleRate, channels, length, at(i) → sample in [-1,1]}. */
export function readWav(file) {
  const b = fs.readFileSync(file);
  let o = 12;
  let fmt = null;
  while (o < b.length) {
    const id = b.toString('ascii', o, o + 4);
    const size = b.readUInt32LE(o + 4);
    if (id === 'fmt ') fmt = {channels: b.readUInt16LE(o + 10), sampleRate: b.readUInt32LE(o + 12), bits: b.readUInt16LE(o + 22)};
    if (id === 'data') {
      if (!fmt || fmt.bits !== 16) throw new Error('Expected 16-bit PCM WAV');
      const start = o + 8;
      return {...fmt, length: Math.floor(size / 2), at: (i) => b.readInt16LE(start + i * 2) / 32768};
    }
    o += 8 + size + (size % 2);
  }
  throw new Error('No data chunk in ' + file);
}

/** Decode any audio file to 16 kHz mono 16-bit WAV at `wav` (absolute path) with the bundled ffmpeg. */
export function decodeMono(input, wav, rate = 16000) {
  fs.mkdirSync(path.dirname(wav), {recursive: true});
  const r = capture(FFMPEG, ['-y', '-v', 'error', '-i', path.relative(ROOT, input), '-vn', '-ac', '1', '-ar', String(rate), '-c:a', 'pcm_s16le', path.relative(ROOT, wav)]);
  if (r.status !== 0) throw new Error('ffmpeg decode failed for ' + input + ': ' + r.stderr);
  return readWav(wav);
}

/**
 * Loudness of a file in dB as it would mask speech: the loudest 300 ms RMS window (50 ms hop), so an impact's
 * attack counts, not its quiet tail. {average: true} gives the typical level of speech instead (used for the voiceover). The bundled ffmpeg has no volumedetect/ebur128, so this decodes and measures in JS.
 */
export function activeLevel(input, {average = false} = {}) {
  const tmp = path.join(ROOT, 'out', '.tmp', 'level.wav');
  const w = decodeMono(input, tmp);
  const hop = Math.round(w.sampleRate * 0.05);
  const blocks = [];
  for (let i = 0; i + hop <= w.length; i += hop) {
    let p = 0;
    for (let j = i; j < i + hop; j++) p += w.at(j) ** 2;
    blocks.push(p / hop);
  }
  fs.rmSync(tmp, {force: true});
  if (average) {
    // speech: mean power of the 50 ms blocks above −45 dB (pauses don't count)
    const act = blocks.filter((p) => p > 3.2e-5);
    const m = act.length ? act.reduce((a, b) => a + b, 0) / act.length : 0;
    return m > 0 ? +(10 * Math.log10(m)).toFixed(1) : -120;
  }
  let max = 0;
  for (let i = 0; i + 6 <= blocks.length; i++) {
    let p = 0;
    for (let k = 0; k < 6; k++) p += blocks[i + k];
    max = Math.max(max, p / 6);
  }
  if (!max && blocks.length) max = blocks.reduce((a, b) => a + b, 0) / blocks.length;
  return max > 0 ? +(10 * Math.log10(max)).toFixed(1) : -120;
}

/**
 * Loudness over time for a long track (the score, timed to the video): one dB value per `step` seconds,
 * each the loudest 300 ms RMS window within ±0.15 s of that moment.
 */
export function levelProfile(input, step = 0.1) {
  const tmp = path.join(ROOT, 'out', '.tmp', 'profile.wav');
  const w = decodeMono(input, tmp);
  const hop = Math.round(w.sampleRate * 0.05);
  const blocks = [];
  for (let i = 0; i + hop <= w.length; i += hop) {
    let p = 0;
    for (let j = i; j < i + hop; j++) p += w.at(j) ** 2;
    blocks.push(p / hop);
  }
  fs.rmSync(tmp, {force: true});
  const out = [];
  const per = Math.round(step / 0.05);
  for (let b = 0; b < blocks.length; b += per) {
    let max = 0;
    for (let k = Math.max(0, b - 3); k + 6 <= Math.min(blocks.length, b + 9); k++) {
      let p = 0;
      for (let q = 0; q < 6; q++) p += blocks[k + q];
      max = Math.max(max, p / 6);
    }
    out.push(max > 0 ? +(10 * Math.log10(max)).toFixed(1) : -120);
  }
  return out;
}
