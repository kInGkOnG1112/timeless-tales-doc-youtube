/**
 * Every visual + sound sync point, derived from the voiceover word timestamps (timeline.json).
 * All values are ABSOLUTE frames. Scenes subtract their own start (rel(BEATS.x, SCENES.x.from));
 * the audio mix uses them directly. Never hand-time: use fw('word', after) or cue('name') from story.json.
 * If the voiceover changes, re-run `npm run timeline -- bitcoin-mystery` and everything re-syncs.
 */
import {cue, f, fw, scene, word, wordEnd} from './timing';

export {word, wordEnd, fw};

export const SCENES = {
  hook: scene('hook'),
  mystery: scene('mystery'),
  idea: scene('idea'),
  breakthrough: scene('breakthrough'),
  disappearance: scene('disappearance'),
  reveal: scene('reveal'),
  closing: scene('closing'),
};
const S = SCENES;
const a = (sc: keyof typeof S) => S[sc].start;
const fe = (w: string, after = 0) => f(wordEnd(w, after));

export const BEATS = {
  hook: {
    start: S.hook.from,
    created: f(cue('created')),
    currency: f(cue('currency')),
    netShot: fw('that') - 6, // shot B: gold glyphs through a dark network, a bank fades behind
    challenge: f(cue('challenge')),
    world: fw('world'),
    worldShot: fw('its') - 6, // shot C: screens light up worldwide
    worldwide: f(cue('worldwide')),
    nobodyShot: fw('but') - 6, // shot D: close on the anonymous silhouette
    nobody: f(cue('nobody1')),
    who: fw('who'),
    goneShot: fw('and') - 6, // shot E: back at the desk; the figure vanishes
    disappeared: f(cue('disappeared')),
    disappearedEnd: fe('disappeared'),
  },
  mystery: {
    start: S.mystery.from,
    y2008: f(cue('y2008')),
    screensShot: fw('facing') - 6, // shot B: trading screens falling
    crisis: f(cue('crisis')),
    trustShot: f(cue('trust')) - 6, // shot C: the bank façade cracks, newspapers fall
    trust: f(cue('trust')),
    shaken: f(cue('shaken')),
    tvShot: fw('was', a('mystery') + 7.5) - 4, // shot D: people watching the news
    idea: f(cue('idea1')),
    postShot: f(cue('idea1')) - 4, // shot E: an anonymous post on an old monitor
    online: f(cue('online1')),
  },
  idea: {
    start: S.idea.from,
    proposed: f(cue('proposed')),
    people: fw('people'),
    transferShot: fw('to', a('idea')) - 6, // shot B: two people, value flows between them
    transfer: f(cue('transfer')),
    internet: f(cue('internet')),
    without: fw('without'),
    bank: f(cue('bank')),
    netShot: fw('or', a('idea')) - 4, // shot C: no controller — the peer network
    controlling: f(cue('controlling')),
  },
  breakthrough: {
    start: S.breakthrough.from,
    y2009: f(cue('y2009')),
    live: f(cue('live')),
    ledgerShot: fw('it', a('breakthrough')) - 6, // shot B: glyphs, then the ledger builds block by block
    cryptography: f(cue('cryptography')),
    ledger: f(cue('ledger')),
    transactions: f(cue('transactions')),
    txEnd: fe('transactions'),
    hubShot: fw('instead') - 6, // shot C: one central authority → many computers
    authority: f(cue('authority')),
    computers: f(cue('computers')),
    network: f(cue('network')),
    maintain: fw('maintain'),
  },
  disappearance: {
    start: S.disappearance.from,
    mysterious: f(cue('mysterious2')),
    msgShot: fw('they', a('disappearance')) - 6, // shot B: message windows
    messages: f(cue('messages')),
    projShot: f(cue('contributed')) - 6, // shot C: project notes on the monitor
    project: fw('project'),
    stopShot: fw('and', a('disappearance') + 7) - 6, // shot D: the username dissolves
    stopped: f(cue('stopped')),
    roomShot: fw('their') - 6, // shot E: the figure fades, the chair stays empty
    identity: f(cue('identity')),
    never: fw('never'),
    established: f(cue('established')),
  },
  reveal: {
    start: S.reveal.from,
    nameWord: fw('name'),
    name: f(cue('satoshi1')),
    nameEnd: fe('nakamoto', a('reveal')),
    coinShot: fw('the', a('reveal') + 2.5) - 6, // shot B: the coin turns to show the symbol
    bitcoin: f(cue('bitcoin')),
    bitcoinEnd: fe('bitcoin'),
    mapShot: fw('to', a('reveal') + 5) - 6, // shot C: the network spreads across the world
    proven: f(cue('proven')),
    idShot: f(cue('proven')) - 2, // shot D: IDENTITY: UNKNOWN
    really: f(cue('really2')),
    personShot: fw('it', a('reveal') + 10) - 6, // shot E: one person … or a group
    person: f(cue('person')),
    group: f(cue('group')),
  },
  closing: {
    start: S.closing.from,
    mysterious: f(cue('mysterious3')),
    peopleShot: fw('a', a('closing') + 1.5) - 6, // shot B: anonymous people around the world
    revolutionary: f(cue('revolutionary')),
    globeShot: fw('and', a('closing')) - 6, // shot C: pull back to the global network
    question: f(cue('question')),
    unanswered: f(cue('unanswered')),
    who: f(cue('who3')),
    whoEnd: fe('nakamoto', a('closing')),
    final: f(cue('who3')) - 8, // fade to black, the question holds
    end: S.closing.from + S.closing.dur,
  },
};
