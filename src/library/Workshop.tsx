import React from 'react';
import {random} from 'remotion';
import {C} from '../engine/theme';

/** 1870s workshop pieces. Deliberately generic: no recognisable telephone appears before the reveal. */

const brass = (id: string) => (
  <linearGradient id={id} x1="0" x2="1">
    <stop offset="0" stopColor="#5a3a14" />
    <stop offset="0.45" stopColor="#e9c07a" />
    <stop offset="1" stopColor="#5a3a14" />
  </linearGradient>
);

/** Back wall with shelves, jars and pinned sketches, lit by `light`. */
export const WorkshopWall: React.FC<{light: number}> = ({light}) => (
  <g>
    <defs>
      <radialGradient id="ww-lit" cx="0.5" cy="0.55" r="0.6">
        <stop offset="0" stopColor={C.wallLit} />
        <stop offset="1" stopColor="#0b0a09" />
      </radialGradient>
    </defs>
    <rect x={-300} y={-200} width={1680} height={2400} fill="#0a0908" />
    <rect x={-300} y={-200} width={1680} height={2400} fill="url(#ww-lit)" opacity={light} />
    {/* planks */}
    {Array.from({length: 14}).map((_, i) => (
      <line key={i} x1={-300 + i * 130} x2={-300 + i * 130} y1={-200} y2={2200} stroke="#000" strokeWidth={4} opacity={0.35} />
    ))}
    {/* shelves */}
    {[420, 700].map((y, k) => (
      <g key={y}>
        <rect x={-100} y={y} width={1280} height={22} fill="#1e130b" />
        {Array.from({length: 9}).map((_, i) => {
          const x = -40 + i * 140 + random(`sh${k}${i}`) * 40;
          const h = 70 + random(`shh${k}${i}`) * 90;
          return random(`sht${k}${i}`) > 0.5 ? (
            <rect key={i} x={x} y={y - h} width={60} height={h} rx={8} fill="#1b2422" opacity={0.9} />
          ) : (
            <g key={i}>
              <rect x={x} y={y - 40} width={90} height={40} fill="#2a1a10" />
              <circle cx={x + 45} cy={y - 60} r={26} fill="none" stroke={C.copper} strokeWidth={8} opacity={0.7} />
            </g>
          );
        })}
      </g>
    ))}
    {/* pinned sheets */}
    {[[160, 880, -4], [840, 860, 5], [520, 940, 2]].map(([x, y, r], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${r})`} opacity={0.35 + light * 0.4}>
        <rect x={-110} y={-140} width={220} height={280} fill="#cbb98f" />
        <path d={`M -70 -80 L 60 -80 M -70 -30 Q 0 ${-60 + i * 20} 60 -30 M -60 40 L 60 40 L 60 90`} stroke="#2a2016" strokeWidth={4} fill="none" />
      </g>
    ))}
  </g>
);

/** Heavy workbench top edge at y, with tools scattered. */
export const Bench: React.FC<{y: number; light: number}> = ({y, light}) => (
  <g>
    <defs>
      <linearGradient id="bench-top" x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor={C.woodLit} />
        <stop offset="0.25" stopColor={C.wood} />
        <stop offset="1" stopColor={C.woodDark} />
      </linearGradient>
    </defs>
    <rect x={-300} y={y} width={1680} height={2400} fill="url(#bench-top)" opacity={0.3 + 0.7 * light} />
    <rect x={-300} y={y} width={1680} height={8} fill={C.amberHot} opacity={0.35 * light} />
    {Array.from({length: 8}).map((_, i) => (
      <path key={i} d={`M -300 ${y + 40 + i * 50} Q 540 ${y + 30 + i * 52 + random(`bg${i}`) * 20} 1380 ${y + 44 + i * 50}`} stroke="#000" strokeWidth={2} opacity={0.25} fill="none" />
    ))}
  </g>
);

/** Green-shaded desk lamp; origin = base. Beam handled by LightBeam in scenes. */
export const DeskLamp: React.FC<{x: number; y: number; s?: number; on: number}> = ({x, y, s = 1, on}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={90} ry={22} fill="#15110d" />
    <rect x={-8} y={-300} width={16} height={300} fill="#2a2218" />
    <path d="M -10 -300 Q 60 -380 160 -360" stroke="#2a2218" strokeWidth={16} fill="none" />
    <g transform="translate(170 -350) rotate(28)">
      <path d="M -110 0 Q -100 -70 0 -76 Q 100 -70 110 0 Z" fill="#1f3a2a" />
      <ellipse cx={0} cy={0} rx={110} ry={20} fill={C.amberHot} opacity={0.2 + 0.8 * on} />
      <circle cx={0} cy={10} r={120} fill={C.tungsten} opacity={0.35 * on} style={{filter: 'blur(30px)'}} />
    </g>
  </g>
);

/** Copper coil (electromagnet) on a bobbin. */
export const Coil: React.FC<{x: number; y: number; s?: number; glow?: number; id: string}> = ({x, y, s = 1, glow = 0, id}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id={`${id}-cu`} x1="0" x2="1">
        <stop offset="0" stopColor={C.copperDark} />
        <stop offset="0.4" stopColor={C.copperHot} />
        <stop offset="1" stopColor={C.copperDark} />
      </linearGradient>
    </defs>
    <rect x={-80} y={-200} width={160} height={24} rx={6} fill="#1c1410" />
    <rect x={-80} y={-24} width={160} height={24} rx={6} fill="#1c1410" />
    <rect x={-64} y={-176} width={128} height={152} fill={`url(#${id}-cu)`} />
    {Array.from({length: 18}).map((_, i) => (
      <line key={i} x1={-64} x2={64} y1={-172 + i * 8.4} y2={-168 + i * 8.4} stroke={C.copperDark} strokeWidth={2.4} opacity={0.7} />
    ))}
    {glow > 0 && <rect x={-90} y={-210} width={180} height={220} fill={C.copperHot} opacity={glow * 0.35} style={{filter: 'blur(26px)'}} />}
  </g>
);

/** Glass battery jar (wet cell). */
export const BatteryJar: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-200} width={140} height={200} rx={14} fill="rgba(150,200,190,0.16)" stroke="rgba(220,250,240,0.45)" strokeWidth={4} />
    <rect x={-64} y={-120} width={128} height={116} rx={10} fill="rgba(120,170,150,0.25)" />
    <rect x={-40} y={-240} width={20} height={200} fill="#6a6a6a" />
    <rect x={20} y={-240} width={20} height={200} fill={C.copper} />
    <circle cx={-30} cy={-246} r={12} fill="#b38a4a" />
    <circle cx={30} cy={-246} r={12} fill="#b38a4a" />
  </g>
);

/**
 * Abstract experimental assembly: a stretched membrane on a ring, a reed armature and an
 * electromagnet, wired to two terminals. Not a recognisable telephone. `vib` 0..1 animates the membrane.
 */
export const Device: React.FC<{x: number; y: number; s?: number; vib: number; frame: number; glow?: number; id: string}> = ({x, y, s = 1, vib, frame, glow = 0, id}) => {
  const wob = Math.sin(frame * 2.1) * vib * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>{brass(`${id}-br`)}</defs>
      {/* base board */}
      <rect x={-320} y={0} width={640} height={60} rx={8} fill={C.wood} />
      <rect x={-320} y={0} width={640} height={10} fill={C.woodLit} opacity={0.7} />
      {/* upright frame */}
      <rect x={-260} y={-420} width={34} height={420} fill={`url(#${id}-br)`} />
      <rect x={-260} y={-440} width={300} height={30} fill={`url(#${id}-br)`} />
      {/* membrane ring seen edge-on (ellipse) */}
      <g transform="translate(-40 -300)">
        <ellipse cx={0} cy={0} rx={46} ry={150} fill="#2a1d12" stroke={`url(#${id}-br)`} strokeWidth={14} />
        <path d={`M 0 -140 Q ${wob} 0 0 140`} stroke="#e6d6b0" strokeWidth={10} fill="none" opacity={0.9} />
        {glow > 0 && <ellipse cx={0} cy={0} rx={80} ry={190} fill={C.goldHot} opacity={glow * 0.3} style={{filter: 'blur(30px)'}} />}
      </g>
      {/* reed armature from membrane to magnet */}
      <path d={`M ${-40 + wob * 0.6} -300 L 90 -300`} stroke="#9a9a9a" strokeWidth={8} />
      {/* electromagnet */}
      <Coil x={170} y={-220} s={0.8} glow={glow} id={`${id}-coil`} />
      {/* terminals */}
      <circle cx={200} cy={-10} r={18} fill={`url(#${id}-br)`} />
      <circle cx={270} cy={-10} r={18} fill={`url(#${id}-br)`} />
      <path d="M 140 -60 Q 160 -10 200 -10 M 200 -60 Q 250 -40 270 -10" stroke={C.copper} strokeWidth={6} fill="none" />
    </g>
  );
};

/** Tuning fork, standing. */
export const TuningFork: React.FC<{x: number; y: number; s?: number; vib: number; frame: number}> = ({x, y, s = 1, vib, frame}) => {
  const w = Math.sin(frame * 3) * vib * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#c9c2b4" strokeWidth={14} strokeLinecap="round" fill="none">
      <path d={`M ${-28 - w} -320 L -28 -120 Q -28 -80 0 -80 Q 28 -80 28 -120 L ${28 + w} -320`} />
      <path d="M 0 -80 L 0 0" />
    </g>
  );
};
