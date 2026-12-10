import React, {createContext, useContext} from 'react';
import {AbsoluteFill} from 'remotion';

/**
 * Canvas size that scene code draws in. The video is always 1920x1080 (YouTube 16:9), so new stories draw
 * in LANDSCAPE space. Stories carried over from doc-reels were composed in 1080x1920 portrait space: they
 * render inside <PortraitStage>, which gives their scenes a PORTRAIT canvas and fits it into the 16:9 frame.
 * Engine components (Camera, Dust, LightBeam, Svg, Headline defaults…) read the size from here.
 */
export type CanvasSize = {W: number; H: number};
export const LANDSCAPE: CanvasSize = {W: 1920, H: 1080};
export const PORTRAIT: CanvasSize = {W: 1080, H: 1920};

const Ctx = createContext<CanvasSize>(LANDSCAPE);
export const CanvasProvider: React.FC<{size: CanvasSize; children: React.ReactNode}> = ({size, children}) => <Ctx.Provider value={size}>{children}</Ctx.Provider>;
export const useCanvas = () => useContext(Ctx);
export const usePortrait = () => {
  const {W, H} = useContext(Ctx);
  return H > W;
};

/** How a story was composed: 'landscape' (native 16:9) or 'portrait' (doc-reels scenes, staged into 16:9). */
export type StoryFormat = 'landscape' | 'portrait';

const FIT = LANDSCAPE.H / PORTRAIT.H; // 0.5625: portrait canvas fitted to the frame height
const COVER = LANDSCAPE.W / PORTRAIT.W; // 1.778: portrait canvas filling the frame width

/**
 * Renders portrait (1080x1920) content inside the 1920x1080 frame: the content fitted to full height in the
 * centre, over a blurred, darkened copy of itself that fills the width. Nothing in the content is changed.
 */
export const PortraitStage: React.FC<{children: React.ReactNode; blur?: number; dim?: number}> = ({children, blur = 42, dim = 0.55}) => {
  const box = (scale: number): React.CSSProperties => ({
    position: 'absolute',
    left: (LANDSCAPE.W - PORTRAIT.W * scale) / 2,
    top: (LANDSCAPE.H - PORTRAIT.H * scale) / 2,
    width: PORTRAIT.W,
    height: PORTRAIT.H,
    transformOrigin: '0 0',
    transform: `scale(${scale})`,
    overflow: 'hidden',
  });
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      <CanvasProvider size={PORTRAIT}>
        <div style={{...box(COVER), filter: `blur(${blur}px) brightness(${1 - dim}) saturate(1.1)`}}>{children}</div>
        <div style={{...box(FIT), boxShadow: '0 0 80px 30px rgba(0,0,0,0.75)'}}>{children}</div>
      </CanvasProvider>
    </AbsoluteFill>
  );
};

/** Wraps a portrait component (e.g. a doc-reels Thumbnail) so it renders in the 16:9 frame. */
export const staged = (Comp: React.FC): React.FC => {
  const Staged: React.FC = () => (
    <PortraitStage>
      <Comp />
    </PortraitStage>
  );
  Staged.displayName = `Staged(${Comp.displayName ?? Comp.name})`;
  return Staged;
};
