// Usage: npm run timeline -- <slug>
// Builds stories/<slug>/timeline.json (+ public/stories/<slug>/captions/timeline.json, narration.srt):
// the single source of timing for the video, derived from the supplied voiceover.
// Priority: (1) captions/override.srt (one cue per phrase), (2) ElevenLabs STT words aligned to the
// exact script, (3) pause detection on the voiceover. The narration text always comes from story.json.
// Cues are declared in story.json: "cues": {"name": "word"} or {"name": {"word": "w", "afterScene": "id"}}.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {ROOT, FFMPEG, norm, story} from './lib.mjs';

const S = story(process.argv[2]);
const script = S.data();
const FPS = 30;
const TAIL = script.tail ?? 1.6; // seconds after the voiceover for the closing fade
const LEAD = script.sceneLead ?? 0.35; // a scene starts this long before its first spoken word
const vo = S.voiceover;
if (!fs.existsSync(vo)) throw new Error('Voiceover missing: ' + vo + ' (npm run prepare-vo -- ' + S.slug + ' "<file.mp3>")');
const probe = spawnSync(FFMPEG, ['-hide_banner', '-i', path.relative(ROOT, vo), '-af', 'silencedetect=noise=-38dB:d=0.25', '-f', 'null', '-'], {
  encoding: 'utf8', cwd: ROOT,
}).stderr;
const times = [...probe.matchAll(/time=(\d+):(\d+):([\d.]+)/g)];
const last = times[times.length - 1];
const duration = +last[1] * 3600 + +last[2] * 60 + +last[3];
const silences = [];
let s0 = null;
for (const m of probe.matchAll(/silence_(start|end): ([\d.]+)/g)) {
  if (m[1] === 'start') s0 = +m[2];
  else if (s0 !== null) {
    silences.push({start: s0, end: +m[2], dur: +m[2] - s0});
    s0 = null;
  }
}
const speechEnd = s0 ?? duration;
const speechStart = silences.length && silences[0].start < 0.05 ? silences.shift().end : 0;

const phrases = [];
script.scenes.forEach((sc, si) => sc.phrases.forEach((text) => phrases.push({text, scene: si})));
const tokens = [];
phrases.forEach((p, pi) => p.text.split(/\s+/).forEach((t) => tokens.push({text: t, phrase: pi, scene: p.scene})));
const hl = new Set(script.highlights);
const weight = (t) => Math.max(2, norm(t).length) + (/[.,?!…]$/.test(t) ? 2 : 0);

function spreadInPhrase(pi, start, end) {
  const toks = tokens.filter((t) => t.phrase === pi);
  const total = toks.reduce((a, t) => a + weight(t.text), 0);
  let acc = start;
  for (const t of toks) {
    const d = ((end - start) * weight(t.text)) / total;
    t.start = acc;
    t.end = acc + d * 0.92;
    acc += d;
  }
}

let mode;
const sttFile = S.stt;
const srtFile = path.join(S.captions, 'override.srt');

if (fs.existsSync(srtFile)) {
  mode = 'srt';
  const cues = [
    ...fs.readFileSync(srtFile, 'utf8').matchAll(/(\d+):(\d+):(\d+)[,.](\d+)\s*-->\s*(\d+):(\d+):(\d+)[,.](\d+)/g),
  ].map((m) => [+m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000, +m[5] * 3600 + +m[6] * 60 + +m[7] + +m[8] / 1000]);
  if (cues.length !== phrases.length)
    throw new Error(`override.srt needs ${phrases.length} cues (one per phrase), found ${cues.length}`);
  phrases.forEach((p, i) => spreadInPhrase(i, cues[i][0], cues[i][1]));
} else if (fs.existsSync(sttFile)) {
  mode = 'stt';
  const stt = JSON.parse(fs.readFileSync(sttFile, 'utf8')).words.filter((w) => w.type === 'word');
  const A = tokens.map((t) => norm(t.text));
  const B = stt.map((w) => norm(w.text));
  const n = A.length;
  const m = B.length;
  const D = Array.from({length: n + 1}, (_, i) => Array.from({length: m + 1}, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= n; i++)
    for (let j = 1; j <= m; j++)
      D[i][j] = Math.min(D[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1), D[i - 1][j] + 1, D[i][j - 1] + 1);
  let i = n;
  let j = m;
  while (i > 0 && j > 0) {
    if (D[i][j] === D[i - 1][j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1)) {
      if (A[i - 1] !== B[j - 1]) tokens[i - 1].mismatch = stt[j - 1].text;
      tokens[i - 1].start = stt[j - 1].start;
      tokens[i - 1].end = stt[j - 1].end;
      i--;
      j--;
    } else if (D[i][j] === D[i - 1][j] + 1) i--;
    else j--;
  }
  for (let k = 0; k < tokens.length; k++) {
    if (tokens[k].start !== undefined) continue;
    let a = k - 1;
    while (a >= 0 && tokens[a].start === undefined) a--;
    let b = k + 1;
    while (b < tokens.length && tokens[b].start === undefined) b++;
    const from = a >= 0 ? tokens[a].end : speechStart;
    const to = b < tokens.length ? tokens[b].start : speechEnd;
    const cnt = b - a - 1;
    const idx = k - a;
    tokens[k].start = from + ((to - from) * (idx - 1)) / cnt;
    tokens[k].end = from + ((to - from) * idx) / cnt;
  }
} else {
  mode = 'pauses';
  const need = phrases.length - 1;
  const cuts = [...silences].sort((a, b) => b.dur - a.dur).slice(0, need).sort((a, b) => a.start - b.start);
  if (cuts.length === need) {
    phrases.forEach((p, i) =>
      spreadInPhrase(i, i === 0 ? speechStart : cuts[i - 1].end, i === need ? speechEnd : cuts[i].start),
    );
  } else {
    const total = tokens.reduce((a, t) => a + weight(t.text), 0);
    let acc = speechStart;
    for (const t of tokens) {
      const d = ((speechEnd - speechStart) * weight(t.text)) / total;
      t.start = acc;
      t.end = acc + d * 0.92;
      acc += d;
    }
  }
}

const words = tokens.map((t) => ({
  text: t.text,
  start: +t.start.toFixed(3),
  end: +t.end.toFixed(3),
  phrase: t.phrase,
  scene: t.scene,
  hl: hl.has(norm(t.text)),
}));
const phraseOut = phrases.map((p, i) => {
  const w = words.filter((x) => x.phrase === i);
  return {text: p.text, scene: p.scene, start: w[0].start, end: w[w.length - 1].end};
});
const total = Math.max(duration, phraseOut.at(-1).end) + TAIL;
const scenes = script.scenes.map((sc, si) => {
  const first = phraseOut.find((p) => p.scene === si);
  if (!first) throw new Error(`scene "${sc.id}" has no phrases`);
  return {id: sc.id, start: si === 0 ? 0 : +(first.start - LEAD).toFixed(3)};
});
scenes.forEach((s, i) => (s.end = i + 1 < scenes.length ? scenes[i + 1].start : +total.toFixed(3)));

const find = (w, after = 0) => words.find((x) => norm(x.text) === w && x.start >= after)?.start;
const sc = (id) => scenes.find((x) => x.id === id).start;
const cues = {};
for (const [name, spec] of Object.entries(script.cues ?? {})) {
  const {word, afterScene} = typeof spec === 'string' ? {word: spec} : spec;
  if (afterScene && !scenes.some((x) => x.id === afterScene)) throw new Error(`cue "${name}": unknown afterScene "${afterScene}"`);
  const v = find(norm(word), afterScene ? sc(afterScene) : 0);
  if (v === undefined) throw new Error(`cue "${name}": word "${word}" not found${afterScene ? ` after scene "${afterScene}"` : ''} — fix story.json cues`);
  cues[name] = v;
}

const out = {
  mode,
  fps: FPS,
  voiceoverFile: path.basename(vo),
  voDuration: +duration.toFixed(3),
  duration: +total.toFixed(3),
  scenes,
  phrases: phraseOut,
  words,
  cues,
};
const json = JSON.stringify(out, null, 2);
fs.mkdirSync(S.captions, {recursive: true});
fs.writeFileSync(path.join(S.captions, 'timeline.json'), json);
fs.writeFileSync(S.timeline, json);

const ts = (s) => {
  const ms = Math.round(s * 1000);
  const p = (v, n = 2) => String(v).padStart(n, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
fs.writeFileSync(
  path.join(S.captions, 'narration.srt'),
  phraseOut.map((p, i) => `${i + 1}\n${ts(p.start)} --> ${ts(p.end + 0.15)}\n${p.text}\n`).join('\n'),
);
if (mode === 'stt') {
  const bad = tokens.filter((t) => t.mismatch !== undefined).map((t) => `"${t.text}" heard as "${t.mismatch}"`);
  console.log(bad.length ? 'Script/transcript differences (captions keep the script text):\n  ' + bad.join('\n  ') : 'Transcript matches the script word for word.');
}
console.log(`mode=${mode} voiceover=${duration.toFixed(2)}s video=${total.toFixed(2)}s`);
console.table(scenes);
console.table(phraseOut.map((p) => ({start: p.start, end: p.end, text: p.text.slice(0, 48)})));
