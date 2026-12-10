import React from 'react';
import {random} from 'remotion';
import {FONT} from '../engine/theme';

/**
 * Finance / crypto-mystery art kit (SVG, canvas px). Everything is generic: no real buildings, brands,
 * headlines, messages or people. Text that would be "readable content" is greeked (bars), so nothing is
 * fabricated. The Coin only shows ₿ when `symbol` is set (keep it hidden until a story's reveal).
 */
export const GOLD = {
  bg: '#050403',
  ink: '#0b0906',
  brown: '#1c140a',
  gold: '#d9a23a',
  goldHot: '#ffd27a',
  amber: '#ffae3d',
  orange: '#ff7a2a',
  blue: '#3da5ff',
  blueHot: '#9fdcff',
  white: '#fff6e6',
  dim: '#6b5a3a',
  red: '#ff5a4d',
};
const MONO = 'ui-monospace, "Cascadia Mono", Consolas, "Courier New", monospace';
type Pt = [number, number];

/* ───────────────────────── city ───────────────────────── */

/** A row of office towers standing on y (ground). layer sets size/brightness; lit 0..1 = share of lit windows. */
export const CitySkyline: React.FC<{y: number; seed: string; layer: 'far' | 'mid' | 'near'; lit?: number; t?: number; x0?: number; x1?: number}> = ({y, seed, layer, lit = 0.5, t = 0, x0 = -240, x1 = 1320}) => {
  const L = {far: {h: [500, 900], w: [90, 160], c: '#0d0b0a', win: 0.35, ws: 8}, mid: {h: [600, 1150], w: [140, 230], c: '#090807', win: 0.6, ws: 11}, near: {h: [700, 1400], w: [200, 320], c: '#050404', win: 0.85, ws: 14}}[layer];
  const towers: {x: number; w: number; h: number; k: number}[] = [];
  let x = x0;
  let k = 0;
  while (x < x1) {
    const w = L.w[0] + random(`${seed}-w${k}`) * (L.w[1] - L.w[0]);
    const h = L.h[0] + random(`${seed}-h${k}`) * (L.h[1] - L.h[0]);
    towers.push({x, w, h, k});
    x += w + 8 + random(`${seed}-g${k}`) * 30;
    k++;
  }
  return (
    <g>
      {towers.map(({x: tx, w, h, k: i}) => {
        const cols = Math.max(2, Math.floor((w - 24) / (L.ws * 2.4)));
        const rows = Math.floor((h - 60) / (L.ws * 2.6));
        return (
          <g key={i}>
            <rect x={tx} y={y - h} width={w} height={h} fill={L.c} />
            {random(`${seed}-sp${i}`) > 0.6 && <rect x={tx + w / 2 - 3} y={y - h - 60} width={6} height={60} fill={L.c} />}
            {random(`${seed}-sp${i}`) > 0.6 && <circle cx={tx + w / 2} cy={y - h - 62} r={4} fill={GOLD.red} opacity={0.5 + 0.5 * Math.sin(t / 8 + i)} />}
            <rect x={tx} y={y - h} width={3} height={h} fill={GOLD.amber} opacity={0.12} />
            {Array.from({length: rows * cols}, (_, j) => {
              const r = random(`${seed}-win${i}-${j}`);
              if (r > lit) return null;
              const cx = tx + 14 + (j % cols) * ((w - 28) / cols);
              const cy = y - h + 40 + Math.floor(j / cols) * (L.ws * 2.6);
              const warm = r < lit * 0.75;
              return <rect key={j} x={cx} y={cy} width={L.ws} height={L.ws * 1.4} fill={warm ? GOLD.amber : GOLD.blueHot} opacity={L.win * (0.35 + 0.65 * random(`${seed}-wo${i}-${j}`))} />;
            })}
          </g>
        );
      })}
      <rect x={x0} y={y} width={x1 - x0} height={800} fill="#030202" />
    </g>
  );
};

/** Classical bank façade (pediment, columns, steps), origin = centre of the bottom step. crack 0..1 draws a fracture. */
export const BankFacade: React.FC<{x: number; y: number; s?: number; color?: string; rim?: string; crack?: number; opacity?: number}> = ({x, y, s = 1, color = '#0e0b07', rim = GOLD.gold, crack = 0, opacity = 1}) => {
  const cols = 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <rect x={-330} y={-40} width={660} height={40} fill={color} stroke={rim} strokeOpacity={0.35} strokeWidth={2} />
      <rect x={-300} y={-70} width={600} height={30} fill={color} stroke={rim} strokeOpacity={0.35} strokeWidth={2} />
      {Array.from({length: cols}, (_, i) => {
        const cx = -250 + i * 100;
        return (
          <g key={i}>
            <rect x={cx - 26} y={-430} width={52} height={360} fill={color} stroke={rim} strokeOpacity={0.45} strokeWidth={2} />
            {[-12, 0, 12].map((d) => (
              <line key={d} x1={cx + d} y1={-420} x2={cx + d} y2={-80} stroke={rim} strokeOpacity={0.18} strokeWidth={2} />
            ))}
          </g>
        );
      })}
      <rect x={-310} y={-470} width={620} height={40} fill={color} stroke={rim} strokeOpacity={0.45} strokeWidth={2} />
      <path d="M -330 -470 L 0 -620 L 330 -470 Z" fill={color} stroke={rim} strokeOpacity={0.55} strokeWidth={3} />
      <rect x={-140} y={-458} width={280} height={16} fill={rim} opacity={0.25} />
      {crack > 0 && (
        <path
          d="M 10 -610 L -14 -540 L 18 -480 L -8 -400 L 22 -300 L -6 -200 L 16 -90 L 0 0"
          fill="none"
          stroke={GOLD.goldHot}
          strokeWidth={5}
          strokeDasharray={900}
          strokeDashoffset={900 * (1 - crack)}
          style={{filter: `drop-shadow(0 0 12px ${GOLD.amber})`}}
        />
      )}
    </g>
  );
};

/* ───────────────────────── markets & news ───────────────────────── */

/** A trading screen: grid, a jagged index line that falls with `fall` 0..1, and a red readout. */
export const TradingScreen: React.FC<{x: number; y: number; w: number; h: number; t: number; seed: string; fall?: number; label?: string}> = ({x, y, w, h, t, seed, fall = 1, label = 'INDEX'}) => {
  const n = 60;
  const shown = Math.max(2, Math.floor(n * Math.min(1, 0.25 + t / 90)));
  const pts: Pt[] = [];
  let v = 0.2;
  for (let i = 0; i < shown; i++) {
    v += (random(`${seed}-${i}`) - 0.5 + 0.12 * fall) * 0.09;
    v = Math.max(0.05, Math.min(0.95, v));
    pts.push([x + 30 + (i / (n - 1)) * (w - 60), y + 70 + v * (h - 120)]);
  }
  const last = pts[pts.length - 1];
  const pct = (2 + fall * 6 + random(`${seed}-p${Math.floor(t / 10)}`) * 0.8).toFixed(1);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#07090c" stroke="#26303c" strokeWidth={3} />
      {Array.from({length: 6}, (_, i) => (
        <line key={i} x1={x + 20} x2={x + w - 20} y1={y + 70 + (i * (h - 100)) / 5} y2={y + 70 + (i * (h - 100)) / 5} stroke="#1a222c" strokeWidth={2} />
      ))}
      <text x={x + 26} y={y + 44} fill="#8fa3b8" fontFamily={MONO} fontSize={26} fontWeight={700}>
        {label}
      </text>
      <text x={x + w - 26} y={y + 44} textAnchor="end" fill={GOLD.red} fontFamily={MONO} fontSize={28} fontWeight={700}>
        ▼ {pct}%
      </text>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={GOLD.red} strokeWidth={4} style={{filter: `drop-shadow(0 0 8px ${GOLD.red})`}} />
      <circle cx={last[0]} cy={last[1]} r={7} fill={GOLD.red} />
    </g>
  );
};

/** Scrolling LED ticker strip with made-up symbols, all falling. */
export const Ticker: React.FC<{y: number; t: number; h?: number; speed?: number}> = ({y, t, h = 64, speed = 4}) => {
  const items = ['IDX', 'FIN', 'BNK', 'MKT', 'CRD', 'IND', 'TEC', 'RE'];
  const w = 230;
  const off = (t * speed) % (items.length * w);
  return (
    <g>
      <rect x={0} y={y} width={1080} height={h} fill="#090605" />
      <rect x={0} y={y} width={1080} height={2} fill={GOLD.amber} opacity={0.4} />
      <rect x={0} y={y + h - 2} width={1080} height={2} fill={GOLD.amber} opacity={0.4} />
      {Array.from({length: items.length * 2 + 2}, (_, i) => {
        const sym = items[i % items.length];
        const tx = i * w - off;
        const pct = (1 + random(`tk-${i % items.length}`) * 7).toFixed(1);
        return (
          <text key={i} x={tx} y={y + h * 0.68} fill={GOLD.red} fontFamily={MONO} fontSize={h * 0.5} fontWeight={700}>
            <tspan fill={GOLD.amber}>{sym}</tspan> ▼{pct}
          </text>
        );
      })}
    </g>
  );
};

/** Newspaper-inspired page: masthead bar, greeked headline + columns, a falling-chart picture. No readable headline. */
export const Newsprint: React.FC<{x: number; y: number; w: number; h: number; seed: string; rot?: number; section?: string; opacity?: number}> = ({x, y, w, h, seed, rot = 0, section = 'MARKETS', opacity = 1}) => {
  const cols = 3;
  const cw = (w - 80) / cols;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={opacity}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#d8cfbd" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="url(#np-age)" opacity={0.25} />
      <rect x={-w / 2 + 30} y={-h / 2 + 30} width={w - 60} height={54} fill="#2a241c" />
      <rect x={-w / 2 + 30} y={-h / 2 + 96} width={w - 60} height={3} fill="#2a241c" />
      <text x={-w / 2 + 32} y={-h / 2 + 136} fill="#2a241c" fontFamily={FONT.caption} fontWeight={900} fontSize={26} letterSpacing="0.2em">
        {section}
      </text>
      {[0, 1].map((i) => (
        <rect key={i} x={-w / 2 + 30} y={-h / 2 + 160 + i * 58} width={(w - 60) * (i ? 0.62 : 0.95)} height={42} fill="#3a3228" />
      ))}
      <rect x={-w / 2 + 30} y={-h / 2 + 290} width={cw * 2 - 10} height={h * 0.3} fill="#b9ae98" />
      <polyline
        points={Array.from({length: 14}, (_, i) => `${-w / 2 + 50 + i * ((cw * 2 - 50) / 13)},${-h / 2 + 310 + (i / 13) * h * 0.22 + (random(`${seed}-c${i}`) - 0.5) * 30}`).join(' ')}
        fill="none"
        stroke="#7a2a20"
        strokeWidth={5}
      />
      {Array.from({length: cols}, (_, c) =>
        Array.from({length: 26}, (_, r) => {
          const yy = -h / 2 + (c < 2 ? 310 + h * 0.3 : 290) + r * 22;
          if (yy > h / 2 - 30) return null;
          return <rect key={`${c}-${r}`} x={-w / 2 + 30 + c * (cw + 10)} y={yy} width={cw * (0.7 + 0.3 * random(`${seed}-${c}-${r}`))} height={9} fill="#6b6253" />;
        }),
      )}
    </g>
  );
};

/** A plain TV set showing children (screen 520×300, centred at the origin), with a generic lower-third. */
export const NewsTV: React.FC<{x: number; y: number; s?: number; label?: string; children?: React.ReactNode; glow?: number}> = ({x, y, s = 1, label = 'MARKETS', children, glow = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-300} y={-190} width={600} height={380} rx={18} fill="#08080a" stroke="#22252c" strokeWidth={4} />
    <rect x={-260} y={-150} width={520} height={300} fill="#0a1220" opacity={glow} />
    <g>{children}</g>
    <rect x={-260} y={90} width={520} height={44} fill={GOLD.red} opacity={0.85} />
    <text x={-244} y={122} fill="#fff" fontFamily={FONT.caption} fontWeight={900} fontSize={26} letterSpacing="0.16em">
      {label}
    </text>
    <rect x={-80} y={100} width={320} height={10} fill="#fff" opacity={0.5} />
    <rect x={-80} y={116} width={220} height={10} fill="#fff" opacity={0.35} />
    <rect x={-40} y={190} width={80} height={60} fill="#08080a" />
    <rect x={-140} y={246} width={280} height={14} rx={7} fill="#08080a" />
  </g>
);

/* ───────────────────────── computers ───────────────────────── */

/** A late-2000s desktop: black LCD (screen 440×300, children centred at origin), stand, tower beside it. */
export const OldMonitor: React.FC<{x: number; y: number; s?: number; glow?: number; tower?: boolean; screen?: string; children?: React.ReactNode; id: string}> = ({x, y, s = 1, glow = 1, tower = true, screen = '#0c1424', children, id}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <clipPath id={`${id}-clip`}>
        <rect x={-220} y={-150} width={440} height={300} />
      </clipPath>
    </defs>
    <rect x={-220} y={-150} width={440} height={300} fill={GOLD.amber} opacity={0.18 * glow} style={{filter: 'blur(40px)'}} />
    <rect x={-250} y={-180} width={500} height={360} rx={14} fill="#0b0b0d" stroke="#2a2a30" strokeWidth={3} />
    <rect x={-220} y={-150} width={440} height={300} fill={screen} />
    <g clipPath={`url(#${id}-clip)`}>{children}</g>
    <rect x={-220} y={-150} width={440} height={300} fill="url(#om-sheen)" opacity={0.08} />
    <circle cx={226} cy={166} r={4} fill={GOLD.amber} opacity={0.8} />
    <path d="M -30 180 L 30 180 L 46 260 L -46 260 Z" fill="#0b0b0d" />
    <rect x={-120} y={258} width={240} height={14} rx={6} fill="#0b0b0d" stroke="#2a2a30" strokeWidth={2} />
    {tower && (
      <g transform="translate(330 30)">
        <rect x={-60} y={-120} width={120} height={360} rx={8} fill="#0b0b0d" stroke="#2a2a30" strokeWidth={3} />
        <rect x={-40} y={-96} width={80} height={14} fill="#1a1a20" />
        <rect x={-40} y={-74} width={80} height={14} fill="#1a1a20" />
        <circle cx={0} cy={0} r={8} fill={GOLD.amber} opacity={0.4 + 0.6 * glow} />
      </g>
    )}
  </g>
);

/** Generic message/forum window. Sender and body are redacted / greeked: no real messages are shown. */
export const ForumWindow: React.FC<{x: number; y: number; w: number; lines?: number; p?: number; seed: string; title?: string; opacity?: number; accent?: string; senderFade?: number}> = ({
  x,
  y,
  w,
  lines = 5,
  p = 1,
  seed,
  title = 'MESSAGE',
  opacity = 1,
  accent = GOLD.amber,
  senderFade = 1,
}) => {
  const h = 200 + lines * 30;
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <rect x={0} y={0} width={w} height={h} rx={8} fill="#0d0f14" stroke="#2c3240" strokeWidth={3} />
      <rect x={0} y={0} width={w} height={44} rx={8} fill="#1b2130" />
      <text x={18} y={30} fill="#aab4c8" fontFamily={FONT.caption} fontWeight={800} fontSize={20} letterSpacing="0.2em">
        {title}
      </text>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={w - 30 - i * 26} y={16} width={14} height={14} rx={3} fill="#3a4256" />
      ))}
      <text x={22} y={86} fill="#7d879c" fontFamily={MONO} fontSize={22}>
        FROM:
      </text>
      <rect x={110} y={66} width={190} height={28} fill={accent} opacity={0.85 * senderFade} />
      <text x={22} y={124} fill="#7d879c" fontFamily={MONO} fontSize={22}>
        RE:
      </text>
      <rect x={110} y={106} width={w * 0.45} height={22} rx={4} fill="#3a4256" />
      <rect x={18} y={146} width={w - 36} height={2} fill="#2c3240" />
      {Array.from({length: lines}, (_, i) => {
        const vis = Math.max(0, Math.min(1, p * lines - i));
        return <rect key={i} x={22} y={166 + i * 30} width={(w - 44) * (0.55 + 0.45 * random(`${seed}-${i}`)) * vis} height={12} rx={6} fill="#5d6780" />;
      })}
    </g>
  );
};

/** A "white paper" style document, title redacted, greeked text and a tiny linked-boxes diagram. open 0..1 unfolds it. */
export const DocPage: React.FC<{x: number; y: number; w: number; h: number; open: number; seed: string; diagram?: number}> = ({x, y, w, h, open, seed, diagram = 1}) => (
  <g transform={`translate(${x} ${y}) scale(1 ${Math.max(0.02, open)})`} opacity={Math.min(1, open * 2)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#f1eadb" style={{filter: `drop-shadow(0 0 40px rgba(255,174,61,0.35))`}} />
    <rect x={-w * 0.32} y={-h / 2 + 50} width={w * 0.64} height={30} fill="#1b1712" />
    <rect x={-w * 0.18} y={-h / 2 + 96} width={w * 0.36} height={16} fill="#8a8170" />
    {Array.from({length: 7}, (_, i) => (
      <rect key={i} x={-w / 2 + 50} y={-h / 2 + 150 + i * 24} width={(w - 100) * (i === 6 ? 0.5 : 0.85 + 0.15 * random(`${seed}-a${i}`))} height={9} fill="#8a8170" />
    ))}
    <g opacity={diagram}>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-w / 2 + 60 + i * ((w - 120) / 3)} y={-h / 2 + 340} width={(w - 120) / 3 - 30} height={70} fill="none" stroke="#3a3228" strokeWidth={3} />
          {i > 0 && <line x1={-w / 2 + 60 + i * ((w - 120) / 3) - 30} y1={-h / 2 + 375} x2={-w / 2 + 60 + i * ((w - 120) / 3)} y2={-h / 2 + 375} stroke="#3a3228" strokeWidth={3} />}
        </g>
      ))}
    </g>
    {Array.from({length: 9}, (_, i) => (
      <rect key={i} x={-w / 2 + 50} y={-h / 2 + 450 + i * 24} width={(w - 100) * (0.8 + 0.2 * random(`${seed}-b${i}`))} height={9} fill="#8a8170" />
    ))}
  </g>
);

/** A field that dissolves into drifting pixels as p goes 0 → 1 (e.g. a redacted username vanishing). */
export const PixelDissolve: React.FC<{x: number; y: number; w: number; h: number; p: number; seed: string; color?: string; cell?: number}> = ({x, y, w, h, p, seed, color = GOLD.amber, cell = 10}) => {
  const cols = Math.ceil(w / cell);
  const rows = Math.ceil(h / cell);
  return (
    <g>
      {Array.from({length: cols * rows}, (_, k) => {
        const i = k % cols;
        const j = Math.floor(k / cols);
        const r = random(`${seed}-${k}`);
        const local = Math.max(0, Math.min(1, (p - r * 0.6) / 0.4));
        if (local >= 1) return null;
        return <rect key={k} x={x + i * cell + local * (r - 0.5) * 120} y={y + j * cell - local * (60 + r * 140)} width={cell - 1} height={cell - 1} fill={color} opacity={(1 - local) * 0.9} />;
      })}
    </g>
  );
};

/* ───────────────────────── network & ledger ───────────────────────── */

type Node = {x: number; y: number; d: number};

/** Jittered-grid node positions inside a box, with `d` = normalised distance from the centre (for waves). */
export const networkNodes = (x: number, y: number, w: number, h: number, cols: number, rows: number, seed: string): Node[] => {
  const out: Node[] = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const nx = x + ((i + 0.5 + (random(`${seed}-x${i}-${j}`) - 0.5) * 0.7) / cols) * w;
      const ny = y + ((j + 0.5 + (random(`${seed}-y${i}-${j}`) - 0.5) * 0.7) / rows) * h;
      out.push({x: nx, y: ny, d: Math.hypot((nx - (x + w / 2)) / w, (ny - (y + h / 2)) / h) / 0.71});
    }
  return out;
};

const edgesOf = (nodes: Node[], k = 2) => {
  const set = new Set<string>();
  const out: [number, number][] = [];
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({j, d: Math.hypot(a.x - b.x, a.y - b.y)}))
      .filter((o) => o.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, k)
      .forEach(({j}) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!set.has(key)) {
          set.add(key);
          out.push([i, j]);
        }
      });
  });
  return out;
};

/**
 * Decentralised peer network: computer nodes joined to their nearest neighbours, packets travelling along links.
 * build 0..1 grows it outward from the centre; verify 0..1 sends a confirmation ring outward.
 */
export const NetworkGraph: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  t: number;
  seed: string;
  cols?: number;
  rows?: number;
  build?: number;
  verify?: number;
  packets?: number;
  color?: string;
  accent?: string;
  nodeSize?: number;
}> = ({x, y, w, h, t, seed, cols = 5, rows = 7, build = 1, verify = 0, packets = 14, color = GOLD.blue, accent = GOLD.goldHot, nodeSize = 22}) => {
  const nodes = networkNodes(x, y, w, h, cols, rows, seed);
  const edges = edgesOf(nodes, 3);
  const on = (n: Node) => Math.max(0, Math.min(1, (build * 1.25 - n.d) * 4));
  return (
    <g>
      {edges.map(([a, b], i) => {
        const o = Math.min(on(nodes[a]), on(nodes[b]));
        if (o <= 0) return null;
        return <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={color} strokeOpacity={0.35 * o} strokeWidth={2} />;
      })}
      {Array.from({length: packets}, (_, i) => {
        const [a, b] = edges[Math.floor(random(`${seed}-pk${i}`) * edges.length)];
        const o = Math.min(on(nodes[a]), on(nodes[b]));
        if (o <= 0) return null;
        const u = (t / (40 + random(`${seed}-ps${i}`) * 40) + random(`${seed}-po${i}`)) % 1;
        const px = nodes[a].x + (nodes[b].x - nodes[a].x) * u;
        const py = nodes[a].y + (nodes[b].y - nodes[a].y) * u;
        return <circle key={`p${i}`} cx={px} cy={py} r={5} fill={accent} opacity={o} style={{filter: `drop-shadow(0 0 8px ${accent})`}} />;
      })}
      {nodes.map((n, i) => {
        const o = on(n);
        if (o <= 0) return null;
        const v = verify > 0 ? Math.max(0, 1 - Math.abs(verify * 1.3 - n.d) * 5) : 0;
        const ok = verify * 1.3 > n.d && verify > 0;
        const s = nodeSize * (0.8 + 0.2 * o);
        return (
          <g key={`n${i}`} opacity={o}>
            {v > 0 && <circle cx={n.x} cy={n.y} r={s * (1.2 + v)} fill="none" stroke={accent} strokeWidth={3} opacity={v} />}
            <rect x={n.x - s} y={n.y - s * 0.75} width={s * 2} height={s * 1.4} rx={4} fill="#0b0e14" stroke={ok ? accent : color} strokeWidth={3} style={{filter: `drop-shadow(0 0 ${ok ? 10 : 5}px ${ok ? accent : color})`}} />
            <rect x={n.x - s * 0.6} y={n.y - s * 0.4} width={s * 1.2} height={s * 0.7} fill={ok ? accent : color} opacity={0.35} />
            <rect x={n.x - s * 0.4} y={n.y + s * 0.7} width={s * 0.8} height={4} fill={ok ? accent : color} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

/** A padlock glyph centred at x,y. */
export const Padlock: React.FC<{x: number; y: number; s?: number; color?: string; closed?: number}> = ({x, y, s = 1, color = GOLD.goldHot, closed = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={`M -12 ${-4 - 10 * (1 - closed)} L -12 -16 Q -12 -30 0 -30 Q 12 -30 12 -16 L 12 -4`} fill="none" stroke={color} strokeWidth={5} />
    <rect x={-18} y={-6} width={36} height={28} rx={5} fill={color} />
    <circle cx={0} cy={6} r={4} fill="#1a1206" />
  </g>
);

/**
 * The ledger as a simple chain of blocks, laid out left → right. built = how many blocks exist (fractional animates
 * the newest one in). Each block: number, a few hash glyphs, a padlock; a chain link to the previous block.
 */
export const BlockChain: React.FC<{x: number; y: number; built: number; count?: number; seed: string; bw?: number; gap?: number; t?: number; color?: string}> = ({x, y, built, count = 8, seed, bw = 240, gap = 80, t = 0, color = GOLD.gold}) => (
  <g>
    {Array.from({length: count}, (_, i) => {
      const o = Math.max(0, Math.min(1, built - i));
      if (o <= 0) return null;
      const bx = x + i * (bw + gap);
      const sc = 0.7 + 0.3 * o;
      const hex = Array.from({length: 3}, (_, r) => Array.from({length: 8}, (_, c) => '0123456789abcdef'[Math.floor(random(`${seed}-${i}-${r}-${c}`) * 16)]).join(''));
      const fresh = built - i < 1.6;
      return (
        <g key={i} opacity={o}>
          {i > 0 && (
            <g>
              <line x1={bx - gap} y1={y} x2={bx} y2={y} stroke={color} strokeWidth={5} strokeDasharray="14 8" />
              <circle cx={bx - gap / 2} cy={y} r={8} fill={color} />
            </g>
          )}
          <g transform={`translate(${bx + bw / 2} ${y}) scale(${sc})`}>
            <rect x={-bw / 2} y={-bw * 0.55} width={bw} height={bw * 1.1} rx={18} fill="#120d06" stroke={fresh ? GOLD.goldHot : color} strokeWidth={fresh ? 5 : 3} style={{filter: `drop-shadow(0 0 ${fresh ? 22 : 8}px ${GOLD.amber})`}} />
            <text x={-bw / 2 + 22} y={-bw * 0.55 + 44} fill={GOLD.goldHot} fontFamily={FONT.caption} fontWeight={900} fontSize={28} letterSpacing="0.08em">
              #{i + 1}
            </text>
            {hex.map((hx, r) => (
              <text key={r} x={-bw / 2 + 22} y={-bw * 0.55 + 92 + r * 34} fill={GOLD.amber} opacity={0.7} fontFamily={MONO} fontSize={24}>
                {hx}
              </text>
            ))}
            <Padlock x={bw / 2 - 40} y={bw * 0.55 - 38} s={0.9} closed={Math.min(1, (built - i) * 1.5)} />
          </g>
        </g>
      );
    })}
  </g>
);

/* ───────────────────────── gold ───────────────────────── */

/** Floating cryptographic glyphs (hex pairs, hash marks, keys, locks) drifting upward in a box. Never ₿. */
export const CryptoGlyphs: React.FC<{t: number; seed: string; count?: number; x?: number; y?: number; w?: number; h?: number; color?: string; opacity?: number; speed?: number}> = ({
  t,
  seed,
  count = 40,
  x = 0,
  y = 0,
  w = 1080,
  h = 1920,
  color = GOLD.gold,
  opacity = 1,
  speed = 1,
}) => {
  const glyphs = ['0x', 'a7', 'f3', '#', '9e', 'c4', '::', '{}', '7b', 'e1', '⊕', '≡'];
  return (
    <g opacity={opacity}>
      {Array.from({length: count}, (_, i) => {
        const r = (k: string) => random(`${seed}-${i}-${k}`);
        const gy = y + ((r('y') * h - t * speed * (0.6 + r('s')) * 3) % h + h) % h;
        const gx = x + r('x') * w + Math.sin(t / 30 + i) * 12;
        const sz = 22 + r('z') * 34;
        const a = 0.25 + 0.6 * r('a');
        if (r('k') < 0.18) return <Padlock key={i} x={gx} y={gy} s={sz / 40} color={color} />;
        return (
          <text key={i} x={gx} y={gy} fill={color} opacity={a} fontFamily={MONO} fontSize={sz} fontWeight={700} style={{filter: `drop-shadow(0 0 6px ${color})`}}>
            {glyphs[Math.floor(r('g') * glyphs.length)]}
          </text>
        );
      })}
    </g>
  );
};

/**
 * A golden digital coin. flip -1..1 squashes it horizontally (a spin). `symbol` draws the ₿ mark (reveal only);
 * otherwise the face carries a generic circuit engraving.
 */
export const Coin: React.FC<{x: number; y: number; r: number; t?: number; symbol?: boolean; flip?: number; glow?: number; id: string}> = ({x, y, r, t = 0, symbol = false, flip = 1, glow = 1, id}) => {
  const sx = Math.max(0.04, Math.abs(flip));
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <radialGradient id={`${id}-face`} cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#fff0b8" />
          <stop offset="35%" stopColor={GOLD.goldHot} />
          <stop offset="75%" stopColor={GOLD.gold} />
          <stop offset="100%" stopColor="#7a5216" />
        </radialGradient>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0%" stopColor={GOLD.amber} stopOpacity={0.55} />
          <stop offset="100%" stopColor={GOLD.amber} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle r={r * 2.3} fill={`url(#${id}-halo)`} opacity={glow} />
      <g transform={`scale(${sx} 1)`}>
        <circle r={r} fill="#6b4512" transform={`translate(${r * 0.06} ${r * 0.05})`} />
        <circle r={r} fill={`url(#${id}-face)`} />
        <circle r={r * 0.9} fill="none" stroke="#8a5d18" strokeWidth={r * 0.025} />
        {Array.from({length: 60}, (_, i) => {
          const a = (i / 60) * Math.PI * 2;
          return <line key={i} x1={Math.cos(a) * r * 0.92} y1={Math.sin(a) * r * 0.92} x2={Math.cos(a) * r * 0.98} y2={Math.sin(a) * r * 0.98} stroke="#8a5d18" strokeWidth={r * 0.012} />;
        })}
        {symbol ? (
          <g transform={`rotate(14) scale(${r / 200})`}>
            <rect x={-30} y={-148} width={18} height={50} fill="#7a4d10" />
            <rect x={12} y={-148} width={18} height={50} fill="#7a4d10" />
            <rect x={-30} y={98} width={18} height={50} fill="#7a4d10" />
            <rect x={12} y={98} width={18} height={50} fill="#7a4d10" />
            <path
              d="M -80 -110 L 40 -110 Q 110 -110 110 -55 Q 110 -14 72 -4 Q 124 8 124 58 Q 124 110 50 110 L -80 110 L -80 78 L -50 78 L -50 -78 L -80 -78 Z M -12 -76 L -12 -16 L 34 -16 Q 66 -16 66 -46 Q 66 -76 34 -76 Z M -12 16 L -12 76 L 42 76 Q 80 76 80 46 Q 80 16 42 16 Z"
              fill="#7a4d10"
              fillRule="evenodd"
            />
          </g>
        ) : (
          <g stroke="#8a5d18" strokeWidth={r * 0.03} fill="none" strokeLinecap="round" opacity={0.9}>
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2 + 0.3;
              const c = Math.cos(a);
              const s = Math.sin(a);
              return <path key={i} d={`M ${c * r * 0.2} ${s * r * 0.2} L ${c * r * 0.45} ${s * r * 0.45} L ${c * r * 0.45 + s * r * 0.15} ${s * r * 0.45 - c * r * 0.15} L ${c * r * 0.7} ${s * r * 0.7}`} />;
            })}
            <circle r={r * 0.2} />
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const a = (i / 6) * Math.PI * 2 + 0.3;
              return <circle key={`d${i}`} cx={Math.cos(a) * r * 0.74} cy={Math.sin(a) * r * 0.74} r={r * 0.035} fill="#8a5d18" />;
            })}
          </g>
        )}
        <ellipse cx={-r * 0.3} cy={-r * 0.45} rx={r * 0.35} ry={r * 0.12} fill="#fff" opacity={0.25 + 0.1 * Math.sin(t / 12)} transform="rotate(-30)" />
      </g>
    </g>
  );
};

/** Golden particles flowing along a quadratic arc from a to b (value moving person-to-person). */
export const ValueFlow: React.FC<{a: Pt; b: Pt; t: number; seed: string; lift?: number; count?: number; color?: string; opacity?: number}> = ({a, b, t, seed, lift = 160, count = 22, color = GOLD.goldHot, opacity = 1}) => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2 - lift;
  const at = (u: number): Pt => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * mx + u * u * b[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * my + u * u * b[1]];
  return (
    <g opacity={opacity}>
      <path d={`M ${a[0]} ${a[1]} Q ${mx} ${my} ${b[0]} ${b[1]}`} fill="none" stroke={color} strokeOpacity={0.25} strokeWidth={3} strokeDasharray="4 10" />
      {Array.from({length: count}, (_, i) => {
        const u = (t / 50 + i / count + random(`${seed}-${i}`) * 0.05) % 1;
        const [px, py] = at(u);
        return <circle key={i} cx={px} cy={py + (random(`${seed}-j${i}`) - 0.5) * 14} r={4 + 5 * Math.sin(u * Math.PI)} fill={color} opacity={Math.sin(u * Math.PI)} style={{filter: `drop-shadow(0 0 8px ${GOLD.amber})`}} />;
      })}
    </g>
  );
};
