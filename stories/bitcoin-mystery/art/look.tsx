import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Headline, Kicker} from '../../../src/engine/Headline';
import {FONT} from '../../../src/engine/theme';
import {GOLD} from '../../../src/library/Finance';
import type {ReelLook} from '../../../src/engine/ReelShell';

/** Palette: black, dark gold, amber, a little orange, electric blue for the network. */
export const P = GOLD;

/** The reel's grade + caption highlight (passed to ReelShell). */
export const LOOK: ReelLook = {
  grade: 'linear-gradient(180deg, rgba(10,24,60,0.36), rgba(255,150,40,0.10) 55%, rgba(40,26,6,0.4))',
  highlight: '#f5b942',
  highlightDim: 'rgba(245,185,66,0.38)',
  highlightGlow: 'rgba(255,150,40,0.8)',
};

const ACCENT_GLOW = '0 0 28px rgba(255,190,80,0.7), 0 0 90px rgba(255,130,30,0.4)';
const PLAIN_GLOW = '0 0 30px rgba(255,230,190,0.18)';

/** Gold-toned Headline. */
export const Title: React.FC<React.ComponentProps<typeof Headline>> = (p) => (
  <Headline accentColor={P.goldHot} accentGlow={ACCENT_GLOW} glow={PLAIN_GLOW} color={P.white} {...p} />
);

/** Gold kicker line. */
export const Tag: React.FC<{text: string; from: number; to: number; y: number}> = (p) => <Kicker {...p} color={P.gold} textColor="rgba(255,236,200,0.9)" />;

/** Black backdrop with a soft glow centre (amber by default, or blue). */
export const Bg: React.FC<{glow?: number; cx?: string; cy?: string; tone?: 'amber' | 'blue'}> = ({glow = 1, cx = '50%', cy = '45%', tone = 'amber'}) => {
  const c = tone === 'amber' ? `rgba(255,150,40,${0.22 * glow})` : `rgba(40,110,220,${0.26 * glow})`;
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at ${cx} ${cy}, ${c}, #0a0806 40%, ${P.bg} 78%)`}} />;
};

/** Small uppercase label (HTML). */
export const Label: React.FC<{x: number; y: number; text: string; opacity?: number; color?: string; size?: number}> = ({x, y, text, opacity = 1, color = P.goldHot, size = 30}) => (
  <div style={{position: 'absolute', left: x - 450, width: 900, top: y, textAlign: 'center', opacity, fontFamily: FONT.caption, fontWeight: 800, fontSize: size, letterSpacing: '0.28em', color, textShadow: '0 0 18px rgba(255,170,60,0.55)'}}>{text}</div>
);
