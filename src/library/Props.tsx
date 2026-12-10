import React from 'react';
import {noise1} from '../engine/fx';
import {random} from 'remotion';
import {C, FONT} from '../engine/theme';

/** Period props as SVG fragments (1080x1920 space). */

/** Folded letter + envelope with a wax seal pressed at `seal` (0..1). */
export const Letter: React.FC<{x: number; y: number; s?: number; fold: number; seal: number; write: number}> = ({x, y, s = 1, fold, seal, write}) => {
  const lines = ['My dear brother,', 'I write in haste, for the', 'post leaves at dawn and', 'shall not return for many', 'days. I await your word...'];
  const chars = Math.floor(write * lines.join('').length);
  let used = 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* envelope */}
      <rect x={-330} y={-200} width={660} height={420} rx={6} fill="#cdb488" />
      <path d="M -330 -200 L 0 40 L 330 -200" stroke="#a88d62" strokeWidth={4} fill="none" />
      {/* letter sheet sliding into the envelope */}
      <g transform={`translate(0 ${-fold * 330})`} opacity={1 - Math.max(0, fold - 0.85) * 6}>
        <rect x={-300} y={-560 + fold * 200} width={600} height={560 - fold * 200} fill="#efe2c2" />
        {lines.map((l, i) => {
          const show = Math.max(0, Math.min(l.length, chars - used));
          used += l.length;
          return (
            <text key={i} x={-260} y={-470 + fold * 200 + i * 70} fontFamily={FONT.hand} fontSize={46} fill="#2a2016" opacity={1 - fold}>
              {l.slice(0, show)}
            </text>
          );
        })}
      </g>
      {/* flap */}
      <path d={`M -330 -200 L 0 ${-200 + 260 * fold} L 330 -200 Z`} fill="#bfa577" />
      {/* wax seal */}
      {seal > 0 && (
        <g transform={`translate(0 ${-200 + 240 * fold}) scale(${0.6 + seal * 0.4})`} opacity={Math.min(1, seal * 3)}>
          <path d="M -58 -4 Q -64 -52 -10 -60 Q 52 -66 60 -10 Q 66 44 10 58 Q -56 62 -58 -4 Z" fill="#7a1414" />
          <circle cx={0} cy={0} r={36} fill="#8f1b1b" stroke="#5a0c0c" strokeWidth={4} />
          <text x={0} y={14} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={40} fill="#5a0c0c">
            ✦
          </text>
        </g>
      )}
    </g>
  );
};

/** Telegraph key + sounder on a wooden base. `down` 0..1 key pressed. */
export const TelegraphKey: React.FC<{x: number; y: number; s?: number; down: number; glow: number}> = ({x, y, s = 1, down, glow}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="tk-wood" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={C.woodLit} />
        <stop offset="1" stopColor={C.woodDark} />
      </linearGradient>
      <linearGradient id="tk-brass" x1="0" x2="1">
        <stop offset="0" stopColor="#6b4a1c" />
        <stop offset="0.5" stopColor="#e2b766" />
        <stop offset="1" stopColor="#6b4a1c" />
      </linearGradient>
    </defs>
    <rect x={-360} y={0} width={720} height={70} rx={10} fill="url(#tk-wood)" />
    {/* key lever */}
    <rect x={-300} y={-30} width={40} height={30} fill="url(#tk-brass)" />
    <g transform={`translate(-280 -40) rotate(${down * 5})`}>
      <rect x={0} y={-12} width={300} height={22} rx={6} fill="url(#tk-brass)" />
      <ellipse cx={300} cy={-18} rx={50} ry={20} fill="#1a1512" />
    </g>
    {/* contact spark */}
    <circle cx={40} cy={-10} r={30 * glow} fill={C.goldHot} opacity={glow * 0.8} style={{filter: 'blur(6px)'}} />
    {/* sounder */}
    <g transform="translate(220 0)">
      <rect x={-50} y={-120} width={36} height={120} fill="#2a2622" />
      <rect x={14} y={-120} width={36} height={120} fill="#2a2622" />
      {[-110, -90, -70, -50, -30].map((yy) => (
        <rect key={yy} x={-54} y={yy} width={108} height={10} rx={4} fill={C.copper} opacity={0.85} />
      ))}
      <rect x={-90} y={-150 + down * 10} width={180} height={16} rx={4} fill="url(#tk-brass)" />
    </g>
  </g>
);

/** Clock face. hands in turns. */
export const Clock: React.FC<{x: number; y: number; r: number; hour: number; minute: number}> = ({x, y, r, hour, minute}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r + 20} fill="#2a1d12" />
    <circle r={r} fill="#e9dcbc" />
    {Array.from({length: 12}).map((_, i) => (
      <line key={i} x1={0} y1={-r + 14} x2={0} y2={-r + (i % 3 ? 34 : 54)} stroke="#2a2016" strokeWidth={i % 3 ? 4 : 9} transform={`rotate(${i * 30})`} />
    ))}
    <line x1={0} y1={0} x2={0} y2={-r * 0.5} stroke="#1a140e" strokeWidth={14} strokeLinecap="round" transform={`rotate(${hour * 360})`} />
    <line x1={0} y1={0} x2={0} y2={-r * 0.78} stroke="#1a140e" strokeWidth={8} strokeLinecap="round" transform={`rotate(${minute * 360})`} />
    <circle r={14} fill="#1a140e" />
  </g>
);

/** Tear-off calendar page stack. `page` index shown; `peel` 0..1 of the top page flying off. */
export const Calendar: React.FC<{x: number; y: number; label: string; next: string; peel: number}> = ({x, y, label, next, peel}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-200} y={-260} width={400} height={500} rx={10} fill="#d8c8a2" />
    <rect x={-200} y={-260} width={400} height={90} rx={10} fill="#7a1a14" />
    <text x={0} y={70} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={180} fill="#2a1d12">
      {next}
    </text>
    <g transform={`translate(${peel * 300} ${-peel * 420}) rotate(${peel * 50})`} opacity={1 - peel}>
      <rect x={-200} y={-170} width={400} height={410} fill="#e8dbb8" />
      <text x={0} y={70} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={180} fill="#2a1d12">
        {label}
      </text>
    </g>
  </g>
);

/** Sketch sheet with an engineering-style drawing that draws itself; optional strike-through. */
export const Sketch: React.FC<{x: number; y: number; s?: number; draw: number; cross: number; rot?: number; seed: string}> = ({x, y, s = 1, draw, cross, rot = 0, seed}) => {
  const L = 1400;
  const st = {strokeDasharray: L, strokeDashoffset: L * (1 - draw)};
  const v = random(seed);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-300} y={-380} width={600} height={760} fill="#e6d6b0" />
      {Array.from({length: 12}).map((_, i) => (
        <line key={i} x1={-280} x2={280} y1={-330 + i * 62} y2={-330 + i * 62} stroke="#b9a37c" strokeWidth={2} opacity={0.6} />
      ))}
      <g stroke="#2a2016" strokeWidth={5} fill="none" strokeLinecap="round" style={st}>
        {/* horn / membrane / coil diagram, varies by seed */}
        <path d={`M -200 -220 L -60 ${-260 + v * 40} L -60 ${-100 - v * 40} L -200 -140`} />
        <path d="M -60 -260 Q -30 -180 -60 -100" />
        <path d="M -30 -180 L 60 -180" />
        <rect x={60} y={-230} width={110} height={100} />
        <path d={`M 170 -180 Q 230 ${-40 + v * 80} 120 60 Q 0 150 -120 80`} />
        <path d="M -200 200 L 200 200 M -160 200 L -160 120 L -100 120 L -100 200 M 100 200 L 100 140" />
        <path d={`M -220 300 Q -100 ${240 + v * 60} 0 300 T 220 300`} />
      </g>
      {cross > 0 && (
        <g stroke="#8a1a14" strokeWidth={14} strokeLinecap="round" opacity={0.9}>
          <line x1={-240} y1={-300} x2={-240 + 480 * Math.min(1, cross * 2)} y2={-300 + 600 * Math.min(1, cross * 2)} />
          {cross > 0.5 && <line x1={240} y1={-300} x2={240 - 480 * Math.min(1, (cross - 0.5) * 2)} y2={-300 + 600 * Math.min(1, (cross - 0.5) * 2)} />}
        </g>
      )}
    </g>
  );
};

const CANDLE = '#ffc77a';

/** A candle on a brass holder, flickering. */
export const Candle: React.FC<{x: number; y: number; s?: number; t: number; seed?: number}> = ({x, y, s = 1, t, seed = 0}) => {
  const fl = 1 + noise1(t * 0.6, seed) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cx={0} cy={-120} r={140 * fl} fill={CANDLE} opacity={0.12} style={{filter: 'blur(30px)'}} />
      <ellipse cx={0} cy={0} rx={50} ry={12} fill="#6b4a20" />
      <rect x={-14} y={-90} width={28} height={90} rx={4} fill="#e6dcc6" />
      <path d="M -14 -90 Q 0 -96 14 -90" stroke="#fff6e0" strokeWidth={3} fill="none" />
      <line x1={0} y1={-90} x2={0} y2={-100} stroke="#222" strokeWidth={3} />
      <path d={`M 0 ${-100 - 34 * fl} Q ${12 + noise1(t * 0.8, seed + 1) * 4} -112 0 -100 Q -12 -112 0 ${-100 - 34 * fl} Z`} fill="#ffe7b0" />
      <path d={`M 0 ${-100 - 20 * fl} Q 5 -108 0 -101 Q -5 -108 0 ${-100 - 20 * fl} Z`} fill="#fff" />
    </g>
  );
};

/**
 * Aged notebook page with handwritten lines, revealed one by one (`write` 0..1), and an optional pencil sketch
 * (`sketch` 0..1: a glass globe by default, or pass `drawing`). `id` keeps the SVG defs unique per use.
 */
export const NotebookPage: React.FC<{x: number; y: number; s?: number; write: number; lines: string[]; font: string; rot?: number; sketch?: number; drawing?: React.ReactNode; id?: string}> = ({x, y, s = 1, write, lines, font, rot = -3, sketch = 0, drawing, id = 'nb'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-380} y={-500} width={760} height={1000} fill="#d8c8a2" />
    <rect x={-380} y={-500} width={760} height={1000} fill={`url(#${id}-age)`} />
    <defs>
      <radialGradient id={`${id}-age`} cx="0.5" cy="0.45" r="0.75">
        <stop offset="0.5" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#5a3e1a" stopOpacity="0.55" />
      </radialGradient>
      {lines.map((_, i) => (
        <clipPath key={i} id={`${id}-l${i}`}>
          <rect x={-330} y={-420 + i * 110 - 70} width={Math.max(0, Math.min(1, write * lines.length - i)) * 680} height={100} />
        </clipPath>
      ))}
    </defs>
    {Array.from({length: 9}, (_, i) => (
      <line key={i} x1={-340} y1={-410 + i * 110} x2={340} y2={-410 + i * 110} stroke="#8aa0b0" strokeWidth={1.5} opacity={0.35} />
    ))}
    <line x1={-300} y1={-500} x2={-300} y2={500} stroke="#b05a4a" strokeWidth={2} opacity={0.4} />
    {lines.map((l, i) => (
      <text key={i} x={-280} y={-420 + i * 110} clipPath={`url(#${id}-l${i})`} fontFamily={font} fontSize={56} fontWeight={500} fill="#2a2418" opacity={0.9}>
        {l}
      </text>
    ))}
    {drawing ? (
      <g opacity={sketch} transform="translate(80 300)">{drawing}</g>
    ) : (
    <g opacity={sketch} transform="translate(80 300)" fill="none" stroke="#3a3020" strokeWidth={3}>
      <circle r={90} strokeDasharray={`${sketch * 570} 600`} />
      <path d="M 88 -10 L 220 -14 L 220 14 L 88 10" strokeDasharray={`${sketch * 300} 320`} />
      <path d="M -60 -66 L -84 -100 L -50 -122 L -30 -88" strokeDasharray={`${sketch * 160} 200`} />
      <path d="M -40 40 Q 0 20 40 40" strokeDasharray={`${sketch * 90} 100`} />
    </g>
    )}
  </g>
);
