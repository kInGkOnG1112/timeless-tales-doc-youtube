import timeline from './timeline.json';
import manifest from './audio-manifest.json';
import {createTiming} from '../../src/engine/timing';

export type SceneId = 'hook' | 'oldworld' | 'idea' | 'struggle' | 'breakthrough' | 'reveal' | 'closing';
export const T = createTiming<SceneId, typeof timeline>(timeline, 'telephone-invention', manifest);
export const {f, scene, cue, cueIn, word, wordEnd, fw, ASSET, TIMELINE, TOTAL_FRAMES} = T;
