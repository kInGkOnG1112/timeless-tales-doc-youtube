// Usage: npm run check-audio -- <slug> [file.mp4]
// Decodes the rendered mix (default out/<slug>/<slug>.mp4) to 16-bit WAV with Remotion's bundled ffmpeg and
// reports peak dBFS, clipped samples and the loudest moments. Exits 1 if the peak is above -1 dBFS, so a
// cue that is too hot fails the render. Fix by lowering that cue's volume in stories/<slug>/audio.tsx.
// Voice clarity: subtracts the voiceover from the mix (aligned, gain-matched at 48 kHz) to get everything else, then reports the
// voice-to-background ratio for every caption phrase. Exits 1 if any phrase is below 6 dB (target 8 dB or more).
import fs from 'node:fs';
import path from 'node:path';
import {FFMPEG, FPS, ROOT, capture, decodeMono, readWav, story} from './lib.mjs';

/** Minimum voice-to-background ratio (dB) for any caption phrase; aim for 8 dB or more. */
const MIN_CLARITY_DB = 6;
const TARGET_CLARITY_DB = 8;

const S = story(process.argv[2]);
const input = process.argv[3] ?? path.join(S.out, `${S.slug}.mp4`);
if (!fs.existsSync(input)) {
  console.error('Not found: ' + input + ` — render first: npm run render -- ${S.slug}`);
  process.exit(1);
}
const wav = path.join(S.out, 'verify', 'mix.wav');
fs.mkdirSync(path.dirname(wav), {recursive: true});
const r = capture(FFMPEG, ['-y', '-v', 'error', '-i', path.relative(ROOT, input), '-vn', '-ac', '2', '-ar', '48000', '-c:a', 'pcm_s16le', path.relative(ROOT, wav)]);
if (r.status !== 0) throw new Error('ffmpeg decode failed: ' + r.stderr);
const w = readWav(wav);
const frames = w.length / w.channels;
let peak = 0;
let clipped = 0;
const perSec = new Float64Array(Math.ceil(frames / w.sampleRate));
for (let i = 0; i < w.length; i++) {
  const a = Math.abs(w.at(i));
  if (a > peak) peak = a;
  if (a >= 0.999) clipped++;
  const sec = Math.floor(i / w.channels / w.sampleRate);
  if (a > perSec[sec]) perSec[sec] = a;
}
const db = (v) => (v > 0 ? 20 * Math.log10(v) : -Infinity);
const loud = [...perSec].map((v, s) => ({s, v})).sort((a, b) => b.v - a.v).slice(0, 5);
const tl = fs.existsSync(S.timeline) ? S.tl() : null;
const where = (s) => (tl ? tl.scenes.find((x) => s >= x.start && s < x.end)?.id ?? '' : '');
console.log(`${path.relative(ROOT, input)}: ${(frames / w.sampleRate).toFixed(2)}s, peak ${db(peak).toFixed(1)} dBFS, clipped samples ${clipped}`);
console.log('Loudest seconds:\n' + loud.map(({s, v}) => `  ${s}s (frame ${s * FPS}) ${where(s)}: ${db(v).toFixed(1)} dBFS`).join('\n'));
fs.rmSync(wav);
let failed = false;
// The voiceover is never turned down, so a hot source voice is not a failure: fail only on clipping, or when the
// mix peaks above -1 dBFS *and* above the voiceover's own peak (i.e. a cue or the music made it hot).
let voPeak = 0;
if (fs.existsSync(S.voiceover)) {
  const vw = decodeMono(S.voiceover, path.join(S.out, 'verify', 'vopeak.wav'), 48000);
  for (let i = 0; i < vw.length; i++) voPeak = Math.max(voPeak, Math.abs(vw.at(i)));
  fs.rmSync(path.join(S.out, 'verify', 'vopeak.wav'));
}
if (clipped > 0 || (db(peak) > -1 && db(peak) > db(voPeak) + 0.3)) {
  console.error('FAIL: mix peaks above -1 dBFS (above the voiceover\'s own peak). Lower the cues at the seconds above (stacked hits ≤ 0.4, impacts ≤ 0.6).');
  failed = true;
} else console.log(`OK: headroom fine (voiceover's own peak ${db(voPeak).toFixed(1)} dBFS).`);

// ---- Voice clarity --------------------------------------------------------------------------------------
if (tl && fs.existsSync(S.voiceover)) {
  const R = 48000;
  const mixW = decodeMono(input, path.join(S.out, 'verify', 'mix16.wav'), R);
  const voW = decodeMono(S.voiceover, path.join(S.out, 'verify', 'vo16.wav'), R);
  const mix = Float32Array.from({length: mixW.length}, (_, i) => mixW.at(i));
  const vo = Float32Array.from({length: voW.length}, (_, i) => voW.at(i));
  fs.rmSync(path.join(S.out, 'verify', 'mix16.wav'));
  fs.rmSync(path.join(S.out, 'verify', 'vo16.wav'));
  // Align: the lag (±50 ms) that best cancels the voice over the first spoken seconds.
  const w0 = Math.floor(tl.words[0].start * R);
  const span = [w0, Math.min(w0 + 4 * R, vo.length - 1000)];
  let lag = 0;
  let best = Infinity;
  for (let L = -2400; L <= 2400; L++) {
    let e = 0;
    for (let i = span[0]; i < span[1]; i += 2) {
      const m = mix[i + L] ?? 0;
      e += (m - vo[i]) ** 2;
      if (e > best) break;
    }
    if (e < best) {
      best = e;
      lag = L;
    }
  }
  // The voice's gain inside the mix (mono→stereo pan law makes it ≈0.707): least-squares fit over all words.
  let mv = 0;
  let vv = 0;
  for (const w of tl.words)
    for (let i = Math.floor(w.start * R); i < Math.min(Math.ceil(w.end * R), vo.length); i++) {
      mv += (mix[i + lag] ?? 0) * vo[i];
      vv += vo[i] ** 2;
    }
  const g = vv > 0 ? mv / vv : 1;
  const power = (a, b) => {
    let v = 0;
    let bg = 0;
    for (let i = Math.max(0, a); i < Math.min(b, vo.length); i++) {
      const m = mix[i + lag] ?? 0;
      v += (g * vo[i]) ** 2;
      bg += (m - g * vo[i]) ** 2;
    }
    return {v, bg};
  };
  const ratio = ({v, bg}) => 10 * Math.log10(Math.max(v, 1e-12) / Math.max(bg, 1e-12));
  const phrases = tl.phrases.map((ph, k) => {
    const ws = tl.words.filter((w) => w.phrase === k);
    const acc = ws.reduce((t, w) => {
      const p = power(Math.floor(w.start * R), Math.ceil(w.end * R));
      return {v: t.v + p.v, bg: t.bg + p.bg};
    }, {v: 0, bg: 0});
    return {t: ph.start, text: ph.text, r: ratio(acc)};
  });
  const words = tl.words.map((w) => ({t: w.start, text: w.text, r: ratio(power(Math.floor(w.start * R), Math.ceil(w.end * R)))}));
  const worstP = [...phrases].sort((a, b) => a.r - b.r);
  const worstW = [...words].sort((a, b) => a.r - b.r).slice(0, 5);
  const median = [...phrases].sort((a, b) => a.r - b.r)[Math.floor(phrases.length / 2)].r;
  const fmt = (x) => `  ${x.t.toFixed(2)}s (frame ${Math.round(x.t * FPS)}) ${where(Math.floor(x.t))}: ${x.r.toFixed(1)} dB  "${x.text}"`;
  console.log(`Voice clarity (voice-to-background per phrase, align lag ${((lag / R) * 1000).toFixed(1)} ms, voice gain ${g.toFixed(3)}): median ${median.toFixed(1)} dB, worst ${worstP[0].r.toFixed(1)} dB`);
  console.log('Least clear phrases:\n' + worstP.slice(0, 5).map(fmt).join('\n'));
  console.log('Least clear words:\n' + worstW.map(fmt).join('\n'));
  // House standard: the voiceover plays at its original level (stereo copy → gain ≈ 1.0; a mono file would be ≈ 0.707).
  const stereo = fs.existsSync(S.voiceoverStereo);
  if (stereo && Math.abs(g - 1) > 0.05) {
    console.error(`FAIL: voiceover level changed in the mix (gain ${g.toFixed(3)}, expected 1.000). The voice must play at its supplied level.`);
    failed = true;
  } else if (stereo) console.log('OK: voiceover at its original level (gain ' + g.toFixed(3) + ').');
  if (worstP[0].r < MIN_CLARITY_DB) {
    console.error(`FAIL: narration is masked (phrase below ${MIN_CLARITY_DB} dB). Move those cues into pauses or trim them in stories/<slug>/audio.tsx (never turn the voice down).`);
    failed = true;
  } else if (worstP[0].r < TARGET_CLARITY_DB) console.log(`WARN: some phrases below the ${TARGET_CLARITY_DB} dB target.`);
  else console.log('OK: narration clear.');
}
if (failed) process.exit(1);
