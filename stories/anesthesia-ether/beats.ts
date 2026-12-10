/**
 * Every visual + sound sync point, derived from the voiceover word timestamps (timeline.json).
 * All values are ABSOLUTE frames. Scenes subtract their own start (rel(BEATS.x, SCENES.x.from));
 * the audio mix uses them directly. Never hand-time: use fw('word', after) or cue('name') from story.json.
 * If the voiceover changes, re-run `npm run timeline -- anesthesia-ether` and everything re-syncs.
 */
import {cue, f, fw, scene, word, wordEnd} from './timing';

export {word, wordEnd, fw};

export const SCENES = {
  hook: scene('hook'),
  fear: scene('fear'),
  mystery: scene('mystery'),
  substance: scene('substance'),
  discovery: scene('discovery'),
  reveal: scene('reveal'),
  impact: scene('impact'),
};
const S = SCENES;
const a = (sc: keyof typeof S) => S[sc].start;
const fe = (w: string, after = 0) => f(wordEnd(w, after));
const end = (sc: keyof typeof S) => S[sc].from + S[sc].dur;

export const BEATS = {
  hook: {
    start: S.hook.from,
    imagine: f(cue('imagine')),
    surgery: f(cue('surgery1')),
    awakeShot: fw('while') - 6, // shot B: the patient, sitting up on the table, wide awake
    fully: f(cue('fully')),
    awake: f(cue('awake')),
    awakeEnd: fe('awake'),
    trayShot: fw('no') - 6, // shot C: the instrument case opens, steel glints
    sleep: f(cue('sleep')),
    relief: f(cue('relief')),
    surgeonShot: fw('just') - 6, // shot D: the surgeon's silhouette in the light
    you: f(cue('you')),
    surgeon: f(cue('surgeon')),
    surgeonEnd: fe('surgeon'),
    end: end('hook'),
  },
  fear: {
    start: S.fear.from,
    history: f(cue('history1')),
    terrifying: f(cue('terrifying')),
    terrifyingEnd: fe('terrifying'),
    clockShot: fw('before') - 6, // shot B: the clock races
    before: f(cue('before')),
    rushed: f(cue('rushed')),
    galleryShot: fw('because') - 6, // shot C: candlelit gallery watching
    endure: f(cue('endure')),
    pain: fw('pain', a('fear')),
    teamShot: f(cue('surgeons')) - 6, // shot D: the team works fast at the table
    quickly: f(cue('quickly')),
    handsShot: fw('while', a('fear')) - 6, // shot E: hands reach for instruments, the tray
    suffering: f(cue('suffering')),
    sufferingEnd: fe('suffering'),
    end: end('fear'),
  },
  mystery: {
    start: S.mystery.from,
    y1800s: f(cue('y1800s')),
    extraordinary: f(cue('extraordinary')),
    notebookShot: f(cue('scientists')) - 6, // shot B: a candlelit notebook, questions written by hand
    strange: f(cue('strange')),
    whatShot: f(cue('what1')) - 6, // shot C: an empty operating table under one light; eyelids close
    consciousness: f(cue('consciousness')),
    operation: f(cue('operation1')),
    operationEnd: fe('operation', a('mystery')),
    end: end('mystery'),
  },
  substance: {
    start: S.substance.from,
    substance: f(cue('substance1')),
    attention: f(cue('attention')),
    stageShot: fw('it', a('substance')) - 6, // shot B: a volunteer on stage sinks into sleep
    unconscious: f(cue('unconscious1')),
    tableShot: fw('but', a('substance')) - 6, // shot C: the vapour drifts over an empty table
    safely: f(cue('safely')),
    uncertain: f(cue('uncertain')),
    uncertainEnd: fe('uncertain'),
    end: end('substance'),
  },
  discovery: {
    start: S.discovery.from,
    public: f(cue('public')),
    medical: f(cue('medical1')),
    yearShot: f(cue('y1846')) - 10, // shot B: 1846, the patient rests in the operating chair
    y1846: f(cue('y1846')),
    inhaleShot: fw('after', a('discovery')) - 6, // shot C: the dentist holds the glass inhaler
    inhaling: f(cue('inhaling')),
    vapor: f(cue('vapor')),
    operationShot: fw('operation', a('discovery')) - 10, // shot D: the surgeon steps in; the patient stays still
    performed: f(cue('performed')),
    unconscious: f(cue('unconscious2')),
    galleryShot: f(cue('world')) - 22, // shot E: the gallery leans in
    world: f(cue('world')),
    everything: f(cue('everything')),
    change: f(cue('change3')),
    changeEnd: fe('change', a('discovery') + 15),
    end: end('discovery'),
  },
  reveal: {
    start: S.reveal.from,
    took: f(cue('took')),
    massachusetts: f(cue('massachusetts')),
    hospitalEnd: fe('hospital'),
    etherShot: f(cue('substance2')) - 8, // shot B: the inhaler (archival photo) and the name
    ether: f(cue('ether1')),
    etherEnd: fe('ether'),
    domeShot: f(cue('event')) - 10, // shot C: the 1847 daguerreotype in the operating theatre
    dome: f(cue('dome')),
    mortonShot: f(cue('landmark')) - 10, // shot D: the man who gave the ether
    landmark: f(cue('landmark')),
    anesthesia: f(cue('anesthesia2')),
    anesthesiaEnd: fe('anesthesia', a('reveal') + 9),
    end: end('reveal'),
  },
  impact: {
    start: S.impact.from,
    today: f(cue('today')),
    orShot: f(cue('countless')) - 10, // shot B: a modern operating theatre, a calm patient
    countless: f(cue('countless')),
    possible: f(cue('possible')),
    timelineShot: fw('what', a('impact')) - 6, // shot C: 1842 → 1846 → today
    impossible: f(cue('impossible')),
    breakthroughs: f(cue('breakthroughs')),
    pullShot: f(cue('sometimes')) - 6, // shot D: pull back from the theatre
    discoveries: f(cue('discoveries')),
    pain: f(cue('pain3')),
    painEnd: fe('pain', a('impact') + 10),
    end: end('impact'),
  },
};
