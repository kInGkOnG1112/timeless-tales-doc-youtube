import React from 'react';
import {AudioBed} from '../../src/engine/AudioBed';
import {ReelShell, type SceneEntry} from '../../src/engine/ReelShell';
import {T} from './timing';
import {BEDS, CUES, MUSIC} from './audio';
import {S1Hook} from './scenes/S1Hook';
import {S2Mystery} from './scenes/S2Mystery';
import {S3Discovery} from './scenes/S3Discovery';
import {S4Twist} from './scenes/S4Twist';
import {S5Suspense} from './scenes/S5Suspense';
import {S6Revelation} from './scenes/S6Revelation';
import {S7Closing} from './scenes/S7Closing';

const SCENES: SceneEntry[] = [
  {id: 'hook', C: S1Hook, fade: 0},
  {id: 'mystery', C: S2Mystery, fade: 8},
  {id: 'discovery', C: S3Discovery, fade: 8},
  {id: 'twist', C: S4Twist, fade: 8},
  {id: 'suspense', C: S5Suspense, fade: 8},
  {id: 'revelation', C: S6Revelation, fade: 0},
  {id: 'closing', C: S7Closing, fade: 6},
];

/** The closing scene writes its own words on screen, so captions are hidden there (scene index 6). */
export const Reel: React.FC = () => (
  <ReelShell format="portrait" timing={T} scenes={SCENES} grain={0.11} hiddenScenes={[6]} audio={<AudioBed timing={T} beds={BEDS} cues={CUES} music={MUSIC} />} />
);
