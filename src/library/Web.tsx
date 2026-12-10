import React from 'react';
import {random} from 'remotion';
import {FONT} from '../engine/theme';

/**
 * The World Wide Web, drawn generically: a beige 1990s monitor, an unbranded search box, 1990s browser
 * windows with greeked pages, a ranked result list, a hyperlink graph whose node sizes come from a live
 * PageRank-style computation, server racks and generic service tiles.
 * All are SVG <g> fragments for a parent 1080x1920 <svg>. No brand marks anywhere.
 */

export const WEB = {
  bg: '#07090d',
  charcoal: '#12151b',
  slate: '#1c222c',
  blue: '#5b8fd6',
  blueHot: '#a9c8f5',
  amber: '#ffb35c',
  amberHot: '#ffd59a',
  white: '#eef2f8',
  dim: '#5d6a80',
  beige: '#d8cfb6',
  beigeDark: '#a69c82',
  link: '#2a4fd0',
  visited: '#6a2a9a',
  /** four-colour accent set (blue, red, yellow, green), used sparingly as glints */
  quad: ['#4285f4', '#ea4335', '#fbbc05', '#34a853'],
};
export const MONO = 'ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace';
export const TIMES = '"Times New Roman", Times, serif';

type Pt = [number, number];
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (v: number) => {
  const x = clamp01(v);
  return x * x * (3 - 2 * x);
};

/* ------------------------------------------------------------------------------------------------ */
/**
 * Beige 1990s CRT monitor. Origin = screen centre; the screen is 480×360 and `children` draw in
 * screen coords with (0,0) at the screen's top-left. `keyboard` adds a beige keyboard in front.
 */
export const VintageMonitor: React.FC<{x: number; y: number; s?: number; id: string; glow?: number; screenColor?: string; keyboard?: boolean; children?: React.ReactNode}> = ({
  x,
  y,
  s = 1,
  id,
  glow = 1,
  screenColor = '#0b1220',
  keyboard = false,
  children,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <clipPath id={`${id}-clip`}>
        <rect x={-240} y={-180} width={480} height={360} rx={26} />
      </clipPath>
      <linearGradient id={`${id}-shell`} x1="0" y1="0" x2="0.2" y2="1">
        <stop offset="0" stopColor="#e6dec7" />
        <stop offset="0.55" stopColor={WEB.beige} />
        <stop offset="1" stopColor="#9c9278" />
      </linearGradient>
      <radialGradient id={`${id}-glass`} cx="0.4" cy="0.35" r="0.8">
        <stop offset="0" stopColor="#fff" stopOpacity={0.1} />
        <stop offset="1" stopColor="#fff" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-260} y={-200} width={520} height={400} rx={40} fill={WEB.blueHot} opacity={0.2 * glow} style={{filter: 'blur(50px)'}} />
    {/* tube housing behind */}
    <path d="M -210 -170 L 210 -170 L 170 190 L -170 190 Z" fill="#8a826c" />
    <rect x={-290} y={-225} width={580} height={470} rx={30} fill={`url(#${id}-shell)`} stroke="#6f6754" strokeWidth={3} />
    <rect x={-258} y={-196} width={516} height={396} rx={30} fill="#5e5747" />
    <rect x={-240} y={-180} width={480} height={360} rx={26} fill={screenColor} />
    <g clipPath={`url(#${id}-clip)`}>
      <g transform="translate(-240 -180)" opacity={0.25 + 0.75 * glow}>
        {children}
      </g>
      {Array.from({length: 60}, (_, k) => (
        <rect key={k} x={-240} y={-180 + k * 6} width={480} height={2} fill="#000" opacity={0.16} />
      ))}
      <rect x={-240} y={-180} width={480} height={360} fill={`url(#${id}-glass)`} />
    </g>
    {/* badge-free chin: power button + LED */}
    <rect x={150} y={212} width={60} height={16} rx={4} fill="#b8af96" stroke="#7d755f" strokeWidth={2} />
    <circle cx={228} cy={220} r={5} fill="#5dff8a" opacity={0.5 + 0.5 * glow} style={{filter: 'drop-shadow(0 0 6px #5dff8a)'}} />
    {Array.from({length: 6}, (_, k) => (
      <rect key={k} x={-220 + k * 14} y={214} width={6} height={14} rx={2} fill="#9c9278" />
    ))}
    {/* stand */}
    <path d="M -70 245 L 70 245 L 100 285 L -100 285 Z" fill="#b8af96" />
    <rect x={-160} y={282} width={320} height={20} rx={8} fill="#c9c0a6" stroke="#7d755f" strokeWidth={2} />
    {keyboard && (
      <g transform="translate(0 370)">
        <path d="M -300 -30 L 300 -30 L 330 40 L -330 40 Z" fill={WEB.beige} stroke="#7d755f" strokeWidth={3} />
        {Array.from({length: 4}, (_, r) =>
          Array.from({length: 15}, (_, c) => <rect key={`${r}-${c}`} x={-286 + c * 38 - r * 4 + (r === 3 && c > 3 && c < 11 ? 0 : 0)} y={-22 + r * 15} width={32} height={11} rx={2} fill="#ece5d0" stroke="#a69c82" strokeWidth={1} />),
        )}
      </g>
    )}
  </g>
);

/* ------------------------------------------------------------------------------------------------ */
/**
 * Unbranded search box. `query` is typed out by `p` (0..1); a caret blinks after the text.
 * retro: square bevelled 1990s input with a grey button. modern: rounded dark-glass pill with a glow ring.
 */
export const SearchBox: React.FC<{
  x: number;
  y: number;
  w: number;
  h?: number;
  query?: string;
  p?: number;
  t: number;
  variant?: 'retro' | 'modern';
  opacity?: number;
  glow?: number;
  caret?: boolean;
  ring?: string;
  textColor?: string;
}> = ({x, y, w, h = 104, query = '', p = 1, t, variant = 'modern', opacity = 1, glow = 1, caret = true, ring = WEB.blueHot, textColor}) => {
  const shown = query.slice(0, Math.round(clamp01(p) * query.length));
  const size = h * 0.38;
  const tx = x + (variant === 'modern' ? h * 0.95 : 22);
  const cx = tx + shown.length * size * 0.53 + 4;
  const blink = Math.floor(t / 8) % 2 === 0 || (p > 0 && p < 1);
  if (variant === 'retro') {
    const bw = Math.min(200, w * 0.28);
    return (
      <g opacity={opacity}>
        <rect x={x} y={y - h / 2} width={w - bw - 16} height={h} fill="#fff" stroke="#404040" strokeWidth={3} />
        <path d={`M ${x} ${y + h / 2} L ${x} ${y - h / 2} L ${x + w - bw - 16} ${y - h / 2}`} stroke="#808080" strokeWidth={4} fill="none" />
        <text x={tx} y={y + size * 0.36} fontFamily={MONO} fontSize={size} fill={textColor ?? '#111'}>
          {shown}
        </text>
        {caret && blink && <rect x={cx} y={y - size * 0.6} width={3} height={size * 1.2} fill="#111" />}
        <rect x={x + w - bw} y={y - h / 2} width={bw} height={h} fill="#c0c0c0" stroke="#404040" strokeWidth={3} />
        <path d={`M ${x + w - bw + 3} ${y + h / 2 - 3} L ${x + w - bw + 3} ${y - h / 2 + 3} L ${x + w - 3} ${y - h / 2 + 3}`} stroke="#fff" strokeWidth={3} fill="none" />
        <text x={x + w - bw / 2} y={y + size * 0.34} textAnchor="middle" fontFamily={TIMES} fontSize={size * 0.9} fill="#111">
          Search
        </text>
      </g>
    );
  }
  return (
    <g opacity={opacity}>
      <rect x={x - 10} y={y - h / 2 - 10} width={w + 20} height={h + 20} rx={(h + 20) / 2} fill={ring} opacity={0.16 * glow} style={{filter: 'blur(22px)'}} />
      <rect x={x} y={y - h / 2} width={w} height={h} rx={h / 2} fill="rgba(20,26,38,0.92)" stroke={ring} strokeOpacity={0.35 + 0.4 * glow} strokeWidth={3} />
      {/* magnifier */}
      <g transform={`translate(${x + h * 0.48} ${y})`} stroke={WEB.dim} strokeWidth={h * 0.06} fill="none" strokeLinecap="round">
        <circle cx={-h * 0.05} cy={-h * 0.05} r={h * 0.14} />
        <line x1={h * 0.06} y1={h * 0.06} x2={h * 0.17} y2={h * 0.17} />
      </g>
      <text x={tx} y={y + size * 0.36} fontFamily={FONT.caption} fontWeight={700} fontSize={size} fill={textColor ?? WEB.white}>
        {shown}
      </text>
      {caret && blink && <rect x={cx} y={y - size * 0.62} width={4} height={size * 1.24} rx={2} fill={ring} style={{filter: `drop-shadow(0 0 8px ${ring})`}} />}
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
const PAGE_TONES = [
  {bg: '#ffffff', head: '#1a237e', text: '#9a9a9a', link: WEB.link},
  {bg: '#c0c0c0', head: '#800000', text: '#5a5a5a', link: '#0000ee'},
  {bg: '#000000', head: '#39ff14', text: '#3a7a3a', link: '#ffff00'},
  {bg: '#fff8dc', head: '#8b4513', text: '#a89a80', link: '#0000ee'},
  {bg: '#000080', head: '#ffff00', text: '#8080c0', link: '#00ffff'},
];

/**
 * 1990s browser window (generic chrome, no product name): title bar, toolbar, address bar, and a
 * greeked page (heading, text lines, underlined links, an image block, an "under construction" stripe).
 * `loading` 0..1 reveals the page top-down and fills the status-bar progress. Origin = top-left.
 */
export const BrowserWindow: React.FC<{x: number; y: number; w: number; h: number; seed: string; loading?: number; rot?: number; opacity?: number; tone?: number; active?: boolean}> = ({
  x,
  y,
  w,
  h,
  seed,
  loading = 1,
  rot = 0,
  opacity = 1,
  tone,
  active = true,
}) => {
  const r = (k: string) => random(`${seed}-${k}`);
  const T = PAGE_TONES[tone ?? Math.floor(r('tone') * PAGE_TONES.length)];
  const TB = 34;
  const TOOL = 46;
  const top = TB + TOOL;
  const ch = h - top - 26;
  const shownH = ch * clamp01(loading);
  const lines: React.ReactNode[] = [];
  let ly = top + 22;
  // heading
  lines.push(<rect key="h" x={24} y={ly} width={w * (0.35 + 0.3 * r('hw'))} height={22} fill={T.head} />);
  ly += 44;
  let k = 0;
  while (ly < h - 50) {
    const kind = r(`k${k}`);
    if (kind < 0.16 && ly < h - 150) {
      const iw = w * 0.32;
      lines.push(
        <g key={`i${k}`}>
          <rect x={24} y={ly} width={iw} height={84} fill="#7a8aa0" stroke="#404040" strokeWidth={2} />
          <path d={`M 24 ${ly + 84} L ${24 + iw * 0.4} ${ly + 40} L ${24 + iw * 0.6} ${ly + 60} L ${24 + iw} ${ly + 30} L ${24 + iw} ${ly + 84} Z`} fill="#4a5a70" />
        </g>,
      );
      for (let j = 0; j < 4; j++) lines.push(<rect key={`it${k}${j}`} x={44 + iw} y={ly + 6 + j * 20} width={(w - iw - 80) * (0.6 + 0.4 * r(`itw${k}${j}`))} height={8} fill={T.text} />);
      ly += 104;
    } else if (kind < 0.26) {
      // under-construction stripe
      const sw = w * 0.5;
      lines.push(
        <g key={`u${k}`}>
          <rect x={24} y={ly} width={sw} height={20} fill="#ffd400" />
          {Array.from({length: Math.floor(sw / 24)}, (_, j) => (
            <path key={j} d={`M ${24 + j * 24} ${ly + 20} L ${36 + j * 24} ${ly} L ${48 + j * 24} ${ly} L ${36 + j * 24} ${ly + 20} Z`} fill="#111" />
          ))}
        </g>,
      );
      ly += 38;
    } else if (kind < 0.5) {
      const lw = w * (0.2 + 0.35 * r(`lw${k}`));
      lines.push(
        <g key={`l${k}`}>
          <rect x={24} y={ly} width={lw} height={9} fill={r(`v${k}`) < 0.3 ? WEB.visited : T.link} />
          <rect x={24} y={ly + 12} width={lw} height={2} fill={T.link} />
        </g>,
      );
      ly += 28;
    } else {
      lines.push(<rect key={`t${k}`} x={24} y={ly} width={(w - 48) * (0.55 + 0.45 * r(`tw${k}`))} height={8} fill={T.text} />);
      ly += 20;
    }
    k++;
  }
  const clip = `bw-${seed}`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot} ${w / 2} ${h / 2})`} opacity={opacity}>
      <defs>
        <clipPath id={clip}>
          <rect x={6} y={top} width={w - 12} height={shownH} />
        </clipPath>
      </defs>
      <rect x={10} y={16} width={w} height={h} fill="#000" opacity={0.45} style={{filter: 'blur(14px)'}} />
      <rect x={0} y={0} width={w} height={h} fill="#c0c0c0" stroke="#202020" strokeWidth={2} />
      <path d={`M 2 ${h - 2} L 2 2 L ${w - 2} 2`} stroke="#fff" strokeWidth={2} fill="none" />
      {/* title bar */}
      <rect x={4} y={4} width={w - 8} height={TB - 6} fill={active ? '#000080' : '#808080'} />
      <rect x={14} y={12} width={w * 0.3} height={10} fill="#fff" opacity={0.75} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={w - 34 - i * 28} y={8} width={22} height={20} fill="#c0c0c0" stroke="#404040" strokeWidth={1.5} />
      ))}
      {/* toolbar: back / forward / reload + address bar */}
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={26 + i * 34} cy={TB + TOOL / 2} r={12} fill="#d8d8d8" stroke="#606060" strokeWidth={2} />
      ))}
      <rect x={120} y={TB + 10} width={w - 140} height={TOOL - 20} fill="#fff" stroke="#606060" strokeWidth={2} />
      <rect x={130} y={TB + 20} width={(w - 180) * (0.4 + 0.4 * r('url'))} height={7} fill="#7a7a7a" />
      {/* page */}
      <rect x={6} y={top} width={w - 12} height={ch} fill={T.bg} opacity={0.15} />
      <g clipPath={`url(#${clip})`}>
        <rect x={6} y={top} width={w - 12} height={ch} fill={T.bg} />
        {lines}
      </g>
      {/* status bar + progress */}
      <rect x={6} y={h - 24} width={w - 12} height={18} fill="#c0c0c0" stroke="#808080" strokeWidth={1} />
      <rect x={w - 160} y={h - 20} width={140 * clamp01(loading)} height={10} fill="#000080" opacity={loading < 1 ? 1 : 0.3} />
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/**
 * A ranked list of results (generic: greeked titles, url lines, snippets). Rows are identified by index;
 * `from`/`to` give the row order before/after, `p` animates the reorder. `jitter` shakes rows (chaos);
 * `scores` (0..1 per row) draw a bar at the right; `best` highlights a row. Origin = top-left.
 */
export const ResultStack: React.FC<{
  x: number;
  y: number;
  w: number;
  seed: string;
  rows?: number;
  from?: number[];
  to?: number[];
  p?: number;
  t?: number;
  jitter?: number;
  scores?: number[];
  scoreP?: number;
  best?: number;
  reveal?: number;
  variant?: 'retro' | 'clean';
  rowH?: number;
}> = ({x, y, w, seed, rows = 6, from, to, p = 0, t = 0, jitter = 0, scores, scoreP = 1, best = -1, reveal = 1, variant = 'clean', rowH = 132}) => {
  const A = from ?? Array.from({length: rows}, (_, i) => i);
  const B = to ?? A;
  const retro = variant === 'retro';
  return (
    <g>
      {Array.from({length: rows}, (_, i) => {
        const a = A.indexOf(i);
        const b = B.indexOf(i);
        const e = smooth(p * 1.25 - (i / rows) * 0.25);
        const slot = lerp(a, b, e);
        const jx = jitter * Math.sin(t * 0.7 + i * 2.1) * 26;
        const jy = jitter * Math.cos(t * 0.53 + i * 1.3) * 14;
        const ry = y + slot * rowH + jy;
        const vis = clamp01(reveal * (rows + 1) - a);
        if (vis <= 0) return null;
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const hl = i === best;
        const sc = scores?.[i] ?? 0;
        return (
          <g key={i} transform={`translate(${x + jx + (1 - vis) * 60} ${ry})`} opacity={vis}>
            {retro ? (
              <>
                <rect x={0} y={0} width={w} height={rowH - 18} fill="#fff" opacity={hl ? 1 : 0.92} />
                <rect x={18} y={18} width={w * (0.4 + 0.35 * r('t'))} height={14} fill={WEB.link} />
                <rect x={18} y={34} width={w * (0.4 + 0.35 * r('t'))} height={2} fill={WEB.link} />
                <rect x={18} y={52} width={(w - 36) * (0.7 + 0.3 * r('s1'))} height={8} fill="#9a9a9a" />
                <rect x={18} y={68} width={(w - 36) * (0.4 + 0.4 * r('s2'))} height={8} fill="#9a9a9a" />
                <rect x={18} y={88} width={w * 0.3} height={7} fill="#2e8b57" />
              </>
            ) : (
              <>
                <rect x={0} y={0} width={w} height={rowH - 18} rx={18} fill={hl ? 'rgba(91,143,214,0.22)' : 'rgba(255,255,255,0.05)'} stroke={hl ? WEB.blueHot : 'rgba(255,255,255,0.1)'} strokeWidth={hl ? 3 : 1.5} />
                <text x={30} y={(rowH - 18) / 2 + 14} fontFamily={FONT.headline} fontWeight={700} fontSize={40} fill={hl ? WEB.amberHot : WEB.dim}>
                  {Math.round(slot) + 1}
                </text>
                <rect x={86} y={24} width={(w - 260) * (0.55 + 0.4 * r('t'))} height={16} rx={8} fill={hl ? WEB.blueHot : '#8aa6d0'} />
                <rect x={86} y={52} width={(w - 260) * 0.35} height={8} rx={4} fill="#4f8a6a" />
                <rect x={86} y={72} width={(w - 260) * (0.6 + 0.4 * r('s1'))} height={8} rx={4} fill="#4a5568" />
                {scores && (
                  <g>
                    <rect x={w - 150} y={(rowH - 18) / 2 - 8} width={120} height={16} rx={8} fill="rgba(255,255,255,0.08)" />
                    <rect x={w - 150} y={(rowH - 18) / 2 - 8} width={120 * sc * clamp01(scoreP)} height={16} rx={8} fill={hl ? WEB.amber : WEB.blue} />
                  </g>
                )}
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
export type WebGraph = {nodes: {x: number; y: number; r: number}[]; edges: [number, number][]; pr: number[]; order: number[]};
const graphCache = new Map<string, WebGraph>();

/**
 * A directed hyperlink graph with preferential attachment (some pages attract many links), and its
 * PageRank-style score: PR(p) = (1-d)/N + d · Σ PR(q)/out(q) over pages q linking to p, d = 0.85,
 * by power iteration. Scores are normalised to 0..1 (max = 1). Deterministic per seed.
 */
export const makeWebGraph = (seed: string, n: number, w: number, h: number): WebGraph => {
  const key = `${seed}|${n}|${w}|${h}`;
  const hit = graphCache.get(key);
  if (hit) return hit;
  const cols = Math.ceil(Math.sqrt((n * w) / h));
  const rows = Math.ceil(n / cols);
  const nodes = Array.from({length: n}, (_, i) => {
    const c = i % cols;
    const rr = Math.floor(i / cols);
    return {
      x: ((c + 0.5 + (random(`${seed}-x${i}`) - 0.5) * 0.9) / cols) * w,
      y: ((rr + 0.5 + (random(`${seed}-y${i}`) - 0.5) * 0.9) / rows) * h,
      r: random(`${seed}-r${i}`),
    };
  });
  const indeg = new Array(n).fill(0);
  const edges: [number, number][] = [];
  const has = new Set<string>();
  const diag = Math.hypot(w, h);
  for (let i = 0; i < n; i++) {
    const out = 1 + Math.floor(random(`${seed}-o${i}`) * 3);
    for (let k = 0; k < out; k++) {
      let best = -1;
      let bestW = -1;
      for (let tries = 0; tries < 10; tries++) {
        const j = Math.floor(random(`${seed}-c${i}-${k}-${tries}`) * n);
        if (j === i || has.has(`${i}-${j}`)) continue;
        const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) / diag;
        const wgt = (indeg[j] + 1) ** 1.6 * (1.2 - d) * (0.6 + random(`${seed}-q${i}-${k}-${tries}`));
        if (wgt > bestW) {
          bestW = wgt;
          best = j;
        }
      }
      if (best < 0) continue;
      has.add(`${i}-${best}`);
      edges.push([i, best]);
      indeg[best]++;
    }
  }
  const outdeg = new Array(n).fill(0);
  edges.forEach(([a]) => outdeg[a]++);
  let pr = new Array(n).fill(1 / n);
  for (let it = 0; it < 40; it++) {
    const next = new Array(n).fill((1 - 0.85) / n);
    edges.forEach(([a, b]) => (next[b] += (0.85 * pr[a]) / outdeg[a]));
    pr = next;
  }
  const mx = Math.max(...pr);
  const prN = pr.map((v) => v / mx);
  const order = prN.map((v, i) => [v, i] as const).sort((a, b) => b[0] - a[0]).map(([, i]) => i);
  const g = {nodes, edges, pr: prN, order};
  graphCache.set(key, g);
  return g;
};

/**
 * Hyperlink graph. build 0..1: pages and links appear. rank 0..1: node size moves from uniform to the
 * PageRank-style score. pulse 0..1: "votes" travel along links toward the pages they point to.
 * chaos 0..1: tangled, wobbling links (the unordered web). Origin = top-left of the w×h box.
 */
export const LinkGraph: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  seed: string;
  n?: number;
  t: number;
  build?: number;
  rank?: number;
  pulse?: number;
  chaos?: number;
  color?: string;
  hot?: string;
  edgeColor?: string;
  pageIcons?: boolean;
  opacity?: number;
  top?: number; // how many top-ranked pages get the hot colour
}> = ({x, y, w, h, seed, n = 60, t, build = 1, rank = 0, pulse = 0, chaos = 0, color = WEB.blue, hot = WEB.amber, edgeColor = WEB.blueHot, pageIcons = false, opacity = 1, top = 4}) => {
  const g = makeWebGraph(seed, n, w, h);
  const P = g.nodes.map((nd, i): Pt => {
    const a = chaos * 26;
    return [x + nd.x + a * Math.sin(t * 0.05 + i * 1.7), y + nd.y + a * Math.cos(t * 0.043 + i * 2.3)];
  });
  const shown = (i: number) => clamp01(build * (n + 6) - g.nodes[i].r * n);
  const topSet = new Set(g.order.slice(0, top));
  return (
    <g opacity={opacity}>
      {g.edges.map(([a, b], k) => {
        const v = Math.min(shown(a), shown(b)) * clamp01(build * 1.4 - (k / g.edges.length) * 0.4);
        if (v <= 0) return null;
        const [x1, y1] = P[a];
        const [x2, y2] = P[b];
        const mx = (x1 + x2) / 2 + chaos * 90 * Math.sin(k * 3.1 + t * 0.03);
        const my = (y1 + y2) / 2 + chaos * 90 * Math.cos(k * 2.3 + t * 0.03);
        const into = topSet.has(b) ? 1 : 0;
        const op = (0.14 + 0.26 * chaos + 0.2 * into * rank) * v;
        const u = (t * 0.018 + random(`${seed}-pk${k}`)) % 1;
        const qx = (1 - u) ** 2 * x1 + 2 * (1 - u) * u * mx + u * u * x2;
        const qy = (1 - u) ** 2 * y1 + 2 * (1 - u) * u * my + u * u * y2;
        return (
          <g key={k}>
            <path d={`M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`} fill="none" stroke={into && rank > 0.3 ? hot : edgeColor} strokeWidth={1.6 + 0.8 * chaos + 1.4 * into * rank} opacity={op} />
            {pulse > 0 && <circle cx={qx} cy={qy} r={3.5 + 2 * into} fill={into ? hot : WEB.white} opacity={pulse * v * 0.9} />}
          </g>
        );
      })}
      {g.nodes.map((nd, i) => {
        const v = shown(i);
        if (v <= 0) return null;
        const s = g.pr[i];
        const r = lerp(pageIcons ? 14 : 9, 8 + 46 * Math.sqrt(s), clamp01(rank)) * smooth(v);
        const isTop = topSet.has(i);
        const c = isTop && rank > 0.2 ? hot : color;
        return (
          <g key={i}>
            {isTop && rank > 0 && <circle cx={P[i][0]} cy={P[i][1]} r={r * 2.4} fill={hot} opacity={0.18 * rank} style={{filter: 'blur(14px)'}} />}
            {pageIcons ? (
              <g transform={`translate(${P[i][0]} ${P[i][1]})`}>
                <rect x={-r * 0.8} y={-r} width={r * 1.6} height={r * 2} rx={r * 0.15} fill="#0e1420" stroke={c} strokeWidth={2 + r * 0.06} />
                <rect x={-r * 0.55} y={-r * 0.6} width={r * 1.1} height={r * 0.2} fill={c} opacity={0.8} />
                <rect x={-r * 0.55} y={-r * 0.15} width={r * 0.9} height={r * 0.12} fill={c} opacity={0.4} />
                <rect x={-r * 0.55} y={r * 0.15} width={r * 1.0} height={r * 0.12} fill={c} opacity={0.4} />
              </g>
            ) : (
              <>
                <circle cx={P[i][0]} cy={P[i][1]} r={r} fill="#0b111c" stroke={c} strokeWidth={2.5} />
                <circle cx={P[i][0]} cy={P[i][1]} r={r * 0.45} fill={c} opacity={0.85} />
              </>
            )}
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/**
 * Server rack (origin = bottom centre, 220 wide). homemade: open shelves of bare boards and coloured drive
 * bricks (early, improvised hardware); otherwise a clean enclosed rack of 1U servers with LEDs.
 */
export const ServerRack: React.FC<{x: number; y: number; s?: number; t: number; seed: string; units?: number; homemade?: boolean; light?: number}> = ({
  x,
  y,
  s = 1,
  t,
  seed,
  units = 12,
  homemade = false,
  light = 1,
}) => {
  const U = homemade ? 64 : 40;
  const H = units * U + 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-H} width={220} height={H} fill="#0a0d14" stroke="#2a3346" strokeWidth={3} />
      {Array.from({length: units}, (_, i) => {
        const uy = -H + 15 + i * U;
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        if (homemade)
          return (
            <g key={i}>
              <rect x={-104} y={uy + U - 6} width={208} height={6} fill="#6b5a3e" />
              <rect x={-96} y={uy + 10} width={120} height={U - 18} fill="#1f5a32" stroke="#2f8a4a" strokeWidth={1.5} />
              {Array.from({length: 5}, (_, k) => (
                <rect key={k} x={-88 + k * 22} y={uy + 18} width={14} height={10} fill="#0a0a0a" />
              ))}
              {[0, 1].map((k) => (
                <rect key={`d${k}`} x={32 + k * 34} y={uy + 14} width={30} height={U - 22} rx={3} fill={WEB.quad[Math.floor(r(`c${k}`) * 4)]} opacity={0.85} />
              ))}
              <circle cx={-80} cy={uy + U - 16} r={4} fill="#5dff8a" opacity={Math.sin(t * (0.3 + r('b')) + r('p') * 9) > 0 ? light : 0.15} />
            </g>
          );
        return (
          <g key={i}>
            <rect x={-100} y={uy} width={200} height={U - 6} fill="#121826" stroke="#26314a" strokeWidth={1.5} />
            {Array.from({length: 6}, (_, k) => (
              <circle key={k} cx={-84 + k * 12} cy={uy + U / 2 - 3} r={3} fill={k % 3 === 0 ? WEB.blueHot : '#5dff8a'} opacity={Math.sin(t * (0.2 + r(`b${k}`) * 0.8) + r(`p${k}`) * 20) > 0.1 ? light : 0.12} />
            ))}
            <rect x={10} y={uy + 8} width={80} height={U - 22} fill="#0a0d14" />
          </g>
        );
      })}
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
export type ServiceKind = 'map' | 'image' | 'mail' | 'video' | 'docs' | 'answer' | 'store' | 'translate';

/** Generic service tile (origin = centre, 180×180): a rounded dark card with a simple drawn icon. */
export const ServiceTile: React.FC<{x: number; y: number; s?: number; kind: ServiceKind; color?: string; glow?: number; opacity?: number}> = ({x, y, s = 1, kind, color = WEB.blueHot, glow = 1, opacity = 1}) => {
  const st = {stroke: color, strokeWidth: 7, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const icon: Record<ServiceKind, React.ReactNode> = {
    map: (
      <g {...st}>
        <path d="M -50 -34 L -18 -46 L 18 -34 L 50 -46 L 50 40 L 18 52 L -18 40 L -50 52 Z" />
        <line x1={-18} y1={-46} x2={-18} y2={40} />
        <line x1={18} y1={-34} x2={18} y2={52} />
        <path d="M 0 -20 a 14 14 0 1 1 0.1 0 M 0 -6 L 0 16" stroke={WEB.amber} />
      </g>
    ),
    image: (
      <g {...st}>
        <rect x={-52} y={-40} width={104} height={80} rx={8} />
        <path d="M -44 30 L -12 -2 L 10 18 L 26 4 L 44 22" />
        <circle cx={24} cy={-16} r={9} stroke={WEB.amber} />
      </g>
    ),
    mail: (
      <g {...st}>
        <rect x={-54} y={-36} width={108} height={72} rx={6} />
        <path d="M -54 -36 L 0 8 L 54 -36" />
      </g>
    ),
    video: (
      <g {...st}>
        <rect x={-54} y={-38} width={108} height={76} rx={14} />
        <path d="M -12 -18 L 20 0 L -12 18 Z" fill={color} />
      </g>
    ),
    docs: (
      <g {...st}>
        <path d="M -36 -52 L 18 -52 L 38 -32 L 38 52 L -36 52 Z" />
        <path d="M -20 -14 L 22 -14 M -20 6 L 22 6 M -20 26 L 8 26" strokeWidth={5} />
      </g>
    ),
    answer: (
      <g {...st}>
        <path d="M -50 -36 L 50 -36 L 50 22 L 0 22 L -22 44 L -22 22 L -50 22 Z" />
        <text x={0} y={8} textAnchor="middle" fontFamily={FONT.headline} fontWeight={700} fontSize={50} fill={color} stroke="none">
          ?
        </text>
      </g>
    ),
    store: (
      <g {...st}>
        <path d="M -50 -10 L -40 -44 L 40 -44 L 50 -10 Z" />
        <path d="M -44 -10 L -44 46 L 44 46 L 44 -10" />
        <rect x={-14} y={12} width={28} height={34} />
      </g>
    ),
    translate: (
      <g {...st}>
        <text x={-22} y={4} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={44} fill={color} stroke="none">
          A
        </text>
        <text x={24} y={34} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={40} fill={WEB.amber} stroke="none">
          文
        </text>
      </g>
    ),
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <rect x={-100} y={-100} width={200} height={200} rx={44} fill={color} opacity={0.22 * glow} style={{filter: 'blur(26px)'}} />
      <rect x={-90} y={-90} width={180} height={180} rx={40} fill="rgba(16,22,34,0.94)" stroke={color} strokeOpacity={0.55} strokeWidth={3} />
      {icon[kind]}
    </g>
  );
};
