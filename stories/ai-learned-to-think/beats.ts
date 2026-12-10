/**
 * Every visual + sound sync point, derived from the voiceover word timestamps (timeline.json).
 * All values are ABSOLUTE frames. Scenes subtract their own start (rel(BEATS.x, SCENES.x.from));
 * the audio mix uses them directly. Never hand-time: use fw('word', after) or cue('name') from story.json.
 * If the voiceover changes, re-run `npm run timeline -- ai-learned-to-think` and everything re-syncs.
 */
import {cue, f, fw, scene, word, wordEnd} from './timing';

export {word, wordEnd, fw};

export const SCENES = {
  hook: scene('hook'),
  mystery: scene('mystery'),
  beginning: scene('beginning'),
  struggle: scene('struggle'),
  breakthrough: scene('breakthrough'),
  reveal: scene('reveal'),
  closing: scene('closing'),
};
const S = SCENES;
const a = (sc: keyof typeof S) => S[sc].start;
const fe = (w: string, after = 0) => f(wordEnd(w, after));

export const BEATS = {
  hook: {
    start: S.hook.from,
    cursor: f(0.05),
    typeA: fw('asking') - 4, // the question types out
    typeB: fe('question'),
    send: fw('and') - 6, // shot B: sent, answer streams
    answerA: fw('getting'),
    answerB: fe('human'),
    human: f(cue('human')),
    montage: fw('it', a('hook') + 5.5) - 6, // shot C: write / images / problems
    write: f(cue('write')),
    images: f(cue('images')),
    problems: f(cue('problems')),
    software: fw('even') - 6, // shot D: code on a laptop
    softwareWord: f(cue('software')),
    overnight: fw('but') - 8, // shot E: pull back, then rewind glitch
    overnightWord: f(cue('overnight')),
    glitch: fe('overnight') + 4,
  },
  mystery: {
    start: S.mystery.from,
    before: fw('before'),
    smartphones: f(cue('smartphones')),
    chatbots: f(cue('chatbots')),
    lab: fw('scientists') - 6, // shot B: the vintage lab
    impossible: f(cue('impossible')),
    questionWord: fw('question', a('mystery')),
    crt: fw('could', a('mystery') + 6) - 10, // shot C: push into the CRT
    typeA: fw('could', a('mystery') + 6),
    typeB: fe('think', a('mystery')),
    think: f(cue('think')),
  },
  beginning: {
    start: S.beginning.from,
    y1950s: f(cue('y1950s')),
    researchers: fw('researchers'),
    board: fw('whether') - 8, // shot B: chalkboard
    imitate: fw('imitate'),
    intelligence: f(cue('intelligence1')),
    solve: fw('they', a('beginning') + 6) - 8, // shot C: search path lights up
    problems: f(cue('problems2')),
    recognize: f(cue('recognize')) - 8, // shot D: pattern recognition on the CRT
    patterns: fw('patterns', a('beginning')),
    learn: f(cue('learn1')),
  },
  struggle: {
    start: S.struggle.from,
    easy: f(cue('easy')),
    limitedShot: fw('computers', a('struggle')) - 8, // shot B
    limited: f(cue('limited')),
    scarce: f(cue('scarce')),
    promisesShot: fw('and', a('struggle') + 4.5) - 8, // shot C
    promises: f(cue('promises')),
    expected: fw('expected'),
    decadesShot: fw('for', a('struggle')) - 8, // shot D: the decade timeline
    decades: f(cue('decades')),
    setbacks: f(cue('setbacks')),
  },
  breakthrough: {
    start: S.breakthrough.from,
    powerful: f(cue('powerful')),
    dataShot: f(cue('massive')) - 8, // shot B: data streams
    massive: f(cue('massive')),
    available: fw('available'),
    netShot: fw('and', a('breakthrough') + 5) - 8, // shot C: neural net builds
    generation: f(cue('generation')),
    learning: fw('learning', a('breakthrough')),
    tilesShot: f(cue('transforming')) - 10, // shot D: patterns across text / image / sound
    transforming: f(cue('transforming')),
    rulesShot: fw('they', a('breakthrough') + 10) - 8, // shot E: rules dissolve
    instructions: f(cue('instructions')),
    paintShot: fw('they', a('breakthrough') + 13.5) - 8, // shot F: canvas paints in, sentence completes
    patterns: fw('patterns', a('breakthrough') + 13),
    information: f(cue('information1')),
    hush: fe('information', a('breakthrough') + 13) + 2, // blackout before the reveal
  },
  reveal: {
    start: S.reveal.from,
    called: f(cue('called')),
    name: f(cue('artificial')),
    nameEnd: fe('intelligence', a('reveal')),
    netShot: fw('and', a('reveal')) - 8,
    generative: f(cue('generative')),
    tilesShot: fw('which', a('reveal')) - 8,
    text: f(cue('text')),
    images: fw('images', a('reveal')),
    audio: fw('audio'),
    more: fw('more', a('reveal') + 9),
    chatShot: fw('in', a('reveal') + 11) - 8,
    y2022: f(cue('y2022')),
    chatgpt: f(cue('chatgpt')),
    millionsShot: fw('into', a('reveal') + 14) - 6,
    millions: f(cue('millions')),
  },
  closing: {
    start: S.closing.from,
    today: f(cue('today')),
    dev: fw('using', a('closing')) - 4, // montage: developer, designer, student, creator
    designer: fw('information', a('closing')) - 2,
    student: fw('interacting') - 6,
    creator: fw('help', a('closing')) - 4,
    create: f(cue('create')),
    map: fw('and', a('closing') + 7) - 8, // shot: networks spread, then the pull back
    beginning: f(cue('beginning')),
    final: fe('beginning', a('closing')) + 10, // visual silence, then the final line
    end: S.closing.from + S.closing.dur,
  },
};
