import React from 'react';
import {AudioBed} from '../../src/engine/AudioBed';
import {ReelShell, type SceneEntry} from '../../src/engine/ReelShell';
import {T} from './timing';
import {BEDS, CUES, MUSIC} from './audio';
import {S01Heist} from './scenes/S01Heist';
import {S02Before} from './scenes/S02Before';
import {S03Man} from './scenes/S03Man';
import {S04Theft} from './scenes/S04Theft';
import {S05Wall} from './scenes/S05Wall';
import {S06Investigation} from './scenes/S06Investigation';
import {S07Silence} from './scenes/S07Silence';
import {S08Florence} from './scenes/S08Florence';
import {S09Return} from './scenes/S09Return';
import {S10Legacy} from './scenes/S10Legacy';

import {LOOK} from './art/look';

/** Replace each placeholder with the real scene component as it is written (scenes/S1Hook.tsx …). */
const SCENES: SceneEntry[] = [
  {id: 'heist', C: S01Heist, fade: 0},
  {id: 'before', C: S02Before, fade: 8},
  {id: 'man', C: S03Man, fade: 8},
  {id: 'theft', C: S04Theft, fade: 8},
  {id: 'wall', C: S05Wall, fade: 8},
  {id: 'investigation', C: S06Investigation, fade: 8},
  {id: 'silence', C: S07Silence, fade: 8},
  {id: 'florence', C: S08Florence, fade: 8},
  {id: 'return', C: S09Return, fade: 8},
  {id: 'legacy', C: S10Legacy, fade: 8},
];

export const Reel: React.FC = () => <ReelShell timing={T} scenes={SCENES} look={LOOK} grain={0.07} audio={<AudioBed timing={T} beds={BEDS} cues={CUES} music={MUSIC} />} />;
