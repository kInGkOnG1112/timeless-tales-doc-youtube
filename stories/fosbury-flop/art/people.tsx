import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {AthleteFront, type Expression, type FrontPose, type Look, type Outfit} from '../../../src/library/Athlete';

const SKIN: [string, string][] = [
  ['#f0caa6', '#d0a482'], ['#e2b48e', '#c2926c'], ['#c99a73', '#a67753'], ['#a8754f', '#875636'], ['#7d5236', '#5e3a22'], ['#f3d2b4', '#d6ae8c'],
];
const HAIR = ['#1a1410', '#3a2618', '#6a4a2c', '#9a7a4a', '#c8b48a', '#8a8580'];
const STYLES: Look['hairStyle'][] = ['short-side', 'crop', 'wavy', 'flat-top', 'bald-ish'];
const TOPS = ['#e9e2d0', '#8a3a30', '#2f4f8a', '#c9a24a', '#3f6d4f', '#5a4a6a', '#d9783a', '#4b4b55', '#a8b8c8', '#f1efe8'];

/** A 1960s spectator look (deterministic from the seed). Era 'modern' gives contemporary colours. */
export const spectator = (seed: string, era: '60s' | 'modern' = '60s'): Look => {
  const r = (k: string) => random(`${seed}-${k}`);
  const [skin, skinShade] = SKIN[Math.floor(r('s') * SKIN.length)];
  const top = era === 'modern' ? ['#1d1d1f', '#e0e0e0', '#2457d6', '#d32f45', '#0f8f8a', '#f5c518'][Math.floor(r('t') * 6)] : TOPS[Math.floor(r('t') * TOPS.length)];
  const outfit: Outfit = {
    top,
    topTrim: '#1b1712',
    sleeves: r('sl') < 0.6 ? 'long' : 'short',
    bottom: '#3b3a37',
    legs: 'pants',
    socks: '#2a2a2a',
    shoe: '#1d1712',
    shoeTrim: '#1d1712',
    cap: r('cap') < 0.15 ? '#c9bfa6' : undefined,
  };
  return {skin, skinShade, hair: HAIR[Math.floor(r('h') * HAIR.length)], hairStyle: STYLES[Math.floor(r('hs') * STYLES.length)], build: 0.95 + r('b') * 0.2, outfit};
};

/** A close row of spectators (front view, waist-up framing by the caller's crop). */
export const CrowdRow: React.FC<{
  frame: number;
  n?: number;
  seed?: string;
  y?: number;
  s?: number;
  expr?: Expression | ((i: number) => Expression);
  pose?: (i: number, frame: number) => FrontPose;
  era?: '60s' | 'modern';
  blur?: number;
  dim?: number;
}> = ({frame, n = 7, seed = 'row', y = 1300, s = 4, expr = 'neutral', pose, era = '60s', blur = 0, dim = 1}) => (
  <AbsoluteFill style={{filter: blur ? `blur(${blur}px) brightness(${dim})` : dim !== 1 ? `brightness(${dim})` : undefined}}>
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      {Array.from({length: n}, (_, i) => {
        const x = ((i + 0.5) / n) * 1920 + (random(`${seed}x${i}`) - 0.5) * 80;
        const look = spectator(`${seed}${i}`, era);
        const e = typeof expr === 'function' ? expr(i) : expr;
        const p = pose ? pose(i, frame) : {x: 0, turn: Math.sin(frame / 40 + i) * 0.3, bob: Math.sin(frame / 20 + i) * 0.6};
        const blink = (frame + i * 37) % 110 < 4 ? 1 : 0;
        return <AthleteFront key={i} look={look} pose={p} view="front" ox={x} oy={y + (random(`${seed}y${i}`) - 0.5) * 40} s={s * (0.92 + random(`${seed}s${i}`) * 0.16)} expr={e} blink={blink} shadow={0} />;
      })}
    </svg>
  </AbsoluteFill>
);

/**
 * Cinematic close-up of one character (front / three-quarter), framed from the chest up.
 * `focus` = screen y of the face; `s` = scale (px per cm); slow push-in via `push` (0..1).
 */
export const CloseUp: React.FC<{look: Look; expr: Expression; frame: number; x?: number; faceY?: number; s?: number; view?: 'front' | 'threeQuarter' | 'back'; pose?: FrontPose; push?: number; blink?: boolean}> = ({
  look, expr, frame, x = 960, faceY = 420, s = 6.5, view = 'threeQuarter', pose = {x: 0}, push = 0, blink = true,
}) => {
  const k = s * (1 + push * 0.12);
  // face sits ~ 183 cm above the feet: put it at faceY
  const oy = faceY + 183 * k;
  const b = blink && frame % 96 < 4 ? 1 : 0;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      <AthleteFront look={look} pose={{bob: Math.sin(frame / 24) * 0.25, ...pose}} view={view} ox={x} oy={oy} s={k} expr={expr} blink={b} shadow={0} />
    </svg>
  );
};

/** Soft bokeh background (stadium lights / crowd out of focus). */
export const Bokeh: React.FC<{frame: number; colors?: string[]; count?: number; seed?: string; bg?: string; drift?: number}> = ({frame, colors = ['#ffd38a', '#ff9f5a', '#fff1d6'], count = 40, seed = 'bk', bg = 'radial-gradient(ellipse at 50% 40%, #2a2230, #0a0810 80%)', drift = 0.3}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: count}, (_, i) => {
        const x = random(`${seed}x${i}`) * 2100 - 90 + Math.sin(frame / 90 + i) * 20 + frame * drift * (random(`${seed}d${i}`) - 0.5);
        const y = random(`${seed}y${i}`) * 900;
        const r = 18 + random(`${seed}r${i}`) * 60;
        return <circle key={i} cx={x} cy={y} r={r} fill={colors[i % colors.length]} opacity={0.08 + random(`${seed}o${i}`) * 0.16} style={{filter: 'blur(8px)'}} />;
      })}
    </svg>
  </AbsoluteFill>
);
