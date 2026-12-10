import React from 'react';
import {random} from 'remotion';
import {noise1} from '../engine/fx';

/**
 * Soft rising vapour / smoke (SVG, use inside an <Svg> or any <svg>). Puffs are born at (x, y), drift up by
 * `rise` px over their life, swell, sway with smooth noise and fade. Deterministic: the same `t` always
 * draws the same frame, so it renders identically in stills and in the reel.
 *
 * amount: 0..1 overall density (animate it to start / stop the flow)
 * dir:    drift direction in degrees, 0 = straight up, positive = to the right
 */
export const Vapor: React.FC<{
  x: number;
  y: number;
  t: number;
  amount?: number;
  count?: number;
  rise?: number;
  spread?: number;
  size?: number;
  life?: number;
  dir?: number;
  color?: string;
  opacity?: number;
  blur?: number;
  seed?: string;
}> = ({x, y, t, amount = 1, count = 18, rise = 420, spread = 90, size = 38, life = 110, dir = 0, color = '#dfeaf2', opacity = 0.5, blur = 14, seed = 'vapor'}) => {
  if (amount <= 0.001) return null;
  const rad = (dir * Math.PI) / 180;
  const gid = `vp-${seed}`;
  return (
    <g style={{filter: `blur(${blur}px)`, mixBlendMode: 'screen'}}>
      <defs>
        <radialGradient id={gid}>
          <stop offset="0" stopColor={color} stopOpacity="1" />
          <stop offset="0.55" stopColor={color} stopOpacity="0.45" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      {Array.from({length: count}, (_, i) => {
        const L = life * (0.75 + 0.5 * random(`${seed}-l-${i}`));
        const off = random(`${seed}-o-${i}`) * L;
        const age = (((t + off) % L) + L) % L / L; // 0..1
        const climb = age * rise * (0.8 + 0.4 * random(`${seed}-r-${i}`));
        const sway = noise1((t + off) * 0.035, i) * spread * (0.3 + age);
        const cx = x + Math.sin(rad) * climb + Math.cos(rad) * sway;
        const cy = y - Math.cos(rad) * climb + Math.sin(rad) * sway * 0.3;
        const r = size * (0.35 + age * 1.9) * (0.7 + 0.6 * random(`${seed}-s-${i}`));
        const o = amount * opacity * Math.sin(Math.min(1, age * 1.15) * Math.PI) * (0.5 + 0.5 * random(`${seed}-a-${i}`));
        const rot = (random(`${seed}-t-${i}`) - 0.5) * 80 + age * 40;
        return <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.62} fill={`url(#${gid})`} opacity={o} transform={`rotate(${rot} ${cx} ${cy})`} />;
      })}
    </g>
  );
};

/** A few thin curling wisps (stroked paths), for close-ups where puffs alone look too soft. */
export const Wisps: React.FC<{x: number; y: number; t: number; amount?: number; count?: number; h?: number; color?: string; seed?: string; opacity?: number}> = ({
  x,
  y,
  t,
  amount = 1,
  count = 4,
  h = 360,
  color = '#e8f2f8',
  seed = 'wisp',
  opacity = 0.4,
}) => {
  if (amount <= 0.001) return null;
  return (
    <g style={{filter: 'blur(3px)', mixBlendMode: 'screen'}} fill="none" strokeLinecap="round">
      {Array.from({length: count}, (_, i) => {
        const ph = random(`${seed}-p-${i}`) * 10;
        const pts = Array.from({length: 14}, (_, k) => {
          const u = k / 13;
          const px = x + (random(`${seed}-x-${i}`) - 0.5) * 30 + Math.sin(u * 5 + t * 0.06 + ph) * 26 * u + noise1(t * 0.02 + u * 2, i) * 30 * u;
          return `${k ? 'L' : 'M'} ${px.toFixed(1)} ${(y - u * h).toFixed(1)}`;
        }).join(' ');
        const o = amount * opacity * (0.55 + 0.45 * Math.sin(t * 0.05 + ph));
        return <path key={i} d={pts} stroke={color} strokeWidth={3 + i * 1.5} opacity={o} strokeDasharray={`${h * 0.7} ${h}`} strokeDashoffset={-((t * 2 + ph * 40) % (h * 1.7))} />;
      })}
    </g>
  );
};
