import React from 'react';
import {AudioBed} from '../../src/engine/AudioBed';
import {ReelShell, type SceneEntry} from '../../src/engine/ReelShell';
import {T} from './timing';
import {BEDS, CUES, MUSIC} from './audio';
import {placeholder} from './scenes/Placeholder';

/** Replace each placeholder with the real scene component as it is written (scenes/S1Hook.tsx …). */
const SCENES: SceneEntry[] = [
  {id: 'hook', C: placeholder('hook'), fade: 0},
  {id: 'context', C: placeholder('context'), fade: 8},
  {id: 'idea', C: placeholder('idea'), fade: 8},
  {id: 'struggle', C: placeholder('struggle'), fade: 8},
  {id: 'breakthrough', C: placeholder('breakthrough'), fade: 8},
  {id: 'reveal', C: placeholder('reveal'), fade: 0},
  {id: 'closing', C: placeholder('closing'), fade: 8},
];

export const Reel: React.FC = () => <ReelShell timing={T} scenes={SCENES} audio={<AudioBed timing={T} beds={BEDS} cues={CUES} music={MUSIC} />} />;
