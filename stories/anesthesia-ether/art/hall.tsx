import React from 'react';
import {random} from 'remotion';
import {noise1} from '../../../src/engine/fx';
import {P} from './look';

/**
 * 1840s lecture / demonstration hall (ARTISTIC RECREATION): a raised stage with heavy curtains and gas
 * footlights, seen over the heads of a curious audience. Public lectures of the period showed the effects of
 * inhaled gases to paying audiences; nothing on stage names the substance.
 */
export const HallStage: React.FC<{id: string; t: number; light?: number}> = ({id, t, light = 1}) => (
  <g>
    <defs>
      <radialGradient id={`${id}-back`} cx="0.5" cy="0.55" r="0.6">
        <stop offset="0" stopColor="#4a3524" stopOpacity={light} />
        <stop offset="1" stopColor="#0c0907" />
      </radialGradient>
      <linearGradient id={`${id}-curtain`} x1="0" x2="1">
        <stop offset="0" stopColor="#2a0f0c" />
        <stop offset="0.5" stopColor="#5a1f18" />
        <stop offset="1" stopColor="#2a0f0c" />
      </linearGradient>
    </defs>
    <rect x={-300} y={-300} width={1680} height={2520} fill="#0a0807" />
    {/* back wall of the stage */}
    <rect x={60} y={420} width={960} height={820} fill={`url(#${id}-back)`} />
    {/* curtains: draped sides + valance */}
    {[0, 1].map((side) => (
      <g key={side} transform={side ? 'translate(1080 0) scale(-1 1)' : undefined}>
        <path d={`M -40 300 L 220 300 Q ${190 + noise1(t * 0.02, side) * 6} 700 150 1000 Q 110 1150 160 1260 L -40 1260 Z`} fill={`url(#${id}-curtain)`} />
        {[40, 90, 140].map((fx, i) => (
          <path key={i} d={`M ${fx} 300 Q ${fx - 10} 800 ${fx - 30} 1260`} stroke="#1a0807" strokeWidth={6} fill="none" opacity={0.6} />
        ))}
      </g>
    ))}
    <path d="M -40 280 Q 540 400 1120 280 L 1120 360 Q 540 470 -40 360 Z" fill="#4a1a14" />
    <path d="M -40 280 Q 540 400 1120 280" stroke={P.gold} strokeWidth={4} fill="none" opacity={0.6} />
    {Array.from({length: 11}, (_, i) => (
      <path key={i} d={`M ${-40 + i * 116} ${352 + Math.sin((i / 10) * Math.PI) * 106} l 16 34 l 16 -34`} fill={P.gold} opacity={0.5} />
    ))}
    {/* stage floor + front edge */}
    <path d="M 0 1240 L 1080 1240 L 1180 1330 L -100 1330 Z" fill="#2a1c12" />
    <rect x={-100} y={1330} width={1280} height={60} fill="#160f0a" />
    {/* lecturer's table */}
    <rect x={640} y={1080} width={300} height={22} fill="#3a2414" />
    <rect x={660} y={1102} width={16} height={140} fill="#24160c" />
    <rect x={904} y={1102} width={16} height={140} fill="#24160c" />
    {/* gas footlights */}
    {Array.from({length: 7}, (_, i) => {
      const fx = 90 + i * 150;
      const fl = 0.85 + 0.15 * noise1(t * 0.4, i);
      return (
        <g key={i}>
          <circle cx={fx} cy={1320} r={70 * fl} fill={P.candle} opacity={0.25 * light} style={{filter: 'blur(18px)'}} />
          <path d={`M ${fx - 7} 1324 Q ${fx} ${1300 - 10 * fl} ${fx + 7} 1324 Z`} fill="#bfe0ff" opacity={0.9 * light} />
          <rect x={fx - 16} y={1324} width={32} height={10} fill="#6b4a20" />
        </g>
      );
    })}
    <path d="M 0 1240 L 1080 1240" stroke={P.candle} strokeWidth={3} opacity={0.4 * light} />
  </g>
);

/** Rows of audience heads seen from behind (foreground). `lean` makes them crane toward the stage. */
export const Audience: React.FC<{id: string; t: number; y?: number; rows?: number; lean?: number; rim?: string}> = ({id, t, y = 1420, rows = 3, lean = 0, rim = P.candle}) => (
  <g>
    {Array.from({length: rows}, (_, k) => {
      const r = 46 + k * 18;
      const n = 7 - k;
      const yy = y + k * 150;
      return (
        <g key={k}>
          {Array.from({length: n}, (_, i) => {
            const x = -40 + ((i + 0.5 + (random(`${id}-ax-${k}-${i}`) - 0.5) * 0.4) / n) * 1160 + (k % 2) * 60;
            const crane = lean * (10 + random(`${id}-al-${k}-${i}`) * 16);
            const bob = noise1(t * 0.03 + i * 2, k + 4) * 2;
            const hat = random(`${id}-ah-${k}-${i}`) > 0.7;
            return (
              <g key={i} transform={`translate(${x} ${yy - crane + bob})`}>
                <path d={`M ${-r * 2.2} ${r * 3.4} Q ${-r * 2.1} ${r * 1.2} ${-r * 0.7} ${r * 0.9} L ${r * 0.7} ${r * 0.9} Q ${r * 2.1} ${r * 1.2} ${r * 2.2} ${r * 3.4} Z`} fill="#060505" />
                <ellipse cx={0} cy={0} rx={r * 0.8} ry={r} fill="#080606" />
                {hat ? (
                  <g fill="#060505">
                    <rect x={-r * 0.66} y={-r * 2.1} width={r * 1.32} height={r * 1.5} rx={4} />
                    <ellipse cx={0} cy={-r * 0.6} rx={r * 1.2} ry={r * 0.22} />
                  </g>
                ) : null}
                <path d={hat ? `M ${-r * 0.66} ${-r * 2.1} L ${r * 0.66} ${-r * 2.1}` : `M ${-r * 0.7} ${-r * 0.5} Q 0 ${-r * 1.22} ${r * 0.7} ${-r * 0.5}`} stroke={rim} strokeWidth={4} fill="none" opacity={0.7} />
                <path d={`M ${-r * 2.0} ${r * 1.7} Q ${-r * 1.3} ${r * 1.0} ${-r * 0.6} ${r * 0.92} M ${r * 2.0} ${r * 1.7} Q ${r * 1.3} ${r * 1.0} ${r * 0.6} ${r * 0.92}`} stroke={rim} strokeWidth={3} fill="none" opacity={0.45} />
              </g>
            );
          })}
        </g>
      );
    })}
  </g>
);

/**
 * A volunteer seated in a plain wooden chair on the stage, side view facing left. slump 0..1: the head
 * drops, the shoulders sink and an arm slides off the armrest (asleep, not hurt). Rim-lit silhouette.
 */
export const SeatedVolunteer: React.FC<{x: number; y: number; s?: number; slump: number; rim?: string; t: number}> = ({x, y, s = 1, slump, rim = P.candle, t}) => {
  const breathe = Math.sin(t * 0.09) * 2 * slump;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* chair */}
      <g fill="#1a120b">
        <rect x={60} y={-560} width={22} height={560} rx={6} />
        <rect x={-120} y={-290} width={22} height={290} rx={6} />
        <rect x={-130} y={-300} width={220} height={26} rx={6} />
        <rect x={-120} y={-420} width={200} height={16} rx={6} />
      </g>
      <path d="M 60 -560 L 82 -560 M -130 -300 L 90 -300" stroke={rim} strokeWidth={3} opacity={0.5} />
      {/* legs: thigh forward on the seat, shin down */}
      <path d="M 40 -330 L -150 -320 L -160 -280 L 30 -280 Z" fill="#0b0908" />
      <path d="M -160 -320 L -170 -10 L -126 -10 L -112 -300 Z" fill="#0b0908" />
      <path d="M -176 -12 L -100 -12 Q -96 6 -110 8 L -190 8 Z" fill="#050404" />
      {/* torso, sinking back into the chair */}
      <g transform={`translate(40 -320) rotate(${-4 + slump * 14})`}>
        <path d={`M -60 0 Q -70 -140 -40 ${-250 + slump * 18} L 50 ${-250 + slump * 18 - breathe} Q 70 -140 60 0 Z`} fill="#100d0b" />
        <path d={`M -40 ${-250 + slump * 18} L 50 ${-250 + slump * 18 - breathe}`} stroke={rim} strokeWidth={4} opacity={0.6} />
        <path d="M 60 0 Q 70 -140 50 -250" stroke={rim} strokeWidth={4} fill="none" opacity={0.6} />
        {/* arm: on the armrest, sliding down */}
        <path d={`M -10 -220 Q ${-60 + slump * 20} -120 ${-140 + slump * 70} ${-110 + slump * 120}`} stroke="#0d0a08" strokeWidth={42} strokeLinecap="round" fill="none" />
        {/* head drops forward */}
        <g transform={`translate(6 ${-262 + slump * 18}) rotate(${-slump * 42})`}>
          <rect x={-18} y={-40} width={36} height={44} fill="#100d0b" />
          <ellipse cx={-10} cy={-88} rx={46} ry={54} fill="#120e0b" />
          <path d="M 30 -110 Q 0 -150 -46 -116" stroke={rim} strokeWidth={5} fill="none" opacity={0.75} />
        </g>
      </g>
    </g>
  );
};
