import timeline from './timeline.json';
import manifest from './audio-manifest.json';
import {createTiming} from '../../src/engine/timing';

/** Must match the scene ids in story.json. */
export type SceneId = 'hook' | 'context' | 'idea' | 'struggle' | 'breakthrough' | 'reveal' | 'closing';
export const T = createTiming<SceneId, typeof timeline>(timeline, '__SLUG__', manifest);
export const {f, scene, cue, cueIn, word, wordEnd, fw, ASSET, TIMELINE, TOTAL_FRAMES} = T;
