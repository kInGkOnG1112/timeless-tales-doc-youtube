import type {Bed, Cue, MusicShape} from '../../src/engine/AudioBed';
import {sfx} from '../../src/engine/AudioBed';
import {BEATS, SCENES} from './beats';

const {hook, mystery: my, idea: id, breakthrough: bt, disappearance: ds, reveal: rv, closing: cl} = BEATS;

/**
 * The mix. The engine keeps every cue and bed under the narration (voice-first ceilings), so big hits sit in
 * the pauses: the reveal sub-drop lands in the gap after "Satoshi Nakamoto.", the coin ring after "Bitcoin.".
 * The music drops out entirely before the name.
 */
export const BEDS: Bed[] = [
  {file: sfx('computer-room'), from: 0, to: hook.nobodyShot, volume: 0.3, fadeIn: 20, fadeOut: 20},
  {file: sfx('computer-room'), from: hook.goneShot, to: hook.disappeared + 20, volume: 0.3, fadeIn: 10, fadeOut: 10},
  {file: sfx('city-night'), from: my.start, to: my.tvShot, volume: 0.32, fadeIn: 20, fadeOut: 20},
  {file: sfx('computer-room'), from: my.postShot - 6, to: id.start + 20, volume: 0.25, fadeIn: 20, fadeOut: 20},
  {file: sfx('server-room'), from: bt.ledgerShot, to: bt.start + SCENES.breakthrough.dur, volume: 0.25, fadeIn: 30, fadeOut: 30},
  {file: sfx('computer-room'), from: ds.start, to: ds.start + SCENES.disappearance.dur, volume: 0.28, fadeIn: 30, fadeOut: 40},
  {file: sfx('server-room'), from: cl.start, to: cl.final, volume: 0.16, fadeIn: 30, fadeOut: 30},
];

export const CUES: Cue[] = [
  // Hook: out of black, typing, the network, then the vanishing
  {file: sfx('suspense-drone'), at: 0, volume: 0.22},
  {file: sfx('typing'), at: 12, volume: 0.45, dur: hook.netShot - 12},
  {file: sfx('digital-whoosh'), at: hook.netShot - 6, volume: 0.3},
  {file: sfx('tx-flow'), at: hook.netShot + 6, volume: 0.22},
  {file: sfx('whoosh-2'), at: hook.worldShot - 6, volume: 0.35},
  {file: sfx('tx-blip'), at: hook.worldwide, volume: 0.35},
  {file: sfx('heartbeat'), at: hook.nobodyShot, volume: 0.4},
  {file: sfx('glitch'), at: hook.who - 2, volume: 0.35},
  {file: sfx('typing'), at: hook.goneShot, volume: 0.4, dur: hook.disappeared - hook.goneShot - 4},
  {file: sfx('glitch'), at: hook.disappeared - 4, volume: 0.5},
  {file: sfx('dissolve'), at: hook.disappeared, volume: 0.5},
  {file: sfx('power-down'), at: hook.disappeared + 18, volume: 0.45},
  {file: sfx('sub-drop'), at: hook.disappearedEnd + 4, volume: 0.4},
  // Mystery: 2008, falling markets, a fractured bank, the news, an anonymous post
  {file: sfx('impact-2'), at: my.y2008 - 2, volume: 0.45},
  {file: sfx('whoosh-1'), at: my.screensShot - 6, volume: 0.35},
  {file: sfx('heartbeat'), at: my.crisis - 6, volume: 0.35},
  {file: sfx('impact-2'), at: my.shaken - 2, volume: 0.4},
  {file: sfx('paper'), at: my.trustShot + 8, volume: 0.5},
  {file: sfx('tv-news'), at: my.tvShot, volume: 0.35, dur: my.postShot - my.tvShot + 6},
  {file: sfx('digital-whoosh'), at: my.postShot - 6, volume: 0.35},
  {file: sfx('typing'), at: my.postShot + 6, volume: 0.4, dur: my.online - my.postShot},
  {file: sfx('tx-blip'), at: my.online + 10, volume: 0.35},
  // Idea: a document, value person to person, the bank cracks, a peer network
  {file: sfx('paper'), at: id.proposed - 8, volume: 0.4},
  {file: sfx('coin-shimmer'), at: id.proposed + 2, volume: 0.3},
  {file: sfx('whoosh-2'), at: id.transferShot - 6, volume: 0.35},
  {file: sfx('tx-flow'), at: id.transfer - 4, volume: 0.28},
  {file: sfx('impact-2'), at: id.bank - 2, volume: 0.28},
  {file: sfx('digital-whoosh'), at: id.netShot - 6, volume: 0.25},
  // Breakthrough: 2009, the terminal, cryptography, blocks locking, the network takes over
  {file: sfx('impact-1'), at: bt.y2009 - 2, volume: 0.45},
  {file: sfx('typing'), at: bt.start + 10, volume: 0.4, dur: bt.live - bt.start},
  {file: sfx('tx-blip'), at: bt.live + 6, volume: 0.35},
  {file: sfx('crypto-process'), at: bt.cryptography - 4, volume: 0.26, dur: 50},
  {file: sfx('block-lock'), at: bt.ledger, volume: 0.45},
  {file: sfx('block-lock'), at: bt.ledger + 18, volume: 0.4},
  {file: sfx('block-lock'), at: bt.ledger + 36, volume: 0.4},
  {file: sfx('block-lock'), at: bt.txEnd + 4, volume: 0.45},
  {file: sfx('whoosh-1'), at: bt.hubShot - 6, volume: 0.35},
  {file: sfx('glitch'), at: bt.computers - 6, volume: 0.25},
  {file: sfx('tx-flow'), at: bt.network - 4, volume: 0.26},
  {file: sfx('tx-blip'), at: bt.maintain, volume: 0.26},
  // Disappearance: messages, notes, the name dissolving, an empty chair
  {file: sfx('typing'), at: ds.start + 8, volume: 0.4, dur: ds.msgShot - ds.start},
  {file: sfx('tx-blip'), at: ds.msgShot + 2, volume: 0.35},
  {file: sfx('tx-blip'), at: ds.msgShot + 16, volume: 0.3},
  {file: sfx('tx-blip'), at: ds.msgShot + 30, volume: 0.3},
  {file: sfx('typing'), at: ds.projShot + 2, volume: 0.35, dur: ds.stopShot - ds.projShot},
  {file: sfx('dissolve'), at: ds.stopped - 2, volume: 0.5},
  {file: sfx('heartbeat'), at: ds.roomShot + 4, volume: 0.35},
  {file: sfx('dissolve'), at: ds.roomShot + 10, volume: 0.35},
  {file: sfx('riser'), at: rv.start - 150, volume: 0.45, dur: 150},
  // Reveal: silence, the name, the coin, the network spreading, identity unknown, one or many
  {file: sfx('impact-1'), at: rv.name - 1, volume: 0.6},
  {file: sfx('coin-shimmer'), at: rv.name + 2, volume: 0.35},
  {file: sfx('sub-drop'), at: rv.nameEnd + 2, volume: 0.45}, // in the pause after "Nakamoto."
  {file: sfx('whoosh-2'), at: rv.coinShot - 4, volume: 0.35},
  {file: sfx('impact-2'), at: rv.bitcoin - 1, volume: 0.45},
  {file: sfx('coin-shimmer'), at: rv.bitcoinEnd + 2, volume: 0.45}, // in the pause after "Bitcoin."
  {file: sfx('tx-flow'), at: rv.mapShot, volume: 0.4},
  {file: sfx('impact-2'), at: rv.proven - 2, volume: 0.4},
  {file: sfx('whoosh-1'), at: rv.personShot - 6, volume: 0.3},
  {file: sfx('heartbeat'), at: rv.group - 4, volume: 0.35},
  // Closing: coin, people, the world, the question
  {file: sfx('coin-shimmer'), at: cl.start + 6, volume: 0.35},
  {file: sfx('whoosh-2'), at: cl.peopleShot - 4, volume: 0.3},
  {file: sfx('suspense-drone'), at: cl.question - 6, volume: 0.25},
  {file: sfx('sub-drop'), at: cl.whoEnd + 2, volume: 0.4}, // after the final word
];

/** Music: drops to silence before the name, swells on it; thins out under the final question. */
export const MUSIC: MusicShape = {
  hush: {
    frames: [rv.start - 24, rv.start - 2, rv.name - 2, rv.name, cl.who - 16, cl.who + 4, cl.end],
    values: [1, 0, 0, 1, 1, 0.55, 0.35],
  },
  swell: {at: rv.name, values: [1.5, 1.3], end: rv.mapShot + 20},
};
