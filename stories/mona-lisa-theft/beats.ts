/**
 * Every visual + sound sync point, derived from the voiceover word timestamps (timeline.json).
 * All values are ABSOLUTE frames. Scenes subtract their own start (rel(BEATS.x, SCENES.x.from));
 * the audio mix uses them directly. Never hand-time: use fw('word', after) or cue('name') from story.json.
 * If the voiceover changes, re-run `npm run timeline -- mona-lisa-theft` and everything re-syncs.
 */
import {f, fw, scene, word, wordEnd} from './timing';

export {word, wordEnd, fw};

export const SCENES = {
  heist: scene('heist'),
  before: scene('before'),
  man: scene('man'),
  theft: scene('theft'),
  wall: scene('wall'),
  investigation: scene('investigation'),
  silence: scene('silence'),
  florence: scene('florence'),
  return: scene('return'),
  legacy: scene('legacy'),
};
