import React from 'react';
import {random} from 'remotion';
import {along} from '../engine/signal';
import {FONT} from '../engine/theme';

/**
 * Modern digital-world art for technology stories: neural networks, data streams, code, a generic chat
 * window, an image that "paints itself", laptop, server corridor and a dotted world map.
 * All are SVG <g> fragments for a parent 1080x1920 <svg>, except ChatWindow (HTML, absolutely positioned).
 * No brand marks anywhere: interfaces are generic.
 */

export const DIGI = {
  bg: '#03050b',
  navy: '#0a1430',
  navyLit: '#16264f',
  blue: '#3da5ff',
  blueHot: '#9fdcff',
  cyan: '#5cf2ff',
  violet: '#8b6cff',
  violetHot: '#c3b2ff',
  white: '#eef4ff',
  dim: '#5a6b8f',
};
const MONO = 'ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace';

type Pt = [number, number];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/* ------------------------------------------------------------------------------------------------ */
/** Layered neural network: nodes, faint edges, activation pulses running forward through the layers. */
export const NeuralNet: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  layers: number[];
  t: number;
  seed: string;
  build?: number; // 0..1 layers appear left → right
  activity?: number; // 0..1 pulse density / node glow
  color?: string;
  accent?: string;
  nodeR?: number;
}> = ({x, y, w, h, layers, t, seed, build = 1, activity = 1, color = DIGI.blue, accent = DIGI.violetHot, nodeR = 12}) => {
  const L = layers.length;
  const nodes: Pt[][] = layers.map((n, i) =>
    Array.from({length: n}, (_, j) => [x + (w * i) / Math.max(1, L - 1), y + (h * (j + 0.5)) / n + (random(`${seed}-j-${i}-${j}`) - 0.5) * (h / n) * 0.3] as Pt),
  );
  const shown = (i: number) => clamp01(build * L - i);
  const edges: React.ReactNode[] = [];
  const pulses: React.ReactNode[] = [];
  for (let i = 0; i < L - 1; i++) {
    const vis = Math.min(shown(i), shown(i + 1));
    if (vis <= 0) continue;
    nodes[i].forEach((a, ja) =>
      nodes[i + 1].forEach((b, jb) => {
        const k = `${i}-${ja}-${jb}`;
        const r = random(`${seed}-e-${k}`);
        edges.push(<line key={k} x1={a[0]} y1={a[1]} x2={lerp(a[0], b[0], vis)} y2={lerp(a[1], b[1], vis)} stroke={color} strokeWidth={1.6} opacity={0.12 + 0.18 * r} />);
        if (r < 0.35 * activity && vis >= 1) {
          const period = 26 + Math.floor(r * 40);
          const u = ((t + r * 400 - i * 9) % period) / period;
          if (u >= 0 && u < 1) {
            const px = lerp(a[0], b[0], u);
            const py = lerp(a[1], b[1], u);
            pulses.push(<circle key={`p${k}`} cx={px} cy={py} r={4.2} fill={r < 0.12 ? accent : DIGI.blueHot} opacity={Math.sin(Math.PI * u) * 0.95} />);
          }
        }
      }),
    );
  }
  return (
    <g>
      <g>{edges}</g>
      <g style={{filter: 'drop-shadow(0 0 6px rgba(120,200,255,0.9))'}}>{pulses}</g>
      {nodes.map((col, i) =>
        col.map((p, j) => {
          const vis = shown(i);
          if (vis <= 0) return null;
          const act = 0.35 + 0.65 * activity * Math.max(0, Math.sin(t * 0.12 - i * 0.9 + random(`${seed}-a-${i}-${j}`) * 6));
          return (
            <g key={`${i}-${j}`} opacity={vis}>
              <circle cx={p[0]} cy={p[1]} r={nodeR * 2.6} fill={color} opacity={0.18 * act} style={{filter: 'blur(8px)'}} />
              <circle cx={p[0]} cy={p[1]} r={nodeR} fill={DIGI.bg} stroke={act > 0.8 ? accent : color} strokeWidth={3} />
              <circle cx={p[0]} cy={p[1]} r={nodeR * 0.5 * act} fill={DIGI.white} opacity={act} />
            </g>
          );
        }),
      )}
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/** True if (px,py) (head-local units, facing right, ~ -200..220 × -260..340) lies inside a head + neck profile. */
const inHead = (px: number, py: number) => {
  const skull = ((px - 0) / 175) ** 2 + ((py + 40) / 205) ** 2 <= 1 && py < 120;
  const jaw = ((px - 40) / 130) ** 2 + ((py - 110) / 95) ** 2 <= 1;
  const brow = ((px - 150) / 60) ** 2 + ((py + 70) / 70) ** 2 <= 1;
  const nose = px > 150 && px < 205 && py > -40 && py < 40 && px - 150 < (40 - Math.abs(py)) * 1.2;
  const neck = px > -90 && px < 60 && py > 150 && py < 340;
  return skull || jaw || brow || nose || neck;
};

/** A constellation of nodes forming a human head in profile (facing right), wired to nearest neighbours. */
export const HeadNet: React.FC<{cx: number; cy: number; s?: number; t: number; seed: string; count?: number; build?: number; color?: string; accent?: string}> = ({
  cx,
  cy,
  s = 1,
  t,
  seed,
  count = 150,
  build = 1,
  color = DIGI.blue,
  accent = DIGI.violetHot,
}) => {
  const pts: Pt[] = [];
  for (let i = 0; pts.length < count && i < count * 12; i++) {
    const px = -210 + random(`${seed}-hx-${i}`) * 430;
    const py = -260 + random(`${seed}-hy-${i}`) * 600;
    if (inHead(px, py)) pts.push([px, py]);
  }
  const links: [number, number][] = [];
  pts.forEach((a, i) => {
    const near = pts
      .map((b, j) => ({j, d: Math.hypot(a[0] - b[0], a[1] - b[1])}))
      .filter((o) => o.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3);
    near.forEach((o) => {
      if (o.j > i) links.push([i, o.j]);
    });
  });
  const order = (p: Pt) => clamp01(build * 1.3 - (p[0] + 210) / 430 * 0.3 - random(`${seed}-o-${p[0]}`) * 0.6 + 0.3);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      {links.map(([i, j], k) => {
        const o = Math.min(order(pts[i]), order(pts[j]));
        if (o <= 0) return null;
        const live = 0.5 + 0.5 * Math.sin(t * 0.1 + k * 0.7);
        return <line key={k} x1={pts[i][0]} y1={pts[i][1]} x2={lerp(pts[i][0], pts[j][0], o)} y2={lerp(pts[i][1], pts[j][1], o)} stroke={k % 7 === 0 ? accent : color} strokeWidth={1.8} opacity={(0.25 + 0.4 * live) * o} />;
      })}
      {pts.map((p, i) => {
        const o = order(p);
        if (o <= 0) return null;
        const tw = 0.5 + 0.5 * Math.sin(t * 0.15 + i);
        return (
          <g key={i} opacity={o}>
            <circle cx={p[0]} cy={p[1]} r={9} fill={i % 9 === 0 ? accent : color} opacity={0.25 * tw} style={{filter: 'blur(4px)'}} />
            <circle cx={p[0]} cy={p[1]} r={3 + 2 * tw} fill={DIGI.white} opacity={0.6 + 0.4 * tw} />
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/** Particles streaming along polylines (data flow). */
export const DataStream: React.FC<{paths: Pt[][]; t: number; seed: string; count?: number; speed?: number; color?: string; accent?: string; width?: number; opacity?: number}> = ({
  paths,
  t,
  seed,
  count = 14,
  speed = 0.012,
  color = DIGI.blue,
  accent = DIGI.cyan,
  width = 3,
  opacity = 1,
}) => (
  <g opacity={opacity}>
    {paths.map((pts, pi) => (
      <g key={pi}>
        <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeWidth={1.4} opacity={0.15} />
        {Array.from({length: count}, (_, i) => {
          const r = random(`${seed}-${pi}-${i}`);
          const u = (t * speed * (0.7 + r * 0.6) + i / count + r) % 1;
          const a = along(pts, u);
          const b = along(pts, Math.max(0, u - 0.035));
          return <line key={i} x1={b[0]} y1={b[1]} x2={a[0]} y2={a[1]} stroke={r < 0.2 ? accent : color} strokeWidth={width} strokeLinecap="round" opacity={0.5 + 0.5 * r} />;
        })}
      </g>
    ))}
  </g>
);

/* ------------------------------------------------------------------------------------------------ */
const KEYWORDS = /\b(def|return|for|in|if|else|import|from|class|while|const|function|let|new)\b/;
const tokenColor = (tok: string) => (KEYWORDS.test(tok) ? DIGI.violetHot : /^["'].*["']?$/.test(tok) ? '#ffd27a' : /^\d/.test(tok) ? DIGI.cyan : /^#/.test(tok) ? DIGI.dim : DIGI.white);

/** Monospace code typed out line by line. `p` 0..1 = share of characters shown. */
export const CodeTyping: React.FC<{x: number; y: number; lines: string[]; p: number; t: number; size?: number; lineGap?: number; opacity?: number}> = ({
  x,
  y,
  lines,
  p,
  t,
  size = 30,
  lineGap = 1.5,
  opacity = 1,
}) => {
  const total = lines.reduce((n, l) => n + l.length, 0);
  let budget = Math.floor(clamp01(p) * total);
  let caret: Pt | null = null;
  return (
    <g opacity={opacity} fontFamily={MONO} fontSize={size}>
      {lines.map((line, i) => {
        const shown = line.slice(0, Math.max(0, budget));
        budget -= line.length;
        const ly = y + i * size * lineGap;
        if (shown.length < line.length && caret === null) caret = [x + shown.length * size * 0.6, ly];
        const toks = shown.split(/(\s+|[()[\]:,.=])/);
        return (
          <text key={i} x={x} y={ly} xmlSpace="preserve">
            <tspan fill={DIGI.dim}>{String(i + 1).padStart(2, ' ')}  </tspan>
            {toks.map((tk, k) => (
              <tspan key={k} fill={tokenColor(tk)}>
                {tk}
              </tspan>
            ))}
          </text>
        );
      })}
      {(() => {
        const c = caret ?? [x + (lines[lines.length - 1]?.length ?? 0) * size * 0.6, y + (lines.length - 1) * size * lineGap];
        return Math.floor(t / 8) % 2 === 0 ? <rect x={c[0] + size * 2.4} y={c[1] - size * 0.85} width={size * 0.55} height={size} fill={DIGI.cyan} /> : null;
      })()}
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/**
 * Generic AI-chat window (HTML). No logo or brand styling: dark glass card, a user prompt bubble typed
 * out (typeP), and a streamed answer (answerP) with a blinking cursor. `title` is an optional header label.
 */
export const ChatWindow: React.FC<{
  x: number;
  y: number;
  w: number;
  prompt: string;
  answer: string;
  typeP: number;
  answerP: number;
  t: number;
  title?: string;
  opacity?: number;
  scale?: number;
  thinking?: boolean;
}> = ({x, y, w, prompt, answer, typeP, answerP, t, title, opacity = 1, scale = 1, thinking = true}) => {
  const typed = prompt.slice(0, Math.round(clamp01(typeP) * prompt.length));
  const ans = answer.slice(0, Math.round(clamp01(answerP) * answer.length));
  const blink = Math.floor(t / 9) % 2 === 0;
  const sent = typeP >= 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: '50% 0',
        borderRadius: 36,
        background: 'linear-gradient(180deg, rgba(18,28,58,0.92), rgba(6,10,24,0.94))',
        border: '2px solid rgba(120,180,255,0.35)',
        boxShadow: '0 0 60px rgba(61,165,255,0.25), 0 30px 80px rgba(0,0,0,0.6)',
        padding: '30px 34px 34px',
        fontFamily: FONT.caption,
        color: DIGI.white,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 26}}>
        {[0, 1, 2].map((i) => (
          <div key={i} style={{width: 14, height: 14, borderRadius: 7, background: ['#3a4a6e', '#2f3d5e', '#26324f'][i]}} />
        ))}
        {title && <div style={{marginLeft: 16, fontSize: 24, fontWeight: 700, letterSpacing: '0.14em', color: 'rgba(200,220,255,0.75)'}}>{title}</div>}
      </div>
      {sent && (
        <div style={{display: 'flex', justifyContent: 'flex-end', marginBottom: 26}}>
          <div style={{maxWidth: '82%', background: 'rgba(61,165,255,0.22)', border: '1px solid rgba(120,190,255,0.4)', borderRadius: '26px 26px 6px 26px', padding: '18px 24px', fontSize: 34, fontWeight: 700, lineHeight: 1.25}}>
            {prompt}
          </div>
        </div>
      )}
      {sent && (
        <div style={{display: 'flex', gap: 18, alignItems: 'flex-start', minHeight: 120}}>
          <div
            style={{
              flex: '0 0 auto',
              width: 54,
              height: 54,
              borderRadius: 27,
              background: `radial-gradient(circle at 35% 35%, ${DIGI.cyan}, ${DIGI.violet} 70%)`,
              boxShadow: `0 0 ${18 + 10 * Math.sin(t / 6)}px rgba(139,108,255,0.8)`,
            }}
          />
          <div style={{fontSize: 34, fontWeight: 700, lineHeight: 1.3, color: 'rgba(235,242,255,0.95)'}}>
            {ans.length === 0 && thinking ? (
              <span style={{letterSpacing: '0.3em', color: DIGI.blueHot}}>{'•••'.slice(0, 1 + (Math.floor(t / 6) % 3))}</span>
            ) : (
              ans
            )}
            {ans.length > 0 && answerP < 1 && <span style={{display: 'inline-block', width: 16, height: 34, marginLeft: 6, background: blink ? DIGI.cyan : 'transparent', verticalAlign: 'middle'}} />}
          </div>
        </div>
      )}
      <div
        style={{
          marginTop: 28,
          borderRadius: 24,
          border: '1.5px solid rgba(120,180,255,0.3)',
          background: 'rgba(3,6,16,0.7)',
          padding: '18px 22px',
          fontSize: 32,
          fontWeight: 700,
          color: sent ? 'rgba(160,180,215,0.5)' : DIGI.white,
          minHeight: 40,
        }}
      >
        {sent ? 'Ask anything…' : typed}
        {!sent && <span style={{display: 'inline-block', width: 4, height: 36, marginLeft: 4, background: blink ? DIGI.cyan : 'transparent', verticalAlign: 'middle'}} />}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------------------------------------ */
const hex = (c: string) => [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
const mixRgb = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(',')})`;

/** Colour of the "finished" picture at (u,v) in 0..1: a dusk landscape with sun, mountains and a lake. */
const landscape = (u: number, v: number): number[] => {
  const sky = v < 0.55 ? mixRgb(hex('#141a46'), hex('#ff8a5c'), clamp01(v / 0.55) ** 1.6) : '';
  const sun = Math.hypot(u - 0.62, (v - 0.44) * 1.1) < 0.1;
  const m1 = 0.5 - 0.12 * Math.sin(u * 7 + 1) - 0.06 * Math.sin(u * 17);
  const m2 = 0.56 - 0.06 * Math.sin(u * 5 + 3) - 0.03 * Math.sin(u * 23);
  if (v < 0.55) {
    if (v > m2) return hex('#1b1636');
    if (v > m1) return hex('#3a2a5e');
    if (sun) return hex('#ffd9a0');
    const c = sky.match(/\d+/g)!.map(Number);
    return c;
  }
  // lake with reflection
  const rv = 1.1 - v;
  const ref = Math.hypot(u - 0.62, (rv - 0.44) * 1.1) < 0.1 && Math.sin(v * 120) > -0.2;
  if (ref) return hex('#c98a6a');
  return hex(v < 0.62 ? '#2a2f6e' : '#121838');
};

/**
 * An image resolving from noise into a finished picture, cell by cell (diffusion-style), `p` 0..1.
 * Purely illustrative, drawn in code.
 */
export const PaintIn: React.FC<{x: number; y: number; w: number; h: number; p: number; seed: string; cells?: number; frameColor?: string}> = ({
  x,
  y,
  w,
  h,
  p,
  seed,
  cells = 30,
  frameColor = DIGI.blue,
}) => {
  const cw = w / cells;
  const rows = Math.round(h / cw);
  const chs = h / rows;
  const rects: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cells; i++) {
      const r = random(`${seed}-${i}-${j}`);
      const local = clamp01(p * 1.6 - r * 0.6);
      const noise = [40 + r * 120, 50 + random(`${seed}-g${i}-${j}`) * 90, 110 + random(`${seed}-b${i}-${j}`) * 140];
      const truth = landscape((i + 0.5) / cells, (j + 0.5) / rows);
      rects.push(<rect key={`${i}-${j}`} x={x + i * cw} y={y + j * chs} width={cw + 0.6} height={chs + 0.6} fill={mixRgb(noise, truth, local)} />);
    }
  return (
    <g>
      <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} rx={18} fill="none" stroke={frameColor} strokeWidth={3} opacity={0.6} />
      <g style={{filter: `blur(${(1 - clamp01(p)) * 2.5}px)`}}>{rects}</g>
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/** Laptop seen from the front-ish; `children` draw inside the screen (screen-local coords, 0,0 = centre, 560×350). */
export const Laptop: React.FC<{x: number; y: number; s?: number; screen?: number; id: string; children?: React.ReactNode}> = ({x, y, s = 1, screen = 1, id, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <clipPath id={`${id}-clip`}>
        <rect x={-280} y={-175} width={560} height={350} rx={10} />
      </clipPath>
      <linearGradient id={`${id}-scr`} x1="0" y1="0" x2="0.3" y2="1">
        <stop offset="0" stopColor="#14214a" />
        <stop offset="1" stopColor="#060a18" />
      </linearGradient>
    </defs>
    <rect x={-320} y={-210} width={640} height={420} rx={30} fill={DIGI.blue} opacity={0.22 * screen} style={{filter: 'blur(50px)'}} />
    <rect x={-300} y={-195} width={600} height={390} rx={24} fill="#0b0f18" stroke="#2c3650" strokeWidth={4} />
    <rect x={-280} y={-175} width={560} height={350} rx={10} fill={`url(#${id}-scr)`} opacity={0.2 + 0.8 * screen} />
    <g clipPath={`url(#${id}-clip)`} opacity={screen}>
      {children}
    </g>
    <path d="M -360 200 L 360 200 L 330 238 L -330 238 Z" fill="#141a28" stroke="#2c3650" strokeWidth={3} />
    <rect x={-60} y={202} width={120} height={10} rx={5} fill="#0a0e16" />
  </g>
);

/* ------------------------------------------------------------------------------------------------ */
/**
 * Data-center corridor in one-point perspective with racks of blinking LEDs. `travel` (frames) moves the
 * camera forward through the rows; `light` 0..1 brightens the aisle.
 */
export const ServerCorridor: React.FC<{t: number; travel?: number; light?: number; vp?: Pt; seed?: string}> = ({t, travel = 0, light = 1, vp = [540, 860], seed = 'srv'}) => {
  const [vx, vy] = vp;
  const N = 9;
  const off = (travel * 0.02) % 1;
  const zs = Array.from({length: N + 1}, (_, k) => k + 1 - off);
  // perspective: screen offset = K / z
  const P = (side: number, z: number, hy: number): Pt => [vx + (side * 520) / z, vy + (hy * 900) / z];
  const racks: React.ReactNode[] = [];
  for (let k = N - 1; k >= 0; k--) {
    const z0 = zs[k];
    const z1 = zs[k + 1];
    if (z0 <= 0.15) continue;
    const fade = clamp01(1.4 - z0 / N) * light;
    for (const side of [-1, 1]) {
      const a = P(side, z0, -1);
      const b = P(side, z1, -1);
      const c = P(side, z1, 0.9);
      const d = P(side, z0, 0.9);
      racks.push(<polygon key={`r${k}${side}`} points={[a, b, c, d].map((p) => p.join(',')).join(' ')} fill="#0a1024" stroke="#1c2a52" strokeWidth={2} opacity={0.4 + 0.6 * fade} />);
      // LED grid on the rack face
      for (let row = 0; row < 12; row++)
        for (let col = 0; col < 3; col++) {
          const hy = -0.9 + row * 0.15;
          const zz = z0 + ((col + 0.5) / 3) * (z1 - z0);
          const [lx, ly] = P(side, zz, hy);
          const r = random(`${seed}-${k}-${side}-${row}-${col}`);
          const on = Math.sin(t * (0.2 + r * 0.6) + r * 40) > 0.2 - r * 0.4;
          if (!on) continue;
          racks.push(<circle key={`l${k}${side}${row}${col}`} cx={lx} cy={ly} r={Math.max(1.2, 9 / zz)} fill={r < 0.25 ? DIGI.violetHot : r < 0.5 ? DIGI.cyan : DIGI.blue} opacity={fade} />);
        }
    }
    // ceiling light strip
    const l0 = P(0, z0, -1.05);
    const l1 = P(0, z1, -1.05);
    racks.push(<line key={`c${k}`} x1={l0[0]} y1={l0[1]} x2={l1[0]} y2={l1[1]} stroke={DIGI.blueHot} strokeWidth={Math.max(2, 26 / z0)} opacity={0.5 * fade} strokeLinecap="round" />);
  }
  return (
    <g>
      <rect x={0} y={0} width={1080} height={1920} fill={DIGI.bg} />
      <radialGradient id={`${seed}-vpg`}>
        <stop offset="0" stopColor={DIGI.blue} stopOpacity={0.45 * light} />
        <stop offset="1" stopColor={DIGI.blue} stopOpacity={0} />
      </radialGradient>
      <circle cx={vx} cy={vy} r={520} fill={`url(#${seed}-vpg)`} />
      {/* floor reflection */}
      <polygon points={`${vx},${vy} 0,1920 1080,1920`} fill={DIGI.navy} opacity={0.5} />
      {racks}
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/** Very rough continent outlines (lon, lat) for a stylised dotted map. */
const LAND: Pt[][] = [
  [[-168, 66], [-160, 71], [-140, 70], [-120, 72], [-95, 72], [-80, 73], [-62, 66], [-55, 52], [-66, 45], [-76, 35], [-81, 25], [-97, 26], [-97, 19], [-88, 15], [-83, 9], [-80, 8], [-92, 15], [-105, 22], [-115, 30], [-124, 40], [-125, 49], [-135, 58], [-150, 60], [-165, 60]],
  [[-55, 60], [-44, 60], [-20, 70], [-20, 80], [-60, 82], [-72, 77]],
  [[-80, 8], [-74, 11], [-62, 10], [-50, 0], [-35, -6], [-39, -15], [-48, -26], [-58, -38], [-65, -42], [-68, -52], [-74, -50], [-72, -30], [-70, -18], [-81, -5]],
  [[-10, 36], [-9, 43], [-2, 48], [-5, 58], [5, 62], [10, 64], [20, 70], [30, 71], [40, 68], [45, 55], [40, 45], [28, 41], [20, 40], [12, 38], [3, 43], [-6, 36]],
  [[-6, 50], [2, 51], [0, 58], [-6, 58]],
  [[-17, 15], [-17, 21], [-10, 30], [-5, 36], [10, 37], [20, 32], [32, 31], [35, 28], [43, 12], [51, 11], [42, -2], [40, -15], [35, -25], [20, -35], [17, -30], [12, -17], [9, -1], [5, 5], [-8, 5]],
  [[44, -25], [50, -15], [48, -13], [43, -18]],
  [[40, 45], [45, 55], [40, 68], [60, 70], [80, 73], [100, 77], [120, 73], [140, 72], [170, 70], [180, 66], [170, 60], [160, 55], [142, 52], [140, 40], [130, 34], [122, 30], [120, 22], [108, 20], [106, 10], [100, 5], [98, 15], [92, 22], [80, 15], [77, 8], [72, 20], [62, 25], [57, 24], [52, 17], [44, 13], [35, 30], [35, 37]],
  [[130, 31], [141, 35], [142, 44], [139, 40]],
  [[95, 5], [105, -6], [120, -8], [140, -5], [130, 0], [118, 5], [108, 2]],
  [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [150, -37], [140, -38], [132, -32], [115, -34]],
];
const inPoly = (pt: Pt, poly: Pt[]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > pt[1] !== yj > pt[1] && pt[0] < ((xj - xi) * (pt[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const LAND_DOTS: Pt[] = (() => {
  const out: Pt[] = [];
  for (let lat = 78; lat >= -56; lat -= 3.2) for (let lon = -170; lon <= 180; lon += 3.2) if (LAND.some((p) => inPoly([lon, lat], p))) out.push([lon, lat]);
  return out;
})();

/** Dotted world map (equirectangular) with animated connection arcs between [lon,lat] pairs. `grow` 0..1 draws arcs. */
export const DotWorldMap: React.FC<{x: number; y: number; w: number; t: number; arcs: [Pt, Pt][]; grow: number; color?: string; accent?: string}> = ({
  x,
  y,
  w,
  t,
  arcs,
  grow,
  color = DIGI.navyLit,
  accent = DIGI.cyan,
}) => {
  const h = w / 2.6;
  const proj = ([lon, lat]: Pt): Pt => [x + ((lon + 170) / 350) * w, y + ((78 - lat) / 134) * h];
  return (
    <g>
      {LAND_DOTS.map((p, i) => {
        const [px, py] = proj(p);
        return <circle key={i} cx={px} cy={py} r={w / 260} fill={color} opacity={0.9} />;
      })}
      {arcs.map(([a, b], i) => {
        const g = clamp01(grow * arcs.length * 0.6 - i * 0.5);
        if (g <= 0) return null;
        const A = proj(a);
        const B = proj(b);
        const mid: Pt = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - Math.hypot(B[0] - A[0], B[1] - A[1]) * 0.35];
        const pts: Pt[] = Array.from({length: 33}, (_, k) => {
          const u = (k / 32) * g;
          return [(1 - u) ** 2 * A[0] + 2 * (1 - u) * u * mid[0] + u * u * B[0], (1 - u) ** 2 * A[1] + 2 * (1 - u) * u * mid[1] + u * u * B[1]];
        });
        const head = pts[pts.length - 1];
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.2 + i);
        return (
          <g key={i}>
            <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={i % 3 === 0 ? DIGI.violetHot : accent} strokeWidth={3} opacity={0.85} style={{filter: 'drop-shadow(0 0 6px rgba(92,242,255,0.8))'}} />
            <circle cx={A[0]} cy={A[1]} r={6 + 3 * pulse} fill={accent} opacity={0.9} />
            <circle cx={head[0]} cy={head[1]} r={6} fill={DIGI.white} />
          </g>
        );
      })}
    </g>
  );
};

/** Blinking text cursor block (SVG). */
export const Caret: React.FC<{x: number; y: number; h: number; t: number; color?: string; period?: number}> = ({x, y, h, t, color = DIGI.cyan, period = 16}) =>
  Math.floor(t / (period / 2)) % 2 === 0 ? <rect x={x} y={y - h} width={h * 0.5} height={h} fill={color} style={{filter: `drop-shadow(0 0 10px ${color})`}} /> : null;
