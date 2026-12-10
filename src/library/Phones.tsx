import React from 'react';
import {C, FONT} from '../engine/theme';

/**
 * Generic, unbranded silhouettes of telephone eras for the closing timeline. Line-art in gold.
 * Each is drawn centred on (0,0) roughly within a 400x500 box.
 */
const stroke = {stroke: C.goldHot, strokeWidth: 8, fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};

export const Candlestick: React.FC = () => (
  <g {...stroke}>
    {/* weighted base */}
    <path d="M -110 230 L 110 230 Q 112 190 70 182 L -70 182 Q -112 190 -110 230 Z" />
    {/* stem */}
    <path d="M -18 182 L -18 -150 L 18 -150 L 18 182" />
    {/* mouthpiece horn at the top, facing the speaker */}
    <path d="M 18 -140 L 48 -148" />
    <path d="M 48 -175 L 120 -205 Q 134 -148 120 -92 L 48 -122 Z" />
    {/* switch hook + hanging earpiece */}
    <path d="M -18 -70 L -64 -96 L -72 -86" />
    <path d="M -92 -86 L -52 -86 L -58 60 Q -72 84 -86 60 Z" />
    <path d="M -100 60 Q -72 96 -44 60" />
    {/* cord */}
    <path d="M -72 84 Q -90 160 -40 200" />
  </g>
);

export const Rotary: React.FC = () => (
  <g {...stroke}>
    <path d="M -190 200 L 190 200 L 150 20 L -150 20 Z" />
    <circle cx={0} cy={110} r={70} />
    {Array.from({length: 10}).map((_, i) => {
      const a = (i / 10) * Math.PI * 1.6 + 0.9;
      return <circle key={i} cx={Math.cos(a) * 48} cy={110 + Math.sin(a) * 48} r={9} strokeWidth={5} />;
    })}
    <path d="M -200 -40 Q -210 -120 -140 -110 L 140 -110 Q 210 -120 200 -40 L 150 -40 Q 130 -80 0 -80 Q -130 -80 -150 -40 Z" />
  </g>
);

export const Brick: React.FC = () => (
  <g {...stroke}>
    <rect x={-70} y={-170} width={140} height={380} rx={20} />
    <path d="M 30 -170 L 30 -290" />
    <rect x={-48} y={-130} width={96} height={60} rx={6} />
    {Array.from({length: 12}).map((_, i) => (
      <rect key={i} x={-48 + (i % 3) * 36} y={-30 + Math.floor(i / 3) * 44} width={24} height={26} rx={4} strokeWidth={5} />
    ))}
  </g>
);

/** Modern smartphone with lit screen. `screen` 0..1 brightness; children render inside the screen. */
export const Smartphone: React.FC<{x: number; y: number; s?: number; screen: number; children?: React.ReactNode}> = ({x, y, s = 1, screen, children}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id="sp-scr" x1="0" y1="0" x2="0.4" y2="1">
        <stop offset="0" stopColor="#2b3a52" />
        <stop offset="0.6" stopColor="#141c2a" />
        <stop offset="1" stopColor="#0a0e16" />
      </linearGradient>
      <clipPath id="sp-clip">
        <rect x={-180} y={-370} width={360} height={740} rx={40} />
      </clipPath>
    </defs>
    <rect x={-210} y={-400} width={420} height={800} rx={64} fill={C.gold} opacity={0.18 * screen} style={{filter: 'blur(60px)'}} />
    <rect x={-200} y={-390} width={400} height={780} rx={60} fill="#0b0b0d" stroke="#3a3a40" strokeWidth={4} />
    <rect x={-180} y={-370} width={360} height={740} rx={40} fill="url(#sp-scr)" opacity={0.15 + 0.85 * screen} />
    <g clipPath="url(#sp-clip)" opacity={screen}>
      {children}
    </g>
    <rect x={-50} y={-352} width={100} height={22} rx={11} fill="#050505" />
  </g>
);

/** Era label under a timeline item. */
export const EraLabel: React.FC<{text: string; y?: number; opacity?: number}> = ({text, y = 300, opacity = 1}) => (
  <text y={y} textAnchor="middle" fontFamily={FONT.headline} fontWeight={500} fontSize={44} letterSpacing="0.2em" fill={C.goldHot} opacity={opacity}>
    {text}
  </text>
);
