import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {BEATS, RAPID, SCENES} from './beats';

const {hook, oldworld, idea, struggle, breakthrough: bt, reveal, closing} = BEATS;

/** Looping ambience beds per location. */
export const BEDS: Bed[] = [
  {file: sfx('night-wind'), from: 0, to: SCENES.oldworld.from + 20, volume: 0.3},
  {file: sfx('town-ambience'), from: SCENES.oldworld.from, to: oldworld.distance + 10, volume: 0.3},
  {file: sfx('workshop-ambience'), from: SCENES.idea.from - 10, to: SCENES.breakthrough.from + 30, volume: 0.28},
  {file: sfx('night-wind'), from: bt.message - 10, to: bt.listener + 10, volume: 0.18},
];

/** Every SFX placement, synced to BEATS (absolute frames). */
export const CUES: Cue[] = [
  // Hook
  {file: sfx('static'), at: 0, volume: 0.55, dur: 40},
  {file: sfx('electric-hum'), at: hook.wire, volume: 0.35},
  {file: sfx('impact-1'), at: hook.hundreds - 2, volume: 0.4},
  {file: sfx('whoosh-1'), at: hook.travel - 8, volume: 0.55},
  {file: sfx('pulse'), at: hook.travel + 6, volume: 0.55},
  {file: sfx('whoosh-2'), at: hook.rooms - 6, volume: 0.45},
  {file: sfx('pulse'), at: hook.connect + 18, volume: 0.45},
  {file: sfx('sub-drop'), at: hook.impossible, volume: 0.45},
  // Old world
  {file: sfx('horse-gallop'), at: oldworld.town + 2, volume: 0.6, dur: oldworld.letter - oldworld.town + 6},
  {file: sfx('whoosh-2'), at: oldworld.letter - 4, volume: 0.35},
  {file: sfx('paper-seal'), at: oldworld.seal - 30, volume: 0.75},
  {file: sfx('telegraph'), at: oldworld.telegraph + 2, volume: 0.55, dur: oldworld.distance - oldworld.telegraph + 4},
  {file: sfx('whoosh-1'), at: oldworld.distance - 6, volume: 0.4},
  {file: sfx('clock-tick'), at: oldworld.hours - 4, volume: 0.6, dur: oldworld.days - oldworld.hours + 10},
  {file: sfx('whoosh-2'), at: oldworld.days - 4, volume: 0.35},
  {file: sfx('impact-2'), at: oldworld.weeks, volume: 0.4},
  // Idea
  {file: sfx('electric-hum'), at: idea.inventor - 14, volume: 0.25},
  {file: sfx('shimmer'), at: idea.extraordinary - 4, volume: 0.45},
  {file: sfx('whoosh-1'), at: idea.what - 6, volume: 0.45},
  {file: sfx('electric-hum'), at: idea.voice, volume: 0.35},
  {file: sfx('pulse'), at: idea.travel - 4, volume: 0.6},
  // Struggle
  {file: sfx('whoosh-2'), at: struggle.start + 2, volume: 0.3},
  {file: sfx('wire-clip'), at: struggle.turning + 4, volume: 0.7},
  {file: sfx('spark-2'), at: struggle.turning + 10, volume: 0.6},
  {file: sfx('electric-hum'), at: struggle.signals, volume: 0.3},
  {file: sfx('heartbeat'), at: struggle.difficult - 8, volume: 0.35},
  ...RAPID.filter((c) => c.kind === 'spark' || c.kind === 'clip').map((c, i) => ({
    file: sfx(c.kind === 'spark' ? (i % 2 ? 'spark-1' : 'spark-2') : 'wire-clip'),
    at: c.from,
    volume: 0.45,
    dur: 20,
  })),
  {file: sfx('riser'), at: struggle.breakthrough - 180, volume: 0.4, dur: 182},
  {file: sfx('impact-1'), at: struggle.breakthrough, volume: 0.5},
  {file: sfx('shimmer'), at: struggle.breakthrough + 2, volume: 0.45},
  // Breakthrough
  {file: sfx('heartbeat'), at: bt.start + 6, volume: 0.45},
  {file: sfx('electric-hum'), at: bt.history - 10, volume: 0.4},
  {file: sfx('pulse'), at: bt.message + 10, volume: 0.75},
  {file: sfx('whoosh-1'), at: bt.listener - 8, volume: 0.45},
  {file: sfx('impact-2'), at: bt.heard, volume: 0.38},
  {file: sfx('sub-drop'), at: bt.heard + 3, volume: 0.22},
  // Reveal
  {file: sfx('impact-1'), at: reveal.name, volume: 0.6},
  {file: sfx('shimmer'), at: reveal.name + 2, volume: 0.4},
  {file: sfx('whoosh-2'), at: reveal.phone - 6, volume: 0.45},
  {file: sfx('impact-2'), at: reveal.telephone - 1, volume: 0.5},
  {file: sfx('whoosh-1'), at: reveal.year - 8, volume: 0.45},
  {file: sfx('sub-drop'), at: reveal.y1876, volume: 0.4},
  {file: sfx('shimmer'), at: reveal.revolution - 4, volume: 0.45},
  // Closing
  {file: sfx('whoosh-2'), at: closing.start + 4, volume: 0.35},
  {file: sfx('digital-whoosh'), at: closing.pockets - 16, volume: 0.55},
  {file: sfx('ui-chime'), at: closing.pockets + 4, volume: 0.4},
  {file: sfx('pulse'), at: closing.voice - 6, volume: 0.4},
  {file: sfx('impact-1'), at: closing.final + 4, volume: 0.55},
];

/** Music: hushed for the breakthrough, silent in the blackout before the reveal, swell on the name. */
export const MUSIC: MusicShape = {
  hush: {
    frames: [bt.start - 10, bt.start + 10, bt.heard, bt.heard + 6, bt.blackout, bt.blackout + 8, reveal.name - 1, reveal.name],
    values: [1, 0.45, 0.45, 0.8, 0.8, 0, 0, 1],
  },
  swell: {at: reveal.name, values: [1.4, 1.25], end: reveal.telephone + 30},
};
