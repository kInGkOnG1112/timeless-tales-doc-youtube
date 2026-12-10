import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Headline, Kicker} from '../../../src/engine/Headline';
import {FONT} from '../../../src/engine/theme';
import type {ReelLook} from '../../../src/engine/ReelShell';

/**
 * Palette: charcoal, antique bronze, muted gold, deep blue.
 * Candle gold carries the 1790s laboratory; deep blue carries night, mystery and the modern city.
 */
export const P = {
  bg: '#09090a',
  char: '#141414',
  bronze: '#5a4630',
  bronzeLit: '#8a6a44',
  stone: '#24221f',
  stoneLit: '#3d3934',
  wood: '#2a1c12',
  woodLit: '#5e3e24',
  gold: '#d9b46a',
  goldHot: '#ffe0a0',
  candle: '#ffc77a',
  blue: '#6f93b8',
  blueHot: '#b9d8f2',
  blueDeep: '#121d2c',
  linen: '#d4c8b2',
  white: '#f3ece0',
  dim: 'rgba(230,215,190,0.55)',
};

export const LOOK: ReelLook = {
  grade: 'linear-gradient(180deg, rgba(24,40,66,0.34), rgba(217,180,106,0.08) 55%, rgba(10,10,12,0.45))',
  highlight: '#ffd98f',
  highlightDim: 'rgba(255,217,143,0.38)',
  highlightGlow: 'rgba(232,170,70,0.75)',
};

const GOLD_GLOW = '0 0 28px rgba(255,200,110,0.65), 0 0 90px rgba(232,150,40,0.35)';
const BLUE_GLOW = '0 0 28px rgba(160,210,245,0.7), 0 0 90px rgba(70,130,190,0.4)';
const PLAIN_GLOW = '0 0 30px rgba(240,225,200,0.16)';

/** Headline in the story's colours (gold accent by default; `cool` for blue accents). */
export const Title: React.FC<React.ComponentProps<typeof Headline> & {cool?: boolean}> = ({cool, ...p}) => (
  <Headline accentColor={cool ? P.blueHot : P.goldHot} accentGlow={cool ? BLUE_GLOW : GOLD_GLOW} glow={PLAIN_GLOW} color={P.white} {...p} />
);

export const Tag: React.FC<{text: string; from: number; to: number; y: number; cool?: boolean}> = ({cool, ...p}) => (
  <Kicker {...p} color={cool ? P.blueHot : P.gold} textColor={cool ? 'rgba(215,235,250,0.9)' : 'rgba(255,232,195,0.88)'} />
);

/** Charcoal backdrop with a soft coloured glow. */
export const Bg: React.FC<{glow?: number; cx?: string; cy?: string; tone?: 'blue' | 'gold'}> = ({glow = 1, cx = '50%', cy = '45%', tone = 'gold'}) => {
  const c = tone === 'blue' ? `rgba(70,110,150,${0.32 * glow})` : `rgba(200,140,60,${0.26 * glow})`;
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at ${cx} ${cy}, ${c}, #0c0a09 45%, ${P.bg} 80%)`}} />;
};

/** Small uppercase label (HTML), centred on x. */
export const Label: React.FC<{x: number; y: number; text: string; opacity?: number; color?: string; size?: number}> = ({x, y, text, opacity = 1, color = P.goldHot, size = 28}) => (
  <div
    style={{
      position: 'absolute',
      left: x - 480,
      width: 960,
      top: y,
      textAlign: 'center',
      opacity,
      fontFamily: FONT.caption,
      fontWeight: 800,
      fontSize: size,
      letterSpacing: '0.22em',
      color,
      textShadow: '0 0 16px rgba(0,0,0,0.95), 0 0 18px rgba(232,170,70,0.3)',
    }}
  >
    {text}
  </div>
);

/**
 * Provenance tag, top-left: what the viewer is looking at. "ARTISTIC RECREATION" for anything drawn
 * in the style of something real; "ARCHIVAL" for authentic period images; "MUSEUM PHOTO" for modern photos of exhibits.
 */
export const Provenance: React.FC<{kind: 'recreation' | 'archival' | 'museum'; detail?: string; opacity?: number}> = ({kind, detail, opacity = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: 56,
      top: 120,
      opacity: 0.85 * opacity,
      fontFamily: FONT.caption,
      fontWeight: 800,
      fontSize: 20,
      letterSpacing: '0.22em',
      color: kind !== 'recreation' ? P.goldHot : 'rgba(215,230,245,0.85)',
      padding: '8px 14px',
      border: `1.5px solid ${kind !== 'recreation' ? 'rgba(255,227,163,0.6)' : 'rgba(191,224,245,0.45)'}`,
      borderRadius: 6,
      background: 'rgba(8,7,6,0.6)',
    }}
  >
    {kind === 'archival' ? 'ARCHIVAL' : kind === 'museum' ? 'MUSEUM PHOTO' : 'ARTISTIC RECREATION'}
    {detail ? ` · ${detail}` : ''}
  </div>
);

/** Small credit/caption line under an archival image. */
export const Plate: React.FC<{y: number; text: string; opacity?: number}> = ({y, text, opacity = 1}) => (
  <div style={{position: 'absolute', top: y, left: 60, right: 60, textAlign: 'center', opacity, fontFamily: FONT.caption, fontWeight: 700, fontSize: 22, letterSpacing: '0.14em', color: 'rgba(240,226,200,0.78)', textShadow: '0 0 10px #000'}}>{text}</div>
);
