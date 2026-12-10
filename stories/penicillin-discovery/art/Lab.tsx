import React from 'react';
import {random} from 'remotion';
import {C} from '../../../src/engine/theme';
import {Beaker, Bottle, Bunsen, Flask, TubeRack} from '../../../src/library/Glassware';
import {DishStack} from './PetriDish';
import {Microscope} from '../../../src/library/Microscope';

/**
 * Vintage 1920s laboratory, drawn wide (x: -400..1500) so cameras can pan.
 * Split into depth layers so scenes can parallax them independently.
 */
export const BENCH_Y = 1180; // front edge of bench top
export const FLOOR_Y = 1260;

export const LabWall: React.FC<{lamp?: number; win?: number}> = ({lamp = 1, win = 1}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: 'visible'}}>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0b0d0e" />
        <stop offset="0.5" stopColor="#1b1d1b" />
        <stop offset="1" stopColor="#141210" />
      </linearGradient>
      <radialGradient id="wallLamp" cx="0.55" cy="0.42" r="0.5">
        <stop offset="0" stopColor="#5a4632" stopOpacity={0.9 * lamp} />
        <stop offset="1" stopColor="#1b1d1b" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="winGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#c9dde6" stopOpacity={0.9 * win} />
        <stop offset="1" stopColor="#4d6a78" stopOpacity={0.7 * win} />
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1a120c" />
        <stop offset="1" stopColor="#070504" />
      </linearGradient>
    </defs>
    <rect x={-600} y={-200} width={2400} height={FLOOR_Y + 200} fill="url(#wall)" />
    <rect x={-600} y={-200} width={2400} height={FLOOR_Y + 200} fill="url(#wallLamp)" />
    {/* wainscot panelling */}
    <rect x={-600} y={820} width={2400} height={FLOOR_Y - 820} fill="#1e140d" />
    {Array.from({length: 14}).map((_, i) => (
      <rect key={i} x={-560 + i * 170} y={850} width={140} height={300} fill="none" stroke="#2c1e14" strokeWidth={4} />
    ))}
    <rect x={-600} y={812} width={2400} height={14} fill="#3a2718" />
    {/* tall window, left */}
    <g transform="translate(-330 140)">
      <rect x={-16} y={-16} width={352} height={712} fill="#2a2119" />
      <rect x={0} y={0} width={320} height={680} fill="url(#winGlass)" />
      {[1, 2].map((i) => (
        <rect key={i} x={i * 106 - 4} y={0} width={8} height={680} fill="#2a2119" />
      ))}
      {[1, 2, 3].map((i) => (
        <rect key={i} x={0} y={i * 170 - 4} width={320} height={8} fill="#2a2119" />
      ))}
      <rect x={-30} y={690} width={380} height={22} fill="#3a2a1c" />
    </g>
    {/* framed chart */}
    <g transform="translate(560 250)">
      <rect x={-8} y={-8} width={236} height={296} fill="#24180f" />
      <rect x={0} y={0} width={220} height={280} fill="#8a7b5e" opacity={0.55 * lamp + 0.15} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={50 + i * 60} cy={80} r={24} fill="#3a2f22" opacity={0.7} />
      ))}
      {Array.from({length: 6}).map((_, i) => (
        <rect key={i} x={24} y={140 + i * 20} width={140 + (i % 3) * 20} height={4} fill="#3a2f22" opacity={0.5} />
      ))}
    </g>
    {/* floor boards */}
    <rect x={-600} y={FLOOR_Y} width={2400} height={900} fill="url(#floor)" />
    {Array.from({length: 18}).map((_, i) => (
      <line key={i} x1={540 + (i - 9) * 70} y1={FLOOR_Y} x2={540 + (i - 9) * 260} y2={1920} stroke="#000" strokeOpacity={0.5} strokeWidth={3} />
    ))}
  </svg>
);

/** Shelves with glassware silhouettes on the back wall. */
export const LabShelves: React.FC<{lamp?: number}> = ({lamp = 1}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: 'visible'}}>
    {[430, 640].map((sy, row) => (
      <g key={row}>
        <rect x={830} y={sy} width={700} height={16} fill="#3a2718" />
        <rect x={830} y={sy + 16} width={700} height={8} fill="#000" opacity={0.5} />
        {Array.from({length: 8}).map((_, i) => {
          const x = 870 + i * 82;
          const k = random(`shelf${row}${i}`);
          const tint = ['#3b2a17', '#1d3326', '#2b2f3a', '#40301a'][Math.floor(k * 4)];
          return k > 0.55 ? (
            <Bottle key={i} x={x} y={sy} s={0.55 + k * 0.2} id={`sb${row}${i}`} tint={tint} lit={0.4 * lamp} label={k > 0.7} />
          ) : (
            <Flask key={i} x={x} y={sy} s={0.6 + k * 0.3} id={`sf${row}${i}`} liquid={k > 0.3 ? '#7a5a2a' : undefined} lit={0.4 * lamp} />
          );
        })}
      </g>
    ))}
    {/* left shelf near window */}
    <rect x={-60} y={560} width={280} height={14} fill="#3a2718" />
    <Bottle x={0} y={560} s={0.6} id="lsb1" tint="#24301f" lit={0.5} />
    <Beaker x={110} y={560} s={0.6} id="lsb2" lit={0.5} />
    <Flask x={190} y={560} s={0.55} id="lsb3" lit={0.5} />
  </svg>
);

/** Workbench with props. `focusDish` hides the stack when a hero dish is drawn separately. */
export const LabBench: React.FC<{lamp?: number; frame?: number; microscope?: boolean; stack?: boolean; flame?: number}> = ({lamp = 1, frame = 0, microscope = true, stack = true, flame = 0}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: 'visible'}}>
    <defs>
      <linearGradient id="benchTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a190d" />
        <stop offset="1" stopColor={C.woodLit} />
      </linearGradient>
      <radialGradient id="benchPool" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffcf8a" stopOpacity={0.55 * lamp} />
        <stop offset="1" stopColor="#ffcf8a" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="benchFront" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2a180c" />
        <stop offset="1" stopColor="#0c0705" />
      </linearGradient>
    </defs>
    {/* bench top (slight perspective) */}
    <path d={`M -500 ${BENCH_Y - 120} L 1600 ${BENCH_Y - 120} L 1640 ${BENCH_Y} L -540 ${BENCH_Y} Z`} fill="url(#benchTop)" />
    {Array.from({length: 9}).map((_, i) => (
      <path key={i} d={`M -520 ${BENCH_Y - 110 + i * 13} Q 540 ${BENCH_Y - 104 + i * 13 + (i % 2) * 6} 1620 ${BENCH_Y - 110 + i * 13}`} stroke="#1a0f07" strokeOpacity={0.35} strokeWidth={2} fill="none" />
    ))}
    <ellipse cx={540} cy={BENCH_Y - 60} rx={520} ry={90} fill="url(#benchPool)" style={{mixBlendMode: 'screen'}} />
    <rect x={-540} y={BENCH_Y} width={2180} height={18} fill="#4a2c17" />
    <rect x={-540} y={BENCH_Y + 18} width={2180} height={300} fill="url(#benchFront)" />
    {[-300, 140, 580, 1020].map((x) => (
      <g key={x}>
        <rect x={x} y={BENCH_Y + 50} width={360} height={110} fill="none" stroke="#3a2414" strokeWidth={4} />
        <rect x={x + 160} y={BENCH_Y + 98} width={40} height={10} rx={4} fill="#8a6a3a" opacity={0.6} />
      </g>
    ))}
    {/* props */}
    <Bunsen x={-140} y={BENCH_Y - 70} s={0.95} flame={flame} frame={frame} />
    <TubeRack x={100} y={BENCH_Y - 64} s={0.95} id="rack" />
    {stack && (
      <g transform={`translate(390 ${BENCH_Y - 54})`}>
        <DishStack r={78} count={4} id="stack" />
      </g>
    )}
    {microscope && <Microscope x={700} y={BENCH_Y - 66} s={0.82} lit={lamp} id="mscope" />}
    <Flask x={930} y={BENCH_Y - 70} s={1.1} liquid="#b98c3c" level={0.32} id="bf1" lit={lamp} />
    <Beaker x={1060} y={BENCH_Y - 60} s={0.9} liquid="#6d8c7a" level={0.4} id="bb1" lit={lamp} />
    <Bottle x={1180} y={BENCH_Y - 80} s={0.9} id="bbt" tint="#2c1d10" lit={lamp} />
  </svg>
);

/** Hanging enamel pendant lamp with warm bulb. Draw cone separately with LightBeam. */
export const PendantLamp: React.FC<{x: number; y: number; on?: number; s?: number}> = ({x, y, on = 1, s = 1}) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', overflow: 'visible'}}>
    <defs>
      <radialGradient id="bulb">
        <stop offset="0" stopColor="#fff6dc" stopOpacity={on} />
        <stop offset="0.4" stopColor="#ffcf8a" stopOpacity={0.8 * on} />
        <stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
      </radialGradient>
    </defs>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <line x1={0} y1={-800} x2={0} y2={-60} stroke="#111" strokeWidth={4} />
      <path d="M -18 -60 L 18 -60 L 24 -30 L -24 -30 Z" fill="#1a1a1a" />
      <path d="M -24 -30 Q -110 10 -140 70 L 140 70 Q 110 10 24 -30 Z" fill="#1f2a24" />
      <path d="M -140 70 L 140 70" stroke="#d8d2bf" strokeWidth={4} opacity={0.5} />
      <ellipse cx={0} cy={72} rx={140} ry={16} fill="#fff1d0" opacity={0.85 * on} />
      <circle cx={0} cy={70} r={170} fill="url(#bulb)" style={{mixBlendMode: 'screen'}} />
    </g>
  </svg>
);
