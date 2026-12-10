import React from 'react';
import {AudioBed} from '../../src/engine/AudioBed';
import {phrasesOf, ReelShell, type SceneEntry} from '../../src/engine/ReelShell';
import {T} from './timing';
import {BEDS, CUES, MUSIC} from './audio';
import {LOOK} from './art/look';
import {S1Hook} from './scenes/S1Hook';
import {S2Mystery} from './scenes/S2Mystery';
import {S3Discovery} from './scenes/S3Discovery';
import {S4Breakthrough} from './scenes/S4Breakthrough';
import {S5Reveal} from './scenes/S5Reveal';
import {S6Impact} from './scenes/S6Impact';

const SCENES: SceneEntry[] = [
  {id: 'hook', C: S1Hook, fade: 0},
  {id: 'mystery', C: S2Mystery, fade: 8},
  {id: 'discovery', C: S3Discovery, fade: 8},
  {id: 'breakthrough', C: S4Breakthrough, fade: 8},
  {id: 'reveal', C: S5Reveal, fade: 0}, // hard cut out of the darkness
  {id: 'impact', C: S6Impact, fade: 8},
];

/**
 * The reveal's title cards carry these spoken lines on screen, so their captions step aside:
 * "The scientist was Alessandro Volta.", "In 1800, he introduced the voltaic pile," and
 * "the first true electric battery."
 */
const R = phrasesOf(T, 'reveal');
const HIDDEN = [R[0], R[1], R[3]];

export const Reel: React.FC = () => (
  <ReelShell format="portrait" timing={T} scenes={SCENES} hiddenPhrases={HIDDEN} look={LOOK} grain={0.08} audio={<AudioBed timing={T} beds={BEDS} cues={CUES} music={MUSIC} />} />
);
