import React from 'react';
import {staticFile} from 'remotion';
import {SHARED} from '../../../src/engine/timing';
import {C, FONT} from '../../../src/engine/theme';

type Line = {text: string; size?: number; dx?: number; rot?: number};

/**
 * Open laboratory notebook (two pages) with handwriting that writes on with `progress` 0..1.
 * Origin = spine centre top. Page size 460x620 each.
 */
export const Notebook: React.FC<{
  x: number;
  y: number;
  s?: number;
  rot?: number;
  progress?: number;
  id: string;
  left?: Line[];
  right?: Line[];
  sketch?: boolean;
}> = ({x, y, s = 1, rot = 0, progress = 1, id, left = [], right = [], sketch = true}) => {
  const all = [...left.map((l) => ({...l, side: -1})), ...right.map((l) => ({...l, side: 1}))];
  const totalChars = all.reduce((a, l) => a + l.text.length, 0);
  let acc = 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <defs>
        <pattern id={`${id}-paper`} width={512} height={512} patternUnits="userSpaceOnUse">
          <image href={staticFile(SHARED + 'overlays/paper.png')} width={512} height={512} />
        </pattern>
        <linearGradient id={`${id}-gut`} x1="0" x2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="0.85" stopColor="#000" stopOpacity="0.35" />
          <stop offset="1" stopColor="#000" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      {/* cover + shadow */}
      <rect x={-490} y={-14} width={980} height={652} rx={10} fill="#2b1a10" />
      <rect x={-470} y={0} width={940} height={624} fill="#000" opacity={0.4} transform="translate(8 10)" />
      {/* pages */}
      <path d="M 0 4 Q -230 -14 -464 6 L -464 622 Q -230 604 0 622 Z" fill={`url(#${id}-paper)`} />
      <path d="M 0 4 Q 230 -14 464 6 L 464 622 Q 230 604 0 622 Z" fill={`url(#${id}-paper)`} />
      <rect x={-80} y={0} width={80} height={624} fill={`url(#${id}-gut)`} />
      <rect x={0} y={0} width={80} height={624} fill={`url(#${id}-gut)`} transform="scale(-1 1)" />
      {/* ruled lines */}
      {Array.from({length: 16}).map((_, i) => (
        <g key={i} opacity={0.35}>
          <line x1={-440} x2={-30} y1={80 + i * 34} y2={80 + i * 34} stroke="#7d8aa6" strokeWidth={1.2} />
          <line x1={30} x2={440} y1={80 + i * 34} y2={80 + i * 34} stroke="#7d8aa6" strokeWidth={1.2} />
        </g>
      ))}
      <line x1={-400} x2={-400} y1={10} y2={614} stroke="#b05a4a" strokeOpacity={0.45} strokeWidth={1.5} />
      {/* handwriting */}
      {all.map((l, i) => {
        const start = acc / totalChars;
        acc += l.text.length;
        const end = acc / totalChars;
        const p = Math.max(0, Math.min(1, (progress - start) / (end - start)));
        const visible = l.text.slice(0, Math.round(l.text.length * p));
        const idx = all.slice(0, i).filter((o) => o.side === l.side).length;
        const bx = l.side < 0 ? -430 : 52;
        return (
          <text
            key={i}
            x={bx + (l.dx ?? 0)}
            y={74 + idx * 68}
            transform={`rotate(${l.rot ?? -1.2} ${bx} ${74 + idx * 68})`}
            fontFamily={FONT.hand}
            fontWeight={600}
            fontSize={l.size ?? 46}
            fill={C.inkBlue}
            opacity={0.9}
          >
            {visible}
          </text>
        );
      })}
      {/* plate sketch */}
      {sketch && progress > 0.55 && (
        <g transform="translate(250 470)" opacity={Math.min(1, (progress - 0.55) * 4)} stroke={C.inkBlue} fill="none" strokeWidth={2.5} strokeLinecap="round">
          <circle r={95} />
          <circle cx={-34} cy={-30} r={22} strokeWidth={3} />
          <circle cx={-34} cy={-30} r={52} strokeDasharray="4 7" />
          {Array.from({length: 22}).map((_, i) => {
            const a = i * 2.39;
            const d = 60 + (i * 37) % 30;
            const cx = Math.cos(a) * d * 0.95 + 8;
            const cy = Math.sin(a) * d * 0.95 + 10;
            if (Math.hypot(cx + 34, cy + 30) < 58) return null;
            return <circle key={i} cx={cx} cy={cy} r={4} fill={C.inkBlue} fillOpacity={0.6} />;
          })}
          <path d="M 110 -60 L 150 -100" />
        </g>
      )}
    </g>
  );
};
