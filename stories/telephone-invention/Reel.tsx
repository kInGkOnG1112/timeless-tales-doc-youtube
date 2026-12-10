import React from 'react';
import {AudioBed} from '../../src/engine/AudioBed';
import {phrasesOf, ReelShell, type SceneEntry} from '../../src/engine/ReelShell';
import {T} from './timing';
import {BEDS, CUES, MUSIC} from './audio';
import {S1Hook} from './scenes/S1Hook';
import {S2OldWorld} from './scenes/S2OldWorld';
import {S3Idea} from './scenes/S3Idea';
import {S4Struggle} from './scenes/S4Struggle';
import {S5Breakthrough} from './scenes/S5Breakthrough';
import {S6Reveal} from './scenes/S6Reveal';
import {S7Closing} from './scenes/S7Closing';

const SCENES: SceneEntry[] = [
  {id: 'hook', C: S1Hook, fade: 0},
  {id: 'oldworld', C: S2OldWorld, fade: 8},
  {id: 'idea', C: S3Idea, fade: 8},
  {id: 'struggle', C: S4Struggle, fade: 8},
  {id: 'breakthrough', C: S5Breakthrough, fade: 8},
  {id: 'reveal', C: S6Reveal, fade: 0}, // hard cut out of the blackout
  {id: 'closing', C: S7Closing, fade: 8},
];

/** The name and invention title cards carry the reveal's first two lines on screen, so captions step aside. */
const HIDDEN = phrasesOf(T, 'reveal').slice(0, 2);

export const Reel: React.FC = () => (
  <ReelShell format="portrait" timing={T} scenes={SCENES} hiddenPhrases={HIDDEN} audio={<AudioBed timing={T} beds={BEDS} cues={CUES} music={MUSIC} />} />
);
