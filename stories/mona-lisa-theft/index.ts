import type {StoryEntry} from '../../src/engine/story';
import {Reel} from './Reel';
import {Thumbnail} from './Thumbnail';
import {T} from './timing';
import story from './story.json';
import {CastSheet3D} from '../../src/library/three/CastSheet3D';

export const entry: StoryEntry = {
  slug: T.slug,
  title: story.title,
  durationInFrames: T.TOTAL_FRAMES,
  Reel,
  Thumbnail,
  stills: [
    {id: 'Cast3D', component: CastSheet3D},
    {id: 'Faces3D', component: CastSheet3D, props: {closeup: true}},
    {id: 'Mona3D', component: CastSheet3D, props: {mona: true}},
    {id: 'Portraits3D', component: CastSheet3D, props: {portrait: true}},
  ],
};
