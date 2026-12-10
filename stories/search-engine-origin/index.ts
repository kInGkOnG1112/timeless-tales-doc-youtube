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
      id: 'StudentResearchersSheet',
      component: PersonSheet,
      props: {
        outfit: 'modern',
        title: 'CHARACTERS · TWO STUDENT RESEARCHERS',
        note: 'Anonymous rim-lit silhouettes only · no faces, no likeness of real people · casual 1990s student clothes · student A amber rim, student B blue rim',
        rims: ['#ffd59a', '#a9c8f5'],
        bg: 'radial-gradient(ellipse at 50% 40%, #1c2433, #07090d 75%)',
      },
    },
    {
      id: 'ModernSearcherSheet',
      component: PersonSheet,
      props: {
        outfit: 'modern',
        title: 'CHARACTER · EVERYDAY SEARCHER (TODAY)',
        note: 'Generic modern user · hoodie · phone and laptop poses · anonymous silhouette, amber / blue rim light',
        rims: ['#ffc46b', '#5b8fd6'],
        bg: 'radial-gradient(ellipse at 50% 40%, #241c12, #07090d 75%)',
      },
    },
  ],
};
