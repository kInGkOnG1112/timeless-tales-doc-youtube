import React, {useMemo} from 'react';
import {random} from 'remotion';

/**
 * Sports environments in SCREEN space (1920x1080), built for parallax: every layer takes a horizontal
 * `pan` (px) it shifts by, so scenes can move layers at different depths. All deterministic (seeded).
 *
 *  - Sky: time-of-day gradient with an optional sun / haze.
 *  - Stands: tiered grandstand bowl with a seeded crowd that idles, murmurs, gasps or erupts.
 *  - Floodlights: lattice towers with glowing lamp banks and light cones.
 *  - Field: grass infield with a synthetic (or cinder) track band in perspective.
 *  - Scoreboard, Flag, Bleachers (small-town wooden), Trees, Hills, Fence, Banner.
 */

export type Pal = {skyTop: string; skyMid: string; skyLow: string; haze: string; stands: string; standsLit: string; seat: string; grass: string; grassDark: string; track: string; line: string};

export const PALETTES: Record<string, Pal> = {
  /** Mexico City, late afternoon going to dusk, 20 October 1968 */
  mexicoDusk: {skyTop: '#2a2f52', skyMid: '#a25a52', skyLow: '#f0a868', haze: '#f6c48a', stands: '#3a2f33', standsLit: '#6b4b43', seat: '#58404a', grass: '#3f6b35', grassDark: '#2b4a26', track: '#a8452f', line: '#efe6d6'},
  /** the same stadium under floodlights */
  mexicoNight: {skyTop: '#05070f', skyMid: '#111a33', skyLow: '#263456', haze: '#8fa6d6', stands: '#1c1a24', standsLit: '#3f3541', seat: '#2d2633', grass: '#2f5a2c', grassDark: '#1f3d1f', track: '#8f3a2a', line: '#efe6d6'},
  /** small-town 1960s afternoon, warm and slightly faded */
  medford: {skyTop: '#7fa3c0', skyMid: '#c9d5d4', skyLow: '#efdcb4', haze: '#f3e2bd', stands: '#7c5a3a', standsLit: '#a77d52', seat: '#8a6a45', grass: '#6f8a44', grassDark: '#55703a', track: '#8f6449', line: '#f1ead8'},
  /** sepia archive look for the history scene */
  sepia: {skyTop: '#8c7a60', skyMid: '#b7a283', skyLow: '#d9c6a2', haze: '#e6d6b4', stands: '#5e4c38', standsLit: '#7c6750', seat: '#6a5640', grass: '#8a7d5a', grassDark: '#6f6446', track: '#9a7a58', line: '#efe2c6'},
  /** modern night arena */
  modern: {skyTop: '#03040a', skyMid: '#0b1026', skyLow: '#1a2350', haze: '#5ad1ff', stands: '#121623', standsLit: '#232a40', seat: '#1b2033', grass: '#2b6b45', grassDark: '#1d4d31', track: '#c2412f', line: '#ffffff'},
};

export const Sky: React.FC<{pal: Pal; sun?: {x: number; y: number; r?: number}; haze?: number}> = ({pal, sun, haze = 0.6}) => (
  <svg width={1920} height={1080} style={{position: 'absolute'}}>
    <defs>
      <linearGradient id={`sky-${pal.skyTop}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={pal.skyTop} />
        <stop offset="0.55" stopColor={pal.skyMid} />
        <stop offset="1" stopColor={pal.skyLow} />
      </linearGradient>
      <radialGradient id={`sun-${pal.skyTop}`}>
        <stop offset="0" stopColor="#fff4d8" stopOpacity="1" />
        <stop offset="0.25" stopColor={pal.haze} stopOpacity="0.8" />
        <stop offset="1" stopColor={pal.haze} stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill={`url(#sky-${pal.skyTop})`} />
    {sun && <circle cx={sun.x} cy={sun.y} r={(sun.r ?? 60) * 6} fill={`url(#sun-${pal.skyTop})`} opacity={haze} />}
    {sun && <circle cx={sun.x} cy={sun.y} r={sun.r ?? 60} fill="#fff1d0" opacity={0.85} />}
  </svg>
);

const SHIRTS = ['#e9e2d0', '#c43b2f', '#2f4f8a', '#e3b341', '#3f7d4f', '#f1efe8', '#7a3b5a', '#d9783a', '#4b4b55', '#8fb3d9', '#c9b28a', '#ffffff'];
const SKINS = ['#f0caa6', '#e2b48e', '#c99a73', '#a8754f', '#7d5236', '#5e3c27'];
const HAIRS = ['#1a1410', '#3a2618', '#6a4a2c', '#9a7a4a', '#c8b48a', '#2b2420', '#888078'];

export type CrowdMood = {
  /** 0..1 everyone on their feet, arms up */
  erupt?: number;
  /** 0..1 restless murmur: heads turning, small shifts */
  murmur?: number;
  /** 0..1 leaning forward, frozen in suspense */
  hush?: number;
  /** 0..1 rate of camera flashes */
  flashes?: number;
  /** 0..1 some spectators wave small flags */
  flags?: number;
};

/**
 * Tiered stands full of spectators. Rows run from `y0` (front, near) up to `y1` (back, far).
 * `pan` shifts the whole crowd (parallax), `blur` softens it (depth of field), `frame` drives animation.
 */
export const Stands: React.FC<{
  frame: number;
  pal: Pal;
  y0?: number;
  y1?: number;
  rows?: number;
  pan?: number;
  mood?: CrowdMood;
  seed?: string;
  density?: number;
  light?: number;
  scale?: number;
}> = ({frame, pal, y0 = 760, y1 = 330, rows = 14, pan = 0, mood = {}, seed = 'crowd', density = 1, light = 1, scale = 1}) => {
  const people = useMemo(() => {
    const out: {x: number; y: number; s: number; shirt: string; skin: string; hair: string; hat: boolean; row: number; ph: number; flag: string | null}[] = [];
    for (let r = 0; r < rows; r++) {
      const t = r / (rows - 1);
      const y = y0 + (y1 - y0) * t;
      const s = (1.55 - 1.05 * t) * scale;
      const step = 26 * s / density;
      const n = Math.ceil((1920 + 600) / step);
      for (let i = 0; i < n; i++) {
        const k = `${seed}-${r}-${i}`;
        if (random(k + 'gap') < 0.05) continue;
        const fl = random(k + 'fl');
        out.push({
          x: -300 + i * step + (random(k + 'x') - 0.5) * step * 0.5 + (r % 2) * step * 0.5,
          y: y + (random(k + 'y') - 0.5) * 4 * s,
          s: s * (0.9 + random(k + 's') * 0.2),
          shirt: SHIRTS[Math.floor(random(k + 'c') * SHIRTS.length)],
          skin: SKINS[Math.floor(random(k + 'k') * SKINS.length)],
          hair: HAIRS[Math.floor(random(k + 'h') * HAIRS.length)],
          hat: random(k + 'hat') < 0.18,
          row: r,
          ph: random(k + 'ph') * 100,
          flag: fl < 0.04 ? '#c43b2f' : fl < 0.07 ? '#2f4f8a' : fl < 0.1 ? '#3f7d4f' : null,
        });
      }
    }
    return out.reverse(); // far rows first
  }, [rows, y0, y1, seed, density, scale]);
  const erupt = mood.erupt ?? 0;
  const murmur = mood.murmur ?? 0;
  const hush = mood.hush ?? 0;
  const flags = mood.flags ?? 0;
  const flashes = mood.flashes ?? 0;
  const dim = 0.55 + 0.45 * light;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      {/* tier bands */}
      {Array.from({length: rows}, (_, r) => {
        const t = r / (rows - 1);
        const y = y0 + (y1 - y0) * t;
        const s = (1.55 - 1.05 * t) * scale;
        return <rect key={r} x={-50} y={y + 4 * s} width={2020} height={Math.abs(y0 - y1) / rows + 8} fill={r % 2 ? pal.seat : pal.stands} opacity={dim} />;
      })}
      <g transform={`translate(${pan % 2400} 0)`}>
        {people.map((p, i) => {
          const tt = frame / 30;
          const sway = Math.sin(tt * 1.3 + p.ph) * 1.2 * p.s;
          const look = murmur * Math.sin(tt * 0.9 + p.ph * 3) * 4 * p.s;
          const up = erupt * (14 + 8 * Math.abs(Math.sin(tt * 7 + p.ph))) * p.s * (random(`e${i}`) < 0.85 ? 1 : 0.2);
          const lean = hush * 3 * p.s;
          const x = p.x + sway + look * 0.3;
          const y = p.y - up + lean;
          const arms = erupt > 0.2 && random(`a${i}`) < 0.7;
          const armUp = erupt * (0.6 + 0.4 * Math.sin(tt * 8 + p.ph));
          const shirt = p.shirt;
          const wave = flags > 0 && p.flag;
          return (
            <g key={i} opacity={dim}>
              <rect x={x - 9 * p.s} y={y - 6 * p.s} width={18 * p.s} height={22 * p.s} rx={6 * p.s} fill={shirt} />
              {arms && (
                <>
                  <line x1={x - 7 * p.s} y1={y - 2 * p.s} x2={x - 12 * p.s} y2={y - (8 + 16 * armUp) * p.s} stroke={shirt} strokeWidth={4.5 * p.s} strokeLinecap="round" />
                  <line x1={x + 7 * p.s} y1={y - 2 * p.s} x2={x + 12 * p.s} y2={y - (8 + 16 * armUp) * p.s} stroke={shirt} strokeWidth={4.5 * p.s} strokeLinecap="round" />
                </>
              )}
              <circle cx={x + look * 0.4} cy={y - 13 * p.s} r={6.4 * p.s} fill={p.skin} />
              <path d={`M ${x + look * 0.4 - 6.6 * p.s} ${y - 13 * p.s} a ${6.6 * p.s} ${6.6 * p.s} 0 0 1 ${13.2 * p.s} 0 Z`} fill={p.hat ? '#d8cfb8' : p.hair} />
              {p.hat && <rect x={x + look * 0.4 - 9 * p.s} y={y - 14.4 * p.s} width={18 * p.s} height={2 * p.s} fill="#b9ad90" />}
              {wave && (
                <g transform={`translate(${x + 10 * p.s} ${y - 26 * p.s}) rotate(${Math.sin(tt * 6 + p.ph) * 18 * flags})`}>
                  <line x1={0} y1={0} x2={0} y2={20 * p.s} stroke="#d8d2c0" strokeWidth={1.2 * p.s} />
                  <rect x={0} y={0} width={13 * p.s} height={9 * p.s} fill={p.flag!} />
                </g>
              )}
            </g>
          );
        })}
      </g>
      {/* camera flashes */}
      {flashes > 0 &&
        Array.from({length: 6}, (_, k) => {
          const slot = Math.floor(frame / 3);
          const r = random(`fl-${slot}-${k}`);
          if (r > flashes * 0.5) return null;
          const fx = random(`fx-${slot}-${k}`) * 1920;
          const fy = y1 + random(`fy-${slot}-${k}`) * (y0 - y1);
          return <circle key={k} cx={fx} cy={fy} r={14} fill="#fffbe8" opacity={0.85} style={{filter: 'blur(3px)'}} />;
        })}
    </svg>
  );
};

/** Lattice floodlight tower with a lamp bank. x, y: top of the lamp bank (screen px). */
export const Floodlight: React.FC<{x: number; y: number; h?: number; s?: number; on?: number; color?: string; cone?: number}> = ({x, y, h = 520, s = 1, on = 1, color = '#fff2cf', cone = 0.18}) => (
  <g>
    {cone > 0 && on > 0 && <path d={`M ${x} ${y + 20 * s} L ${x - 420 * s} ${y + 900 * s} L ${x + 260 * s} ${y + 900 * s} Z`} fill={color} opacity={cone * on} style={{filter: 'blur(30px)'}} />}
    <path d={`M ${x - 10 * s} ${y + 40 * s} L ${x - 34 * s} ${y + h} L ${x + 34 * s} ${y + h} L ${x + 10 * s} ${y + 40 * s} Z`} fill="none" stroke="#2c2a30" strokeWidth={4 * s} />
    {Array.from({length: 10}, (_, i) => {
      const yy = y + 40 * s + ((h - 40 * s) * i) / 10;
      const w = 10 * s + (24 * s * i) / 10;
      return <path key={i} d={`M ${x - w} ${yy} L ${x + w + 2.4 * s} ${yy + (h - 40 * s) / 10} M ${x + w} ${yy} L ${x - w - 2.4 * s} ${yy + (h - 40 * s) / 10}`} stroke="#2c2a30" strokeWidth={2 * s} />;
    })}
    <rect x={x - 56 * s} y={y - 30 * s} width={112 * s} height={70 * s} fill="#25232a" />
    {Array.from({length: 12}, (_, i) => (
      <circle key={i} cx={x - 42 * s + (i % 4) * 28 * s} cy={y - 16 * s + Math.floor(i / 4) * 22 * s} r={8.5 * s} fill={on > 0 ? color : '#4a4650'} opacity={0.4 + 0.6 * on} />
    ))}
    {on > 0 && <circle cx={x} cy={y + 4 * s} r={120 * s} fill={color} opacity={0.22 * on} style={{filter: `blur(${24 * s}px)`}} />}
  </g>
);

/** Grass infield + track band in simple perspective (horizon at `top`, near edge at the bottom). */
export const Field: React.FC<{pal: Pal; top?: number; trackY?: number; trackH?: number; pan?: number; lanes?: number; kind?: 'tartan' | 'cinder'}> = ({pal, top = 700, trackY, trackH = 120, pan = 0, lanes = 6, kind = 'tartan'}) => {
  const ty = trackY ?? top + 40;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <defs>
        <linearGradient id={`grass-${pal.grass}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={pal.grassDark} />
          <stop offset="1" stopColor={pal.grass} />
        </linearGradient>
      </defs>
      <rect x={0} y={top} width={1920} height={1080 - top} fill={`url(#grass-${pal.grass})`} />
      {/* mowing stripes */}
      {Array.from({length: 14}, (_, i) => {
        const x = ((i * 180 + pan * 1.2) % 2520) - 300;
        return <path key={i} d={`M ${x} ${top} L ${x + 90} ${top} L ${x + 90 + 300} 1080 L ${x + 300} 1080 Z`} fill="#000" opacity={0.05} />;
      })}
      <rect x={0} y={ty} width={1920} height={trackH} fill={kind === 'cinder' ? '#8e6248' : pal.track} />
      {Array.from({length: lanes + 1}, (_, i) => (
        <rect key={i} x={0} y={ty + (trackH * i) / lanes} width={1920} height={1.6 + (i / lanes) * 1.6} fill={pal.line} opacity={0.7} />
      ))}
    </svg>
  );
};

/** Electric scoreboard / height board. Lines of text are drawn as dot-matrix style lamps. */
export const Scoreboard: React.FC<{x: number; y: number; w?: number; lines: string[]; on?: number; s?: number; accent?: number[]}> = ({x, y, w = 560, lines, on = 1, s = 1, accent = []}) => {
  const lh = 58 * s;
  const h = lines.length * lh + 40 * s;
  return (
    <g>
      <rect x={x - 12 * s} y={y - 12 * s} width={w + 24 * s} height={h + 24 * s} fill="#1d1c20" />
      <rect x={x} y={y} width={w} height={h} fill="#08090b" stroke="#2a2a30" strokeWidth={3 * s} />
      {lines.map((l, i) => (
        <text
          key={i}
          x={x + 28 * s}
          y={y + 20 * s + (i + 0.8) * lh}
          fontFamily="'Courier New', monospace"
          fontWeight={700}
          fontSize={44 * s}
          fill={accent.includes(i) ? '#ffd35c' : '#ffb347'}
          opacity={0.25 + 0.75 * on}
          letterSpacing={4 * s}
          style={{filter: on > 0.5 ? 'drop-shadow(0 0 6px rgba(255,170,60,0.8))' : undefined}}
        >
          {l}
        </text>
      ))}
      <rect x={x + w / 2 - 6 * s} y={y + h + 12 * s} width={12 * s} height={200 * s} fill="#1d1c20" />
    </g>
  );
};

/** Waving flag on a pole. `kind` picks a simple national flag. */
export const Flag: React.FC<{x: number; y: number; s?: number; t: number; kind: 'usa' | 'ussr' | 'mexico' | 'plain'; color?: string; pole?: number}> = ({x, y, s = 1, t, kind, color = '#e8e2d2', pole = 220}) => {
  const W = 90 * s;
  const H = 58 * s;
  const wave = (u: number) => Math.sin(t * 0.18 + u * 5) * 5 * s * u;
  const strip = (u0: number, u1: number, v0: number, v1: number, fill: string, key: string) => {
    const pts = [
      [u0, v0], [u1, v0], [u1, v1], [u0, v1],
    ].map(([u, v]) => `${x + u * W} ${y + v * H + wave(u)}`);
    return <path key={key} d={`M ${pts.join(' L ')} Z`} fill={fill} />;
  };
  const parts: React.ReactNode[] = [];
  const N = 6;
  for (let i = 0; i < N; i++) {
    const u0 = i / N;
    const u1 = (i + 1) / N + 0.002;
    if (kind === 'usa') {
      for (let k = 0; k < 7; k++) parts.push(strip(u0, u1, k / 7, (k + 1) / 7, k % 2 ? '#f1efe8' : '#b3262c', `${i}-${k}`));
      if (u0 < 0.4) parts.push(strip(u0, Math.min(u1, 0.4), 0, 4 / 7, '#1c2b5a', `${i}-c`));
    } else if (kind === 'ussr') {
      parts.push(strip(u0, u1, 0, 1, '#c22a26', `${i}`));
    } else if (kind === 'mexico') {
      parts.push(strip(u0, u1, 0, 1, u0 < 0.33 ? '#1f6b3a' : u0 < 0.66 ? '#f1efe8' : '#c2262e', `${i}`));
    } else parts.push(strip(u0, u1, 0, 1, color, `${i}`));
  }
  return (
    <g>
      <line x1={x} y1={y - 6 * s} x2={x} y2={y + pole * s} stroke="#c9c4b6" strokeWidth={3 * s} />
      {parts}
      {kind === 'ussr' && (
        <g transform={`translate(${x + 14 * s} ${y + 10 * s + wave(0.16)}) scale(${s})`} fill="none" stroke="#f2c232" strokeWidth={1.6} strokeLinecap="round">
          {/* star outline, hammer and sickle (simplified) */}
          <path d="M 0 -6 L 1.2 -3.6 L 3.8 -3.6 L 1.8 -2 L 2.6 0.6 L 0 -0.9 L -2.6 0.6 L -1.8 -2 L -3.8 -3.6 L -1.2 -3.6 Z" strokeWidth={0.8} />
          <path d="M -4 11 A 6 6 0 1 0 2 4" />
          <path d="M -3 4 L 4 11 M -4.5 5.5 L -1.5 2.5" strokeWidth={1.8} />
        </g>
      )}
      {kind === 'mexico' && <circle cx={x + W / 2} cy={y + H / 2 + wave(0.5)} r={7 * s} fill="#8a6a2a" opacity={0.8} />}
    </g>
  );
};

/** Small-town wooden bleachers (screen space). */
export const Bleachers: React.FC<{x: number; y: number; w: number; rows?: number; s?: number; color?: string; people?: number; frame?: number; mood?: CrowdMood}> = ({x, y, w, rows = 6, s = 1, color = '#8a6a45', people = 0, frame = 0, mood = {}}) => {
  const rh = 26 * s;
  return (
    <g>
      {Array.from({length: rows}, (_, r) => (
        <g key={r}>
          <rect x={x + r * 6 * s} y={y - (r + 1) * rh} width={w - r * 12 * s} height={8 * s} fill={color} />
          <rect x={x + r * 6 * s} y={y - (r + 1) * rh + 8 * s} width={w - r * 12 * s} height={rh - 8 * s} fill="#2a2018" opacity={0.5} />
        </g>
      ))}
      {Array.from({length: 7}, (_, i) => (
        <rect key={i} x={x + (i * w) / 6 - 3 * s} y={y - rows * rh} width={6 * s} height={rows * rh} fill="#3b2c1e" />
      ))}
      {Array.from({length: people}, (_, i) => {
        const r = Math.floor(random(`bl${i}`) * rows);
        const px = x + 20 * s + random(`blx${i}`) * (w - 40 * s - r * 12 * s) + r * 6 * s;
        const py = y - (r + 1) * rh - 2 * s;
        const tt = frame / 30;
        const up = (mood.erupt ?? 0) * 10 * s * Math.abs(Math.sin(tt * 6 + i));
        const look = (mood.murmur ?? 0) * Math.sin(tt + i * 2) * 3 * s;
        const sk = SKINS[Math.floor(random(`bls${i}`) * 4)];
        const sh = SHIRTS[Math.floor(random(`blc${i}`) * SHIRTS.length)];
        return (
          <g key={i}>
            <rect x={px - 10 * s} y={py - 22 * s - up} width={20 * s} height={24 * s} rx={7 * s} fill={sh} />
            <circle cx={px + look} cy={py - 30 * s - up} r={7.5 * s} fill={sk} />
            <path d={`M ${px + look - 7.8 * s} ${py - 30 * s - up} a ${7.8 * s} ${7.8 * s} 0 0 1 ${15.6 * s} 0 Z`} fill={HAIRS[i % HAIRS.length]} />
          </g>
        );
      })}
    </g>
  );
};

/** Row of conifers / poplars (screen space, simple layered silhouettes). */
export const Trees: React.FC<{y: number; color?: string; seed?: string; pan?: number; scale?: number; count?: number}> = ({y, color = '#2f4a2f', seed = 'trees', pan = 0, scale = 1, count = 22}) => (
  <g transform={`translate(${pan} 0)`}>
    {Array.from({length: count}, (_, i) => {
      const x = -200 + i * (2320 / count) + random(`${seed}x${i}`) * 60;
      const h = (120 + random(`${seed}h${i}`) * 120) * scale;
      const w = h * 0.36;
      return <path key={i} d={`M ${x} ${y - h} L ${x + w} ${y} L ${x - w} ${y} Z M ${x} ${y - h * 0.7} L ${x + w * 1.2} ${y - h * 0.1} L ${x - w * 1.2} ${y - h * 0.1} Z`} fill={color} />;
    })}
  </g>
);

/** Distant hills / mountains silhouette. */
export const Hills: React.FC<{y: number; color: string; amp?: number; seed?: number; pan?: number; peaks?: [number, number][]}> = ({y, color, amp = 80, seed = 1, pan = 0, peaks = []}) => {
  const pts: string[] = [];
  for (let x = -200; x <= 2200; x += 40) {
    let h = Math.sin(x * 0.004 + seed) * amp * 0.6 + Math.sin(x * 0.011 + seed * 2) * amp * 0.3 + Math.sin(x * 0.027 + seed * 3) * amp * 0.1;
    for (const [px, ph] of peaks) h += ph * Math.max(0, 1 - Math.abs(x - px) / (ph * 2.4));
    pts.push(`${x + pan} ${y - h}`);
  }
  return <path d={`M -200 1080 L ${pts.join(' L ')} L 2200 1080 Z`} fill={color} />;
};

/** Chain-link fence (screen space). */
export const Fence: React.FC<{y: number; h?: number; color?: string; pan?: number}> = ({y, h = 90, color = '#9aa0a0', pan = 0}) => (
  <g opacity={0.6}>
    <rect x={0} y={y - h} width={1920} height={2} fill={color} />
    {Array.from({length: 30}, (_, i) => (
      <rect key={i} x={((i * 80 + pan) % 2400) - 200} y={y - h} width={3} height={h} fill={color} />
    ))}
    {Array.from({length: 120}, (_, i) => (
      <line key={i} x1={((i * 20 + pan) % 2400) - 200} y1={y - h} x2={((i * 20 + pan) % 2400) - 200 + h} y2={y} stroke={color} strokeWidth={0.8} opacity={0.5} />
    ))}
  </g>
);
