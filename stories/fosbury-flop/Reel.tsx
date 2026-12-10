import React from 'react';
import {AudioBed} from '../../src/engine/AudioBed';
import {ReelShell, type SceneEntry} from '../../src/engine/ReelShell';
import {T} from './timing';
import {BEDS, CUES, MUSIC} from './audio';
import {S01Hook} from './scenes/S01Hook';
import {S02History} from './scenes/S02History';
import {S03Young} from './scenes/S03Young';
import {S04Flop} from './scenes/S04Flop';
import {S05Science} from './scenes/S05Science';
import {S06Training} from './scenes/S06Training';
import {S07Mexico} from './scenes/S07Mexico';
import {S08Jump} from './scenes/S08Jump';
import {S09Legacy} from './scenes/S09Legacy';
import {S10Ending} from './scenes/S10Ending';
import {LOOK} from './art/look';

/** Replace each placeholder with the real scene component as it is written (scenes/S1Hook.tsx …). */
const SCENES: SceneEntry[] = [
  {id: 'hook', C: S01Hook, fade: 0},
  {id: 'history', C: S02History, fade: 8},
  {id: 'young', C: S03Young, fade: 8},
  {id: 'flop', C: S04Flop, fade: 8},
  {id: 'science', C: S05Science, fade: 8},
  {id: 'training', C: S06Training, fade: 8},
  {id: 'mexico', C: S07Mexico, fade: 8},
  {id: 'jump', C: S08Jump, fade: 8},
  {id: 'legacy', C: S09Legacy, fade: 8},
  {id: 'ending', C: S10Ending, fade: 8},
];

export const Reel: React.FC = () => <ReelShell timing={T} scenes={SCENES} look={LOOK} grain={0.07} audio={<AudioBed timing={T} beds={BEDS} cues={CUES} music={MUSIC} />} />;
