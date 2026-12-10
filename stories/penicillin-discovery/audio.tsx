import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {BEATS, SCENES} from './beats';

/** Lab ambience until just after the suspense scene begins. */
export const BEDS: Bed[] = [{file: sfx('lab-ambience'), from: 0, to: SCENES.suspense.from + 60, volume: 0.22, fadeIn: 30, fadeOut: 40}];

/** Every SFX placement, synced to BEATS (absolute frames). */
export const CUES: Cue[] = [
  // Hook
  {file: sfx('light-switch-hum'), at: BEATS.hook.beamOn - 4, volume: 0.55},
  {file: sfx('whoosh-3'), at: BEATS.hook.push - 6, volume: 0.6},
  {file: sfx('impact-1'), at: BEATS.hook.hl1, volume: 0.55},
  {file: sfx('sub-drop'), at: BEATS.hook.hl2, volume: 0.45},
  {file: sfx('heartbeat'), at: BEATS.hook.ruined - 10, volume: 0.35},
  // Mystery
  {file: sfx('door-creak'), at: BEATS.mystery.door, volume: 0.55},
  {file: sfx('footsteps'), at: BEATS.mystery.walk, volume: 0.6, dur: 120},
  {file: sfx('whoosh-2'), at: BEATS.mystery.year - 4, volume: 0.45},
  {file: sfx('page-flip'), at: BEATS.mystery.notebook + 2, volume: 0.8},
  {file: sfx('glass-set-down'), at: BEATS.mystery.dishes + 6, volume: 0.6},
  {file: sfx('heartbeat'), at: BEATS.mystery.contaminated - 8, volume: 0.4},
  // Discovery
  {file: sfx('whoosh-1'), at: SCENES.discovery.from - 4, volume: 0.5},
  {file: sfx('glass-clink'), at: BEATS.discovery.mold - 6, volume: 0.45},
  {file: sfx('whoosh-3'), at: BEATS.discovery.zoomThrough - 8, volume: 0.6},
  {file: sfx('bubble-micro'), at: BEATS.discovery.zoomThrough + 6, volume: 0.45},
  {file: sfx('bubble-micro'), at: BEATS.discovery.zoomThrough + 90, volume: 0.35},
  {file: sfx('shimmer'), at: BEATS.discovery.disappearing - 6, volume: 0.45},
  // Twist
  {file: sfx('footsteps'), at: SCENES.twist.from, volume: 0.5, dur: 66},
  {file: sfx('glass-clink'), at: BEATS.twist.pickup + 8, volume: 0.75},
  {file: sfx('whoosh-2'), at: BEATS.twist.closer - 6, volume: 0.4},
  {file: sfx('microscope-focus'), at: BEATS.twist.microscope + 14, volume: 0.75},
  {file: sfx('whoosh-1'), at: BEATS.twist.iris - 6, volume: 0.5},
  {file: sfx('impact-2'), at: BEATS.twist.hl2, volume: 0.55},
  // Suspense
  {file: sfx('whoosh-2'), at: BEATS.suspense.notes - 4, volume: 0.45},
  {file: sfx('whoosh-1'), at: BEATS.suspense.light - 6, volume: 0.45},
  {file: sfx('heartbeat'), at: BEATS.suspense.develop - 10, volume: 0.45},
  {file: sfx('whoosh-3'), at: BEATS.suspense.dish - 10, volume: 0.45},
  {file: sfx('riser'), at: BEATS.suspense.pause - 6 * 30 + 6, volume: 0.6},
  // Revelation
  {file: sfx('impact-1'), at: BEATS.revelation.flash, volume: 0.6},
  {file: sfx('shimmer'), at: BEATS.revelation.flash + 2, volume: 0.4},
  {file: sfx('whoosh-3'), at: BEATS.revelation.penicillin - 26, volume: 0.45},
  {file: sfx('impact-2'), at: BEATS.revelation.penicillin + 20, volume: 0.38}, // lands right after the word, in the pause
  {file: sfx('sub-drop'), at: BEATS.revelation.penicillin + 23, volume: 0.22},
  // Closing
  {file: sfx('shimmer'), at: BEATS.closing.start + 6, volume: 0.3},
];

/** Music: dramatic silence from the pause until the revelation flash, then a swell. */
const pauseA = BEATS.suspense.pause;
const flash = BEATS.revelation.flash;
export const MUSIC: MusicShape = {
  hush: {frames: [pauseA - 8, pauseA + 6, flash - 2, flash], values: [1, 0, 0, 1]},
  swell: {at: flash, values: [1.5, 1.35], end: BEATS.revelation.breakthrough + 30},
};
