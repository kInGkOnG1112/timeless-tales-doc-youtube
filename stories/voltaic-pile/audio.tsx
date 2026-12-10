import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {BEATS} from './beats';

const {hook: h, mystery: m, discovery: d, breakthrough: b, reveal: v, impact: i} = BEATS;

/**
 * The mix (house standard: the voiceover plays at its original level; SFX and music sit as close under it as the
 * engine's voice-first ceilings allow). Nothing electrical before the reveal: candles, cloth, paper, glass,
 * a soft warm pulse and a flowing tone. The first electric hum arrives with the current in Scene 5.
 * Big hits sit in pauses: after "experiment.", the riser into the dark beat before "The scientist was...".
 */
export const BEDS: Bed[] = [
  {file: sfx('drone'), from: 0, to: m.start + 20, volume: 0.4, fadeIn: 10, fadeOut: 30},
  {file: sfx('lab-ambience'), from: 10, to: d.end, volume: 0.4, fadeIn: 30, fadeOut: 20},
  {file: sfx('drone'), from: b.start, to: b.end, volume: 0.35, fadeIn: 20, fadeOut: 10},
  {file: sfx('electric-hum'), from: v.flowShot + 6, to: i.cutsShot, volume: 0.22, fadeIn: 20, fadeOut: 12},
  {file: sfx('city-ambience'), from: i.cityShot - 6, to: i.end, volume: 0.45, fadeIn: 20, fadeOut: 40},
];

export const CUES: Cue[] = [
  // Hook: from black, a candle catches; the orbit; the hand at the cloth
  {file: sfx('candle-light'), at: 4, volume: 0.5},
  {file: sfx('whoosh-1'), at: h.orbitShot - 6, volume: 0.3},
  {file: sfx('cloth-rustle'), at: h.handShot + 30, volume: 0.5},
  {file: sfx('sub-drop'), at: h.experimentEnd + 2, volume: 0.45}, // after "experiment."
  // Mystery: the lab at night; paper lifting toward amber; the quill; the one experiment
  {file: sfx('whoosh-2'), at: m.amberShot - 6, volume: 0.3},
  {file: sfx('paper-flutter'), at: m.strange - 4, volume: 0.55},
  {file: sfx('page-turn'), at: m.glassShot, volume: 0.5},
  {file: sfx('quill'), at: m.glassShot + 6, volume: 0.45, dur: m.studyShot - m.glassShot - 6},
  {file: sfx('glass-clink'), at: m.observe + 10, volume: 0.4},
  {file: sfx('impact-2'), at: m.knewEnd + 2, volume: 0.4}, // after "knew."
  // Discovery: samples, discs placed by hand, trial after trial
  {file: sfx('glass-clink'), at: d.unusual, volume: 0.4},
  {file: sfx('whoosh-2'), at: d.stackShot - 6, volume: 0.3},
  {file: sfx('disc-place'), at: d.stackShot + 12, volume: 0.55},
  {file: sfx('disc-place'), at: d.arranging + 14, volume: 0.5},
  {file: sfx('disc-place'), at: d.particular + 4, volume: 0.5},
  {file: sfx('page-turn'), at: d.notebookShot, volume: 0.5},
  {file: sfx('quill'), at: d.notebookShot + 8, volume: 0.45, dur: d.end - d.notebookShot - 20},
  {file: sfx('riser'), at: d.againEnd - 40, volume: 0.3, dur: b.start - d.againEnd + 44},
  // Breakthrough: one pulse that fades; then the flow that keeps going; the light rises; the push-in
  {file: sfx('pulse'), at: b.flash - 3, volume: 0.6},
  {file: sfx('whoosh-1'), at: b.streamShot - 6, volume: 0.3},
  {file: sfx('flow-tone'), at: b.continuousEnd, volume: 0.5, dur: b.end - b.continuousEnd}, // starts in the pause after "continuous."
  {file: sfx('shimmer'), at: b.continuousEnd, volume: 0.45},
  {file: sfx('light-sweep'), at: b.realizeShot - 4, volume: 0.4},
  {file: sfx('riser'), at: b.foreverEnd - 30, volume: 0.35, dur: v.start - b.foreverEnd + 34}, // builds in the pause
  // Reveal: out of the dark; Volta; 1800; the pile; the current
  {file: sfx('impact-1'), at: v.start + 6, volume: 0.6},
  {file: sfx('film-flicker'), at: v.start + 10, volume: 0.35},
  {file: sfx('whoosh-2'), at: v.pileShot - 4, volume: 0.35},
  {file: sfx('impact-2'), at: v.y1800 - 2, volume: 0.45},
  {file: sfx('shimmer'), at: v.voltaic, volume: 0.4},
  {file: sfx('whoosh-1'), at: v.modelShot - 6, volume: 0.35},
  {file: sfx('impact-1'), at: v.battery - 2, volume: 0.45},
  // Impact: the instruments, the quick cuts, the city
  {file: sfx('light-sweep'), at: i.start + 4, volume: 0.45},
  {file: sfx('telegraph'), at: i.cutsShot + 4, volume: 0.35},
  {file: sfx('whoosh-1'), at: i.cityShot - 6, volume: 0.4},
  {file: sfx('impact-1'), at: i.technologyEnd + 4, volume: 0.45}, // after the final word
];

/** Music: drops away for the dark beat before the reveal, swells on "Volta", resolves and fades with the city. */
export const MUSIC: MusicShape = {
  hush: {
    frames: [0, 20, v.start - 16, v.start, v.volta - 6, v.volta, i.technologyEnd, i.end],
    values: [0.4, 1, 1, 0, 0, 1, 1, 0.5],
  },
  swell: {at: v.volta, values: [1.5, 1.3], end: v.flowShot},
};
