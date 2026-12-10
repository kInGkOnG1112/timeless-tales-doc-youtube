import timeline from './timeline.json';
import manifest from './audio-manifest.json';
import {createTiming} from '../../src/engine/timing';

/** Must match the scene ids in story.json. */
export type SceneId = 'hook' | 'history' | 'young' | 'flop' | 'science' | 'training' | 'mexico' | 'jump' | 'legacy' | 'ending';
export const T = createTiming<SceneId, typeof timeline>(timeline, 'fosbury-flop', manifest);
export const {f, scene, cue, cueIn, word, wordEnd, fw, ASSET, TIMELINE, TOTAL_FRAMES} = T;
