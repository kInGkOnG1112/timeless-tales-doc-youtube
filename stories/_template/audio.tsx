import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {BEATS, SCENES} from './beats';

/**
 * The mix for this story. Files not yet generated are skipped (npm run audio / scan -- __SLUG__).
 * SFX are mastered near 0 dBFS: impacts ≤ 0.6, stacked hits ≤ 0.4. render runs check-audio.
 */
export const BEDS: Bed[] = [{file: sfx('ambience'), from: 0, to: SCENES.breakthrough.from + 30, volume: 0.25, fadeIn: 30, fadeOut: 40}];

export const CUES: Cue[] = [
  {file: sfx('whoosh-1'), at: BEATS.context.start - 6, volume: 0.45},
  {file: sfx('whoosh-2'), at: BEATS.idea.start - 6, volume: 0.4},
  {file: sfx('riser'), at: BEATS.breakthrough.start - 180, volume: 0.4, dur: 182},
  {file: sfx('impact-1'), at: BEATS.reveal.start, volume: 0.55},
  {file: sfx('shimmer'), at: BEATS.reveal.start + 2, volume: 0.4},
];

/** Music: silent for the last 8 frames before the reveal, then a swell. Adjust or remove. */
export const MUSIC: MusicShape = {
  hush: {frames: [BEATS.reveal.start - 20, BEATS.reveal.start - 8, BEATS.reveal.start - 1, BEATS.reveal.start], values: [1, 0, 0, 1]},
  swell: {at: BEATS.reveal.start, values: [1.35, 1.2], end: BEATS.reveal.start + 90},
};
