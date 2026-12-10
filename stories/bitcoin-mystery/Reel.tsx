import React from 'react';
import {AudioBed} from '../../src/engine/AudioBed';
import {phrasesOf, ReelShell, type SceneEntry} from '../../src/engine/ReelShell';
import {T} from './timing';
import {BEDS, CUES, MUSIC} from './audio';
import {LOOK} from './art/look';
import {S1Hook} from './scenes/S1Hook';
import {S2Mystery} from './scenes/S2Mystery';
import {S3Idea} from './scenes/S3Idea';
import {S4Breakthrough} from './scenes/S4Breakthrough';
import {S5Disappearance} from './scenes/S5Disappearance';
import {S6Reveal} from './scenes/S6Reveal';
import {S7Closing} from './scenes/S7Closing';

const SCENES: SceneEntry[] = [
  {id: 'hook', C: S1Hook, fade: 0},
  {id: 'mystery', C: S2Mystery, fade: 6},
  {id: 'idea', C: S3Idea, fade: 8},
  {id: 'breakthrough', C: S4Breakthrough, fade: 8},
  {id: 'disappearance', C: S5Disappearance, fade: 8},
  {id: 'reveal', C: S6Reveal, fade: 0}, // hard cut out of the darkness
  {id: 'closing', C: S7Closing, fade: 8},
];

/**
 * Title cards carry these lines on screen, so their captions step aside:
 * "The name was Satoshi Nakamoto.", "The creation was Bitcoin.", and the final "Who was Satoshi Nakamoto?".
 */
const R = phrasesOf(T, 'reveal');
const C = phrasesOf(T, 'closing');
const HIDDEN = [R[0], R[1], C[3]];

export const Reel: React.FC = () => (
  <ReelShell format="portrait" timing={T} scenes={SCENES} hiddenPhrases={HIDDEN} look={LOOK} grain={0.08} audio={<AudioBed timing={T} beds={BEDS} cues={CUES} music={MUSIC} />} />
);
