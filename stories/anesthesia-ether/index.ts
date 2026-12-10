import type {StoryEntry} from '../../src/engine/story';
import {Reel} from './Reel';
import {Thumbnail} from './Thumbnail';
import {T} from './timing';
import {Cast1846Sheet, ModernCastSheet} from './art/sheets';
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
    {id: 'Cast1846Sheet', component: Cast1846Sheet, props: {}},
    {id: 'ModernCastSheet', component: ModernCastSheet, props: {}},
  ],
};
