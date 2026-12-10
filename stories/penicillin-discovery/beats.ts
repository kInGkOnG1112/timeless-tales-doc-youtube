/**
 * Every visual + sound sync point, derived from the voiceover word timestamps (timeline.json).
 * All values are ABSOLUTE frames. Scenes subtract their own start; the audio mix uses them directly.
 * If the voiceover changes, re-run `npm run timeline -- penicillin-discovery` and everything re-syncs.
 */
import {cue, f, fw, scene, word, wordEnd} from './timing';

export {word, wordEnd, fw};

const S = {
  hook: scene('hook'),
  mystery: scene('mystery'),
  discovery: scene('discovery'),
  twist: scene('twist'),
  suspense: scene('suspense'),
  revelation: scene('revelation'),
  closing: scene('closing'),
};
export const SCENES = S;

export const BEATS = {
  hook: {
    beamOn: f(0.35),
    push: f(1.0),
    hl1: f(word('accident')) - 2,
    hl2: f(word('millions')) - 2,
    ruined: f(word('ruined')),
  },
  mystery: {
    door: S.mystery.from + 4,
    walk: S.mystery.from + 10,
    year: f(cue('year')) - 2,
    notebook: f(word('noticed', S.mystery.start)) - 4,
    dishes: f(word('one', S.mystery.start + 3)) - 6,
    contaminated: f(cue('contaminated')),
  },
  discovery: {
    mold: f(cue('mold')),
    zoomThrough: f(cue('unusual')) - 10,
    bacteriaWord: f(word('bacteria', S.discovery.start)),
    disappearing: f(cue('disappearing')),
  },
  twist: {
    hl1: S.twist.from + 8,
    pickup: f(word('but', S.twist.start + 2)) - 4,
    closer: f(cue('closer')),
    microscope: f(cue('realized')) - 6,
    hl2: f(cue('realized')) + 18,
    iris: f(word('stop', S.twist.start)) - 8,
  },
  suspense: {
    notes: f(word('opened', S.suspense.start)) - 4,
    light: f(word('important', S.suspense.start)) - 4,
    hl: f(word('medical', S.suspense.start)) - 6,
    develop: f(cue('yet')) - 4,
    dish: f(word('years', S.suspense.start)) - 2,
    pause: S.suspense.from + S.suspense.dur - 22,
  },
  revelation: {
    flash: f(cue('alexander')) - 1,
    discoveryQ: f(cue('discoveryQ')) - 4,
    penicillin: f(cue('penicillin')) - 1,
    breakthrough: f(cue('breakthrough')) - 2,
  },
  closing: {
    start: S.closing.from,
    words: f(cue('sometimes')),
  },
};
