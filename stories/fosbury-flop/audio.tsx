import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {f, scene, TOTAL_FRAMES, type SceneId} from './timing';
import {phrasesIn, wordIn} from './art/shots';

/** Absolute frame of a spoken word (first occurrence after phrase `after` of scene `id`). */
const A = (id: SceneId, w: string, after: number, end = false) => scene(id).from + wordIn(id, w, after, end);
/** Absolute frame where phrase `i` of scene `id` starts (P) / ends (PE). Shots cut 6 frames before P. */
const P = (id: SceneId, i: number) => scene(id).from + phrasesIn(id)[i].from;
const PE = (id: SceneId, i: number) => scene(id).from + phrasesIn(id)[i].to;
const S0 = (id: SceneId) => scene(id).from;
const S1 = (id: SceneId) => scene(id).from + scene(id).dur;

/**
 * The mix (house standard: the voiceover plays at its original level; SFX, beds and music sit under it through the
 * engine's voice-first ceilings). The score is five compositions placed on the acts. Before the 2.24 m clearance the
 * music stops completely: only a hushed stadium, a heartbeat and slow-motion footsteps until "He had done it."
 */
export const BEDS: Bed[] = [
  // hook: a hushed night stadium, then the crowd
  {file: sfx('night-bed'), from: 0, to: P('hook', 10), volume: 0.35, fadeIn: 30, fadeOut: 20},
  {file: sfx('crowd-bed'), from: P('hook', 10) - 6, to: P('hook', 13), volume: 0.3},
  {file: sfx('field-bed'), from: P('hook', 14) - 6, to: P('hook', 15), volume: 0.35},
  // history: an old projector over the sepia film
  {file: sfx('film-projector'), from: P('history', 1) - 6, to: P('history', 13), volume: 0.22, fadeIn: 20, fadeOut: 30},
  {file: sfx('field-bed'), from: P('history', 17) - 6, to: P('young', 0), volume: 0.3},
  // young: Medford
  {file: sfx('field-bed'), from: P('young', 1) - 6, to: P('young', 22), volume: 0.35},
  // flop: indoor meets
  {file: sfx('gym-bed'), from: P('flop', 2) - 6, to: P('flop', 17), volume: 0.28},
  // science: the lab
  {file: sfx('lab-bed'), from: S0('science'), to: P('science', 36), volume: 0.2, fadeIn: 30},
  {file: sfx('lab-bed'), from: P('science', 38) - 6, to: S1('science'), volume: 0.25},
  // training
  {file: sfx('gym-bed'), from: P('training', 1) - 6, to: P('training', 5), volume: 0.35},
  {file: sfx('crowd-bed'), from: P('training', 5) - 6, to: P('training', 7), volume: 0.3},
  // mexico: the stadium, then the hush before the jump
  {file: sfx('crowd-bed'), from: S0('mexico') + 40, to: P('mexico', 17), volume: 0.2, fadeIn: 40},
  {file: sfx('night-bed'), from: P('mexico', 17) - 6, to: P('jump', 12), volume: 0.4, fadeIn: 30, fadeOut: 6},
  // jump: after the eruption
  {file: sfx('crowd-bed'), from: P('jump', 12), to: P('jump', 17), volume: 0.35, fadeIn: 4, fadeOut: 40},
  // legacy: a modern stadium
  {file: sfx('crowd-bed'), from: P('legacy', 11) - 6, to: P('legacy', 18), volume: 0.2},
];

export const CUES: Cue[] = [
  /* ---------------- 1 hook */
  {file: sfx('heartbeat'), at: 10, volume: 0.5},
  {file: sfx('whoosh-2'), at: P('hook', 1) - 8, volume: 0.3},
  {file: sfx('bar-fall'), at: P('hook', 6) + 35, volume: 0.5},
  {file: sfx('footsteps-run'), at: P('hook', 7) - 6, volume: 0.5},
  {file: sfx('footsteps-slow'), at: P('hook', 8) - 6, volume: 0.45},
  {file: sfx('takeoff'), at: A('hook', 'throw', 8) - 4, volume: 0.55},
  {file: sfx('whoosh-slowmo'), at: A('hook', 'throw', 8), volume: 0.45},
  {file: sfx('sub-drop'), at: A('hook', 'somehow', 8), volume: 0.5},
  {file: sfx('foam-land'), at: P('hook', 9) + 4, volume: 0.55},
  {file: sfx('crowd-roar'), at: P('hook', 9) + 10, volume: 0.6},
  {file: sfx('camera-flash'), at: P('hook', 9) + 16, volume: 0.4},
  {file: sfx('impact-2'), at: P('hook', 10) - 4, volume: 0.45},
  {file: sfx('shimmer'), at: A('hook', 'dick', 11), volume: 0.45},
  {file: sfx('crowd-puzzled'), at: P('hook', 12), volume: 0.45},
  {file: sfx('rewind'), at: P('hook', 13) - 6, volume: 0.45},
  {file: sfx('bar-fall'), at: P('hook', 14) + 29, volume: 0.5},
  {file: sfx('riser'), at: P('hook', 15) - 150, volume: 0.3, dur: 150},
  {file: sfx('impact-1'), at: P('hook', 15), volume: 0.6},

  /* ---------------- 2 history */
  {file: sfx('whoosh-1'), at: S0('history') + 4, volume: 0.35},
  {file: sfx('whoosh-2'), at: A('history', 'scissors', 4) - 6, volume: 0.35},
  {file: sfx('sand-land'), at: A('history', 'scissors', 4) + 30, volume: 0.4},
  {file: sfx('whoosh-2'), at: A('history', 'straddle', 8) - 6, volume: 0.35},
  {file: sfx('impact-2'), at: A('history', 'perfect', 14), volume: 0.4},
  {file: sfx('shimmer'), at: A('history', 'oregon', 16), volume: 0.4},

  /* ---------------- 3 young */
  {file: sfx('typewriter'), at: A('young', 'born', 0) - 4, volume: 0.4},
  {file: sfx('bar-fall'), at: P('young', 2) + 27, volume: 0.5},
  {file: sfx('bar-fall'), at: P('young', 4) + 49, volume: 0.45},
  {file: sfx('whoosh-1'), at: P('young', 10) - 6, volume: 0.35},
  {file: sfx('shimmer'), at: A('young', 'sky', 14), volume: 0.4},
  {file: sfx('whoosh-slowmo'), at: A('young', 'back', 15) - 6, volume: 0.35},
  {file: sfx('sand-land'), at: A('young', 'legs', 17) + 20, volume: 0.4},
  {file: sfx('riser'), at: A('young', 'to', 23) - 40, volume: 0.25, dur: 90},
  {file: sfx('impact-2'), at: A('young', 'foot', 24), volume: 0.45},

  /* ---------------- 4 flop */
  {file: sfx('crowd-puzzled'), at: P('flop', 1) - 4, volume: 0.5},
  {file: sfx('crowd-gasp'), at: A('flop', 'throw', 3), volume: 0.45},
  {file: sfx('sub-drop'), at: PE('flop', 5) + 2, volume: 0.4},
  {file: sfx('fish-flop'), at: A('flop', 'fish', 6) - 4, volume: 0.45},
  {file: sfx('newspaper'), at: A('flop', 'nickname', 7) - 8, volume: 0.45},
  {file: sfx('impact-1'), at: A('flop', 'fosbury', 7), volume: 0.55},
  {file: sfx('data-blip'), at: A('flop', 'beneath', 8), volume: 0.35},
  {file: sfx('whoosh-1'), at: A('flop', 'physics', 11) - 20, volume: 0.35},
  {file: sfx('foam-land'), at: A('flop', 'upper', 16) - 6, volume: 0.45},
  {file: sfx('shimmer'), at: A('flop', 'foam', 18), volume: 0.4},

  /* ---------------- 5 science */
  {file: sfx('data-blip'), at: P('science', 1) - 4, volume: 0.35},
  {file: sfx('data-blip'), at: A('science', 'average', 3), volume: 0.35},
  {file: sfx('shimmer'), at: A('science', 'center', 4), volume: 0.35},
  {file: sfx('whoosh-2'), at: P('science', 9) - 6, volume: 0.3},
  {file: sfx('data-blip'), at: A('science', 'straddle', 10), volume: 0.35},
  {file: sfx('whoosh-2'), at: P('science', 14) - 6, volume: 0.3},
  {file: sfx('takeoff'), at: A('science', 'launches', 17) - 2, volume: 0.4},
  {file: sfx('sub-drop'), at: A('science', 'bends', 21), volume: 0.45},
  {file: sfx('data-blip'), at: A('science', 'mass', 27), volume: 0.35},
  {file: sfx('whoosh-2'), at: P('science', 29) - 6, volume: 0.3},
  {file: sfx('data-blip'), at: A('science', 'upward', 31), volume: 0.35},
  {file: sfx('impact-2'), at: A('science', 'biomechanics', 33), volume: 0.4},

  /* ---------------- 6 training */
  {file: sfx('newspaper'), at: P('training', 0) + 100, volume: 0.4},
  {file: sfx('takeoff'), at: A('training', 'seven', 3) - 50, volume: 0.4},
  {file: sfx('impact-1'), at: A('training', 'seven', 3), volume: 0.5},
  {file: sfx('crowd-roar'), at: A('training', 'seven', 3) + 8, volume: 0.45},
  {file: sfx('applause'), at: A('training', 'collegiate', 4), volume: 0.4},
  {file: sfx('camera-flash'), at: A('training', 'trials', 6), volume: 0.35},
  {file: sfx('impact-2'), at: A('training', 'third', 7), volume: 0.4},
  {file: sfx('plane'), at: P('training', 12) + 10, volume: 0.4},
  {file: sfx('impact-1'), at: A('training', 'stage', 13) + 6, volume: 0.5},

  /* ---------------- 7 mexico */
  {file: sfx('whoosh-1'), at: S0('mexico'), volume: 0.4},
  {file: sfx('camera-flash'), at: P('mexico', 3) - 4, volume: 0.45},
  {file: sfx('whistle'), at: P('mexico', 5), volume: 0.35},
  {file: sfx('whoosh-2'), at: A('mexico', 'valentin', 8) - 6, volume: 0.3},
  {file: sfx('whoosh-2'), at: A('mexico', 'ed', 8) - 6, volume: 0.3},
  {file: sfx('bar-fall'), at: PE('mexico', 10) + 2, volume: 0.5},
  {file: sfx('crowd-gasp'), at: PE('mexico', 10) + 5, volume: 0.3},
  {file: sfx('foam-land'), at: P('mexico', 11) + 50, volume: 0.45},
  {file: sfx('applause'), at: P('mexico', 11) + 56, volume: 0.4},
  {file: sfx('impact-2'), at: A('mexico', '2.22', 13), volume: 0.45},
  {file: sfx('crowd-roar'), at: A('mexico', 'cleared', 14) + 20, volume: 0.4},
  {file: sfx('sub-drop'), at: PE('mexico', 16) + 2, volume: 0.4},
  {file: sfx('riser'), at: A('mexico', 'bar', 17), volume: 0.3, dur: A('mexico', '2.24', 17) - A('mexico', 'bar', 17)},
  {file: sfx('impact-1'), at: A('mexico', '2.24', 17), volume: 0.55},
  {file: sfx('heartbeat'), at: P('mexico', 19) - 6, volume: 0.55},
  {file: sfx('footsteps-run'), at: A('mexico', 'accelerated', 21) - 6, volume: 0.55},
  {file: sfx('takeoff'), at: A('mexico', 'planted', 23), volume: 0.5},
  {file: sfx('whoosh-slowmo'), at: A('mexico', 'turned', 23), volume: 0.4},

  /* ---------------- 8 jump (no music until "He had done it.") */
  {file: sfx('heartbeat'), at: S0('jump') + 4, volume: 0.6},
  {file: sfx('heartbeat'), at: P('jump', 3) - 20, volume: 0.6},
  {file: sfx('footsteps-slow'), at: A('jump', 'ran', 3), volume: 0.55},
  {file: sfx('takeoff'), at: A('jump', 'launched', 5) - 2, volume: 0.6},
  {file: sfx('whoosh-slowmo'), at: A('jump', 'shoulders', 6), volume: 0.45},
  {file: sfx('whoosh-slowmo'), at: A('jump', 'hips', 8), volume: 0.4},
  {file: sfx('foam-land'), at: A('jump', 'landed', 10), volume: 0.6},
  {file: sfx('bar-rattle'), at: P('jump', 11) - 6, volume: 0.45},
  {file: sfx('impact-1'), at: P('jump', 12) - 2, volume: 0.6},
  {file: sfx('crowd-roar'), at: P('jump', 12) - 2, volume: 0.7},
  {file: sfx('camera-flash'), at: P('jump', 12) + 10, volume: 0.45},
  {file: sfx('shimmer'), at: A('jump', 'olympic', 13), volume: 0.45},
  {file: sfx('impact-2'), at: A('jump', 'gold', 14), volume: 0.45},
  {file: sfx('applause'), at: P('jump', 15), volume: 0.25},
  {file: sfx('bar-fall'), at: P('jump', 21) + 29, volume: 0.45},
  {file: sfx('crowd-gasp'), at: P('jump', 21) + 34, volume: 0.35},
  {file: sfx('film-projector'), at: P('jump', 23) - 6, volume: 0.25, dur: S1('jump') - P('jump', 23)},

  /* ---------------- 9 legacy */
  {file: sfx('whoosh-1'), at: S0('legacy') + 4, volume: 0.35},
  {file: sfx('typewriter'), at: P('legacy', 2) + 10, volume: 0.3},
  {file: sfx('impact-2'), at: A('legacy', '1972', 6), volume: 0.4},
  {file: sfx('shimmer'), at: A('legacy', 'majority', 7), volume: 0.4},
  {file: sfx('takeoff'), at: P('legacy', 11) + 30, volume: 0.35},
  {file: sfx('whoosh-2'), at: P('legacy', 14) - 16, volume: 0.18},
  {file: sfx('impact-1'), at: A('legacy', 'forever', 19), volume: 0.55},

  /* ---------------- 10 ending */
  {file: sfx('shimmer'), at: A('ending', 'ncaa', 1), volume: 0.35},
  {file: sfx('footsteps-slow'), at: P('ending', 4) - 6, volume: 0.35},
  {file: sfx('bar-fall'), at: P('ending', 6) + 29, volume: 0.4},
  {file: sfx('crowd-puzzled'), at: P('ending', 9), volume: 0.4},
  {file: sfx('sub-drop'), at: A('ending', 'mistake', 11), volume: 0.4},
  {file: sfx('shimmer'), at: A('ending', 'copying', 11, true) + 14, volume: 0.45},
  {file: sfx('click'), at: A('ending', 'subscribe', 13) + 14, volume: 0.5},
];

/** Hush envelope from [from, to, level] dips: 15-frame ramps in and out. */
function dips(list: [number, number, number][]): {frames: number[]; values: number[]} {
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

/** Five compositions on the acts (see audio-prompts.json "tracks"); none during the climb to the 2.24 m clearance. */
export const MUSIC: MusicShape = {
  base: 0.2,
  open: 0.34,
  tracks: [
    {file: 'music/score-1.mp3', at: 0, to: S0('flop') + 6, fade: 18},
    {file: 'music/score-2.mp3', at: S0('flop') - 6, to: S0('training') + 6, fade: 18},
    {file: 'music/score-3.mp3', at: S0('training') - 6, to: S0('jump') + 4, fade: 12},
    {file: 'music/score-4.mp3', at: P('jump', 12) - 6, to: S0('legacy') + 6, fade: 4},
    {file: 'music/score-5.mp3', at: S0('legacy') - 6, to: TOTAL_FRAMES, fade: 24},
  ],
  // dip the score under lines that sit on busy moments, and pull it down under the quiet memorial card
  hush: dips([
    [P('flop', 5), PE('flop', 5), 0.5],
    [S0('science') + 20, P('science', 25) - 16, 0.65],
    [P('science', 25), PE('science', 25) + 6, 0.3],
    [PE('science', 25) + 22, S1('science') - 20, 0.65],
    [S0('mexico') + 20, P('mexico', 9) - 16, 0.65],
    [P('mexico', 9), PE('mexico', 10), 0.45],
    [PE('mexico', 10) + 16, S1('mexico'), 0.65],
    [P('jump', 15), PE('jump', 16), 0.6],
    [S0('legacy') + 6, PE('legacy', 1), 0.6],
    [P('legacy', 11), P('legacy', 14) - 16, 0.65],
    [P('legacy', 14), PE('legacy', 14), 0.4],
    [PE('legacy', 14) + 16, PE('legacy', 18), 0.65],
    [P('ending', 3), PE('ending', 3), 0.45],
  ]),
};
void f;
