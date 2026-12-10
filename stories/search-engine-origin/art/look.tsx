import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Headline, Kicker} from '../../../src/engine/Headline';
import {FONT} from '../../../src/engine/theme';
import {WEB} from '../../../src/library/Web';
import type {ReelLook} from '../../../src/engine/ReelShell';

/**
 * Palette: dark charcoal, muted blue, warm office amber. The four-colour accent (WEB.quad) is held back:
 * it appears only as glints in the Rise scene and in full only from the Reveal on.
 */
export const P = WEB;

export const LOOK: ReelLook = {
  grade: 'linear-gradient(180deg, rgba(20,40,80,0.34), rgba(255,170,90,0.08) 55%, rgba(10,16,30,0.42))',
  highlight: '#ffc46b',
  highlightDim: 'rgba(255,196,107,0.38)',
  highlightGlow: 'rgba(255,160,60,0.75)',
};

const ACCENT_GLOW = '0 0 28px rgba(255,190,100,0.65), 0 0 90px rgba(255,140,40,0.35)';
const BLUE_GLOW = '0 0 28px rgba(140,190,255,0.7), 0 0 90px rgba(60,120,230,0.4)';
const PLAIN_GLOW = '0 0 30px rgba(200,220,255,0.18)';

/** Headline in the story's colours (amber accent by default; `cool` for blue accents). */
export const Title: React.FC<React.ComponentProps<typeof Headline> & {cool?: boolean}> = ({cool, ...p}) => (
  <Headline accentColor={cool ? P.blueHot : P.amberHot} accentGlow={cool ? BLUE_GLOW : ACCENT_GLOW} glow={PLAIN_GLOW} color={P.white} {...p} />
);

export const Tag: React.FC<{text: string; from: number; to: number; y: number}> = (p) => <Kicker {...p} color={P.blueHot} textColor="rgba(220,232,255,0.9)" />;

/** Charcoal backdrop with a soft coloured glow. */
export const Bg: React.FC<{glow?: number; cx?: string; cy?: string; tone?: 'blue' | 'amber'}> = ({glow = 1, cx = '50%', cy = '45%', tone = 'blue'}) => {
  const c = tone === 'blue' ? `rgba(60,110,200,${0.3 * glow})` : `rgba(255,160,70,${0.24 * glow})`;
  return <AbsoluteFill style={{background: `radial-gradient(ellipse at ${cx} ${cy}, ${c}, #0a0d13 42%, ${P.bg} 80%)`}} />;
};

/** Small uppercase label (HTML), centred on x. */
export const Label: React.FC<{x: number; y: number; text: string; opacity?: number; color?: string; size?: number}> = ({x, y, text, opacity = 1, color = P.amberHot, size = 28}) => (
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
      letterSpacing: '0.24em',
      color,
      textShadow: '0 0 16px rgba(0,0,0,0.9), 0 0 18px rgba(255,170,60,0.35)',
    }}
  >
    {text}
  </div>
);

/**
 * Provenance tag, top-left: what the viewer is looking at. "ARTISTIC RECREATION" for anything we drew
 * in the style of something real; "ARCHIVAL" for authentic images.
 */
export const Provenance: React.FC<{kind: 'recreation' | 'archival'; detail?: string; opacity?: number}> = ({kind, detail, opacity = 1}) => (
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
      color: kind === 'archival' ? P.amberHot : 'rgba(210,225,250,0.85)',
      padding: '8px 14px',
      border: `1.5px solid ${kind === 'archival' ? 'rgba(255,213,154,0.6)' : 'rgba(169,200,245,0.45)'}`,
      borderRadius: 6,
      background: 'rgba(5,8,14,0.55)',
    }}
  >
    {kind === 'archival' ? 'ARCHIVAL' : 'ARTISTIC RECREATION'}
    {detail ? ` · ${detail}` : ''}
  </div>
);
