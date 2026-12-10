import React from 'react';
import {AbsoluteFill, Img, interpolate} from 'remotion';
import {clamp} from '../engine/fx';
import {C, FONT} from '../engine/theme';
import {useCanvas, usePortrait} from '../engine/canvas';

/**
 * 2.5D treatment of an authentic archival portrait (use public-domain images only, credited in SOURCES.md).
 * The subject sits on its own plane (soft radial matte, so there is no hard cut-out edge) in front of a
 * blurred, darker copy; slow dolly with parallax, warm tone and a light sweep bring it to life.
 *
 * src:   staticFile() URL of the photo
 * srcW/srcH: the image's pixel size; it is displayed at that size (1 px = 1 canvas px)
 * face:  the face centre in image pixels (camera pushes toward it; the matte centres on it)
 * left/top: where the image's top-left sits on the scene canvas (default: horizontally centred)
 */
export const Portrait25D: React.FC<{
  t: number;
  dur: number;
  src: string;
  srcW: number;
  srcH: number;
  face: [number, number];
  left?: number;
  top?: number;
  matte?: {rx: number; ry: number; cy?: number}; // percent radii; cy in image px (default face y + 90)
}> = ({t, dur, src, srcW, srcH, face, left, top = 60, matte = {rx: 52, ry: 50}}) => {
  const {W} = useCanvas();
  left ??= (W - srcW) / 2 - 40;
  const FACE: [number, number] = [left + face[0], top + face[1]];
  const mcy = matte.cy ?? face[1] + 90;
  const FEATHER = `radial-gradient(ellipse ${matte.rx}% ${matte.ry}% at ${((face[0] / srcW) * 100).toFixed(1)}% ${((mcy / srcH) * 100).toFixed(1)}%, #000 55%, rgba(0,0,0,0.6) 72%, transparent 100%)`;
  const p = t / dur;
  const zoom = interpolate(t, [0, dur], [1.0, 1.12], clamp);
  const camX = interpolate(t, [0, dur], [18, -18], clamp);
  const camY = interpolate(t, [0, dur], [10, -8], clamp);
  const sweep = interpolate(t, [6, 60], [-0.4, 1.4], clamp);
  const warm = interpolate(t, [0, 30], [0, 1], clamp);
  const tf = (depth: number) =>
    `translate(${FACE[0]}px, ${FACE[1]}px) scale(${zoom + depth * 0.035 * p}) translate(${-FACE[0] + camX * depth}px, ${-FACE[1] + camY * depth}px)`;
  const imgStyle: React.CSSProperties = {position: 'absolute', left, top, width: srcW, height: srcH};
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {/* background plane: blurred, darkened copy with a warm gold glow behind the head */}
      <AbsoluteFill style={{transformOrigin: '0 0', transform: tf(0.4)}}>
        <Img src={src} style={{...imgStyle, filter: 'blur(7px) brightness(0.5) sepia(0.75) saturate(1.3)', WebkitMaskImage: FADE_BOTTOM, maskImage: FADE_BOTTOM}} />
        <div
          style={{
            position: 'absolute',
            left: FACE[0] - 520,
            top: FACE[1] - 560,
            width: 1040,
            height: 1040,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(232,185,96,0.55), rgba(232,185,96,0.12) 45%, rgba(0,0,0,0) 70%)`,
            mixBlendMode: 'screen',
            opacity: warm,
          }}
        />
      </AbsoluteFill>
      {/* subject plane */}
      <AbsoluteFill style={{transformOrigin: '0 0', transform: tf(1)}}>
        <div style={{...imgStyle, WebkitMaskImage: FEATHER, maskImage: FEATHER}}>
          <Img src={src} style={{width: '100%', height: '100%', filter: `contrast(1.12) brightness(0.96) sepia(${0.35 + warm * 0.25}) saturate(1.2)`}} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(105deg, rgba(255,230,190,0) ${sweep * 100 - 16}%, rgba(255,226,170,0.38) ${sweep * 100}%, rgba(255,230,190,0) ${sweep * 100 + 16}%)`,
              mixBlendMode: 'screen',
            }}
          />
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(0,0,0,0.45), rgba(0,0,0,0) 45%, rgba(255,190,110,0.18))'}} />
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 50%, rgba(0,0,0,0.85) 72%, rgba(0,0,0,0.97) 100%)'}} />
    </AbsoluteFill>
  );
};

const FADE_BOTTOM = 'linear-gradient(180deg, #000 70%, transparent 98%)';

/**
 * Archival plate: an authentic illustration (light paper background) presented as a lit museum print
 * on a dark wall. `t` drives a slow push + light sweep. Inverted luminance is never used: the print
 * stays as published, only toned.
 */
export const ArchivalPlate: React.FC<{
  /** staticFile() URL of the archival image */
  src: string;
  w: number;
  h: number;
  t: number;
  dur: number;
  x?: number;
  y?: number;
  focus?: [number, number]; // 0..1 within the print, the point the camera pushes toward
  zoomFrom?: number;
  zoomTo?: number;
  caption?: string;
}> = ({src, w, h, t, dur, x, y, focus = [0.5, 0.5], zoomFrom = 1, zoomTo = 1.15, caption}) => {
  const {W, H} = useCanvas();
  const portrait = usePortrait();
  x ??= W / 2;
  y ??= portrait ? 820 : H / 2 - 30;
  const zoom = interpolate(t, [0, dur], [zoomFrom, zoomTo], clamp);
  const sweep = interpolate(t, [4, 50], [-0.4, 1.4], clamp);
  const fx = x - w / 2 + w * focus[0];
  const fy = y - h / 2 + h * focus[1];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 50% at 50% 42%, #2a2016, #070605 80%)', overflow: 'hidden'}}>
      <AbsoluteFill style={{transformOrigin: `${fx}px ${fy}px`, transform: `scale(${zoom})`}}>
        <div
          style={{
            position: 'absolute',
            left: x - w / 2 - 22,
            top: y - h / 2 - 22,
            width: w + 44,
            height: h + 44,
            background: `linear-gradient(135deg, ${C.gold}, #6b4a1c 40%, ${C.goldHot} 60%, #5a3a14)`,
            boxShadow: '0 40px 90px rgba(0,0,0,0.85), 0 0 120px rgba(232,185,96,0.18)',
          }}
        />
        <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, overflow: 'hidden'}}>
          <Img src={src} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.55) contrast(1.1) brightness(0.92)'}} />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(105deg, rgba(255,230,190,0) ${sweep * 100 - 14}%, rgba(255,226,170,0.35) ${sweep * 100}%, rgba(255,230,190,0) ${sweep * 100 + 14}%)`,
              mixBlendMode: 'screen',
            }}
          />
          <div style={{position: 'absolute', inset: 0, boxShadow: 'inset 0 0 120px rgba(40,25,10,0.6)'}} />
        </div>
      </AbsoluteFill>
      {caption && (
        <div
          style={{
            position: 'absolute',
            bottom: 250,
            width: '100%',
            textAlign: 'center',
            fontFamily: FONT.caption,
            fontSize: 22,
            letterSpacing: '0.18em',
            color: 'rgba(240,220,190,0.6)',
            textTransform: 'uppercase',
          }}
        >
          {caption}
        </div>
      )}
    </AbsoluteFill>
  );
};
