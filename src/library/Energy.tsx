import React from 'react';
import {random} from 'remotion';
import {along} from '../engine/signal';
import {FONT} from '../engine/theme';

type Pt = [number, number];

/** A gentle S-curve polyline from a to b (for FlowStream lanes). */
export const wavePath = (a: Pt, b: Pt, amp = 60, phase = 0, waves = 1.5, n = 40): Pt[] => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  return Array.from({length: n + 1}, (_, i) => {
    const u = i / n;
    const w = Math.sin(u * Math.PI * 2 * waves + phase) * amp * Math.sin(u * Math.PI);
    return [a[0] + dx * u + nx * w, a[1] + dy * u + ny * w];
  });
};

/**
 * Abstract river of glowing motes along polylines: something continuous, without showing what it is.
 * `k` 0..1 = how far along the lanes the stream has reached (its front); motes keep circulating behind it.
 * No sparks, no wires: soft round particles and a faint ribbon.
 */
export const FlowStream: React.FC<{
  paths: Pt[][];
  t: number;
  k?: number;
  seed: string;
  count?: number;
  speed?: number;
  color?: string;
  accent?: string;
  size?: number;
  opacity?: number;
}> = ({paths, t, k = 1, seed, count = 26, speed = 0.01, color = '#ffd998', accent = '#bfe0ff', size = 6, opacity = 1}) => (
  <g opacity={opacity}>
    {paths.map((pts, pi) => {
      const shown = pts.slice(0, Math.max(2, Math.ceil(pts.length * k)));
      const line = shown.map((p) => p.join(',')).join(' ');
      return (
        <g key={pi}>
          <polyline points={line} fill="none" stroke={color} strokeWidth={size * 5} strokeLinecap="round" opacity={0.07} style={{filter: `blur(${size * 2}px)`}} />
          <polyline points={line} fill="none" stroke={color} strokeWidth={1.6} strokeLinecap="round" opacity={0.18} />
          <g style={{filter: `drop-shadow(0 0 ${size * 1.6}px ${color})`}}>
            {Array.from({length: count}, (_, i) => {
              const r = random(`${seed}-${pi}-${i}`);
              const u = (t * speed * (0.75 + r * 0.5) + i / count + r * 0.3) % 1;
              if (u > k) return null;
              const p = along(pts, u);
              const fade = Math.min(1, (k - u) * 12) * Math.min(1, u * 14);
              return <circle key={i} cx={p[0]} cy={p[1]} r={size * (0.45 + r * 0.7)} fill={r < 0.25 ? accent : color} opacity={(0.45 + 0.55 * r) * fade} />;
            })}
          </g>
          {k < 1 && (() => {
            const h = along(pts, k);
            return <circle cx={h[0]} cy={h[1]} r={size * 3} fill={color} opacity={0.5} style={{filter: `blur(${size * 1.5}px)`}} />;
          })()}
        </g>
      );
    })}
  </g>
);

const MAT = {
  zinc: {dark: '#3f474d', mid: '#8a949b', hl: '#e2e9ee', top: '#a7b1b8'},
  copper: {dark: '#4e220e', mid: '#b5612f', hl: '#ffc08a', top: '#cf7a44'},
  cloth: {dark: '#3c3122', mid: '#7f6c4e', hl: '#a8946c', top: '#8f7a58'},
};
type Mat = keyof typeof MAT;

/**
 * Reconstruction of Volta's 1800 pile: repeating copper / zinc / brine-soaked cloth discs held between rods
 * on a wooden base, a wire joining top and bottom. Drawn centred on (x, y) = middle of the base.
 * orbit: simulated camera angle (radians): highlights and rods move around the stack.
 * flow 0..1: current along the external wire (gold motes). labels 0..1: ZINC · COPPER · BRINE-SOAKED CLOTH.
 * build 0..1: how many layers are stacked (bottom first).
 */
export const VoltaicPile: React.FC<{
  x: number;
  y: number;
  s?: number;
  t?: number;
  orbit?: number;
  flow?: number;
  labels?: number;
  build?: number;
  wire?: number;
  glow?: number;
  id: string;
}> = ({x, y, s = 1, t = 0, orbit = 0, flow = 0, labels = 0, build = 1, wire = 1, glow = 0, id}) => {
  const R = 92;
  const ry = R * 0.27;
  const pairs = 15;
  const H: Record<Mat, number> = {copper: 9, zinc: 9, cloth: 8};
  const layers: {m: Mat; y0: number; y1: number}[] = [];
  let yy = -46; // top of the base
  for (let i = 0; i < pairs; i++) {
    for (const m of ['copper', 'zinc', 'cloth'] as Mat[]) {
      if (i === pairs - 1 && m === 'cloth') continue;
      layers.push({m, y0: yy, y1: yy - H[m]});
      yy -= H[m] + 1.2;
    }
  }
  const shown = Math.round(layers.length * Math.max(0, Math.min(1, build)));
  const topY = layers[Math.max(0, shown - 1)]?.y1 ?? -46;
  const fullTop = layers[layers.length - 1].y1;
  const hl = 0.5 + 0.32 * Math.sin(orbit);
  const rods = [0, 1, 2].map((k) => {
    const th = orbit + Math.PI / 2 + (k * Math.PI * 2) / 3;
    return {x: Math.cos(th) * (R + 20), d: Math.sin(th)};
  });
  const rodTop = fullTop - 40;
  const Rod = ({rx, d}: {rx: number; d: number}) => (
    <g opacity={d < 0 ? 0.55 : 0.95}>
      <rect x={rx - 6} y={rodTop} width={12} height={-46 - rodTop + 4} fill={`url(#${id}-rod)`} />
      <rect x={rx - 2} y={rodTop + 6} width={2.5} height={-46 - rodTop - 10} fill="#fff" opacity={0.45} />
    </g>
  );
  // the wire: from the top plate out to the right and back down to the base
  const wx = R + 40;
  const wirePts: Pt[] = Array.from({length: 41}, (_, i) => {
    const u = i / 40;
    const yA = fullTop - 4;
    const yB = -30;
    const bulge = Math.sin(u * Math.PI);
    return [wx * 0.6 + bulge * 150 + (1 - bulge) * 40, yA + (yB - yA) * u];
  });
  const lab = (text: string, ly: number, side: 1 | -1, i: number) => {
    const o = Math.max(0, Math.min(1, labels * 3 - i));
    if (o <= 0) return null;
    const x0 = side * (R + 6);
    const x1 = side * (R + 20 + 34 * o);
    return (
      <g key={text} opacity={o}>
        <line x1={x0} y1={ly} x2={x1} y2={ly} stroke="#ffe0a0" strokeWidth={2 / s} />
        <circle cx={x0} cy={ly} r={4 / s} fill="#ffe0a0" />
        <text x={x1 + side * 10} y={ly + 9 / s} textAnchor={side < 0 ? 'end' : 'start'} fontFamily={FONT.caption} fontWeight={800} fontSize={24 / s} letterSpacing={2 / s} fill="#fff1d6" style={{paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.85)', strokeWidth: 5 / s}}>
          {text}
        </text>
      </g>
    );
  };
  const near = (m: Mat, from: number) => layers.findIndex((l, i) => i >= from && l.m === m);
  const li = Math.max(0, layers.length - 9);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        {(Object.keys(MAT) as Mat[]).map((m) => (
          <linearGradient key={m} id={`${id}-${m}`} x1="0" x2="1">
            <stop offset="0" stopColor={MAT[m].dark} />
            <stop offset={Math.max(0.05, hl - 0.22)} stopColor={MAT[m].mid} />
            <stop offset={hl} stopColor={MAT[m].hl} />
            <stop offset={Math.min(0.95, hl + 0.2)} stopColor={MAT[m].mid} />
            <stop offset="1" stopColor={MAT[m].dark} />
          </linearGradient>
        ))}
        <linearGradient id={`${id}-rod`} x1="0" x2="1">
          <stop offset="0" stopColor="#6b5a44" />
          <stop offset="0.5" stopColor="#d9c7a4" />
          <stop offset="1" stopColor="#4a3c2c" />
        </linearGradient>
        <linearGradient id={`${id}-wood`} x1="0" x2="1">
          <stop offset="0" stopColor="#2a1a0e" />
          <stop offset={hl} stopColor="#7a5432" />
          <stop offset="1" stopColor="#21150b" />
        </linearGradient>
      </defs>
      {glow > 0 && <ellipse cx={0} cy={(fullTop - 46) / 2} rx={R * 2.2} ry={(-fullTop + 120) * 0.75} fill="#ffd27a" opacity={0.22 * glow} style={{filter: 'blur(50px)'}} />}
      {/* base */}
      <ellipse cx={0} cy={6} rx={R * 1.9} ry={ry * 1.9} fill="#000" opacity={0.5} style={{filter: 'blur(10px)'}} />
      <path d={`M ${-R * 1.6} -46 L ${-R * 1.6} -6 A ${R * 1.6} ${ry * 1.6} 0 0 0 ${R * 1.6} -6 L ${R * 1.6} -46 Z`} fill={`url(#${id}-wood)`} />
      <ellipse cx={0} cy={-46} rx={R * 1.6} ry={ry * 1.6} fill="#5a3c22" />
      {rods.filter((r) => r.d < 0).map((r, i) => <Rod key={i} rx={r.x} d={r.d} />)}
      {/* the stack */}
      {layers.slice(0, shown).map((l, i) => (
        <g key={i}>
          <path d={`M ${-R} ${l.y1} L ${-R} ${l.y0} A ${R} ${ry} 0 0 0 ${R} ${l.y0} L ${R} ${l.y1} Z`} fill={`url(#${id}-${l.m})`} />
          <ellipse cx={0} cy={l.y1} rx={R} ry={ry} fill={MAT[l.m].top} />
          {l.m === 'cloth' && <ellipse cx={Math.sin(orbit) * 20} cy={l.y1} rx={R * 0.7} ry={ry * 0.6} fill="#c9b48a" opacity={0.18} />}
        </g>
      ))}
      {shown > 0 && <ellipse cx={-R * 0.25 + Math.sin(orbit) * R * 0.4} cy={topY - ry * 0.2} rx={R * 0.35} ry={ry * 0.3} fill="#fff" opacity={0.22} style={{filter: 'blur(6px)'}} />}
      {/* top plate */}
      {build >= 1 && (
        <g>
          <path d={`M ${-R * 1.6} ${rodTop + 10} L ${-R * 1.6} ${rodTop + 26} A ${R * 1.6} ${ry * 1.6} 0 0 0 ${R * 1.6} ${rodTop + 26} L ${R * 1.6} ${rodTop + 10} Z`} fill={`url(#${id}-wood)`} />
          <ellipse cx={0} cy={rodTop + 10} rx={R * 1.6} ry={ry * 1.6} fill="#5a3c22" />
        </g>
      )}
      {rods.filter((r) => r.d >= 0).map((r, i) => <Rod key={i} rx={r.x} d={r.d} />)}
      {/* wire + current */}
      {wire > 0 && (
        <g opacity={wire}>
          <polyline points={wirePts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#7a3d18" strokeWidth={6} strokeLinecap="round" />
          <polyline points={wirePts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#ffb070" strokeWidth={2} strokeLinecap="round" opacity={0.6} />
          {flow > 0 && (
            <>
              <polyline points={wirePts.map((p) => p.join(',')).join(' ')} fill="none" stroke="#ffd27a" strokeWidth={16} strokeLinecap="round" opacity={0.25 * flow} style={{filter: 'blur(8px)'}} />
              <FlowStream paths={[wirePts]} t={t} seed={`${id}-w`} count={16} speed={0.022} size={5} opacity={flow} />
            </>
          )}
        </g>
      )}
      {lab('ZINC', layers[near('zinc', li)].y1 + 4, -1, 0)}
      {lab('COPPER', layers[near('copper', li + 3)].y1 + 4, -1, 1)}
      {lab('BRINE-SOAKED CLOTH', layers[near('cloth', li + 6)].y1 + 4, -1, 2)}
    </g>
  );
};
