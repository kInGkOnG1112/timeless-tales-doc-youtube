import React from 'react';
import {random} from 'remotion';
import {C} from '../../../src/engine/theme';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export type DishProps = {
  r: number;
  tilt?: number; // 1 = top-down, 0.3 = shallow 3/4 view
  growth?: number; // mold size 0..1
  halo?: number; // clear-zone 0..1
  lysis?: number; // extra fading of colonies nearest the mold 0..1
  seed?: string;
  glow?: number; // backlight glow on agar 0..1
  frame?: number; // for subtle shimmer
  id: string;
  lid?: number; // 0 = no lid, 1 = lid on (adds reflections)
  colonies?: number;
};

/** Detailed glass culture dish with agar, golden bacterial colonies, a fuzzy mold colony and a clear zone. */
export const PetriDish: React.FC<DishProps> = ({r, tilt = 1, growth = 1, halo = 0, lysis = 0, seed = 'dish', glow = 0, frame = 0, id, lid = 0, colonies = 120}) => {
  const th = r * 0.13 * Math.sqrt(Math.max(0, 1 - tilt * tilt)) + r * 0.012;
  const mx = -r * 0.3;
  const my = -r * 0.26;
  const mr = r * 0.2 * growth;
  const haloR = mr + r * 0.34 * halo;

  const cols = Array.from({length: colonies}).map((_, i) => {
    const a = random(`${seed}a${i}`) * Math.PI * 2;
    const d = Math.sqrt(random(`${seed}d${i}`)) * r * 0.84;
    const x = Math.cos(a) * d;
    const y = Math.sin(a) * d;
    const size = r * (0.012 + random(`${seed}s${i}`) ** 2 * 0.035);
    const dm = Math.hypot(x - mx, y - my);
    return {x, y, size, dm, k: i};
  }).filter((c) => c.dm > mr * 0.9 + c.size);

  const hyphae = Array.from({length: 180}).map((_, i) => {
    const a = random(`${seed}ha${i}`) * Math.PI * 2;
    const r0 = mr * (0.55 + random(`${seed}hr${i}`) * 0.3);
    const r1 = mr * (1.0 + random(`${seed}hl${i}`) * 0.28);
    const bend = (random(`${seed}hb${i}`) - 0.5) * 0.25;
    return {x0: mx + Math.cos(a) * r0, y0: my + Math.sin(a) * r0, x1: mx + Math.cos(a + bend) * r1, y1: my + Math.sin(a + bend) * r1, o: 0.25 + random(`${seed}ho${i}`) * 0.45};
  });

  return (
    <g>
      <defs>
        <radialGradient id={`${id}-agar`} cx="0.45" cy="0.4" r="0.7">
          <stop offset="0" stopColor="#e9cf8f" stopOpacity={0.95} />
          <stop offset="0.6" stopColor={C.agar} stopOpacity={0.9} />
          <stop offset="1" stopColor={C.agarDeep} stopOpacity={0.95} />
        </radialGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0" stopColor="#fff1c9" stopOpacity={0.9 * glow} />
          <stop offset="1" stopColor="#ffb85c" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-col`} cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#fff2b8" />
          <stop offset="0.45" stopColor={C.colony} />
          <stop offset="1" stopColor={C.colonyDeep} />
        </radialGradient>
        <radialGradient id={`${id}-mold`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={C.moldDeep} />
          <stop offset="0.35" stopColor={C.moldCore} />
          <stop offset="0.62" stopColor="#8fbf9b" />
          <stop offset="0.8" stopColor="#e9f3df" />
          <stop offset="1" stopColor="#f6f8ee" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-halo`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#f4e2b2" stopOpacity="0.0" />
          <stop offset="0.82" stopColor="#f7e7bb" stopOpacity="0.32" />
          <stop offset="0.97" stopColor="#fff3cf" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff3cf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-wall`} x1="0" x2="1">
          <stop offset="0" stopColor="rgba(255,255,255,0.35)" />
          <stop offset="0.25" stopColor="rgba(200,230,240,0.08)" />
          <stop offset="0.7" stopColor="rgba(200,230,240,0.12)" />
          <stop offset="1" stopColor="rgba(255,255,255,0.4)" />
        </linearGradient>
        <filter id={`${id}-soft`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={Math.max(0.6, r * 0.004)} />
        </filter>
        <filter id={`${id}-shadow`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={r * 0.06} />
        </filter>
        <clipPath id={`${id}-clip`}>
          <circle r={r * 0.94} />
        </clipPath>
      </defs>
      {/* contact shadow */}
      <ellipse cx={r * 0.04} cy={th + r * 0.05 * tilt} rx={r * 1.04} ry={r * tilt * 1.02} fill="rgba(0,0,0,0.6)" filter={`url(#${id}-shadow)`} />
      {/* side wall */}
      {th > 1 && (
        <>
          <ellipse cx={0} cy={th} rx={r} ry={r * tilt} fill="rgba(160,200,210,0.10)" stroke="rgba(230,250,255,0.35)" strokeWidth={1.5} />
          <path d={`M ${-r} 0 L ${-r} ${th} A ${r} ${r * tilt} 0 0 0 ${r} ${th} L ${r} 0 Z`} fill={`url(#${id}-wall)`} />
        </>
      )}
      <g transform={`scale(1 ${tilt})`}>
        {/* agar */}
        <circle r={r * 0.95} fill={`url(#${id}-agar)`} />
        {glow > 0 && <circle r={r * 0.95} fill={`url(#${id}-glow)`} style={{mixBlendMode: 'screen'}} />}
        <g clipPath={`url(#${id}-clip)`}>
          {/* clear zone */}
          {halo > 0 && <circle cx={mx} cy={my} r={haloR} fill={`url(#${id}-halo)`} />}
          {/* colonies */}
          {cols.map((c) => {
            const edge = haloR > 0 ? clamp01((c.dm - haloR * 0.88) / Math.max(1, haloR * 0.22)) : 1;
            const lyse = lysis > 0 ? clamp01((c.dm - haloR * (1 + lysis * 0.5)) / (r * 0.1) + 1 - lysis * 0.5) : 1;
            const o = edge * Math.min(1, lyse + 0.2);
            if (o < 0.03) return null;
            const pale = 1 - edge;
            return (
              <g key={c.k} opacity={o}>
                <circle cx={c.x} cy={c.y} r={c.size * (1 + pale * 0.5)} fill={`url(#${id}-col)`} opacity={1 - pale * 0.6} />
                <circle cx={c.x - c.size * 0.3} cy={c.y - c.size * 0.35} r={c.size * 0.28} fill="#fffbe6" opacity={0.7} />
              </g>
            );
          })}
          {/* mold colony */}
          {growth > 0.01 && (
            <g>
              <circle cx={mx} cy={my} r={mr * 1.18} fill="#f3f5ea" opacity={0.35} filter={`url(#${id}-soft)`} />
              {hyphae.map((h, i) => (
                <line key={i} x1={h.x0} y1={h.y0} x2={h.x1} y2={h.y1} stroke="#f7faef" strokeWidth={Math.max(0.6, r * 0.0035)} opacity={h.o} strokeLinecap="round" />
              ))}
              <circle cx={mx} cy={my} r={mr} fill={`url(#${id}-mold)`} />
              {[0.32, 0.5, 0.66].map((k, i) => (
                <circle key={i} cx={mx} cy={my} r={mr * k} fill="none" stroke={i === 2 ? '#d8ecd2' : '#2e5e47'} strokeOpacity={0.5} strokeWidth={Math.max(0.8, r * 0.006)} strokeDasharray={`${r * 0.01} ${r * 0.006}`} />
              ))}
              {Array.from({length: 40}).map((_, i) => {
                const a = random(`${seed}sp${i}`) * Math.PI * 2;
                const d = random(`${seed}spd${i}`) * mr * 0.6;
                return <circle key={i} cx={mx + Math.cos(a) * d} cy={my + Math.sin(a) * d} r={Math.max(0.6, r * 0.005)} fill="#1f4636" opacity={0.6} />;
              })}
            </g>
          )}
        </g>
        {/* glass rim */}
        <circle r={r} fill="none" stroke="rgba(235,250,255,0.55)" strokeWidth={Math.max(2, r * 0.018)} />
        <circle r={r * 0.955} fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth={Math.max(1, r * 0.006)} />
        <path
          d={`M ${-r * 0.82} ${-r * 0.42} A ${r * 0.93} ${r * 0.93} 0 0 1 ${-r * 0.1} ${-r * 0.92}`}
          fill="none"
          stroke="rgba(255,255,255,0.75)"
          strokeWidth={Math.max(2, r * 0.02)}
          strokeLinecap="round"
          opacity={0.6 + 0.2 * Math.sin(frame / 20)}
        />
        <path d={`M ${r * 0.55} ${r * 0.72} A ${r * 0.93} ${r * 0.93} 0 0 0 ${r * 0.85} ${r * 0.32}`} fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth={Math.max(1.5, r * 0.012)} strokeLinecap="round" />
        {lid > 0 && (
          <g opacity={lid}>
            <circle r={r * 1.02} fill="rgba(220,240,250,0.06)" stroke="rgba(235,250,255,0.4)" strokeWidth={Math.max(1.5, r * 0.01)} />
            <path d={`M ${-r * 0.7} ${r * 0.2} L ${-r * 0.1} ${-r * 0.75} L ${r * 0.08} ${-r * 0.68} L ${-r * 0.52} ${r * 0.32} Z`} fill="rgba(255,255,255,0.10)" />
          </g>
        )}
      </g>
    </g>
  );
};

/** Grimy stacked dishes for the bench (side 3/4 view). */
export const DishStack: React.FC<{r: number; count?: number; id: string}> = ({r, count = 4, id}) => (
  <g>
    {Array.from({length: count}).map((_, i) => (
      <g key={i} transform={`translate(${(i % 2) * r * 0.06 - r * 0.03} ${-i * r * 0.17})`}>
        <PetriDish r={r} tilt={0.32} growth={i === count - 1 ? 0.55 : 0.12 + (i % 3) * 0.1} halo={0} seed={`${id}${i}`} id={`${id}-${i}`} colonies={40} lid={0.8} />
      </g>
    ))}
  </g>
);
