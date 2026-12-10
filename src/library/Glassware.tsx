import React from 'react';

type GlassProps = {x: number; y: number; s?: number; liquid?: string; level?: number; id: string; lit?: number};

/** Shared glass look: translucent body, bright rim line, specular streak, optional liquid. */
const Glass: React.FC<{path: string; liquidClip: string; id: string; liquid?: string; level?: number; lit?: number; h: number; streak: string}> = ({path, liquidClip, id, liquid, level = 0.4, lit = 1, h, streak}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-g`} x1="0" x2="1">
        <stop offset="0" stopColor="#dff3ff" stopOpacity={0.32 * lit} />
        <stop offset="0.3" stopColor="#a8c8d4" stopOpacity={0.06} />
        <stop offset="0.75" stopColor="#a8c8d4" stopOpacity={0.1} />
        <stop offset="1" stopColor="#e8f7ff" stopOpacity={0.38 * lit} />
      </linearGradient>
      <clipPath id={`${id}-c`}>
        <path d={liquidClip} />
      </clipPath>
    </defs>
    {liquid && (
      <g clipPath={`url(#${id}-c)`}>
        <rect x={-400} y={-h * level} width={800} height={h * level + 4} fill={liquid} opacity={0.75} />
        <rect x={-400} y={-h * level} width={800} height={3} fill="#fff" opacity={0.35} />
      </g>
    )}
    <path d={path} fill={`url(#${id}-g)`} stroke={`rgba(230,248,255,${0.45 * lit + 0.1})`} strokeWidth={2} />
    <path d={streak} fill="none" stroke="#fff" strokeOpacity={0.55 * lit} strokeWidth={3} strokeLinecap="round" />
  </g>
);

export const Flask: React.FC<GlassProps> = ({x, y, s = 1, liquid, level = 0.35, id, lit}) => {
  const p = 'M -14 -160 L -14 -95 L -62 -12 Q -70 0 -56 0 L 56 0 Q 70 0 62 -12 L 14 -95 L 14 -160 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glass path={p} liquidClip={p} id={id} liquid={liquid} level={level} lit={lit} h={160} streak="M -6 -150 L -6 -98 L -44 -24" />
      <rect x={-18} y={-168} width={36} height={10} rx={3} fill="#c9b79a" opacity={0.7} />
    </g>
  );
};

export const Bottle: React.FC<GlassProps & {label?: boolean; tint?: string}> = ({x, y, s = 1, liquid, level = 0.6, id, lit, label = true, tint = '#3b2a17'}) => {
  const p = 'M -12 -190 L -12 -160 Q -12 -140 -40 -128 Q -48 -122 -48 -110 L -48 -6 Q -48 0 -42 0 L 42 0 Q 48 0 48 -6 L 48 -110 Q 48 -122 40 -128 Q 12 -140 12 -160 L 12 -190 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={p} fill={tint} opacity={0.75} />
      <Glass path={p} liquidClip={p} id={id} liquid={liquid} level={level} lit={lit} h={190} streak="M -34 -112 L -34 -14" />
      <rect x={-14} y={-204} width={28} height={16} rx={3} fill="#2a1d12" />
      {label && <rect x={-36} y={-90} width={72} height={48} fill="#d9c9a3" opacity={0.85} />}
      {label && <rect x={-26} y={-76} width={52} height={4} fill="#6b5a3e" opacity={0.7} />}
      {label && <rect x={-26} y={-64} width={38} height={3} fill="#6b5a3e" opacity={0.6} />}
    </g>
  );
};

export const TestTube: React.FC<GlassProps> = ({x, y, s = 1, liquid, level = 0.45, id, lit}) => {
  const p = 'M -11 -170 L -11 -14 Q -11 0 0 0 Q 11 0 11 -14 L 11 -170 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glass path={p} liquidClip={p} id={id} liquid={liquid} level={level} lit={lit} h={170} streak="M -5 -160 L -5 -16" />
      <ellipse cx={0} cy={-176} rx={13} ry={9} fill="#e9e3d6" opacity={0.85} />
    </g>
  );
};

export const Beaker: React.FC<GlassProps> = ({x, y, s = 1, liquid, level = 0.5, id, lit}) => {
  const p = 'M -52 -130 L -46 -6 Q -46 0 -40 0 L 40 0 Q 46 0 46 -6 L 52 -130 L 60 -136 L -58 -136 Z';
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Glass path={p} liquidClip={p} id={id} liquid={liquid} level={level} lit={lit} h={130} streak="M -38 -118 L -34 -12" />
      {[30, 55, 80].map((v) => (
        <line key={v} x1={14} x2={34} y1={-v} y2={-v} stroke="#fff" strokeOpacity={0.4} strokeWidth={2} />
      ))}
    </g>
  );
};

/** Bunsen burner with an optional flickering blue flame. */
export const Bunsen: React.FC<{x: number; y: number; s?: number; flame?: number; frame?: number}> = ({x, y, s = 1, flame = 0, frame = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-6} rx={46} ry={10} fill="#1c1a17" />
    <path d="M -40 -6 L -36 -20 L 36 -20 L 40 -6 Z" fill="#3a3530" />
    <rect x={-10} y={-150} width={20} height={132} fill="#6d5a3d" />
    <rect x={-10} y={-150} width={6} height={132} fill="#a08661" opacity={0.6} />
    <rect x={-14} y={-60} width={28} height={16} rx={3} fill="#52452f" />
    <path d="M 12 -36 L 60 -30" stroke="#5a2f1f" strokeWidth={8} strokeLinecap="round" />
    {flame > 0 && (
      <g opacity={flame} style={{mixBlendMode: 'screen'}}>
        <path d={`M -9 -150 Q ${-14 + Math.sin(frame / 3) * 3} -205 0 ${-235 - Math.sin(frame / 2) * 8} Q ${14 + Math.cos(frame / 3) * 3} -205 9 -150 Z`} fill="#3c7dff" opacity={0.55} />
        <path d="M -5 -150 Q -7 -180 0 -195 Q 7 -180 5 -150 Z" fill="#a9d4ff" opacity={0.8} />
      </g>
    )}
  </g>
);

/** Wire test-tube rack with tubes. */
export const TubeRack: React.FC<{x: number; y: number; s?: number; id: string}> = ({x, y, s = 1, id}) => {
  const fills = ['#c9a14e', '#8fb7a4', '#d8c08a', '#b56a4a', '#9fb2c4'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {fills.map((c, i) => (
        <TestTube key={i} x={-88 + i * 44} y={-8} s={0.8} liquid={c} level={0.3 + (i % 3) * 0.12} id={`${id}-t${i}`} />
      ))}
      <rect x={-118} y={-72} width={236} height={10} rx={3} fill="#4a3b26" />
      <rect x={-118} y={-12} width={236} height={12} rx={3} fill="#3a2d1c" />
      <rect x={-118} y={-72} width={8} height={72} fill="#3a2d1c" />
      <rect x={110} y={-72} width={8} height={72} fill="#3a2d1c" />
    </g>
  );
};
