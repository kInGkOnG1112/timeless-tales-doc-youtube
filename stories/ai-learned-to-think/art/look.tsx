import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Headline, Kicker} from '../../../src/engine/Headline';
import {FONT} from '../../../src/engine/theme';
import {DIGI} from '../../../src/library/Digital';
import type {ReelLook} from '../../../src/engine/ReelShell';

/** Palette: deep black, dark navy, electric blue, subtle violet, white highlights. */
export const P = {
  ...DIGI,
  amberLamp: '#ffcf7a',
};

/** The reel's grade + caption highlight (passed to ReelShell). */
export const LOOK: ReelLook = {
  grade: 'linear-gradient(180deg, rgba(40,60,160,0.35), rgba(120,90,255,0.14) 55%, rgba(10,30,90,0.4))',
  highlight: '#7fd4ff',
  highlightDim: 'rgba(127,212,255,0.38)',
  highlightGlow: 'rgba(92,160,255,0.85)',
};

const ACCENT_GLOW = '0 0 28px rgba(92,200,255,0.75), 0 0 90px rgba(139,108,255,0.45)';
const PLAIN_GLOW = '0 0 30px rgba(160,200,255,0.22)';

/** Cool-toned Headline (electric blue accent, violet bloom). */
export const Title: React.FC<React.ComponentProps<typeof Headline>> = (p) => (
  <Headline accentColor={P.blueHot} accentGlow={ACCENT_GLOW} glow={PLAIN_GLOW} color={P.white} {...p} />
);

/** Cool-toned kicker line. */
export const Tag: React.FC<{text: string; from: number; to: number; y: number}> = (p) => <Kicker {...p} color={P.blue} textColor="rgba(200,225,255,0.9)" />;

/** Deep navy-to-black backdrop with an optional glow centre. */
export const Bg: React.FC<{glow?: number; cx?: string; cy?: string; color?: string}> = ({glow = 1, cx = '50%', cy = '45%', color = 'rgba(40,80,200,0.35)'}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at ${cx} ${cy}, ${color.replace(/[\d.]+\)$/, `${0.35 * glow})`)}, ${P.navy} 35%, ${P.bg} 75%)`}} />
);

/** Small uppercase label (HTML) e.g. for tiles. */
export const Label: React.FC<{x: number; y: number; text: string; opacity?: number; color?: string; size?: number; align?: 'left' | 'center'}> = ({x, y, text, opacity = 1, color = P.blueHot, size = 30, align = 'center'}) => (
  <div
    style={{
      position: 'absolute',
      left: align === 'center' ? x - 400 : x,
      width: align === 'center' ? 800 : undefined,
      top: y,
      textAlign: align,
      opacity,
      fontFamily: FONT.caption,
      fontWeight: 800,
      fontSize: size,
      letterSpacing: '0.28em',
      color,
      textShadow: '0 0 18px rgba(92,200,255,0.6)',
    }}
  >
    {text}
  </div>
);
