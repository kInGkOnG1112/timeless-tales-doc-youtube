import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {clamp} from './fx';
import {C} from './theme';
import {useCanvas} from './canvas';

/** Convert a BEATS group (absolute frames) to scene-relative frames. */
export const rel = <T extends Record<string, number>>(b: T, from: number): T =>
  Object.fromEntries(Object.entries(b).map(([k, v]) => [k, v - from])) as T;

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

/** Full-canvas SVG layer (1920x1080, or 1080x1920 inside a portrait story) with overflow visible. */
export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => {
  const {W, H} = useCanvas();
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', overflow: 'visible', ...style}}>
      {children}
    </svg>
  );
};

/** Interior room vignette inside a rounded panel (used for the two separated rooms). */
export const RoomPanel: React.FC<{x: number; y: number; w: number; h: number; id: string; tone: 'warm' | 'cool'; light: number; children?: React.ReactNode}> = ({
  x,
  y,
  w,
  h,
  id,
  tone,
  light,
  children,
}) => {
  const lamp = tone === 'warm' ? C.tungsten : '#bcd8ff';
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} />
        </clipPath>
        <radialGradient id={`${id}-room`} cx={tone === 'warm' ? 0.75 : 0.25} cy={0.35} r={0.9}>
          <stop offset="0" stopColor={tone === 'warm' ? '#4a3420' : '#24344a'} />
          <stop offset="1" stopColor="#050506" />
        </radialGradient>
      </defs>
      <g clipPath={`url(#${id}-clip)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#050506" />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={`url(#${id}-room)`} opacity={light} />
        {/* window with night outside */}
        <g transform={`translate(${tone === 'warm' ? w * 0.22 : -w * 0.22} ${-h * 0.18})`}>
          <rect x={-70} y={-90} width={140} height={180} fill="#0c1626" />
          <circle cx={30} cy={-40} r={10} fill={C.moon} opacity={0.7} />
          <path d="M 0 -90 L 0 90 M -70 0 L 70 0" stroke="#1a120a" strokeWidth={10} />
          <rect x={-70} y={-90} width={140} height={180} fill="none" stroke="#1a120a" strokeWidth={14} />
        </g>
        {/* floor */}
        <rect x={-w / 2} y={h * 0.32} width={w} height={h} fill="#0a0806" />
        <rect x={-w / 2} y={h * 0.32} width={w} height={4} fill={lamp} opacity={0.25 * light} />
        {/* lamp glow */}
        <circle cx={tone === 'warm' ? -w * 0.25 : w * 0.25} cy={-h * 0.05} r={w * 0.5} fill={lamp} opacity={0.18 * light} style={{filter: 'blur(40px)'}} />
        {children}
      </g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill="none" stroke={tone === 'warm' ? C.gold : C.electric} strokeOpacity={0.35} strokeWidth={3} />
    </g>
  );
};
