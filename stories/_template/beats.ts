/**
 * Every visual + sound sync point, derived from the voiceover word timestamps (timeline.json).
 * All values are ABSOLUTE frames. Scenes subtract their own start (rel(BEATS.x, SCENES.x.from));
 * the audio mix uses them directly. Never hand-time: use fw('word', after) or cue('name') from story.json.
 * If the voiceover changes, re-run `npm run timeline -- __SLUG__` and everything re-syncs.
 */
import {f, fw, scene, word, wordEnd} from './timing';

export {word, wordEnd, fw};

export const SCENES = {
  hook: scene('hook'),
  context: scene('context'),
  idea: scene('idea'),
  struggle: scene('struggle'),
  breakthrough: scene('breakthrough'),
  reveal: scene('reveal'),
  closing: scene('closing'),
};

export const BEATS = {
  hook: {start: SCENES.hook.from, flash: f(0.3)},
  context: {start: SCENES.context.from},
  idea: {start: SCENES.idea.from},
  struggle: {start: SCENES.struggle.from},
  breakthrough: {start: SCENES.breakthrough.from},
  // e.g. name: f(cue('name')) once story.json declares "cues": {"name": "<surname>"}
  reveal: {start: SCENES.reveal.from},
  closing: {start: SCENES.closing.from},
};
