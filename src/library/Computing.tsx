import React from 'react';
import {random} from 'remotion';
import {FONT} from '../engine/theme';

/**
 * Early-computing art (1950s–1980s): mainframe cabinets with lamp panels, tape drives, a chalkboard with a
 * search tree, a CRT terminal, punch cards, paper stacks and a decade timeline. Generic designs: no specific
 * real machine is depicted. All are SVG <g> fragments for a parent 1080x1920 <svg>.
 */

export const RETRO = {
  steel: '#1a2233',
  steelLit: '#2c3a55',
  steelDark: '#0b0f18',
  lamp: '#ffcf7a',
  lampCool: '#9fdcff',
  phosphor: '#9fffd0',
  chalk: '#e8efe6',
  board: '#13211d',
  paper: '#d9d3c2',
};

type Pt = [number, number];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** Bank of blinking indicator lamps. `activity` 0..1 (0 = all dark), `stall` 0..1 freezes the pattern. */
export const LampPanel: React.FC<{x: number; y: number; cols: number; rows: number; gap?: number; t: number; seed: string; activity?: number; stall?: number; color?: string}> = ({
  x,
  y,
  cols,
  rows,
  gap = 26,
  t,
  seed,
  activity = 1,
  stall = 0,
  color = RETRO.lamp,
}) => {
  const tt = stall > 0 ? t * (1 - stall) : t;
  return (
    <g>
      {Array.from({length: rows * cols}, (_, k) => {
        const i = k % cols;
        const j = Math.floor(k / cols);
        const r = random(`${seed}-${k}`);
        const on = activity > 0 && Math.sin(Math.floor(tt / (3 + Math.floor(r * 6))) * (1.3 + r * 7) + r * 50) > 1 - 1.4 * activity;
        return (
          <g key={k}>
            <circle cx={x + i * gap} cy={y + j * gap} r={gap * 0.28} fill="#151a22" stroke="#2a3140" strokeWidth={2} />
            {on && <circle cx={x + i * gap} cy={y + j * gap} r={gap * 0.24} fill={r < 0.2 ? RETRO.lampCool : color} style={{filter: `drop-shadow(0 0 6px ${color})`}} />}
          </g>
        );
      })}
    </g>
  );
};

/** Magnetic tape drive: two reels (rotating by `spin` degrees) behind a glass window. Local origin = centre. */
export const TapeDrive: React.FC<{x: number; y: number; s?: number; spin: number; light?: number}> = ({x, y, s = 1, spin, light = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-130} y={-330} width={260} height={660} rx={10} fill={RETRO.steel} stroke={RETRO.steelLit} strokeWidth={3} />
    <rect x={-105} y={-300} width={210} height={400} rx={8} fill="#060910" stroke="#33405e" strokeWidth={2} />
    {[-180, 0].map((cy, i) => (
      <g key={i} transform={`translate(0 ${cy}) rotate(${spin * (i ? -1 : 1)})`}>
        <circle r={78} fill="#10151f" stroke="#55627e" strokeWidth={3} />
        <circle r={58} fill="none" stroke="#2a3346" strokeWidth={18} />
        {[0, 120, 240].map((a) => (
          <rect key={a} x={-8} y={-74} width={16} height={46} fill="#3a4560" transform={`rotate(${a})`} />
        ))}
        <circle r={14} fill="#8a95ad" />
      </g>
    ))}
    <rect x={-105} y={-300} width={210} height={400} rx={8} fill="rgba(160,200,255,0.06)" />
    <LampPanel x={-80} y={150} cols={7} rows={3} gap={27} t={spin} seed="tape" activity={0.6 * light} />
    <rect x={-90} y={250} width={180} height={50} rx={6} fill={RETRO.steelDark} />
  </g>
);

/**
 * Mainframe cabinet row: console with lamp panel, switches and tape drives. `t` drives blinking and reels;
 * `activity` 0..1, `stall` 0..1 (struggling: blinking freezes, reels slow). Local origin = floor centre.
 */
export const Mainframe: React.FC<{x: number; y: number; s?: number; t: number; activity?: number; stall?: number; seed?: string}> = ({x, y, s = 1, t, activity = 1, stall = 0, seed = 'mf'}) => {
  const spin = t * 6 * (1 - stall) * activity;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* back cabinets */}
      {[-560, -280, 280, 560].map((cx, i) => (
        <g key={i}>
          <rect x={cx - 130} y={-780} width={260} height={780} fill={RETRO.steelDark} stroke="#1d2638" strokeWidth={3} />
          <rect x={cx - 110} y={-740} width={220} height={120} fill="#0f1522" />
          <LampPanel x={cx - 90} y={-720} cols={8} rows={4} gap={26} t={t + i * 13} seed={`${seed}-b${i}`} activity={activity * 0.8} stall={stall} />
          {Array.from({length: 14}, (_, k) => (
            <line key={k} x1={cx - 110} y1={-580 + k * 36} x2={cx + 110} y2={-580 + k * 36} stroke="#141b29" strokeWidth={3} />
          ))}
        </g>
      ))}
      {/* tape drives */}
      <TapeDrive x={-280} y={-400} s={1} spin={spin} light={activity} />
      <TapeDrive x={280} y={-400} s={1} spin={spin * 0.8 + 40} light={activity} />
      {/* central console */}
      <rect x={-150} y={-820} width={300} height={820} fill={RETRO.steel} stroke={RETRO.steelLit} strokeWidth={3} />
      <rect x={-130} y={-790} width={260} height={300} fill="#0c111c" />
      <LampPanel x={-112} y={-770} cols={10} rows={11} gap={25} t={t} seed={`${seed}-c`} activity={activity} stall={stall} />
      {/* toggle switches */}
      {Array.from({length: 10}, (_, k) => {
        const up = random(`${seed}-sw-${k}`) > 0.5;
        return (
          <g key={k} transform={`translate(${-112 + k * 25} -440)`}>
            <rect x={-7} y={-10} width={14} height={20} rx={3} fill="#2a3346" />
            <line x1={0} y1={0} x2={0} y2={up ? -22 : 22} stroke="#c9d2e3" strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
      <rect x={-130} y={-380} width={260} height={160} fill="#0c111c" />
      {[0, 1, 2].map((k) => (
        <circle key={k} cx={-70 + k * 70} cy={-300} r={30} fill="#141b29" stroke="#4a5674" strokeWidth={3} />
      ))}
      <rect x={-150} y={-30} width={300} height={30} fill="#0a0e16" />
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/**
 * Chalkboard (origin = top-left) with a hand-drawn search tree and notation that write themselves (`draw` 0..1).
 * `path` 0..1 lights the tree's solution path in a second chalk colour.
 */
export const Chalkboard: React.FC<{x: number; y: number; w: number; h: number; draw: number; path?: number; notes?: string[]}> = ({
  x,
  y,
  w,
  h,
  draw,
  path = 0,
  notes = ['IF  A  AND  B', '  THEN  C', 'search → goal ?'],
}) => {
  const nodes: Pt[] = [
    [0.55, 0.2],
    [0.35, 0.42],
    [0.75, 0.42],
    [0.25, 0.66],
    [0.45, 0.66],
    [0.68, 0.66],
    [0.85, 0.66],
    [0.6, 0.88],
  ];
  const edges: [number, number][] = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [2, 6],
    [5, 7],
  ];
  const sol = [
    [0, 2],
    [2, 5],
    [5, 7],
  ];
  const P = (n: Pt): Pt => [x + n[0] * w, y + n[1] * h];
  return (
    <g>
      <rect x={x - 24} y={y - 24} width={w + 48} height={h + 48} fill="#3a2a1a" />
      <rect x={x} y={y} width={w} height={h} fill={RETRO.board} />
      {/* faint erased smears */}
      {[0.2, 0.5, 0.8].map((k, i) => (
        <ellipse key={i} cx={x + w * k} cy={y + h * (0.3 + i * 0.2)} rx={w * 0.18} ry={h * 0.06} fill="#ffffff" opacity={0.035} />
      ))}
      {edges.map(([a, b], i) => {
        const g = clamp01(draw * edges.length * 0.9 - i);
        if (g <= 0) return null;
        const A = P(nodes[a]);
        const B = P(nodes[b]);
        const lit = sol.some(([p, q]) => p === a && q === b) && path > 0;
        return (
          <g key={i}>
            <line x1={A[0]} y1={A[1]} x2={A[0] + (B[0] - A[0]) * g} y2={A[1] + (B[1] - A[1]) * g} stroke={RETRO.chalk} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
            {lit && <line x1={A[0]} y1={A[1]} x2={A[0] + (B[0] - A[0]) * clamp01(path * 3 - sol.findIndex(([p]) => p === a))} y2={A[1] + (B[1] - A[1]) * clamp01(path * 3 - sol.findIndex(([p]) => p === a))} stroke="#9fdcff" strokeWidth={8} strokeLinecap="round" style={{filter: 'drop-shadow(0 0 8px #5cc8ff)'}} />}
          </g>
        );
      })}
      {nodes.map((n, i) => {
        const g = clamp01(draw * nodes.length * 0.9 - i * 0.9);
        if (g <= 0) return null;
        const [cx, cy] = P(n);
        return <circle key={i} cx={cx} cy={cy} r={22} fill={RETRO.board} stroke={i === 7 && path > 0.9 ? '#9fdcff' : RETRO.chalk} strokeWidth={5} opacity={g} />;
      })}
      {notes.map((line, i) => {
        const shown = line.slice(0, Math.round(clamp01(draw * 1.4 - 0.3 - i * 0.15) * line.length));
        return (
          <text key={i} x={x + 30} y={y + 60 + i * 56} fill={RETRO.chalk} fontFamily={FONT.hand} fontSize={50} fontWeight={700} opacity={0.9}>
            {shown}
          </text>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/** CRT terminal (origin = screen centre, screen 520×380) with phosphor text typed out (`p` 0..1). */
export const CRT: React.FC<{x: number; y: number; s?: number; lines: string[]; p: number; t: number; glow?: number; color?: string; size?: number}> = ({
  x,
  y,
  s = 1,
  lines,
  p,
  t,
  glow = 1,
  color = RETRO.phosphor,
  size = 46,
}) => {
  const total = lines.reduce((n, l) => n + l.length, 0);
  let budget = Math.round(clamp01(p) * total);
  const scan = (t * 6) % 380;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-260} width={660} height={560} rx={40} fill="#1b1e24" stroke="#3a3f4a" strokeWidth={4} />
      <rect x={-290} y={-220} width={580} height={440} rx={60} fill="#050806" />
      <rect x={-290} y={-220} width={580} height={440} rx={60} fill={color} opacity={0.05 * glow} />
      <rect x={-300} y={-230} width={600} height={460} rx={64} fill={color} opacity={0.12 * glow} style={{filter: 'blur(30px)'}} />
      <g fontFamily="ui-monospace, Consolas, 'Courier New', monospace" fontSize={size} fontWeight={700} fill={color} style={{filter: `drop-shadow(0 0 8px ${color})`}}>
        {lines.map((line, i) => {
          const shown = line.slice(0, Math.max(0, budget));
          budget -= line.length;
          return (
            <text key={i} x={-240} y={-120 + i * size * 1.45} opacity={glow}>
              {shown}
              {shown.length < line.length && shown.length > 0 && Math.floor(t / 8) % 2 === 0 ? '█' : ''}
            </text>
          );
        })}
      </g>
      {/* scanlines */}
      {Array.from({length: 44}, (_, k) => (
        <line key={k} x1={-290} y1={-220 + k * 10} x2={290} y2={-220 + k * 10} stroke="#000" strokeWidth={3} opacity={0.25} />
      ))}
      <rect x={-290} y={-220 + scan} width={580} height={30} fill={color} opacity={0.05 * glow} />
      <rect x={-100} y={300} width={200} height={40} fill="#15181e" />
    </g>
  );
};

/** Punched card (origin = centre, 380×170), rotated `rot` degrees. */
export const PunchCard: React.FC<{x: number; y: number; s?: number; rot?: number; seed: string; opacity?: number}> = ({x, y, s = 1, rot = 0, seed, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={opacity}>
    <path d="M -190 -85 L 170 -85 L 190 -65 L 190 85 L -190 85 Z" fill={RETRO.paper} />
    {Array.from({length: 26}, (_, i) =>
      Array.from({length: 8}, (_, j) =>
        random(`${seed}-${i}-${j}`) > 0.72 ? <rect key={`${i}-${j}`} x={-170 + i * 13.5} y={-66 + j * 18} width={6} height={11} fill="#2a2418" /> : null,
      ),
    )}
  </g>
);

/** A tilted stack of research papers (origin = bottom centre). `count` sheets, `rise` 0..1 builds the pile. */
export const PaperStack: React.FC<{x: number; y: number; s?: number; count?: number; rise?: number; seed: string}> = ({x, y, s = 1, count = 14, rise = 1, seed}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: Math.round(count * clamp01(rise))}, (_, i) => {
      const r = random(`${seed}-${i}`);
      return (
        <g key={i} transform={`translate(${(r - 0.5) * 30} ${-i * 14}) rotate(${(r - 0.5) * 8})`}>
          <rect x={-150} y={-12} width={300} height={12} fill={i % 2 ? RETRO.paper : '#cfc8b4'} />
          <rect x={-150} y={-12} width={300} height={2} fill="#ffffff" opacity={0.3} />
        </g>
      );
    })}
  </g>
);

/**
 * Horizontal decade timeline (1950s → 2010s by default). `p` 0..1 moves the playhead; past nodes stay lit,
 * small "still working" sparks keep moving along the line (progress never stops).
 */
export const DecadeTimeline: React.FC<{x: number; y: number; w: number; p: number; t: number; labels?: string[]; color?: string; dimColor?: string}> = ({
  x,
  y,
  w,
  p,
  t,
  labels = ['1950s', '1960s', '1970s', '1980s', '1990s', '2000s', '2010s'],
  color = '#5cc8ff',
  dimColor = '#2a3654',
}) => {
  const n = labels.length;
  const hx = x + w * clamp01(p);
  return (
    <g>
      <line x1={x} y1={y} x2={x + w} y2={y} stroke={dimColor} strokeWidth={6} strokeLinecap="round" />
      <line x1={x} y1={y} x2={hx} y2={y} stroke={color} strokeWidth={6} strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${color})`}} />
      {labels.map((l, i) => {
        const nx = x + (w * i) / (n - 1);
        const lit = nx <= hx + 1;
        return (
          <g key={l}>
            <circle cx={nx} cy={y} r={lit ? 14 : 10} fill={lit ? color : '#0b1020'} stroke={lit ? '#e8f6ff' : dimColor} strokeWidth={4} />
            <text x={nx} y={y + 66} textAnchor="middle" fill={lit ? '#e8f6ff' : '#4a5a80'} fontFamily={FONT.headline} fontWeight={700} fontSize={36} letterSpacing="0.04em">
              {l}
            </text>
          </g>
        );
      })}
      {Array.from({length: 5}, (_, k) => {
        const u = ((t * 0.01 + k / 5) % 1) * clamp01(p);
        return <circle key={k} cx={x + w * u} cy={y} r={5} fill="#ffffff" opacity={0.8} />;
      })}
      <circle cx={hx} cy={y} r={22} fill={color} opacity={0.35} style={{filter: 'blur(6px)'}} />
    </g>
  );
};
