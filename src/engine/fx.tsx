import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {SHARED} from './timing';
import {useCanvas} from './canvas';
import {C} from './theme';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.45, 0, 0.2, 1);
export const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
export const easeIn = Easing.bezier(0.6, 0, 0.9, 0.4);

/** interpolate with clamp + easing in one call */
export const tween = (frame: number, input: number[], output: number[], easing = ease) =>
  interpolate(frame, input, output, {...clamp, easing});

/** deterministic smooth noise in [-1,1] */
export const noise1 = (t: number, seed = 0) =>
  (Math.sin(t * 1.7 + seed * 12.9) * 0.5 + Math.sin(t * 2.9 + seed * 7.3) * 0.3 + Math.sin(t * 5.3 + seed * 3.1) * 0.2);

/** Camera rig: scale/translate around a focus point (in px of the scene canvas: 1920x1080, or 1080x1920 for portrait stories). */
export const Camera: React.FC<{
  zoom?: number;
  x?: number; // focus point that ends up centered (px)
  y?: number;
  rotate?: number;
  shake?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({zoom = 1, x, y, rotate = 0, shake = 0, children, style}) => {
  const frame = useCurrentFrame();
  const {W, H} = useCanvas();
  x ??= W / 2;
  y ??= H / 2;
  const sx = shake * noise1(frame * 0.9, 1) * 10;
  const sy = shake * noise1(frame * 0.9, 2) * 10;
  return (
    <AbsoluteFill
      style={{
        transformOrigin: '0 0',
        transform: `translate(${W / 2 + sx}px, ${H / 2 + sy}px) rotate(${rotate}deg) scale(${zoom}) translate(${-x}px, ${-y}px)`,
        ...style,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Parallax layer: offsets by camera pan scaled by depth (0 = infinitely far, 1 = camera plane). */
export const Layer: React.FC<{
  depth: number;
  panX?: number;
  panY?: number;
  blur?: number;
  scale?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({depth, panX = 0, panY = 0, blur = 0, scale = 1, children, style}) => (
  <AbsoluteFill
    style={{
      transform: `translate(${-panX * depth}px, ${-panY * depth}px) scale(${scale})`,
      filter: blur > 0.05 ? `blur(${blur}px)` : undefined,
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Floating dust motes; brighter inside an optional light cone. */
export const Dust: React.FC<{
  count?: number;
  seed?: string;
  color?: string;
  opacity?: number;
  speed?: number;
  area?: {x: number; y: number; w: number; h: number};
}> = ({count = 70, seed = 'dust', color = C.amberHot, opacity = 1, speed = 1, area: areaProp}) => {
  const frame = useCurrentFrame();
  const {W, H} = useCanvas();
  const area = areaProp ?? {x: 0, y: 0, w: W, h: H};
  return (
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'screen'}}>
      <svg width={W} height={H} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id={`dg-${seed}`}>
            <stop offset="0" stopColor={color} stopOpacity="1" />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </radialGradient>
        </defs>
        {Array.from({length: count}).map((_, i) => {
          const depth = random(`${seed}-d-${i}`);
          const r = 1.2 + depth * 5.5;
          const vx = (random(`${seed}-vx-${i}`) - 0.5) * 0.6 * speed;
          const vy = (-0.15 - random(`${seed}-vy-${i}`) * 0.5) * speed;
          const x0 = area.x + random(`${seed}-x-${i}`) * area.w;
          const y0 = area.y + random(`${seed}-y-${i}`) * area.h;
          const x = area.x + ((((x0 - area.x + frame * vx + Math.sin(frame / 40 + i) * 14) % area.w) + area.w) % area.w);
          const y = area.y + ((((y0 - area.y + frame * vy) % area.h) + area.h) % area.h);
          const tw = 0.45 + 0.55 * Math.abs(Math.sin(frame / (18 + i % 9) + i));
          return <circle key={i} cx={x} cy={y} r={r * 2.2} fill={`url(#dg-${seed})`} opacity={opacity * tw * (0.25 + depth * 0.75)} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Volumetric light beam from a source point, as a soft blurred cone. */
export const LightBeam: React.FC<{
  x: number;
  y: number;
  angle: number; // degrees, 0 = straight down
  length?: number;
  spread?: number; // degrees
  color?: string;
  opacity?: number;
  blur?: number;
}> = ({x, y, angle, length = 2000, spread = 18, color = C.tungsten, opacity = 0.5, blur = 24}) => {
  const half = (spread / 2) * (Math.PI / 180);
  const w = Math.tan(half) * length;
  const id = `beam-${Math.round(x)}-${Math.round(y)}-${Math.round(angle)}`;
  const {W, H} = useCanvas();
  return (
    <AbsoluteFill style={{mixBlendMode: 'screen', pointerEvents: 'none', filter: `blur(${blur}px)`}}>
      <svg width={W} height={H}>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity={opacity} />
            <stop offset="0.55" stopColor={color} stopOpacity={opacity * 0.35} />
            <stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <g transform={`translate(${x} ${y}) rotate(${-angle})`}>
          <path d={`M -6 0 L 6 0 L ${w} ${length} L ${-w} ${length} Z`} fill={`url(#${id})`} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Lamp-like flicker multiplier in ~[0.75, 1]. */
export const flicker = (frame: number, seed = 0, amount = 1) => {
  const n = noise1(frame * 0.6, seed) * 0.08 + (random(`fl-${seed}-${Math.floor(frame / 2)}`) > 0.93 ? -0.18 : 0);
  return 1 + n * amount;
};

export const Vignette: React.FC<{strength?: number; color?: string}> = ({strength = 0.85, color = '0,0,0'}) => (
  <AbsoluteFill
    style={{
      pointerEvents: 'none',
      background: `radial-gradient(ellipse 75% 60% at 50% 48%, rgba(${color},0) 40%, rgba(${color},${strength * 0.6}) 75%, rgba(${color},${strength}) 100%)`,
    }}
  />
);

/** Film grain from a tiled noise texture, offset per frame (cheap and deterministic). */
export const Grain: React.FC<{opacity?: number}> = ({opacity = 0.09}) => {
  const frame = useCurrentFrame();
  const ox = Math.floor(random(`gx${frame}`) * 384);
  const oy = Math.floor(random(`gy${frame}`) * 384);
  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity,
        mixBlendMode: 'overlay',
        backgroundImage: `url(${staticFile(SHARED + 'overlays/grain.png')})`,
        backgroundPosition: `${ox}px ${oy}px`,
        backgroundSize: '384px 384px',
      }}
    />
  );
};

/** Warm/teal cinematic grade + subtle bloom-ish lift. */
export const DEFAULT_GRADE = 'linear-gradient(180deg, rgba(40,90,110,0.35), rgba(255,170,90,0.18) 60%, rgba(30,60,80,0.35))';
/** Global soft-light colour grade. Stories can pass their own gradient through ReelShell's `look`. */
export const Grade: React.FC<{gradient?: string}> = ({gradient = DEFAULT_GRADE}) => (
  <>
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'soft-light', background: gradient}} />
  </>
);

/** Full-frame flash (white/amber) that peaks at `at` frame. */
export const Flash: React.FC<{at: number; dur?: number; color?: string; peak?: number}> = ({at, dur = 14, color = '#fff4de', peak = 1}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [at - 2, at, at + dur], [0, peak, 0], {...clamp, easing: Easing.out(Easing.quad)});
  if (o <= 0) return null;
  return <AbsoluteFill style={{background: color, opacity: o, mixBlendMode: 'screen', pointerEvents: 'none'}} />;
};

/** Fade a black curtain: opacity 1→0 over [a,b], or 0→1 when `out`. */
export const Curtain: React.FC<{a: number; b: number; out?: boolean; color?: string}> = ({a, b, out, color = '#000'}) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [a, b], out ? [0, 1] : [1, 0], clamp);
  if (o <= 0) return null;
  return <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} />;
};

/** Paper texture image fill helper */
export const PaperBg: React.FC<{style?: React.CSSProperties}> = ({style}) => (
  <Img src={staticFile(SHARED + 'overlays/paper.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', ...style}} />
);
