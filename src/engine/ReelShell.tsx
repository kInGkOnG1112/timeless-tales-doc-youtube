import React from 'react';
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {clamp, Grade, Grain, Vignette} from './fx';
import {Captions, type CaptionLook} from './Captions';
import type {EngineTiming} from './timing';
import {PortraitStage, type StoryFormat} from './canvas';

/** Per-story look: colour grade gradient and caption highlight colours. Omit for the default warm look. */
export type ReelLook = CaptionLook & {grade?: string};

export type SceneEntry = {
  /** scene id from story.json */
  id: string;
  C: React.FC;
  /** frames of cross-fade in from the previous scene (0 = hard cut) */
  fade: number;
};

const FadeIn: React.FC<{frames: number; children: React.ReactNode}> = ({frames, children}) => {
  const fr = useCurrentFrame();
  const o = frames ? interpolate(fr, [0, frames], [0, 1], clamp) : 1;
  return <AbsoluteFill style={{opacity: o}}>{children}</AbsoluteFill>;
};

/**
 * Standard reel: scenes laid out from the timeline (each overlaps the next by `overlap` frames),
 * then the global grade, vignette, grain, word-synced captions and the story's audio mix.
 */
export const ReelShell: React.FC<{
  timing: EngineTiming;
  scenes: SceneEntry[];
  audio: React.ReactNode;
  overlap?: number;
  grain?: number;
  vignette?: number;
  hiddenScenes?: number[];
  hiddenPhrases?: number[];
  look?: ReelLook;
  /** 'portrait' for stories composed in doc-reels' 1080x1920 space: their scenes are staged into the 16:9 frame */
  format?: StoryFormat;
}> = ({timing, scenes, audio, overlap = 8, grain = 0.1, vignette = 0.7, hiddenScenes, hiddenPhrases, look = {}, format = 'landscape'}) => {
  const cut = (
    <>
    {scenes.map(({id, C, fade}, i) => {
      const sc = timing.TIMELINE.scenes.find((x) => x.id === id);
      if (!sc) throw new Error(`[${timing.slug}] scene "${id}" is not in timeline.json`);
      const s = {from: timing.f(sc.start), dur: timing.f(sc.end) - timing.f(sc.start)};
      const last = i === scenes.length - 1;
      return (
        <Sequence key={id} name={`${i + 1}. ${id}`} from={s.from} durationInFrames={s.dur + (last ? 0 : overlap)}>
          <FadeIn frames={fade}>
            <C />
          </FadeIn>
        </Sequence>
      );
    })}
    </>
  );
  return (
  <AbsoluteFill style={{background: '#000'}}>
    {format === 'portrait' ? <PortraitStage>{cut}</PortraitStage> : cut}
    <Grade gradient={look.grade} />
    <Vignette strength={vignette} />
    <Grain opacity={grain} />
    <Captions timing={timing} hiddenScenes={hiddenScenes} hiddenPhrases={hiddenPhrases} look={look} />
    {audio}
  </AbsoluteFill>
  );
};

/** Indices of phrases in a given scene (e.g. to hide captions under title cards). */
export const phrasesOf = (timing: EngineTiming, sceneId: string) => {
  const si = timing.TIMELINE.scenes.findIndex((s) => s.id === sceneId);
  return timing.TIMELINE.phrases.map((p, i) => (p.scene === si ? i : -1)).filter((i) => i >= 0);
};
