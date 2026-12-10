import type {StoryEntry} from '../../src/engine/story';
import {PersonSheet} from '../../src/library/CharacterSheet';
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
    {
      id: 'AnonymousCreatorSheet',
      component: PersonSheet,
      props: {
        outfit: 'modern',
        title: 'CHARACTER · ANONYMOUS CREATOR',
        note: 'Generic silhouette only · no face, no likeness of any real person · hoodie · amber / blue rim light',
        rims: ['#ffae3d', '#3da5ff'],
        bg: 'radial-gradient(ellipse at 50% 40%, #2a1c0a, #050403 75%)',
      },
    },
  ],
};
