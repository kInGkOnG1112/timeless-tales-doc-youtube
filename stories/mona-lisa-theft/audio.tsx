import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {scene, TOTAL_FRAMES, type SceneId} from './timing';
import {phraseIn, wordIn} from './art/sync';

/** Absolute frame where phrase i of a scene starts (P) / ends (PE); A = a spoken word. */
const P = (id: SceneId, i: number) => scene(id).from + phraseIn(id, i);
const PE = (id: SceneId, i: number) => scene(id).from + phraseIn(id, i, 'end');
const A = (id: SceneId, w: string, after = 0) => scene(id).from + wordIn(id, w, after);
const S0 = (id: SceneId) => scene(id).from;
const S1 = (id: SceneId) => scene(id).from + scene(id).dur;

/**
 * The mix. House standard: the voiceover plays at its original level (never changed); music is ducked under speech by
 * the engine; beds stay ≤ 0.3; hits sit in the pauses between lines (PE + a few frames), never on a word.
 */
export const BEDS: Bed[] = [
  // 1 heist: dawn museum, then room tone
  {file: sfx('night-museum'), from: 0, to: P('heist', 7), volume: 0.3, fadeIn: 20, fadeOut: 20},
  {file: sfx('museum-bed'), from: P('heist', 7) - 6, to: P('heist', 13), volume: 0.2, fadeIn: 20, fadeOut: 20},
  {file: sfx('crowd-1911'), from: P('heist', 13) - 6, to: P('heist', 15), volume: 0.16},
  // 2 before: today's crowd, then 1911 calm
  {file: sfx('crowd-modern'), from: S0('before'), to: P('before', 6), volume: 0.24, fadeIn: 20, fadeOut: 24},
  {file: sfx('museum-bed'), from: P('before', 6) - 6, to: S1('before'), volume: 0.2, fadeIn: 24},
  // 3 the man: workshop
  {file: sfx('workshop-bed'), from: S0('man'), to: P('man', 8), volume: 0.22, fadeIn: 24},
  {file: sfx('museum-bed'), from: P('man', 8) - 6, to: S1('man'), volume: 0.16},
  // 4 theft: closing, night, dawn
  {file: sfx('museum-bed'), from: S0('theft'), to: P('theft', 5), volume: 0.2, fadeOut: 40},
  {file: sfx('night-museum'), from: P('theft', 4), to: P('theft', 9), volume: 0.3, fadeIn: 40},
  {file: sfx('clock-tick'), from: P('theft', 5), to: P('theft', 9), volume: 0.2, fadeIn: 20, fadeOut: 20},
  {file: sfx('night-museum'), from: P('theft', 9) - 6, to: S1('theft'), volume: 0.16},
  // 5 wall: the room, police, the growing crowd
  {file: sfx('museum-bed'), from: S0('wall'), to: P('wall', 8), volume: 0.2, fadeIn: 20},
  {file: sfx('police-bed'), from: P('wall', 8) - 6, to: P('wall', 13), volume: 0.2},
  {file: sfx('crowd-1911'), from: P('wall', 15) - 6, to: S1('wall'), volume: 0.18, fadeIn: 60},
  // 6 investigation: press, street, police office
  {file: sfx('press-bed'), from: S0('investigation'), to: P('investigation', 2), volume: 0.26, fadeIn: 10},
  {file: sfx('street-1911'), from: P('investigation', 2) - 6, to: P('investigation', 5), volume: 0.24},
  {file: sfx('police-bed'), from: P('investigation', 5) - 6, to: P('investigation', 21), volume: 0.18},
  {file: sfx('press-bed'), from: P('investigation', 22) - 6, to: S1('investigation'), volume: 0.2},
  // 7 silence: the room, the clock, then the train
  {file: sfx('room-bed'), from: S0('silence'), to: P('silence', 13), volume: 0.24, fadeIn: 30},
  {file: sfx('clock-tick'), from: P('silence', 3), to: P('silence', 7), volume: 0.16, fadeIn: 20, fadeOut: 20},
  {file: sfx('train-bed'), from: P('silence', 13) - 6, to: S1('silence'), volume: 0.24, fadeIn: 20},
  // 8 florence
  {file: sfx('florence-bed'), from: S0('florence'), to: P('florence', 7), volume: 0.24, fadeIn: 30},
  {file: sfx('room-bed'), from: P('florence', 7) - 6, to: P('florence', 13), volume: 0.2},
  // 9 return: crowds
  {file: sfx('crowd-1911'), from: S0('return') + 10, to: P('return', 13), volume: 0.16, fadeIn: 40},
  {file: sfx('crowd-1911'), from: P('return', 13) - 6, to: S1('return'), volume: 0.14},
  // 10 legacy: today
  {file: sfx('crowd-modern'), from: S0('legacy'), to: P('legacy', 5), volume: 0.16, fadeIn: 30, fadeOut: 30},
  {file: sfx('museum-bed'), from: P('legacy', 5), to: TOTAL_FRAMES, volume: 0.14, fadeIn: 30, fadeOut: 60},
];

export const CUES: Cue[] = [
  /* 1 heist */
  {file: sfx('steps-hall'), at: 4, volume: 0.45},
  {file: sfx('impact-2'), at: P('heist', 1) - 4, volume: 0.32},
  {file: sfx('click'), at: P('heist', 2) - 3, volume: 0.35},
  {file: sfx('click'), at: P('heist', 3) - 3, volume: 0.35},
  {file: sfx('click'), at: P('heist', 4) - 3, volume: 0.35},
  {file: sfx('fabric'), at: PE('heist', 4) + 4, volume: 0.4},
  {file: sfx('steps-hall'), at: P('heist', 7) - 6, volume: 0.3},
  {file: sfx('frame-lift'), at: P('heist', 8) + 2, volume: 0.4},
  {file: sfx('fabric'), at: PE('heist', 8) + 2, volume: 0.35},
  {file: sfx('sub-drop'), at: PE('heist', 9) + 6, volume: 0.4},
  {file: sfx('camera-flash'), at: P('heist', 10) - 2, volume: 0.3},
  {file: sfx('clock-tick'), at: P('heist', 11), volume: 0.25, dur: 120},
  {file: sfx('whoosh-1'), at: PE('heist', 12) + 2, volume: 0.3},
  {file: sfx('camera-flash'), at: P('heist', 14) + 20, volume: 0.28},
  {file: sfx('camera-flash'), at: P('heist', 14) + 47, volume: 0.24},
  {file: sfx('newspaper'), at: P('heist', 14) + 26, volume: 0.35},
  {file: sfx('newspaper'), at: P('heist', 14) + 44, volume: 0.3},
  {file: sfx('stamp'), at: PE('heist', 15) + 4, volume: 0.35},
  {file: sfx('riser'), at: P('heist', 18) - 30, volume: 0.22, dur: 100},
  {file: sfx('impact-1'), at: PE('heist', 19) + 4, volume: 0.45},

  /* 2 before */
  {file: sfx('shutters-modern'), at: P('before', 2), volume: 0.3},
  {file: sfx('whoosh-2'), at: PE('before', 5) + 4, volume: 0.3},
  {file: sfx('shimmer'), at: PE('before', 7) + 4, volume: 0.25},
  {file: sfx('whoosh-1'), at: PE('before', 14) + 2, volume: 0.25},

  /* 3 the man */
  {file: sfx('glass-clink'), at: PE('man', 2) + 4, volume: 0.35},
  {file: sfx('steps-hall'), at: P('man', 3), volume: 0.2},
  {file: sfx('key-lock'), at: PE('man', 6) + 2, volume: 0.3},
  {file: sfx('glass-clink'), at: PE('man', 7) + 4, volume: 0.3},
  {file: sfx('whoosh-2'), at: PE('man', 8) + 2, volume: 0.25},
  {file: sfx('stamp'), at: PE('man', 9) + 4, volume: 0.3},
  {file: sfx('impact-2'), at: PE('man', 15) + 4, volume: 0.3},

  /* 4 theft */
  {file: sfx('typewriter'), at: P('theft', 0), volume: 0.25, dur: 60},
  {file: sfx('key-lock'), at: PE('theft', 1) + 4, volume: 0.35},
  {file: sfx('door-wood'), at: PE('theft', 2) + 2, volume: 0.35},
  {file: sfx('door-wood'), at: PE('theft', 7) + 2, volume: 0.25},
  {file: sfx('heartbeat'), at: PE('theft', 8) - 10, volume: 0.3},
  {file: sfx('shimmer'), at: P('theft', 9) - 6, volume: 0.2},
  {file: sfx('steps-hall'), at: P('theft', 10) - 6, volume: 0.24, dur: 40},
  {file: sfx('impact-2'), at: PE('theft', 11) + 2, volume: 0.3},
  {file: sfx('frame-lift'), at: P('theft', 13) + 30, volume: 0.42},
  {file: sfx('fabric'), at: PE('theft', 13) + 2, volume: 0.35},
  {file: sfx('click'), at: P('theft', 15) - 2, volume: 0.3},
  {file: sfx('click'), at: P('theft', 16) - 2, volume: 0.3},
  {file: sfx('door-wood'), at: PE('theft', 18) + 2, volume: 0.3},
  {file: sfx('sub-drop'), at: PE('theft', 20) + 4, volume: 0.35},

  /* 5 the empty wall */
  {file: sfx('steps-hall'), at: S0('wall') + 4, volume: 0.25},
  {file: sfx('camera-flash'), at: PE('wall', 3) + 4, volume: 0.28},
  {file: sfx('impact-2'), at: PE('wall', 6) + 4, volume: 0.35},
  {file: sfx('key-lock'), at: PE('wall', 7) + 2, volume: 0.3},
  {file: sfx('whistle'), at: PE('wall', 8) + 3, volume: 0.25},
  {file: sfx('newspaper'), at: PE('wall', 10) + 2, volume: 0.3},
  {file: sfx('camera-flash'), at: PE('wall', 11) + 4, volume: 0.25},
  {file: sfx('sub-drop'), at: PE('wall', 17) + 4, volume: 0.3},

  /* 6 investigation */
  {file: sfx('newspaper'), at: P('investigation', 1) + 10, volume: 0.35},
  {file: sfx('newspaper'), at: P('investigation', 1) + 40, volume: 0.3},
  {file: sfx('typewriter'), at: P('investigation', 3), volume: 0.2, dur: 90},
  {file: sfx('riser'), at: P('investigation', 5) - 10, volume: 0.2, dur: 100},
  {file: sfx('pin'), at: P('investigation', 8) + 10, volume: 0.45},
  {file: sfx('pin'), at: P('investigation', 9) + 10, volume: 0.45},
  {file: sfx('impact-2'), at: PE('investigation', 9) + 4, volume: 0.3},
  {file: sfx('key-lock'), at: PE('investigation', 13) + 2, volume: 0.32},
    {file: sfx('stamp'), at: PE('investigation', 19) + 4, volume: 0.45},
  {file: sfx('stamp'), at: PE('investigation', 19) + 14, volume: 0.4},
  {file: sfx('whoosh-1'), at: PE('investigation', 15) + 2, volume: 0.25},
  {file: sfx('newspaper'), at: P('investigation', 23) + 4, volume: 0.3},

  /* 7 two years of silence */
  {file: sfx('trunk-open'), at: P('silence', 2), volume: 0.35},
  {file: sfx('page-flip'), at: P('silence', 3) + 10, volume: 0.3},
  {file: sfx('knock'), at: P('silence', 5) + 2, volume: 0.35},
  {file: sfx('door-wood'), at: P('silence', 5) + 60, volume: 0.2},
  {file: sfx('newspaper'), at: P('silence', 9), volume: 0.28},
  {file: sfx('page-flip'), at: P('silence', 10) + 4, volume: 0.3},
  {file: sfx('trunk-open'), at: P('silence', 12) + 10, volume: 0.25},
  {file: sfx('train-whistle'), at: PE('silence', 13) + 2, volume: 0.35},
  {file: sfx('impact-2'), at: PE('silence', 15) + 4, volume: 0.35},

  /* 8 florence */
  {file: sfx('typewriter'), at: P('florence', 0), volume: 0.22, dur: 60},
  {file: sfx('door-wood'), at: PE('florence', 1) + 4, volume: 0.25},
  {file: sfx('fabric'), at: PE('florence', 3) + 2, volume: 0.25},
  {file: sfx('riser'), at: P('florence', 6) - 20, volume: 0.2, dur: 200},
  {file: sfx('trunk-open'), at: P('florence', 8) + 6, volume: 0.4},
  {file: sfx('shimmer'), at: A('florence', 'light', 8), volume: 0.3},
  {file: sfx('stamp'), at: PE('florence', 11) + 2, volume: 0.45},
  {file: sfx('whistle'), at: P('florence', 13) - 6, volume: 0.25},
  {file: sfx('key-lock'), at: PE('florence', 13) + 4, volume: 0.35},
  {file: sfx('impact-1'), at: PE('florence', 13) + 8, volume: 0.35},

  /* 9 return */
  {file: sfx('train-whistle'), at: PE('return', 1) + 2, volume: 0.3},
  {file: sfx('impact-2'), at: PE('return', 3) + 6, volume: 0.32},
  {file: sfx('camera-flash'), at: PE('return', 4) + 3, volume: 0.28},
  {file: sfx('newspaper'), at: P('return', 9) + 6, volume: 0.3},
  {file: sfx('gavel'), at: PE('return', 13) + 2, volume: 0.35},
  {file: sfx('shimmer'), at: PE('return', 15) + 2, volume: 0.3},

  /* 10 legacy */
  {file: sfx('shutters-modern'), at: PE('legacy', 1) + 3, volume: 0.24},
  {file: sfx('whoosh-2'), at: P('legacy', 2) - 4, volume: 0.25},
  {file: sfx('impact-2'), at: PE('legacy', 8) + 4, volume: 0.28},
  {file: sfx('sub-drop'), at: PE('legacy', 15) + 8, volume: 0.32},
];

/** Hush envelope from [from, to, level] dips: 15-frame ramps in and out. */
function dips(raw: [number, number, number][]): {frames: number[]; values: number[]} {
  const list = [...raw].sort((a, b) => a[0] - b[0]);
  const frames: number[] = [];
  const values: number[] = [];
  list.forEach(([a, b, v], i) => {
    const prev = list[i - 1];
    if (!prev || a - prev[1] > 30) {
      frames.push(a - 15);
      values.push(1);
    }
    frames.push(a, b);
    values.push(v, v);
    const next = list[i + 1];
    if (!next || next[0] - b > 30) {
      frames.push(b + 15);
      values.push(1);
    }
  });
  return {frames, values};
}

export const MUSIC: MusicShape = {
  base: 0.2,
  open: 0.34,
  tracks: [
    {file: 'music/score-1.mp3', at: 0, to: S0('wall') + 6, fade: 18},
    {file: 'music/score-2.mp3', at: S0('wall') - 6, to: S0('florence') + 6, fade: 18},
    {file: 'music/score-3.mp3', at: S0('florence') - 6, to: TOTAL_FRAMES, fade: 30},
  ],
  // near-silence for the escape ("No dramatic alarms…"), a breath before the reveal in Florence
  hush: dips([
    [P('theft', 11) - 4, PE('theft', 12), 0.6],
    [P('wall', 16) - 4, PE('wall', 17), 0.6],
    [P('theft', 21), S1('theft') - 10, 0.35],
    [P('florence', 8), PE('florence', 8), 0.5],
    [P('return', 4) - 4, PE('return', 4), 0.6],
    [P('return', 11) - 4, PE('return', 11), 0.6],
    [P('legacy', 1) - 4, PE('legacy', 1), 0.6],
  ]),
};
