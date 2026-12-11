import timeline from './timeline.json';
import manifest from './audio-manifest.json';
import {createTiming} from '../../src/engine/timing';

/** Must match the scene ids in story.json. */
export type SceneId = 'heist' | 'before' | 'man' | 'theft' | 'wall' | 'investigation' | 'silence' | 'florence' | 'return' | 'legacy';
export const T = createTiming<SceneId, typeof timeline>(timeline, 'mona-lisa-theft', manifest);
export const {f, scene, cue, cueIn, word, wordEnd, fw, ASSET, TIMELINE, TOTAL_FRAMES} = T;
