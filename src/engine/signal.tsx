import React from 'react';
import {AbsoluteFill, random, staticFile, useCurrentFrame} from 'remotion';
import {SHARED} from './timing';
import {useCanvas} from './canvas';
import {C} from './theme';

/**
 * Electrical / acoustic FX for the telephone story. All are pure SVG <g> fragments
 * (drawn inside a parent full-canvas <svg>) unless noted, so scenes can compose them freely.
 */

/** Point + tangent along a quadratic/cubic-free polyline (array of points), t in [0,1]. */
export const along = (pts: [number, number][], t: number): [number, number] => {
  const seg: number[] = [];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
    seg.push(d);
    total += d;
  }
  let target = Math.max(0, Math.min(1, t)) * total;
  for (let i = 0; i < seg.length; i++) {
    if (target <= seg[i] || i === seg.length - 1) {
      const k = seg[i] ? target / seg[i] : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    target -= seg[i];
  }
  return pts[pts.length - 1];
};

/** Sampled catenary (sagging wire) between two posts. */
export const sag = (a: [number, number], b: [number, number], depth: number, n = 24): [number, number][] =>
  Array.from({length: n + 1}, (_, i) => {
    const t = i / n;
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + Math.sin(Math.PI * t) * depth];
  });

export const toPath = (pts: [number, number][]) => pts.map((p, i) => `${i ? 'L' : 'M'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

/**
 * A wire that draws itself (reveal 0→1) and glows, with an optional travelling pulse (0→1 along it).
 */
export const GlowWire: React.FC<{
  pts: [number, number][];
  reveal?: number;
  glow?: number;
  pulse?: number | null;
  color?: string;
  width?: number;
  id: string;
  pulseSize?: number;
}> = ({pts, reveal = 1, glow = 1, pulse = null, color = C.signal, width = 3, id, pulseSize = 1}) => {
  const d = toPath(pts);
  const len = pts.reduce((a, p, i) => (i ? a + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
  const dash = {strokeDasharray: len, strokeDashoffset: len * (1 - reveal)};
  const head = reveal < 1 && reveal > 0 ? along(pts, reveal) : null;
  const pp = pulse !== null && pulse >= 0 && pulse <= 1 ? along(pts, pulse) : null;
  return (
    <g>
      <defs>
        <filter id={`${id}-b`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={10} />
        </filter>
        <radialGradient id={`${id}-p`}>
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.25" stopColor={color} stopOpacity={0.9} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </radialGradient>
      </defs>
      <path d={d} stroke={color} strokeWidth={width * 6} fill="none" opacity={0.35 * glow} filter={`url(#${id}-b)`} style={dash} strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth={width} fill="none" opacity={0.55 + 0.45 * glow} style={dash} strokeLinecap="round" />
      {head && <circle cx={head[0]} cy={head[1]} r={40} fill={`url(#${id}-p)`} />}
      {pp && (
        <>
          <circle cx={pp[0]} cy={pp[1]} r={110 * pulseSize} fill={`url(#${id}-p)`} opacity={0.55} />
          <circle cx={pp[0]} cy={pp[1]} r={34 * pulseSize} fill={`url(#${id}-p)`} />
        </>
      )}
    </g>
  );
};

/** Concentric sound rings expanding from a point (voice). `t` = frames since start. */
export const SoundRings: React.FC<{x: number; y: number; t: number; count?: number; period?: number; max?: number; color?: string; arc?: number; dir?: number; opacity?: number}> = ({
  x,
  y,
  t,
  count = 5,
  period = 14,
  max = 320,
  color = C.signal,
  arc = 70,
  dir = 0,
  opacity = 1,
}) => {
  if (t < 0) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${dir})`} opacity={opacity}>
      {Array.from({length: count}).map((_, i) => {
        const age = (t - i * period) / (period * count);
        if (age < 0) return null;
        const a = age % 1;
        const r = 20 + a * max;
        const half = (arc / 2) * (Math.PI / 180);
        return (
          <path
            key={i}
            d={`M ${Math.cos(-half) * r} ${Math.sin(-half) * r} A ${r} ${r} 0 0 1 ${Math.cos(half) * r} ${Math.sin(half) * r}`}
            stroke={color}
            strokeWidth={6 - a * 4}
            fill="none"
            opacity={(1 - a) * 0.9}
            strokeLinecap="round"
          />
        );
      })}
    </g>
  );
};

/** Oscilloscope-style waveform: a sine bundle modulated by `amp` (0..1). Horizontal, centred on (x,y). */
export const Waveform: React.FC<{x: number; y: number; w: number; amp: number; t: number; color?: string; seed?: number; flat?: boolean}> = ({x, y, w, amp, t, color = C.signal, seed = 0, flat}) => {
  const n = 120;
  const pts: [number, number][] = Array.from({length: n + 1}, (_, i) => {
    const u = i / n;
    const env = Math.sin(Math.PI * u);
    const v = flat
      ? 0
      : Math.sin(u * 28 + t * 0.5 + seed) * 0.55 + Math.sin(u * 61 - t * 0.8 + seed * 2) * 0.3 + Math.sin(u * 9 + t * 0.2) * 0.25;
    return [x - w / 2 + u * w, y + v * env * amp * 90];
  });
  const d = toPath(pts);
  return (
    <g>
      <path d={d} stroke={color} strokeWidth={14} fill="none" opacity={0.18} style={{filter: 'blur(6px)'}} />
      <path d={d} stroke={color} strokeWidth={4} fill="none" opacity={0.95} strokeLinejoin="round" />
    </g>
  );
};

/** Burst of sparks at (x,y). `t` = frames since ignition; dies after ~16 frames. */
export const Sparks: React.FC<{x: number; y: number; t: number; seed: string; count?: number; size?: number}> = ({x, y, t, seed, count = 22, size = 1}) => {
  if (t < 0 || t > 20) return null;
  const life = t / 18;
  return (
    <g style={{mixBlendMode: 'screen'}}>
      <circle cx={x} cy={y} r={(70 - t * 3) * size} fill={C.goldHot} opacity={Math.max(0, 0.7 - life)} style={{filter: 'blur(14px)'}} />
      {Array.from({length: count}).map((_, i) => {
        const a = random(`${seed}-a-${i}`) * Math.PI * 2;
        const sp = (8 + random(`${seed}-s-${i}`) * 22) * size;
        const d0 = sp * t;
        const g = 0.9 * t * t;
        const x1 = x + Math.cos(a) * d0;
        const y1 = y + Math.sin(a) * d0 + g;
        const x0 = x + Math.cos(a) * Math.max(0, d0 - sp * 2.2);
        const y0 = y + Math.sin(a) * Math.max(0, d0 - sp * 2.2) + g * 0.8;
        return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={i % 3 ? C.goldHot : '#fff'} strokeWidth={3.2 * size} strokeLinecap="round" opacity={Math.max(0, 1 - life)} />;
      })}
    </g>
  );
};

/** Jagged electric arc between two points, re-randomised every 2 frames. */
export const Arc: React.FC<{a: [number, number]; b: [number, number]; seed: string; intensity?: number}> = ({a, b, seed, intensity = 1}) => {
  const frame = useCurrentFrame();
  if (intensity <= 0) return null;
  const k = Math.floor(frame / 2);
  const n = 10;
  const pts: [number, number][] = Array.from({length: n + 1}, (_, i) => {
    const t = i / n;
    const j = i === 0 || i === n ? 0 : (random(`${seed}-${k}-${i}`) - 0.5) * 46;
    const nx = -(b[1] - a[1]);
    const ny = b[0] - a[0];
    const l = Math.hypot(nx, ny) || 1;
    return [a[0] + (b[0] - a[0]) * t + (nx / l) * j, a[1] + (b[1] - a[1]) * t + (ny / l) * j];
  });
  const d = toPath(pts);
  return (
    <g opacity={intensity} style={{mixBlendMode: 'screen'}}>
      <path d={d} stroke={C.electric} strokeWidth={14} fill="none" opacity={0.4} style={{filter: 'blur(8px)'}} />
      <path d={d} stroke="#f4fbff" strokeWidth={3} fill="none" />
    </g>
  );
};

/** Full-frame analog static (HTML overlay). */
export const Static: React.FC<{opacity: number}> = ({opacity}) => {
  const frame = useCurrentFrame();
  const {W, H} = useCanvas();
  if (opacity <= 0.01) return null;
  const ox = Math.floor(random(`st-x${frame}`) * 384);
  const oy = Math.floor(random(`st-y${frame}`) * 384);
  const band = random(`st-b${frame}`) * H;
  return (
    <AbsoluteFill style={{pointerEvents: 'none', opacity}}>
      <AbsoluteFill
        style={{
          backgroundImage: `url(${staticFile(SHARED + 'overlays/grain.png')})`,
          backgroundPosition: `${ox}px ${oy}px`,
          backgroundSize: '192px 192px',
          filter: 'contrast(2.2) grayscale(1)',
          opacity: 0.55,
        }}
      />
      <div style={{position: 'absolute', left: 0, width: W, top: band, height: 40 + random(`st-h${frame}`) * 90, background: 'rgba(255,255,255,0.08)'}} />
    </AbsoluteFill>
  );
};
