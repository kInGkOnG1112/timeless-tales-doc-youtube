import timeline from './timeline.json';
import manifest from './audio-manifest.json';
import {createTiming} from '../../src/engine/timing';

export type SceneId = 'hook' | 'mystery' | 'discovery' | 'twist' | 'suspense' | 'revelation' | 'closing';
export const T = createTiming<SceneId, typeof timeline>(timeline, 'penicillin-discovery', manifest);
export const {f, scene, cue, cueIn, word, wordEnd, fw, ASSET, TIMELINE, TOTAL_FRAMES} = T;
