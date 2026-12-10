import React from 'react';
import {AudioBed} from '../../src/engine/AudioBed';
import {phrasesOf, ReelShell, type SceneEntry} from '../../src/engine/ReelShell';
import {T} from './timing';
import {BEDS, CUES, MUSIC} from './audio';
import {LOOK} from './art/look';
import {S1Hook} from './scenes/S1Hook';
import {S2Fear} from './scenes/S2Fear';
import {S3Mystery} from './scenes/S3Mystery';
import {S4Substance} from './scenes/S4Substance';
import {S5Discovery} from './scenes/S5Discovery';
import {S6Reveal} from './scenes/S6Reveal';
import {S7Impact} from './scenes/S7Impact';

const SCENES: SceneEntry[] = [
  {id: 'hook', C: S1Hook, fade: 0},
  {id: 'fear', C: S2Fear, fade: 8},
  {id: 'mystery', C: S3Mystery, fade: 8},
  {id: 'substance', C: S4Substance, fade: 8},
  {id: 'discovery', C: S5Discovery, fade: 8},
  {id: 'reveal', C: S6Reveal, fade: 0}, // hard cut out of the darkness
  {id: 'impact', C: S7Impact, fade: 8},
];

/**
 * The reveal's title cards carry these spoken lines on screen, so their captions step aside:
 * "at Massachusetts General Hospital." and "The substance was ether,". ("Ether" stays highlighted in the
 * caption of "the Ether Dome Demonstration,".)
 */
const R = phrasesOf(T, 'reveal');
const HIDDEN = [R[1], R[2]];

export const Reel: React.FC = () => (
  <ReelShell format="portrait" timing={T} scenes={SCENES} hiddenPhrases={HIDDEN} look={LOOK} grain={0.08} audio={<AudioBed timing={T} beds={BEDS} cues={CUES} music={MUSIC} />} />
);
