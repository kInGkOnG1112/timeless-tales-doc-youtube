import React from 'react';

/** 1920s brass & black-enamel monocular microscope, side view. Origin = centre of base on bench. */
export const Microscope: React.FC<{x: number; y: number; s?: number; lit?: number; knob?: number; id: string}> = ({x, y, s = 1, lit = 1, knob = 0, id}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id={`${id}-brass`} x1="0" x2="1">
        <stop offset="0" stopColor="#5a3d14" />
        <stop offset="0.35" stopColor={lit > 0.5 ? '#e7b964' : '#a07a3c'} />
        <stop offset="0.55" stopColor="#b88a3e" />
        <stop offset="1" stopColor="#3e2a0e" />
      </linearGradient>
      <linearGradient id={`${id}-black`} x1="0" x2="1">
        <stop offset="0" stopColor="#050505" />
        <stop offset="0.4" stopColor="#3a3a3c" stopOpacity={0.9 * lit + 0.1} />
        <stop offset="0.6" stopColor="#141415" />
        <stop offset="1" stopColor="#020202" />
      </linearGradient>
    </defs>
    {/* horseshoe base */}
    <path d="M -120 0 L -100 -34 L 110 -34 L 130 0 Z" fill={`url(#${id}-black)`} />
    <path d="M -96 -34 L -40 -60 L 40 -60 L 96 -34 Z" fill="#111" />
    {/* pillar */}
    <rect x={-22} y={-150} width={44} height={92} fill={`url(#${id}-black)`} />
    {/* stage */}
    <rect x={-95} y={-176} width={170} height={16} rx={3} fill={`url(#${id}-black)`} />
    <rect x={-60} y={-182} width={22} height={8} fill={`url(#${id}-brass)`} />
    <rect x={20} y={-182} width={22} height={8} fill={`url(#${id}-brass)`} />
    {/* mirror */}
    <ellipse cx={0} cy={-110} rx={24} ry={8} fill="#c8d7df" opacity={0.7} transform="rotate(-20 0 -110)" />
    {/* curved arm */}
    <path d="M -10 -150 Q -110 -200 -86 -320 Q -76 -370 -30 -390 L -6 -360 Q -48 -340 -54 -300 Q -66 -220 22 -176 Z" fill={`url(#${id}-black)`} />
    {/* coarse & fine knobs */}
    <g transform={`translate(-68 -300) rotate(${knob * 360})`}>
      <circle r={30} fill={`url(#${id}-brass)`} />
      {Array.from({length: 12}).map((_, i) => (
        <rect key={i} x={-2} y={-30} width={4} height={8} fill="#3b2a10" transform={`rotate(${i * 30})`} />
      ))}
      <circle r={9} fill="#2a1d0a" />
    </g>
    <circle cx={-54} cy={-232} r={14} fill={`url(#${id}-brass)`} />
    {/* body tube (tilted slightly) */}
    <g transform="rotate(14 -10 -330)">
      <rect x={-34} y={-520} width={58} height={200} rx={4} fill={`url(#${id}-brass)`} />
      <rect x={-38} y={-420} width={66} height={14} fill="#2a1d0a" />
      <rect x={-24} y={-600} width={38} height={86} rx={4} fill={`url(#${id}-black)`} />
      <rect x={-30} y={-610} width={50} height={14} rx={5} fill={`url(#${id}-brass)`} />
      {/* nosepiece + objectives */}
      <rect x={-40} y={-322} width={70} height={18} rx={6} fill={`url(#${id}-brass)`} />
      <rect x={-24} y={-306} width={22} height={58} rx={4} fill={`url(#${id}-brass)`} />
      <rect x={6} y={-306} width={16} height={42} rx={4} fill="#8b6a32" transform="rotate(12 14 -306)" />
      {/* highlight */}
      <rect x={-22} y={-512} width={7} height={186} fill="#fff4cf" opacity={0.35 * lit} />
    </g>
  </g>
);
