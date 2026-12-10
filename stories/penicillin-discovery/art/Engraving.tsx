import React from 'react';
import {random, staticFile} from 'remotion';
import {SHARED} from '../../../src/engine/timing';
import {FONT} from '../../../src/engine/theme';

const INK = '#3b2614';

/** Hatched sphere, engraving style. */
const Coccus: React.FC<{x: number; y: number; r: number; k: number}> = ({x, y, r, k}) => (
  <g>
    <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={2.2} />
    {Array.from({length: 4}).map((_, i) => (
      <path key={i} d={`M ${x + r * 0.1 + i * r * 0.18} ${y - r * 0.85 + i * 0.1} A ${r} ${r} 0 0 1 ${x + r * 0.15 + i * r * 0.18} ${y + r * 0.85}`} fill="none" stroke={INK} strokeWidth={1.2} opacity={0.5 + (k % 2) * 0.1} />
    ))}
  </g>
);

/**
 * Historical-style scientific plate (custom illustration, not a reproduction): engraved cocci
 * clusters, a mould fruiting body and a culture dish diagram on aged paper. `draw` 0..1 inks it in.
 */
export const Engraving: React.FC<{draw?: number; variant?: 'bacteria' | 'mould'}> = ({draw = 1, variant = 'bacteria'}) => {
  const o = (a: number) => Math.max(0, Math.min(1, (draw - a) * 4));
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
      <defs>
        <pattern id="engPaper" width={512} height={512} patternUnits="userSpaceOnUse">
          <image href={staticFile(SHARED + 'overlays/paper.png')} width={512} height={512} />
        </pattern>
      </defs>
      <rect x={-200} y={-200} width={1480} height={2320} fill="url(#engPaper)" />
      <rect x={70} y={150} width={940} height={1620} fill="none" stroke={INK} strokeWidth={3} opacity={0.7} />
      <rect x={86} y={166} width={908} height={1588} fill="none" stroke={INK} strokeWidth={1} opacity={0.5} />
      <text x={540} y={250} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={44} fill={INK} letterSpacing="0.3em" opacity={o(0)}>
        PLATE IV.
      </text>
      {variant === 'bacteria' ? (
        <>
          <g opacity={o(0.05)}>
            <circle cx={540} cy={640} r={300} fill="none" stroke={INK} strokeWidth={3} />
            <circle cx={540} cy={640} r={286} fill="none" stroke={INK} strokeWidth={1} />
            {Array.from({length: 18}).map((_, c) => {
              const a = random(`eng${c}`) * Math.PI * 2;
              const d = 60 + random(`engd${c}`) * 190;
              const cx = 540 + Math.cos(a) * d;
              const cy = 640 + Math.sin(a) * d;
              return (
                <g key={c}>
                  {Array.from({length: 6}).map((_, k) => (
                    <Coccus key={k} x={cx + Math.cos(k * 2.4) * (k ? 22 + k * 3 : 0)} y={cy + Math.sin(k * 2.4) * (k ? 22 + k * 3 : 0)} r={13} k={k} />
                  ))}
                </g>
              );
            })}
          </g>
          <text x={540} y={1000} textAnchor="middle" fontFamily={FONT.serifItalic} fontSize={40} fill={INK} opacity={o(0.3)}>
            Fig. 1. — Staphylococcus colonies, magnified.
          </text>
          <g opacity={o(0.45)} transform="translate(300 1300)">
            {Array.from({length: 9}).map((_, k) => (
              <Coccus key={k} x={Math.cos(k * 2.4) * (k ? 34 + k * 4 : 0)} y={Math.sin(k * 2.4) * (k ? 34 + k * 4 : 0)} r={22} k={k} />
            ))}
          </g>
          <g opacity={o(0.55)} transform="translate(760 1300)">
            {Array.from({length: 6}).map((_, k) => (
              <rect key={k} x={-90 + k * 32} y={-60 + (k % 3) * 40} width={20} height={70} rx={10} fill="none" stroke={INK} strokeWidth={2} transform={`rotate(${k * 23 - 40})`} />
            ))}
          </g>
          <text x={300} y={1500} textAnchor="middle" fontFamily={FONT.serifItalic} fontSize={34} fill={INK} opacity={o(0.6)}>Fig. 2. — Cocci.</text>
          <text x={760} y={1500} textAnchor="middle" fontFamily={FONT.serifItalic} fontSize={34} fill={INK} opacity={o(0.65)}>Fig. 3. — Bacilli.</text>
        </>
      ) : (
        <>
          <g opacity={o(0.05)} stroke={INK} fill="none" strokeLinecap="round">
            <path d="M 540 1500 Q 520 1200 545 900" strokeWidth={8} />
            <path d="M 548 1500 Q 528 1200 553 900" strokeWidth={1.5} opacity={0.6} />
            {[-0.6, -0.2, 0.2, 0.6].map((b, j) => {
              const ex = 545 + Math.sin(b) * 120;
              const ey = 900 - Math.cos(b) * 110;
              return (
                <g key={j}>
                  <path d={`M 545 900 L ${ex} ${ey}`} strokeWidth={6} />
                  {Array.from({length: 8}).map((_, k) => (
                    <circle key={k} cx={ex + Math.sin(b) * k * 30} cy={ey - Math.cos(b) * k * 30} r={13} strokeWidth={2.2} />
                  ))}
                </g>
              );
            })}
          </g>
          <text x={540} y={1640} textAnchor="middle" fontFamily={FONT.serifItalic} fontSize={40} fill={INK} opacity={o(0.4)}>
            Fig. 5. — Fruiting body of the mould.
          </text>
        </>
      )}
    </svg>
  );
};
