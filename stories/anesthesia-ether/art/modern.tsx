import React from 'react';
import {noise1} from '../../../src/engine/fx';
import {P} from './look';

/**
 * Modern operating theatre (ARTISTIC RECREATION): ceiling surgical lights, a patient-monitor with a calm
 * heartbeat trace, an anaesthesia workstation, and clinicians in scrubs, caps and masks around a draped
 * patient who is breathing through a mask. Clean, calm, cold-blue light. Nothing graphic.
 */
export const ModernRoom: React.FC<{id: string; t: number; light?: number}> = ({id, t, light = 1}) => (
  <g>
    <defs>
      <radialGradient id={`${id}-wall`} cx="0.5" cy="0.35" r="0.85">
        <stop offset="0" stopColor="#2c4a5a" />
        <stop offset="0.6" stopColor="#10202a" />
        <stop offset="1" stopColor="#060b10" />
      </radialGradient>
      <radialGradient id={`${id}-lamp`}>
        <stop offset="0" stopColor="#ffffff" stopOpacity={light} />
        <stop offset="0.5" stopColor="#dff2ff" stopOpacity={0.5 * light} />
        <stop offset="1" stopColor="#dff2ff" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id}-wall)`} />
    {/* wall panels */}
    {Array.from({length: 7}, (_, i) => (
      <rect key={i} x={-200 + i * 220} y={300} width={200} height={900} fill="#16303c" opacity={0.5} stroke="#2c5060" strokeWidth={2} />
    ))}
    <rect x={-300} y={1200} width={1680} height={1000} fill="#0d1a22" />
    <ellipse cx={540} cy={1330} rx={700} ry={140} fill="#9fd0ea" opacity={0.08 * light} style={{filter: 'blur(30px)'}} />
    {/* ceiling surgical lights on arms */}
    {[
      [360, 330, 1],
      [760, 280, 0.85],
    ].map(([lx, ly, k], i) => (
      <g key={i}>
        <path d={`M ${lx} -100 L ${lx} ${ly - 120} L ${lx + (i ? -60 : 60)} ${ly - 60}`} stroke="#4a6070" strokeWidth={16} fill="none" />
        <ellipse cx={lx} cy={ly} rx={150 * k} ry={56 * k} fill="#c9d6df" />
        <ellipse cx={lx} cy={ly + 10} rx={130 * k} ry={40 * k} fill={`url(#${id}-lamp)`} />
        {Array.from({length: 6}, (_, j) => (
          <circle key={j} cx={lx + Math.cos((j * Math.PI) / 3) * 70 * k} cy={ly + 10 + Math.sin((j * Math.PI) / 3) * 22 * k} r={14 * k} fill="#ffffff" opacity={0.9 * light} />
        ))}
        <circle cx={lx} cy={ly + 10} r={260 * k} fill="#e8f6ff" opacity={0.12 * light} style={{filter: 'blur(40px)'}} />
      </g>
    ))}
  </g>
);

/** Patient monitor on a pole arm with a calm ECG trace, a pleth wave and steady numbers. */
export const Monitor: React.FC<{x: number; y: number; s?: number; t: number; bpm?: number}> = ({x, y, s = 1, t, bpm = 64}) => {
  const W = 360;
  const period = (30 * 60) / bpm; // frames per beat
  const ecg = (u: number) => {
    const ph = ((u % period) + period) % period / period;
    if (ph < 0.06) return Math.sin((ph / 0.06) * Math.PI) * 6;
    if (ph > 0.14 && ph < 0.17) return -8;
    if (ph >= 0.17 && ph < 0.2) return 60;
    if (ph >= 0.2 && ph < 0.23) return -18;
    if (ph > 0.38 && ph < 0.5) return Math.sin(((ph - 0.38) / 0.12) * Math.PI) * 14;
    return 0;
  };
  const pts = Array.from({length: 90}, (_, i) => {
    const u = i / 89;
    return `${i ? 'L' : 'M'} ${(-W / 2 + 20 + u * (W - 140)).toFixed(1)} ${(-60 - ecg(t * 1 - (1 - u) * period * 2.2)).toFixed(1)}`;
  }).join(' ');
  const pleth = Array.from({length: 60}, (_, i) => {
    const u = i / 59;
    const v = Math.max(0, Math.sin(((t - (1 - u) * period * 2.2) / period) * Math.PI * 2));
    return `${i ? 'L' : 'M'} ${(-W / 2 + 20 + u * (W - 140)).toFixed(1)} ${(40 - v * 26).toFixed(1)}`;
  }).join(' ');
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-W / 2 - 14} y={-150} width={W + 28} height={260} rx={18} fill="#1a2228" />
      <rect x={-W / 2} y={-136} width={W} height={232} rx={8} fill="#020608" />
      <path d={pts} stroke="#5fe08a" strokeWidth={3.5} fill="none" style={{filter: 'drop-shadow(0 0 6px #5fe08a)'}} />
      <path d={pleth} stroke="#7fd0ff" strokeWidth={3} fill="none" opacity={0.85} />
      <text x={W / 2 - 18} y={-60} textAnchor="end" fontFamily="monospace" fontWeight={700} fontSize={44} fill="#5fe08a">
        {bpm}
      </text>
      <text x={W / 2 - 18} y={40} textAnchor="end" fontFamily="monospace" fontWeight={700} fontSize={34} fill="#7fd0ff">
        98
      </text>
      <rect x={-W / 2} y={-136} width={W} height={232} rx={8} fill="#7fd0ff" opacity={0.05} />
    </g>
  );
};

/** Anaesthesia workstation: a tower with gauges, a breathing bag that gently fills and empties. */
export const AnesthesiaCart: React.FC<{x: number; y: number; s?: number; t: number}> = ({x, y, s = 1, t}) => {
  const bag = 1 + Math.sin(t * 0.08) * 0.12;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-110} y={-620} width={220} height={620} rx={16} fill="#2a3a44" />
      <rect x={-96} y={-600} width={192} height={140} rx={8} fill="#0a1418" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${-60 + i * 60} -530)`}>
          <circle r={24} fill="#dfe8ee" />
          <line x1={0} y1={0} x2={14 * Math.cos(-1 + i)} y2={14 * Math.sin(-1 + i)} stroke="#222" strokeWidth={3} />
        </g>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-90} y={-420 + i * 90} width={180} height={70} rx={6} fill="#22323c" stroke="#3a5060" strokeWidth={2} />
      ))}
      <path d="M 110 -340 Q 170 -330 170 -270" stroke="#5a7080" strokeWidth={10} fill="none" />
      <ellipse cx={170} cy={-230} rx={30 * bag} ry={44 * bag} fill="#3a5a6a" />
    </g>
  );
};

/** The patient on a modern table under a blue drape, face mask on, calm. Head to the right. */
export const ModernPatient: React.FC<{x: number; y: number; s?: number; t: number; mask?: number}> = ({x, y, s = 1, t, mask = 1}) => {
  const chest = Math.sin(t * 0.08) * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-20} y={-300} width={40} height={300} fill="#3a4a54" />
      <rect x={-160} y={-20} width={320} height={20} rx={8} fill="#2a3640" />
      <rect x={-360} y={-330} width={720} height={36} rx={10} fill="#4a5c68" />
      {/* drape over the body */}
      <path d={`M -380 -330 Q -370 ${-400 - chest} -200 ${-406 - chest} L 230 ${-400 - chest} Q 270 -380 270 -330 Z`} fill="#3f7f9a" />
      <path d={`M -380 -330 Q -370 ${-400 - chest} -200 ${-406 - chest} L 230 ${-400 - chest}`} stroke="#bfe6f8" strokeWidth={3} fill="none" opacity={0.6} />
      {/* head, cap, mask */}
      <ellipse cx={300} cy={-372} rx={50} ry={42} fill="#b89478" />
      <path d="M 262 -400 Q 300 -430 344 -398 L 344 -380 Q 300 -400 262 -384 Z" fill="#6fb0c8" />
      <g opacity={mask}>
        <path d="M 320 -372 Q 352 -380 358 -356 Q 350 -336 322 -344 Z" fill="#dff2fa" opacity={0.85} />
        <path d="M 356 -358 Q 420 -360 470 -420" stroke="#9fb8c4" strokeWidth={8} fill="none" />
      </g>
      <rect x={-400} y={-300} width={800} height={4} fill={P.blueHot} opacity={0.2} />
    </g>
  );
};

/** Clinician in scrubs, cap and mask: simple anonymous silhouette with a cool rim (facing +x). */
export const Clinician: React.FC<{x: number; y: number; s?: number; t: number; lean?: number; reach?: number; rim?: string; flip?: boolean; seed?: number}> = ({x, y, s = 1, t, lean = 0, reach = 0, rim = P.blueHot, flip, seed = 0}) => {
  const sway = noise1(t * 0.02, seed) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -50 0 L -40 -420 L 40 -420 L 54 0 Z" fill="#1c3a46" />
      <g transform={`translate(0 -420) rotate(${lean * 16 + sway})`}>
        <path d="M -70 0 Q -80 -200 -50 -300 L 60 -300 Q 86 -200 70 0 Z" fill="#24505e" />
        <path d={`M 40 -280 Q ${90 + reach * 60} ${-200 + reach * 20} ${110 + reach * 120} ${-130 + reach * 30}`} stroke="#24505e" strokeWidth={44} strokeLinecap="round" fill="none" />
        <circle cx={112 + reach * 120} cy={-126 + reach * 30} r={18} fill="#cfe6ef" />
        <g transform="translate(6 -330)">
          <ellipse cx={0} cy={-30} rx={46} ry={54} fill="#9a7a62" />
          <path d="M -48 -40 Q -40 -100 10 -96 Q 52 -92 50 -44 Q 10 -64 -48 -40 Z" fill="#4f9ab4" />
          <path d="M 10 -26 Q 50 -30 52 -6 Q 40 16 6 10 Z" fill="#cfe6ef" />
        </g>
        <path d="M -70 0 Q -80 -200 -50 -300 M 60 -300 Q 86 -200 70 0" stroke={rim} strokeWidth={4} fill="none" opacity={0.55} />
        <path d="M -42 -370 Q -40 -430 10 -426 Q 52 -422 50 -374" stroke={rim} strokeWidth={4} fill="none" opacity={0.65} />
      </g>
    </g>
  );
};
