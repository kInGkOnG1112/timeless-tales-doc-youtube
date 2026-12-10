/**
 * Every visual + sound sync point, derived from the voiceover word timestamps (timeline.json).
 * All values are ABSOLUTE frames. Scenes subtract their own start (rel(BEATS.x, SCENES.x.from));
 * the audio mix uses them directly. Never hand-time: use fw('word', after) or cue('name') from story.json.
 * If the voiceover changes, re-run `npm run timeline -- search-engine-origin` and everything re-syncs.
 */
import {cue, f, fw, scene, word, wordEnd} from './timing';

export {word, wordEnd, fw};

export const SCENES = {
  hook: scene('hook'),
  mystery: scene('mystery'),
  idea: scene('idea'),
  breakthrough: scene('breakthrough'),
  rise: scene('rise'),
  reveal: scene('reveal'),
  closing: scene('closing'),
};
const S = SCENES;
const a = (sc: keyof typeof S) => S[sc].start;
const fe = (w: string, after = 0) => f(wordEnd(w, after));
const end = (sc: keyof typeof S) => S[sc].from + S[sc].dur;

export const BEATS = {
  hook: {
    start: S.hook.from,
    billions: f(cue('billions')),
    type: f(cue('type')),
    wallShot: f(cue('type')) - 6, // shot B: a wall of search boxes typing at once, results stacking
    box: f(cue('box1')),
    boxEnd: fe('box'),
    pastShot: fw('but') - 6, // shot C: glitch back in time: 1990s browser windows pile up
    but: fw('but'),
    internet: f(cue('internet')),
    mazeShot: fw('felt') - 6, // shot D: pull back into a tangled maze of links
    maze: f(cue('maze')),
    mazeEnd: fe('maze'),
    end: end('hook'),
  },
  mystery: {
    start: S.mystery.from,
    y1990s: f(cue('y1990s')),
    windowsShot: fw('web', a('mystery')) - 6, // shot B: browser windows multiply
    growing: f(cue('growing1')),
    userShot: fw('but', a('mystery')) - 6, // shot C: a user lost in bad results
    useful: f(cue('useful')),
    difficult: f(cue('difficult')),
    enginesShot: f(cue('engines')) - 14, // shot D: a 1990s search page, results flood in
    existed: f(cue('existed')),
    rankShot: fw('yet') - 6, // shot E: which result goes first? rows shuffle
    deciding: f(cue('deciding')),
    first: f(cue('first')),
    challenge: f(cue('challenge')),
    end: end('mystery'),
  },
  idea: {
    start: S.idea.from,
    students: f(cue('students')),
    labShot: fw('believed') - 4, // shot B: two silhouettes at their monitors
    better: f(cue('better')),
    countShot: fw('instead') - 6, // shot C: the old way: counting words on a page
    counting: f(cue('counting')),
    webpage: f(cue('webpage')),
    linksShot: fw('what', a('idea')) - 6, // shot D: pages appear, links point at one page
    importance: f(cue('importance1')),
    measured: f(cue('measured')),
    links: f(cue('links1')),
    pointing: f(cue('pointing')),
    end: end('idea'),
  },
  breakthrough: {
    start: S.breakthrough.from,
    developed: f(cue('developed')),
    graphShot: fw('that', a('breakthrough')) - 6, // shot B: a massive web of pages builds
    relationships: f(cue('relationships')),
    signalShot: fw('it', a('breakthrough') + 4) - 6, // shot C: links as votes, important pages swell
    links: f(cue('links2')),
    signals: f(cue('signals')),
    organizeShot: fw('helping') - 6, // shot D: chaos resolves into a clean ranked list
    organize: f(cue('organize')),
    ocean: f(cue('ocean')),
    end: end('breakthrough'),
  },
  rise: {
    start: S.rise.from,
    started: f(cue('started')),
    research: f(cue('research')),
    companyShot: fw('became') - 6, // shot B: a small startup space, the door rolls up
    company: f(cue('company1')),
    serversShot: fw('from', a('rise')) - 6, // shot C: hardware multiplies into a data centre
    small: f(cue('small')),
    service: f(cue('service')),
    servicesShot: fw('that', a('rise') + 7) - 6, // shot D: the box gets faster; answers, businesses
    answers: f(cue('answers')),
    businesses: f(cue('businesses')),
    worldShot: f(cue('explore1')) - 6, // shot E: the network spreads around the world
    explore: f(cue('explore1')),
    access: f(cue('access')),
    seconds: f(cue('seconds')),
    secondsEnd: fe('seconds'),
    end: end('rise'),
  },
  reveal: {
    start: S.reveal.from,
    google: f(cue('google')),
    googleEnd: fe('google'),
    foundersShot: f(cue('larry')) - 10, // shot B: the 2003 photo
    larry: f(cue('larry')),
    sergey: f(cue('sergey')),
    brinEnd: fe('brin'),
    backrubShot: fw('their') - 6, // shot C: the BackRub logo
    backrub: f(cue('backrub')),
    backrubEnd: fe('backrub'),
    interfaceShot: fw('helped', a('reveal')) - 6, // shot D: the 1998 page becomes today's search page
    transform: f(cue('transform')),
    online: f(cue('online2')),
    end: end('reveal'),
  },
  closing: {
    start: S.closing.from,
    today: f(cue('today')),
    anything: f(cue('anything2')),
    montageShot: fw('we', a('closing') + 3) - 6, // shot B: student, traveller, developer, everyone
    exactly: f(cue('exactly')),
    go: f(cue('go')),
    globeShot: f(cue('changed')) - 10, // shot C: zoom out to the global network
    one: f(cue('one3')),
    changed: f(cue('changed')),
    humanity: f(cue('humanity')),
    endShot: fe('information', a('closing') + 9) + 4, // shot D: the caret alone on black
    infoEnd: fe('information', a('closing') + 9),
    end: end('closing'),
  },
};
