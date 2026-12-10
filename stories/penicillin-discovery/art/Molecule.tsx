import React from 'react';
import {FONT} from '../../../src/engine/theme';

/**
 * Skeletal structure of benzylpenicillin (penicillin G): β-lactam ring fused to a thiazolidine ring,
 * with the phenylacetyl side chain. `draw` 0..1 animates bonds drawing on; atoms glow in afterwards.
 */
const P: Record<string, [number, number]> = {
  C6: [0, 0], C5: [80, 0], N4: [80, 80], C7: [0, 80], O7: [-52, 128],
  S1: [150, -45], C2: [215, 15], C3: [180, 100],
  Me1: [285, -15], Me2: [270, 70],
  C10: [215, 185], O10: [180, 245], O11: [295, 195],
  N12: [-62, -50], C13: [-140, -18], O13: [-160, 54], C14: [-205, -78],
};
const ring = Array.from({length: 6}).map((_, i) => {
  const a = (Math.PI / 3) * i + Math.PI / 6;
  return [-290 + Math.cos(a) * 58, -48 + Math.sin(a) * 58] as [number, number];
});
const BONDS: [string | [number, number], string | [number, number], boolean?][] = [
  ['C6', 'C5'], ['C5', 'N4'], ['N4', 'C7'], ['C7', 'C6'], ['C7', 'O7', true],
  ['C5', 'S1'], ['S1', 'C2'], ['C2', 'C3'], ['C3', 'N4'],
  ['C2', 'Me1'], ['C2', 'Me2'], ['C3', 'C10'], ['C10', 'O10', true], ['C10', 'O11'],
  ['C6', 'N12'], ['N12', 'C13'], ['C13', 'O13', true], ['C13', 'C14'], ['C14', ring[0]],
  ...ring.map((p, i) => [p, ring[(i + 1) % 6], i % 2 === 0] as [[number, number], [number, number], boolean]),
];
const pt = (k: string | [number, number]) => (typeof k === 'string' ? P[k] : k);
const LABELS: [string, string, string][] = [
  ['S1', 'S', '#ffd75e'], ['N4', 'N', '#8fc7ff'], ['N12', 'NH', '#8fc7ff'], ['O7', 'O', '#ff8f7a'],
  ['O10', 'O', '#ff8f7a'], ['O11', 'OH', '#ff8f7a'], ['O13', 'O', '#ff8f7a'],
];

export const Molecule: React.FC<{x: number; y: number; s?: number; draw: number; glow?: number; highlightRing?: number}> = ({x, y, s = 1, draw, glow = 1, highlightRing = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <filter id="molGlow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={6} result="b" />
        <feMerge>
          <feMergeNode in="b" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
    {highlightRing > 0 && (
      <rect x={-22} y={-22} width={124} height={124} rx={10} fill="rgba(255,190,90,0.10)" stroke="#ffc65c" strokeWidth={2} strokeDasharray="6 6" opacity={highlightRing} />
    )}
    <g filter="url(#molGlow)" stroke="#fff1d6" strokeWidth={6} strokeLinecap="round" fill="none">
      {BONDS.map(([a, b, dbl], i) => {
        const start = i / BONDS.length;
        const p = Math.max(0, Math.min(1, (draw - start * 0.8) / 0.2));
        if (p <= 0) return null;
        const [x1, y1] = pt(a);
        const [x2, y2] = pt(b);
        const ex = x1 + (x2 - x1) * p;
        const ey = y1 + (y2 - y1) * p;
        const nx = -(y2 - y1);
        const ny = x2 - x1;
        const nl = Math.hypot(nx, ny) || 1;
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={ex} y2={ey} />
            {dbl && <line x1={x1 + (nx / nl) * 12} y1={y1 + (ny / nl) * 12} x2={ex + (nx / nl) * 12} y2={ey + (ny / nl) * 12} strokeWidth={4} opacity={0.8} />}
          </g>
        );
      })}
    </g>
    {LABELS.map(([k, t, c], i) => {
      const o = Math.max(0, Math.min(1, (draw - 0.75) * 5 - i * 0.1));
      const [lx, ly] = P[k];
      return (
        <g key={k} opacity={o * glow}>
          <circle cx={lx} cy={ly} r={24} fill="#0b0705" />
          <text x={lx} y={ly + 11} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={30} fill={c}>
            {t}
          </text>
        </g>
      );
    })}
  </g>
);
