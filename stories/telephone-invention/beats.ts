/**
 * Every visual + sound sync point, derived from the voiceover word timestamps (timeline.json).
 * All values are ABSOLUTE frames. Scenes subtract their own start; the audio mix uses them directly.
 * If the voiceover changes, re-run `npm run timeline -- telephone-invention` and everything re-syncs.
 */
import {cue, f, fw, scene, word, wordEnd} from './timing';

export {word, wordEnd, fw};

const S = {
  hook: scene('hook'),
  oldworld: scene('oldworld'),
  idea: scene('idea'),
  struggle: scene('struggle'),
  breakthrough: scene('breakthrough'),
  reveal: scene('reveal'),
  closing: scene('closing'),
};
export const SCENES = S;

const a = (sc: keyof typeof S) => S[sc].start;

export const BEATS = {
  hook: {
    flash: 9,
    wire: f(0.5),
    hundreds: f(cue('hundreds')),
    travel: fw('without') - 8, // shot B: dolly along the wire
    rooms: fw('before') - 8, // shot C: two rooms
    connect: fw('invention') - 2,
    impossible: f(cue('impossible')),
  },
  oldworld: {
    town: S.oldworld.from,
    y1800s: f(cue('y1800s')),
    letter: fw('letters', a('oldworld')) - 8,
    seal: fw('messengers', a('oldworld')),
    telegraph: fw('coded', a('oldworld')) - 8,
    distance: fw('communication') - 8,
    hours: fw('hours'),
    days: fw('days'),
    weeks: f(cue('weeks')),
  },
  idea: {
    start: S.idea.from,
    inventor: fw('inventor', a('idea')),
    extraordinary: f(cue('extraordinary')),
    what: fw('what', a('idea')) - 8,
    voice: f(cue('voice')),
    travel: fw('travel', a('idea')),
    wire: f(cue('wire1')),
  },
  struggle: {
    start: S.struggle.from,
    unrealistic: fw('unrealistic'),
    turning: fw('turning') - 6,
    signals: fw('signals', a('struggle')),
    difficult: fw('difficult'),
    countless: fw('countless') - 4,
    breakthrough: f(cue('breakthrough')),
  },
  breakthrough: {
    start: S.breakthrough.from,
    history: f(cue('history')),
    message: fw('simple') - 10,
    traveled: fw('traveled', a('breakthrough')),
    wire: f(cue('wire2')),
    listener: fw('and', a('breakthrough') + 5) - 8,
    heard: f(cue('heard')),
    blackout: f(wordEnd('else')) + 4,
  },
  reveal: {
    start: S.reveal.from,
    rise: fw('the', a('reveal')) - 4,
    name: f(cue('alexander')),
    bell: fw('bell'),
    phone: fw('and', a('reveal') + 2) - 6,
    telephone: f(cue('telephone')),
    year: f(cue('y1876')) - 10,
    y1876: f(cue('y1876')),
    experiment: fw('experiment'),
    revolution: f(cue('revolution')),
  },
  closing: {
    start: S.closing.from,
    pockets: f(cue('pockets')),
    sometimes: f(cue('sometimes')),
    voice: fw('voice', a('closing')),
    silent: f(cue('silent')),
    final: f(wordEnd('silent')) + 2,
  },
};

/** Rapid montage in the struggle scene: cuts shrink from ~16 to ~8 frames (absolute frames). */
export type RapidCut = {from: number; to: number; kind: 'clip' | 'spark' | 'sketch' | 'galvo'; seed: string};
export const RAPID: RapidCut[] = (() => {
  const out: RapidCut[] = [];
  const kinds: RapidCut['kind'][] = ['spark', 'sketch', 'clip', 'galvo', 'spark', 'clip', 'sketch', 'spark', 'clip', 'spark'];
  const end = BEATS.struggle.breakthrough;
  let at = BEATS.struggle.countless;
  for (let i = 0; at < end - 4; i++) {
    const d = Math.max(8, Math.round(16 - i * 1.2));
    out.push({from: at, to: Math.min(at + d, end - 2), kind: kinds[i % kinds.length], seed: `r${i}`});
    at += d;
  }
  return out;
})();
