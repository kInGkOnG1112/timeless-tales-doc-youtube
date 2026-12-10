import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp} from '../../../src/engine/fx';
import {PetriDish} from '../art/PetriDish';
import {Bottle, Flask} from '../../../src/library/Glassware';

/** Hero dish drawn on its own SVG so it can sit above the bench layer. */
export const BenchHeroDish: React.FC<{x: number; y: number; r: number; growth: number; halo: number; frame: number; light: number; id: string; tilt?: number; lid?: number}> = ({
  x,
  y,
  r,
  growth,
  halo,
  frame,
  light,
  id,
  tilt = 0.36,
  lid = 0,
}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: 'visible'}}>
    <g transform={`translate(${x} ${y})`} opacity={0.35 + light * 0.65}>
      <PetriDish r={r} tilt={tilt} growth={growth} halo={halo} glow={light * 0.5} frame={frame} id={id} seed={id} lid={lid} />
    </g>
  </svg>
);

/**
 * Shot wrapper: shows children within [from, to) with soft cross-dissolve + focus blur at the edges.
 * Children receive the shot-local frame through the render prop.
 */
export const Shot: React.FC<{from: number; to: number; fadeIn?: number; fadeOut?: number; children: (t: number, dur: number) => React.ReactNode; blur?: boolean}> = ({
  from,
  to,
  fadeIn = 8,
  fadeOut = 8,
  children,
  blur = true,
}) => {
  const fr = useCurrentFrame();
  if (fr < from - 1 || fr >= to + fadeOut) return null;
  const o = Math.min(fadeIn ? interpolate(fr, [from, from + fadeIn], [0, 1], clamp) : 1, fadeOut ? interpolate(fr, [to, to + fadeOut], [1, 0], clamp) : fr < to ? 1 : 0);
  const b = blur ? (1 - o) * 14 : 0;
  return <AbsoluteFill style={{opacity: o, filter: b > 0.2 ? `blur(${b}px)` : undefined}}>{children(fr - from, to - from)}</AbsoluteFill>;
};

/** Out-of-focus foreground glassware silhouettes for depth. */
export const ForegroundBokeh: React.FC<{panX?: number; side?: 'both' | 'left' | 'right'; opacity?: number}> = ({panX = 0, side = 'both', opacity = 1}) => (
  <AbsoluteFill style={{filter: 'blur(18px)', opacity, transform: `translateX(${-panX * 1.35}px)`}}>
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: 'visible'}}>
      {side !== 'right' && (
        <g>
          <Bottle x={-30} y={2050} s={3.2} id="fgb1" tint="#050403" lit={0.25} label={false} />
          <Flask x={170} y={2080} s={2.4} id="fgf1" lit={0.2} />
        </g>
      )}
      {side !== 'left' && <Bottle x={1080} y={2100} s={3.6} id="fgb2" tint="#050403" lit={0.2} label={false} />}
    </svg>
  </AbsoluteFill>
);
