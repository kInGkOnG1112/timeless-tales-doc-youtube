import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {BEATS} from './beats';

const {hook: h, mystery: m, idea: i, breakthrough: b, rise: r, reveal: v, closing: c} = BEATS;

/**
 * The mix. The engine keeps every cue and bed under the narration (voice-first ceilings), so the big hits sit
 * in pauses: the glitch after "box.", the sub-drop after "maze.", the logo impact on "Google." with its tail
 * in the pause, the closing sub-drop after the final word. The music cuts out before the reveal.
 */
export const BEDS: Bed[] = [
  {file: sfx('lab-room'), from: m.start, to: m.enginesShot + 10, volume: 0.3, fadeIn: 14, fadeOut: 20},
  {file: sfx('night-campus'), from: i.start, to: i.labShot + 10, volume: 0.35, fadeIn: 14, fadeOut: 12},
  {file: sfx('lab-room'), from: i.labShot, to: i.countShot + 6, volume: 0.25, fadeIn: 10, fadeOut: 14},
  {file: sfx('lab-room'), from: b.start, to: b.graphShot + 10, volume: 0.25, fadeIn: 10, fadeOut: 14},
  {file: sfx('server-room'), from: r.serversShot, to: r.servicesShot + 10, volume: 0.35, fadeIn: 10, fadeOut: 20},
  {file: sfx('city-day'), from: c.start, to: c.globeShot, volume: 0.25, fadeIn: 30, fadeOut: 30},
];

export const CUES: Cue[] = [
  // Hook: a caret, typing, a wall of searches, a rewind into the 1990s, the maze
  {file: sfx('caret-tick'), at: 6, volume: 0.3},
  {file: sfx('caret-tick'), at: 14, volume: 0.25},
  {file: sfx('typing'), at: 36, volume: 0.45, dur: h.wallShot - 36},
  {file: sfx('digital-whoosh'), at: h.wallShot - 4, volume: 0.35},
  {file: sfx('typing'), at: h.wallShot + 4, volume: 0.35, dur: 70},
  {file: sfx('pop'), at: h.wallShot + 10, volume: 0.3},
  {file: sfx('pop'), at: h.wallShot + 22, volume: 0.25},
  {file: sfx('glitch'), at: h.pastShot - 3, volume: 0.5}, // in the pause after "box."
  {file: sfx('window-pops'), at: h.pastShot + 6, volume: 0.35},
  {file: sfx('whoosh-1'), at: h.mazeShot - 8, volume: 0.2},
  {file: sfx('sub-drop'), at: h.mazeEnd + 2, volume: 0.4}, // after "maze."
  // Mystery: 1990s lab, windows multiplying, a lost user, a 1990s search page, results shuffling
  {file: sfx('crt-on'), at: m.start + 2, volume: 0.45},
  {file: sfx('modem'), at: m.start + 14, volume: 0.22, dur: 70},
  {file: sfx('window-pops'), at: m.windowsShot, volume: 0.4},
  {file: sfx('page-load'), at: m.windowsShot + 26, volume: 0.3},
  {file: sfx('typing-retro'), at: m.userShot + 4, volume: 0.35, dur: 50},
  {file: sfx('typing-retro'), at: m.enginesShot + 2, volume: 0.4, dur: 20},
  {file: sfx('page-load'), at: m.enginesShot + 18, volume: 0.35},
  {file: sfx('whoosh-2'), at: m.rankShot - 6, volume: 0.3},
  {file: sfx('reorder'), at: m.rankShot + 10, volume: 0.25},
  {file: sfx('reorder'), at: m.rankShot + 38, volume: 0.25},
  {file: sfx('impact-2'), at: m.challenge + 20, volume: 0.4}, // after "challenge."
  // Idea: night campus, two students, word counting, links pointing at a page
  {file: sfx('typing-retro'), at: i.labShot + 6, volume: 0.3, dur: i.countShot - i.labShot - 6},
  {file: sfx('page-load'), at: i.countShot + 2, volume: 0.3},
  {file: sfx('caret-tick'), at: i.countShot + 14, volume: 0.25},
  {file: sfx('caret-tick'), at: i.countShot + 24, volume: 0.25},
  {file: sfx('caret-tick'), at: i.countShot + 34, volume: 0.25},
  {file: sfx('glitch'), at: i.webpage + 6, volume: 0.25},
  {file: sfx('digital-whoosh'), at: i.linksShot - 6, volume: 0.3},
  {file: sfx('link-ping'), at: i.linksShot + 12, volume: 0.35},
  {file: sfx('link-ping'), at: i.importance, volume: 0.3},
  {file: sfx('data-flow'), at: i.links - 6, volume: 0.12},
  {file: sfx('shimmer'), at: i.end - 3, volume: 0.3}, // after "it?"
  {file: sfx('riser'), at: i.end - 3, volume: 0.25, dur: 16},
  // Breakthrough: code, the web builds, votes flow, the list snaps into order
  {file: sfx('typing-retro'), at: b.start + 2, volume: 0.35, dur: b.graphShot - b.start},
  {file: sfx('whoosh-1'), at: b.graphShot - 6, volume: 0.35},
  {file: sfx('link-ping'), at: b.graphShot + 10, volume: 0.3},
  {file: sfx('link-ping'), at: b.graphShot + 30, volume: 0.28},
  {file: sfx('link-ping'), at: b.graphShot + 50, volume: 0.26},
  {file: sfx('data-flow'), at: b.signalShot, volume: 0.15},
  {file: sfx('reorder'), at: b.organize, volume: 0.45},
  {file: sfx('shimmer'), at: b.organize + 24, volume: 0.3},
  // Rise: the first hardware, the company, servers multiply, services, the world
  {file: sfx('whoosh-2'), at: r.start + 2, volume: 0.3},
  {file: sfx('door-roll'), at: r.companyShot + 2, volume: 0.22},
  {file: sfx('whoosh-1'), at: r.serversShot - 6, volume: 0.35},
  {file: sfx('link-ping'), at: r.serversShot + 8, volume: 0.25},
  {file: sfx('digital-whoosh'), at: r.servicesShot - 6, volume: 0.3},
  {file: sfx('typing'), at: r.servicesShot + 2, volume: 0.35, dur: r.answers - r.servicesShot - 6},
  {file: sfx('pop'), at: r.answers - 4, volume: 0.35},
  {file: sfx('pop'), at: r.businesses - 4, volume: 0.35},
  {file: sfx('pop'), at: r.businesses + 6, volume: 0.3},
  {file: sfx('pop'), at: r.businesses + 12, volume: 0.3},
  {file: sfx('whoosh-2'), at: r.worldShot - 6, volume: 0.2},
  {file: sfx('data-flow'), at: r.worldShot + 4, volume: 0.15},
  {file: sfx('riser'), at: v.start - 150, volume: 0.45, dur: 150},
  // Reveal: darkness, the logo, the photograph, BackRub → Google, 1998 → today
  {file: sfx('caret-tick'), at: v.start + 4, volume: 0.35},
  {file: sfx('caret-tick'), at: v.start + 20, volume: 0.3},
  {file: sfx('impact-1'), at: v.google - 1, volume: 0.6},
  {file: sfx('shimmer'), at: v.google + 2, volume: 0.35},
  {file: sfx('sub-drop'), at: v.googleEnd + 2, volume: 0.45}, // in the pause after "Google."
  {file: sfx('camera-shutter'), at: v.foundersShot + 2, volume: 0.45},
  {file: sfx('whoosh-2'), at: v.backrubShot - 4, volume: 0.3},
  {file: sfx('impact-2'), at: v.backrub - 1, volume: 0.4},
  {file: sfx('glitch'), at: v.backrubEnd + 6, volume: 0.3},
  {file: sfx('digital-whoosh'), at: v.interfaceShot - 4, volume: 0.3},
  {file: sfx('shimmer'), at: v.transform + 6, volume: 0.4},
  // Closing: today, the montage, the world, the caret
  {file: sfx('typing'), at: c.start + 8, volume: 0.35, dur: 50},
  {file: sfx('pop'), at: c.montageShot - 4, volume: 0.3},
  {file: sfx('whoosh-2'), at: c.montageShot + 26, volume: 0.25},
  {file: sfx('whoosh-2'), at: c.montageShot + 54, volume: 0.25},
  {file: sfx('whoosh-2'), at: c.montageShot + 81, volume: 0.25},
  {file: sfx('whoosh-1'), at: c.globeShot - 6, volume: 0.35},
  {file: sfx('sub-drop'), at: c.infoEnd + 4, volume: 0.4}, // after the final word
  {file: sfx('caret-tick'), at: c.endShot + 24, volume: 0.3},
  {file: sfx('caret-tick'), at: c.endShot + 40, volume: 0.25},
];

/** Music: drops to silence before the reveal, swells on the name; fades out under the final caret. */
export const MUSIC: MusicShape = {
  hush: {
    frames: [v.start - 24, v.start - 2, v.google - 2, v.google, c.globeShot - 10, c.globeShot, c.infoEnd, c.endShot + 6, c.end],
    values: [1, 0, 0, 1, 1, 0.7, 0.7, 1, 0.2],
  },
  swell: {at: v.google, values: [1.5, 1.3], end: v.foundersShot + 40},
};
