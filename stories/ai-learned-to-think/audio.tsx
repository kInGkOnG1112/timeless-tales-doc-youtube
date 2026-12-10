import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {BEATS, SCENES} from './beats';

const {hook, mystery: my, beginning: bg, struggle: st, breakthrough: bt, reveal: rv, closing: cl} = BEATS;

/**
 * The mix. The engine keeps every cue and bed under the narration (voice-first ceilings), so big hits are
 * placed in the pauses: the reveal sub-drop lands in the gap right after "Artificial Intelligence."
 */
export const BEDS: Bed[] = [
  {file: sfx('machine-room'), from: my.lab - 10, to: st.start + SCENES.struggle.dur, volume: 0.32, fadeIn: 30, fadeOut: 40},
  {file: sfx('server-room'), from: bt.powerful - 20, to: bt.hush, volume: 0.32, fadeIn: 20, fadeOut: 12},
  {file: sfx('server-room'), from: cl.start, to: cl.final - 6, volume: 0.18, fadeIn: 30, fadeOut: 30},
];

export const CUES: Cue[] = [
  // Hook: cursor, typing, the reply, the capability montage, then the rewind glitch
  {file: sfx('cursor-tick'), at: hook.cursor, volume: 0.5},
  {file: sfx('cursor-tick'), at: hook.cursor + 16, volume: 0.45},
  {file: sfx('typing'), at: hook.typeA, volume: 0.55, dur: hook.typeB - hook.typeA + 6},
  {file: sfx('ui-answer'), at: hook.send + 2, volume: 0.5},
  {file: sfx('data-burst'), at: hook.answerA + 4, volume: 0.35},
  {file: sfx('digital-whoosh'), at: hook.montage - 6, volume: 0.45},
  {file: sfx('glitch'), at: hook.images - 8, volume: 0.35},
  {file: sfx('digital-pulse'), at: hook.problems - 12, volume: 0.4},
  {file: sfx('whoosh-2'), at: hook.software - 6, volume: 0.4},
  {file: sfx('typing'), at: hook.software + 4, volume: 0.4, dur: 60},
  {file: sfx('processing'), at: hook.software + 16, volume: 0.35, dur: 50},
  {file: sfx('whoosh-1'), at: hook.overnight - 6, volume: 0.4},
  {file: sfx('glitch'), at: hook.glitch, volume: 0.6},
  {file: sfx('sub-drop'), at: hook.glitch + 6, volume: 0.4},
  // Mystery: the years roll back into a 1950s lab; a terminal asks the question
  {file: sfx('digital-whoosh'), at: my.before - 6, volume: 0.4},
  {file: sfx('whoosh-2'), at: my.lab - 6, volume: 0.4},
  {file: sfx('relay-clicks'), at: my.lab + 6, volume: 0.45, dur: 90},
  {file: sfx('heartbeat'), at: my.impossible - 8, volume: 0.35},
  {file: sfx('electric-hum'), at: my.crt, volume: 0.35},
  {file: sfx('teletype'), at: my.typeA, volume: 0.55, dur: my.typeB - my.typeA + 10},
  // Beginning: machines, chalk, a search path, pattern matching
  {file: sfx('impact-1'), at: bg.y1950s - 2, volume: 0.5},
  {file: sfx('relay-clicks'), at: bg.start + 10, volume: 0.45, dur: 80},
  {file: sfx('tape-reel'), at: bg.researchers, volume: 0.45},
  {file: sfx('whoosh-1'), at: bg.board - 6, volume: 0.4},
  {file: sfx('chalk'), at: bg.board + 8, volume: 0.6, dur: 90},
  {file: sfx('chalk'), at: bg.solve + 6, volume: 0.5, dur: 50},
  {file: sfx('shimmer'), at: bg.problems, volume: 0.35},
  {file: sfx('whoosh-2'), at: bg.recognize - 6, volume: 0.35},
  {file: sfx('teletype'), at: bg.patterns, volume: 0.45, dur: 40},
  {file: sfx('digital-pulse'), at: bg.learn, volume: 0.4},
  // Struggle: machines stall, papers pile up, decades pass
  {file: sfx('power-down'), at: st.easy - 16, volume: 0.55},
  {file: sfx('electric-hum'), at: st.limitedShot, volume: 0.35},
  {file: sfx('heartbeat'), at: st.limitedShot + 10, volume: 0.35},
  {file: sfx('glitch'), at: st.promisesShot + 18, volume: 0.3},
  {file: sfx('paper-shuffle'), at: st.promisesShot + 30, volume: 0.55},
  {file: sfx('paper-shuffle'), at: st.promises + 44, volume: 0.45},
  {file: sfx('whoosh-1'), at: st.decadesShot - 6, volume: 0.4},
  {file: sfx('heartbeat'), at: st.decades, volume: 0.35},
  // Breakthrough: power, data, learning — a riser into the blackout
  {file: sfx('digital-whoosh'), at: bt.powerful - 12, volume: 0.5},
  {file: sfx('impact-2'), at: bt.powerful, volume: 0.45},
  {file: sfx('data-burst'), at: bt.massive - 4, volume: 0.5},
  {file: sfx('data-burst'), at: bt.massive + 40, volume: 0.4},
  {file: sfx('processing'), at: bt.netShot, volume: 0.4, dur: 90},
  {file: sfx('digital-pulse'), at: bt.generation, volume: 0.45},
  {file: sfx('glitch'), at: bt.tilesShot, volume: 0.3},
  {file: sfx('ui-answer'), at: bt.tilesShot + 12, volume: 0.35},
  {file: sfx('ui-answer'), at: bt.tilesShot + 30, volume: 0.35},
  {file: sfx('ui-answer'), at: bt.tilesShot + 48, volume: 0.35},
  {file: sfx('glitch'), at: bt.instructions, volume: 0.4},
  {file: sfx('shimmer'), at: bt.paintShot + 6, volume: 0.4},
  {file: sfx('riser'), at: bt.hush - 180, volume: 0.5, dur: 182},
  // Reveal: the name, then generative AI, its outputs, 2022, millions of users
  {file: sfx('impact-1'), at: rv.name - 1, volume: 0.6},
  {file: sfx('shimmer'), at: rv.name + 2, volume: 0.4},
  {file: sfx('sub-drop'), at: rv.nameEnd + 2, volume: 0.45}, // in the pause after "Intelligence."
  {file: sfx('whoosh-2'), at: rv.netShot - 6, volume: 0.4},
  {file: sfx('digital-pulse'), at: rv.generative, volume: 0.45},
  {file: sfx('ui-answer'), at: rv.text - 2, volume: 0.35},
  {file: sfx('ui-answer'), at: rv.images - 2, volume: 0.35},
  {file: sfx('ui-answer'), at: rv.audio - 2, volume: 0.35},
  {file: sfx('ui-answer'), at: rv.more - 2, volume: 0.35},
  {file: sfx('digital-whoosh'), at: rv.chatShot - 8, volume: 0.45},
  {file: sfx('typing'), at: rv.chatShot, volume: 0.4, dur: 20},
  {file: sfx('impact-2'), at: rv.chatgpt - 1, volume: 0.5},
  {file: sfx('ui-chime'), at: rv.chatShot + 26, volume: 0.4},
  {file: sfx('data-burst'), at: rv.millionsShot, volume: 0.45},
  {file: sfx('shimmer'), at: rv.millions, volume: 0.35},
  // Closing: people creating with it, the world connecting, the final line
  {file: sfx('whoosh-2'), at: cl.start + 4, volume: 0.35},
  {file: sfx('typing'), at: cl.start + 10, volume: 0.4, dur: 50},
  {file: sfx('ui-chime'), at: cl.dev + 4, volume: 0.35},
  {file: sfx('whoosh-1'), at: cl.designer - 4, volume: 0.3},
  {file: sfx('whoosh-2'), at: cl.student - 4, volume: 0.3},
  {file: sfx('ui-answer'), at: cl.student + 10, volume: 0.35},
  {file: sfx('digital-pulse'), at: cl.creator, volume: 0.35},
  {file: sfx('data-burst'), at: cl.map, volume: 0.4},
  {file: sfx('shimmer'), at: cl.final - 2, volume: 0.4},
  {file: sfx('sub-drop'), at: cl.final, volume: 0.35},
];

/** Music: silence from the blackout until the name, a swell on it; a dip for the visual silence before the last line. */
export const MUSIC: MusicShape = {
  hush: {
    frames: [bt.hush - 4, bt.hush + 4, rv.name - 2, rv.name, cl.final - 16, cl.final - 6, cl.final + 6],
    values: [1, 0, 0, 1, 1, 0.3, 1],
  },
  swell: {at: rv.name, values: [1.5, 1.3], end: rv.generative + 20},
};
