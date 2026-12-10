import React from 'react';
import {random} from 'remotion';
import {FONT} from '../../../src/engine/theme';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/**
 * Scientific visualization (not a literal micrograph): grape-like Staphylococcus clusters drifting in
 * three depth planes, brush-shaped mold structures (conidiophores) growing from the lower-left, and a
 * clear zone expanding outward in which the bacteria dissolve.
 */
export const BacteriaField: React.FC<{
  frame: number;
  growth: number; // mold 0..1
  zone: number; // clear-zone radius in px
  id: string;
  hud?: number; // scientific highlight overlay 0..1
  labels?: boolean;
  tint?: 'teal' | 'amber';
}> = ({frame, growth, zone, id, hud = 0, labels = true, tint = 'teal'}) => {
  const mx = 170;
  const my = 1260;
  const clusters = Array.from({length: 46}).map((_, i) => {
    const depth = i % 3; // 0 far, 2 near
    const bx = random(`${id}cx${i}`) * 1240 - 80;
    const by = random(`${id}cy${i}`) * 1900 + 10;
    const drift = (depth + 1) * 0.22;
    const x = bx + Math.sin(frame / 70 + i) * 18 + frame * drift * 0.4;
    const y = by + Math.cos(frame / 90 + i * 1.3) * 16 - frame * drift * 0.25;
    const n = 5 + Math.floor(random(`${id}cn${i}`) * 9);
    const rr = (14 + depth * 9) * (0.85 + random(`${id}cr${i}`) * 0.3);
    const d = Math.hypot(x - mx, y - my);
    return {i, depth, x, y, n, rr, d};
  });
  const bg = tint === 'teal' ? ['#0d2a2c', '#06100f', '#020606'] : ['#3a2410', '#160c05', '#050302'];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute'}}>
      <defs>
        <radialGradient id={`${id}-bg`} cx="0.45" cy="0.55" r="0.75">
          <stop offset="0" stopColor={bg[0]} />
          <stop offset="0.6" stopColor={bg[1]} />
          <stop offset="1" stopColor={bg[2]} />
        </radialGradient>
        <radialGradient id={`${id}-cell`} cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.35" stopColor="#f2c14e" />
          <stop offset="0.8" stopColor="#a8701b" />
          <stop offset="1" stopColor="#4a2e08" />
        </radialGradient>
        <radialGradient id={`${id}-zone`}>
          <stop offset="0" stopColor="#bff0d8" stopOpacity="0.10" />
          <stop offset="0.86" stopColor="#bff0d8" stopOpacity="0.05" />
          <stop offset="0.97" stopColor="#d9fff0" stopOpacity="0.35" />
          <stop offset="1" stopColor="#d9fff0" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-spore`} cx="0.4" cy="0.35">
          <stop offset="0" stopColor="#e8fff2" />
          <stop offset="0.6" stopColor="#7fc29b" />
          <stop offset="1" stopColor="#24563d" />
        </radialGradient>
        {[0, 1, 2].map((d) => (
          <filter key={d} id={`${id}-b${d}`} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation={[7, 0.01, 4][d]} />
          </filter>
        ))}
      </defs>
      <rect width={1080} height={1920} fill={`url(#${id}-bg)`} />
      {/* faint fluid caustics */}
      {Array.from({length: 7}).map((_, i) => (
        <circle key={i} cx={(i * 211 + frame * 0.6) % 1300 - 100} cy={(i * 397) % 1920} r={140 + i * 25} fill="none" stroke="#9ff" strokeOpacity={0.035} strokeWidth={30} />
      ))}
      {/* clear zone */}
      {zone > 0 && <circle cx={mx} cy={my} r={zone} fill={`url(#${id}-zone)`} />}
      {zone > 0 && <circle cx={mx} cy={my} r={zone} fill="none" stroke="#d9fff0" strokeOpacity={0.35} strokeWidth={3} strokeDasharray="2 14" />}
      {/* clusters by depth */}
      {[0, 1, 2].map((depth) => (
        <g key={depth} filter={depth === 1 ? undefined : `url(#${id}-b${depth})`} opacity={[0.45, 1, 0.8][depth]}>
          {clusters
            .filter((c) => c.depth === depth)
            .map((c) => {
              const inside = zone > 0 ? clamp01((zone - c.d) / 90) : 0; // 1 = fully dissolved
              if (inside >= 1) {
                return null;
              }
              const o = 1 - inside;
              return (
                <g key={c.i} opacity={o}>
                  {Array.from({length: c.n}).map((_, k) => {
                    const a = k * 2.4 + c.i;
                    const rad = k === 0 ? 0 : c.rr * (0.9 + 0.55 * Math.sqrt(k));
                    const burst = inside * 60 * (1 + (k % 3));
                    const cx = c.x + Math.cos(a) * (rad + burst);
                    const cy = c.y + Math.sin(a) * (rad + burst) * 0.9;
                    const r = c.rr * (1 - inside * 0.6);
                    return (
                      <g key={k}>
                        <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-cell)`} />
                        {depth === 1 && <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ffe7a6" strokeOpacity={0.35} strokeWidth={1.5} />}
                      </g>
                    );
                  })}
                </g>
              );
            })}
        </g>
      ))}
      {/* mold: conidiophores ("little brushes") growing from lower-left */}
      <g>
        {Array.from({length: 7}).map((_, i) => {
          const g = clamp01(growth * 1.4 - i * 0.07);
          if (g <= 0) return null;
          const ang = -70 + i * 14 + Math.sin(frame / 50 + i) * 2;
          const len = (300 + (i % 3) * 90) * g;
          const rad = (ang * Math.PI) / 180;
          const sx = mx - 120 + i * 24;
          const sy = my + 260;
          const ex = sx + Math.cos(rad) * len;
          const ey = sy + Math.sin(rad) * len;
          const cx = sx + Math.cos(rad + 0.25) * len * 0.5;
          const cy = sy + Math.sin(rad + 0.25) * len * 0.5;
          return (
            <g key={i}>
              <path d={`M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`} stroke="#a9d8bd" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} />
              <path d={`M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`} stroke="#eafff3" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.5} />
              {g > 0.6 &&
                [-0.5, -0.17, 0.17, 0.5].map((b, j) => {
                  const ba = rad + b;
                  const bl = 46;
                  const bx = ex + Math.cos(ba) * bl;
                  const by = ey + Math.sin(ba) * bl;
                  const chain = Math.floor(((g - 0.6) / 0.4) * 7);
                  return (
                    <g key={j}>
                      <line x1={ex} y1={ey} x2={bx} y2={by} stroke="#a9d8bd" strokeWidth={7} strokeLinecap="round" />
                      {Array.from({length: chain}).map((_, k) => (
                        <circle key={k} cx={bx + Math.cos(ba) * (k + 1) * 17} cy={by + Math.sin(ba) * (k + 1) * 17} r={8.5} fill={`url(#${id}-spore)`} />
                      ))}
                    </g>
                  );
                })}
            </g>
          );
        })}
        <ellipse cx={mx - 40} cy={my + 300} rx={260 * growth + 1} ry={90 * growth + 1} fill="#9fd1b4" opacity={0.25} filter={`url(#${id}-b2)`} />
      </g>
      {/* scientific highlights */}
      {hud > 0 && (
        <g opacity={hud} fontFamily={FONT.caption} fontWeight={700}>
          <circle cx={mx + 40} cy={my - 60} r={190 + (1 - hud) * 60} fill="none" stroke="#ffd27a" strokeWidth={3} strokeDasharray="10 10" transform={`rotate(${frame * 0.6} ${mx + 40} ${my - 60})`} />
          <circle cx={mx + 40} cy={my - 60} r={212 + (1 - hud) * 60} fill="none" stroke="#ffd27a" strokeOpacity={0.4} strokeWidth={1.5} />
          {labels && (
            <>
              <line x1={mx + 190} y1={my - 180} x2={mx + 330} y2={my - 300} stroke="#ffd27a" strokeWidth={2} />
              <text x={mx + 340} y={my - 306} fill="#ffe2a8" fontSize={30} letterSpacing="0.2em">MOLD</text>
              {zone > 120 && (
                <>
                  <line x1={mx + zone * 0.7} y1={my - zone * 0.7} x2={mx + zone * 0.7 + 120} y2={my - zone * 0.7 - 90} stroke="#bff0d8" strokeWidth={2} />
                  <text x={mx + zone * 0.7 + 130} y={my - zone * 0.7 - 96} fill="#d9fff0" fontSize={30} letterSpacing="0.2em">CLEAR ZONE</text>
                </>
              )}
              <circle cx={800} cy={900} r={120} fill="none" stroke="#ffd27a" strokeOpacity={0.7} strokeWidth={2.5} strokeDasharray="6 8" />
              <text x={700} y={760} fill="#ffe2a8" fontSize={30} letterSpacing="0.2em">BACTERIA</text>
            </>
          )}
        </g>
      )}
    </svg>
  );
};
