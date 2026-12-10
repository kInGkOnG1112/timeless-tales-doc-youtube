import type React from 'react';
import type {StoryFormat} from './canvas';

/** What every story folder exports from its index.ts as `entry`. */
export type StoryEntry = {
  slug: string;
  title: string;
  durationInFrames: number;
  Reel: React.FC;
  Thumbnail: React.FC;
  /** 'portrait': scenes, thumbnail and stills were composed at 1080x1920 (carried over from doc-reels). Default 'landscape'. */
  format?: StoryFormat;
  /** extra stills, e.g. character reference sheets: rendered as `<id>-<slug>` */
  stills?: {id: string; component: React.FC<any>; props?: Record<string, unknown>; format?: StoryFormat}[];
};
