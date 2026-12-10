import React from 'react';
import {Composition, Still} from 'remotion';
import {FPS, H, W} from './engine/timing';
import {CanvasProvider, PORTRAIT, staged} from './engine/canvas';
import {STORIES} from './stories';

/**
 * One studio, many stories. For every story in src/stories.ts:
 *   Reel-<slug>   the video, 1920x1080 (duration from its voiceover-derived timeline.json)
 *   Thumb-<slug>  the thumbnail still, 1920x1080 (render also writes a 1280x720 JPG for YouTube)
 *   <id>-<slug>   extra stills (character reference sheets, ...)
 * Portrait stories (carried over from doc-reels) are staged into 16:9; their reference stills keep 1080x1920.
 */
export const RemotionRoot: React.FC = () => (
  <>
    {STORIES.map((s) => {
      const portrait = s.format === 'portrait';
      return (
        <React.Fragment key={s.slug}>
          <Composition id={`Reel-${s.slug}`} component={s.Reel} durationInFrames={s.durationInFrames} fps={FPS} width={W} height={H} />
          <Still id={`Thumb-${s.slug}`} component={portrait ? staged(s.Thumbnail) : s.Thumbnail} width={W} height={H} />
          {(s.stills ?? []).map((st) => {
            const Comp = st.component;
            const stillPortrait = (st.format ?? s.format) === 'portrait';
            const Wrapped: React.FC<Record<string, unknown>> = (p) =>
              stillPortrait ? (
                <CanvasProvider size={PORTRAIT}>
                  <Comp {...p} />
                </CanvasProvider>
              ) : (
                <Comp {...p} />
              );
            return (
              <Still key={st.id} id={`${st.id}-${s.slug}`} component={Wrapped} defaultProps={st.props ?? {}} width={stillPortrait ? PORTRAIT.W : W} height={stillPortrait ? PORTRAIT.H : H} />
            );
          })}
        </React.Fragment>
      );
    })}
  </>
);
