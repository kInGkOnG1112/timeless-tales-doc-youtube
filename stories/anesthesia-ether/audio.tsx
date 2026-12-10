import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {BEATS} from './beats';

const {hook: h, fear: f, mystery: m, substance: s, discovery: d, reveal: v, impact: i} = BEATS;

/**
 * The mix. The engine keeps every cue and bed under the narration (voice-first ceilings), so the big hits sit
 * in pauses: the heartbeat opens on black, the sub-drop after "surgeon.", the riser into the reveal, the impact
 * on "ether" with its tail in the pause. Fear and mystery in the first half; warm orchestral after the reveal.
 */
export const BEDS: Bed[] = [
  {file: sfx('drone'), from: 0, to: m.start + 20, volume: 0.35, fadeIn: 10, fadeOut: 30},
  {file: sfx('theatre-ambience'), from: f.start, to: f.handsShot, volume: 0.35, fadeIn: 20, fadeOut: 20},
  {file: sfx('hall-ambience'), from: m.start, to: m.notebookShot + 6, volume: 0.3, fadeIn: 20, fadeOut: 14},
  {file: sfx('hall-ambience'), from: s.start, to: s.tableShot + 6, volume: 0.32, fadeIn: 14, fadeOut: 14},
  {file: sfx('drone'), from: s.tableShot - 6, to: d.start + 20, volume: 0.3, fadeIn: 14, fadeOut: 20},
  {file: sfx('theatre-ambience'), from: d.yearShot, to: d.end, volume: 0.32, fadeIn: 14, fadeOut: 20},
  {file: sfx('or-ambience'), from: i.orShot - 20, to: i.end, volume: 0.3, fadeIn: 30, fadeOut: 40},
];

export const CUES: Cue[] = [
  // Hook: heartbeat from black, the hand grips, the case opens, footsteps, the surgeon
  {file: sfx('heartbeat'), at: 0, volume: 0.55},
  {file: sfx('heartbeat'), at: h.awakeShot - 10, volume: 0.45},
  {file: sfx('whoosh-2'), at: h.awakeShot - 6, volume: 0.25},
  {file: sfx('instrument-case'), at: h.trayShot + 2, volume: 0.45},
  {file: sfx('footsteps'), at: h.surgeonShot, volume: 0.4},
  {file: sfx('heartbeat'), at: h.surgeonShot + 30, volume: 0.4},
  {file: sfx('sub-drop'), at: h.surgeonEnd + 2, volume: 0.45}, // after "surgeon.", into the brief silence
  // Fear: the theatre, the racing clock, the gallery, the team at work
  {file: sfx('whoosh-1'), at: f.start - 4, volume: 0.25},
  {file: sfx('clock-fast'), at: f.clockShot, volume: 0.45, dur: f.galleryShot - f.clockShot + 6},
  {file: sfx('whoosh-2'), at: f.galleryShot - 6, volume: 0.25},
  {file: sfx('impact-2'), at: f.endure - 6, volume: 0.3},
  {file: sfx('footsteps-fast'), at: f.teamShot, volume: 0.45},
  {file: sfx('metal-clink'), at: f.teamShot + 20, volume: 0.35},
  {file: sfx('metal-clink'), at: f.teamShot + 44, volume: 0.3},
  {file: sfx('heartbeat'), at: f.handsShot, volume: 0.45},
  {file: sfx('sub-drop'), at: f.sufferingEnd + 2, volume: 0.4}, // after "suffering."
  // Mystery: gas lights come up, a quill writes, the eyes close
  {file: sfx('gaslight'), at: m.extraordinary - 6, volume: 0.4},
  {file: sfx('gaslight'), at: m.extraordinary + 8, volume: 0.3},
  {file: sfx('page-turn'), at: m.notebookShot, volume: 0.4},
  {file: sfx('quill'), at: m.notebookShot + 6, volume: 0.4, dur: m.whatShot - m.notebookShot - 6},
  {file: sfx('whoosh-1'), at: m.whatShot - 6, volume: 0.22},
  {file: sfx('heartbeat-calm'), at: m.consciousness, volume: 0.45},
  // Substance: the glass, the vapour, the volunteer sinks, the vapour over the empty table
  {file: sfx('glass-clink'), at: s.start + 4, volume: 0.45},
  {file: sfx('vapor-hiss'), at: s.start + 14, volume: 0.45},
  {file: sfx('vapor-hiss'), at: s.stageShot + 4, volume: 0.35},
  {file: sfx('heartbeat-calm'), at: s.unconscious, volume: 0.4},
  {file: sfx('glass-set-down'), at: s.tableShot - 2, volume: 0.35},
  {file: sfx('vapor-hiss'), at: s.tableShot + 8, volume: 0.3},
  {file: sfx('riser'), at: d.start - 90, volume: 0.3, dur: 92},
  // Discovery: the crowd gathers, 1846, the inhale, the operation, the gallery leans in
  {file: sfx('footsteps-fast'), at: d.start + 10, volume: 0.3},
  {file: sfx('impact-2'), at: d.y1846 - 2, volume: 0.45},
  {file: sfx('glass-clink'), at: d.inhaleShot + 8, volume: 0.4},
  {file: sfx('breath-in'), at: d.inhaling, volume: 0.4},
  {file: sfx('vapor-hiss'), at: d.vapor - 4, volume: 0.3},
  {file: sfx('heartbeat-calm'), at: d.operationShot + 4, volume: 0.4},
  {file: sfx('metal-clink'), at: d.operationShot + 30, volume: 0.25},
  {file: sfx('riser'), at: d.changeEnd - 50, volume: 0.35, dur: v.start - d.changeEnd + 50}, // builds mostly in the pause after "change."
  // Reveal: out of the dark, the painting; ETHER; the daguerreotype; Morton
  {file: sfx('film-flicker'), at: v.start + 2, volume: 0.35},
  {file: sfx('whoosh-2'), at: v.etherShot - 4, volume: 0.3},
  {file: sfx('impact-1'), at: v.ether - 1, volume: 0.6},
  {file: sfx('shimmer'), at: v.ether + 2, volume: 0.35},
  {file: sfx('sub-drop'), at: v.etherEnd + 4, volume: 0.4},
  {file: sfx('film-flicker'), at: v.domeShot + 2, volume: 0.3},
  {file: sfx('impact-2'), at: v.dome - 2, volume: 0.35},
  {file: sfx('whoosh-1'), at: v.mortonShot - 4, volume: 0.3},
  {file: sfx('shimmer'), at: v.mortonShot + 4, volume: 0.35},
  // Impact: the light sweep into today, the monitor, the timeline, the closing
  {file: sfx('light-sweep'), at: i.start + 6, volume: 0.45},
  {file: sfx('monitor-beep'), at: i.orShot, volume: 0.3, dur: i.timelineShot - i.orShot + 10},
  {file: sfx('whoosh-2'), at: i.timelineShot - 6, volume: 0.25},
  {file: sfx('shimmer'), at: i.timelineShot + 40, volume: 0.25},
  {file: sfx('whoosh-1'), at: i.pullShot - 6, volume: 0.25},
  {file: sfx('monitor-beep'), at: i.pullShot + 4, volume: 0.2, dur: 90},
  {file: sfx('impact-1'), at: i.painEnd + 4, volume: 0.45}, // after the final word
];

/** Music: drops to silence for the dark beat before the reveal, swells on "ether", fades on the last title. */
export const MUSIC: MusicShape = {
  hush: {
    frames: [0, 20, v.start - 26, v.start - 4, v.ether - 3, v.ether, i.painEnd, i.end],
    values: [0.4, 1, 1, 0, 0, 1, 1, 0.5],
  },
  swell: {at: v.ether, values: [1.5, 1.3], end: v.mortonShot + 60},
};
