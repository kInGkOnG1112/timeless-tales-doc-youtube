import type {StoryEntry} from '../../src/engine/story';
import {CharacterSheet} from '../../src/library/CharacterSheet';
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
  /** composed in doc-reels (1080x1920): staged into the 16:9 frame */
  format: 'portrait',
  stills: [
    {id: 'InventorSheet', component: CharacterSheet, props: {who: 'inventor'}},
    {id: 'ListenerSheet', component: CharacterSheet, props: {who: 'listener'}},
  ],
};
