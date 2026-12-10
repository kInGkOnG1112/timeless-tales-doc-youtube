import type {StoryEntry} from '../../src/engine/story';
import {Reel} from './Reel';
import {Thumbnail} from './Thumbnail';
import {T} from './timing';
import story from './story.json';

export const entry: StoryEntry = {
  slug: T.slug,
  title: story.title,
  durationInFrames: T.TOTAL_FRAMES,
  Reel,
  Thumbnail,
  // stills: [{id: 'HeroSheet', component: CharacterSheet, props: {who: 'inventor'}}],
};
