/**
 * Every visual + sound sync point, derived from the voiceover word timestamps (timeline.json).
 * All values are ABSOLUTE frames. Scenes subtract their own start (rel(BEATS.x, SCENES.x.from));
 * the audio mix uses them directly. Never hand-time: use fw('word', after) or cue('name') from story.json.
 * If the voiceover changes, re-run `npm run timeline -- voltaic-pile` and everything re-syncs.
 */
import {cue, f, fw, scene, word, wordEnd} from './timing';

export {word, wordEnd, fw};

export const SCENES = {
  hook: scene('hook'),
  mystery: scene('mystery'),
  discovery: scene('discovery'),
  breakthrough: scene('breakthrough'),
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
    powerful: f(cue('powerful')),
    orbitShot: fw('that') - 6, // shot B: slow orbit around the covered object
    world: fw('world'),
    depend: f(cue('depend')),
    handShot: f(cue('yet')) - 6, // shot C: an anonymous hand reaches in
    simple: f(cue('simple1')),
    experiment: f(cue('experiment1')),
    experimentEnd: fe('experiment'),
    end: end('hook'),
  },
  mystery: {
    start: S.mystery.from,
    y200: f(cue('y200')),
    amberShot: f(cue('scientists1')) - 6, // shot B: rubbed amber lifts scraps of paper
    strange: f(cue('strange')),
    forces: fw('forces', a('mystery')),
    glassShot: fw('they', a('mystery')) - 6, // shot C: notes, sketches and glassware
    observe: f(cue('observe')),
    understand: f(cue('understand')),
    studyShot: f(cue('one')) - 6, // shot D: the silhouette studies the experiment
    challenge: f(cue('challenge')),
    knew: f(cue('knew')),
    knewEnd: fe('knew', a('mystery')),
    end: end('mystery'),
  },
  discovery: {
    start: S.discovery.from,
    noticed: f(cue('noticed')),
    unusual: f(cue('unusual')),
    materials: f(cue('materials')),
    stackShot: fw('by', a('discovery')) - 6, // shot B: hands stack small discs (blurred, framed tight)
    arranging: f(cue('arranging')),
    particular: f(cue('particular')),
    notebookShot: fw('he', a('discovery')) - 6, // shot C: trial after trial in the notebook
    discovered: f(cue('discovered')),
    produced: f(cue('produced')),
    again: f(cue('again2')),
    againEnd: fe('again', word('and', a('discovery'))),
    end: end('discovery'),
  },
  breakthrough: {
    start: S.breakthrough.from,
    flash: f(cue('flash')),
    spark: f(cue('spark')),
    sparkEnd: fe('spark'),
    streamShot: fw('it', word('spark')) - 6, // shot B: a stream of light that keeps going
    continuous: f(cue('continuous1')),
    continuousEnd: fe('continuous', word('spark')),
    realizeShot: fw('for', a('breakthrough')) - 6, // shot C: the scientist realises; the light rises
    first: f(cue('first1')),
    practical: f(cue('practical')),
    pushShot: fw('to', a('breakthrough')) - 6, // shot D: push in on the covered object
    steady: f(cue('steady')),
    transform: f(cue('transform')),
    forever: f(cue('forever')),
    foreverEnd: fe('forever'),
    end: end('breakthrough'),
  },
  reveal: {
    start: S.reveal.from,
    scientist: fw('scientist', a('reveal')),
    alessandro: f(cue('alessandro')),
    volta: f(cue('volta')),
    voltaEnd: fe('volta', a('reveal')),
    pileShot: fw('in', a('reveal')) - 6, // shot B: the museum pile, 1800
    y1800: f(cue('y1800')),
    voltaic: f(cue('voltaic')),
    pile: f(cue('pile')),
    modelShot: f(cue('widely')) - 6, // shot C: the reconstruction, orbiting
    first: fw('first', a('reveal')),
    true: f(cue('true')),
    battery: f(cue('battery')),
    flowShot: fw('it', a('reveal')) - 6, // shot D: the current flows
    produced: f(cue('produced2')),
    flow: f(cue('flow')),
    current: f(cue('current')),
    currentEnd: fe('current', a('reveal')),
    end: end('reveal'),
  },
  impact: {
    start: S.impact.from,
    invention: f(cue('invention')),
    door: f(cue('door')),
    cutsShot: fw('to', a('impact')) - 6, // shot B: telegraph → telephone → screens
    centuries: f(cue('centuries')),
    discoveries: f(cue('discoveries')),
    cityShot: fw('and', a('impact')) - 6, // shot C: the city at night, pulling back
    shape: f(cue('shape')),
    technology: f(cue('technology2')),
    technologyEnd: fe('technology', a('impact')),
    end: end('impact'),
  },
};
