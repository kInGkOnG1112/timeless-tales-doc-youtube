import React from 'react';
import {AudioBed} from '../../src/engine/AudioBed';
import {phrasesOf, ReelShell, type SceneEntry} from '../../src/engine/ReelShell';
import {T} from './timing';
import {BEDS, CUES, MUSIC} from './audio';
import {LOOK} from './art/look';
import {S1Hook} from './scenes/S1Hook';
import {S2Mystery} from './scenes/S2Mystery';
import {S3Beginning} from './scenes/S3Beginning';
import {S4Struggle} from './scenes/S4Struggle';
import {S5Breakthrough} from './scenes/S5Breakthrough';
import {S6Reveal} from './scenes/S6Reveal';
import {S7Closing} from './scenes/S7Closing';

const SCENES: SceneEntry[] = [
  {id: 'hook', C: S1Hook, fade: 0},
  {id: 'mystery', C: S2Mystery, fade: 6},
  {id: 'beginning', C: S3Beginning, fade: 8},
  {id: 'struggle', C: S4Struggle, fade: 8},
  {id: 'breakthrough', C: S5Breakthrough, fade: 8},
  {id: 'reveal', C: S6Reveal, fade: 0}, // hard cut out of the blackout
  {id: 'closing', C: S7Closing, fade: 8},
];

/**
 * Title cards carry these reveal lines on screen, so their captions step aside:
 * "…called Artificial Intelligence", "…generative AI", "In 2022, ChatGPT…".
 */
const R = phrasesOf(T, 'reveal');
const HIDDEN = [R[0], R[1], R[3]];

export const Reel: React.FC = () => (
  <ReelShell format="portrait" timing={T} scenes={SCENES} hiddenPhrases={HIDDEN} look={LOOK} grain={0.08} audio={<AudioBed timing={T} beds={BEDS} cues={CUES} music={MUSIC} />} />
);
