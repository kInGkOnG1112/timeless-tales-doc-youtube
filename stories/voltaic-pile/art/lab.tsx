import React from 'react';
import {random} from 'remotion';
import {noise1} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {Beaker, Bottle, Flask} from '../../../src/library/Glassware';
import {Candle} from '../../../src/library/Props';
import {P} from './look';

/**
 * A late-18th-century laboratory, 1080x1920 SVG space. Nothing in it names or shows what is being studied:
 * no wires, no metal discs, no sparks. The table top sits at y = TABLE_Y.
 */
export const TABLE_Y = 1380;

/** Stone wall, an arched night window, shelves of glassware, the wooden table. light 0..1 = candle strength. */
export const LabRoom: React.FC<{id: string; t: number; light?: number; moon?: number; candles?: boolean; table?: boolean}> = ({id, t, light = 1, moon = 1, candles = true, table = true}) => {
  const rows = 22;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-warm`} cx="0.62" cy="0.62" r="0.6">
          <stop offset="0" stopColor={P.candle} stopOpacity={0.32 * light} />
          <stop offset="0.6" stopColor={P.candle} stopOpacity={0.06 * light} />
          <stop offset="1" stopColor={P.candle} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}-win`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0f2036" />
          <stop offset="1" stopColor="#1d3552" />
        </linearGradient>
      </defs>
      {/* stone wall */}
      <rect x={-700} y={-400} width={2480} height={2800} fill={P.stone} />
      {Array.from({length: rows}, (_, r) => {
        const y = -300 + r * 90;
        const off = (r % 2) * 70;
        return (
          <g key={r}>
            <line x1={-700} y1={y} x2={1780} y2={y} stroke="#100f0d" strokeWidth={5} opacity={0.7} />
            {Array.from({length: 18}, (_, c) => {
              const x = -700 + off + c * 145 + random(`${id}-s${r}-${c}`) * 20;
              const k = random(`${id}-k${r}-${c}`);
              return (
                <g key={c}>
                  <line x1={x} y1={y} x2={x} y2={y + 90} stroke="#100f0d" strokeWidth={5} opacity={0.6} />
                  <rect x={x + 4} y={y + 4} width={137} height={82} fill={k > 0.5 ? P.stoneLit : '#1b1a17'} opacity={0.18 + 0.2 * k} />
                </g>
              );
            })}
          </g>
        );
      })}
      {/* arched window with moonlight */}
      <g opacity={0.35 + 0.65 * moon}>
        <path d="M 110 860 L 110 430 Q 110 250 270 250 Q 430 250 430 430 L 430 860 Z" fill="#0b0a09" />
        <path d="M 130 840 L 130 435 Q 130 270 270 270 Q 410 270 410 435 L 410 840 Z" fill={`url(#${id}-win)`} />
        <circle cx={330} cy={400} r={36} fill="#dce9f5" opacity={0.75} />
        <circle cx={330} cy={400} r={90} fill="#9fc0e0" opacity={0.14} style={{filter: 'blur(20px)'}} />
        <path d="M 270 270 L 270 840 M 130 560 L 410 560" stroke="#0b0a09" strokeWidth={12} />
        <path d="M 130 840 L 410 840 L 470 880 L 70 880 Z" fill="#2c2924" />
        <path d="M 160 880 L 380 880 L 620 1380 L -100 1380 Z" fill="#8fb4d8" opacity={0.05 * moon} />
      </g>
      {/* shelves of glassware */}
      {[470, 700].map((sy, i) => (
        <g key={sy}>
          <rect x={560} y={sy} width={500} height={16} fill={P.woodLit} />
          <rect x={560} y={sy + 16} width={500} height={10} fill="#120c07" opacity={0.8} />
        </g>
      ))}
      <Flask x={620} y={470} s={0.7} id={`${id}-f1`} liquid="rgba(150,180,150,0.5)" level={0.3} lit={0.5} />
      <Bottle x={720} y={470} s={0.75} id={`${id}-b1`} lit={0.5} />
      <Beaker x={830} y={470} s={0.65} id={`${id}-k1`} liquid="rgba(200,180,140,0.4)" lit={0.5} />
      <Bottle x={950} y={470} s={0.6} id={`${id}-b2`} lit={0.5} tint="#1d2a20" />
      <Beaker x={640} y={700} s={0.6} id={`${id}-k2`} lit={0.4} />
      <Flask x={760} y={700} s={0.8} id={`${id}-f2`} liquid="rgba(220,200,160,0.4)" level={0.45} lit={0.45} />
      <Bottle x={880} y={700} s={0.7} id={`${id}-b3`} lit={0.4} tint="#3a2412" />
      <Bottle x={990} y={700} s={0.55} id={`${id}-b4`} lit={0.4} />
      {/* candle warmth */}
      <rect x={-700} y={-400} width={2480} height={2800} fill={`url(#${id}-warm)`} />
      {table && <LabTable id={id} light={light} />}
      {candles && (
        <g>
          <Candle x={850} y={TABLE_Y} s={1} t={t} seed={1} />
          <Candle x={930} y={TABLE_Y} s={0.8} t={t} seed={2} />
        </g>
      )}
    </g>
  );
};

/** The wooden table (top at TABLE_Y), drawn separately so figures can stand behind it. */
export const LabTable: React.FC<{id: string; light?: number}> = ({id, light = 1}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-table`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={P.woodLit} />
        <stop offset="1" stopColor={P.wood} />
      </linearGradient>
    </defs>
    <rect x={-700} y={TABLE_Y} width={2480} height={30} fill={`url(#${id}-table)`} />
    <rect x={-700} y={TABLE_Y + 30} width={2480} height={160} fill="#1a110a" />
    {Array.from({length: 18}, (_, i) => (
      <rect key={i} x={-700 + i * 140} y={TABLE_Y + 30} width={4} height={160} fill="#0c0805" opacity={0.7} />
    ))}
    <rect x={-700} y={TABLE_Y + 30} width={2480} height={10} fill="#000" opacity={0.5} />
    <rect x={-700} y={TABLE_Y} width={2480} height={4} fill={P.candle} opacity={0.35 * light} />
    <rect x={-700} y={TABLE_Y + 190} width={2480} height={900} fill="#0d0a08" />
    <ellipse cx={540} cy={TABLE_Y + 260} rx={900} ry={60} fill={P.candle} opacity={0.05 * light} style={{filter: 'blur(30px)'}} />
  </g>
);

/**
 * Something under a cloth: a draped linen shape on a small stand. glow 0..1 = gold light leaking from under the hem.
 * lift 0..1 raises the hem a little (more light escapes). Drawn with its base centre at (x, y).
 */
export const CoveredObject: React.FC<{x: number; y: number; s?: number; t: number; glow?: number; lift?: number; rim?: string}> = ({x, y, s = 1, t, glow = 0, lift = 0, rim = P.candle}) => {
  const sway = noise1(t * 0.02, 7) * 4;
  const hem = -6 - lift * 26;
  const g = glow * (0.85 + 0.15 * noise1(t * 0.15, 3));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={230} ry={30} fill="#000" opacity={0.55} style={{filter: 'blur(10px)'}} />
      {g > 0 && (
        <g>
          <ellipse cx={0} cy={hem + 6} rx={260} ry={46} fill={P.goldHot} opacity={0.55 * g} style={{filter: 'blur(22px)'}} />
          <ellipse cx={0} cy={hem + 2} rx={180} ry={16} fill="#fff4d0" opacity={0.7 * g} style={{filter: 'blur(8px)'}} />
          <path d={`M -230 ${hem} L -420 ${hem + 220} L 420 ${hem + 220} L 230 ${hem} Z`} fill={P.goldHot} opacity={0.12 * g} style={{filter: 'blur(26px)'}} />
        </g>
      )}
      {/* cloth body: heavy linen pooling on the table, soft irregular folds */}
      <defs>
        <radialGradient id={`cl-${Math.round(x)}-${Math.round(y)}`} cx="0.38" cy="0.25" r="0.85">
          <stop offset="0" stopColor="#cfc3aa" />
          <stop offset="0.45" stopColor="#9d917b" />
          <stop offset="1" stopColor="#3c352b" />
        </radialGradient>
      </defs>
      <path
        d={`M -235 ${hem} Q -228 -60 -176 -200 Q -120 -318 ${sway - 10} -330 Q 110 -322 164 -214 Q 222 -90 228 ${hem}
            Q 190 ${hem + 8} 150 ${hem - 4} Q 96 ${hem + 10} 40 ${hem - 2} Q -30 ${hem + 12} -90 ${hem - 2} Q -160 ${hem + 10} -235 ${hem} Z`}
        fill={`url(#cl-${Math.round(x)}-${Math.round(y)})`}
      />
      <path d={`M -60 -300 Q -120 -150 -110 ${hem}`} stroke="#2e281f" strokeWidth={26} fill="none" opacity={0.22} strokeLinecap="round" style={{filter: 'blur(6px)'}} />
      <path d={`M 50 -310 Q 80 -160 60 ${hem}`} stroke="#2e281f" strokeWidth={34} fill="none" opacity={0.2} strokeLinecap="round" style={{filter: 'blur(8px)'}} />
      <path d={`M 130 -230 Q 170 -110 165 ${hem}`} stroke="#2e281f" strokeWidth={22} fill="none" opacity={0.25} strokeLinecap="round" style={{filter: 'blur(6px)'}} />
      <path d={`M -20 -320 Q 10 -170 -10 ${hem}`} stroke="#efe4cc" strokeWidth={16} fill="none" opacity={0.18} strokeLinecap="round" style={{filter: 'blur(6px)'}} />
      <path d={`M -176 -200 Q -120 -318 ${sway - 10} -330 Q 70 -328 120 -290`} stroke={rim} strokeWidth={4} fill="none" opacity={0.5} />
      {g > 0 && <path d={`M -235 ${hem} Q -100 ${hem + 10} 0 ${hem - 2} Q 100 ${hem + 10} 228 ${hem}`} stroke={P.goldHot} strokeWidth={5} fill="none" opacity={0.8 * g} />}
    </g>
  );
};

/**
 * An anonymous hand with an 18th-century cuff (lace ruffle). Origin at the wrist; the hand points along +x.
 * grip 0..1 curls the fingers.
 */
export const Hand: React.FC<{x: number; y: number; s?: number; rot?: number; grip?: number; flip?: boolean; rim?: string}> = ({x, y, s = 1, rot = 0, grip = 0, flip = false, rim = P.candle}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    {/* sleeve */}
    <path d="M -900 -120 L -60 -70 L -50 80 L -900 140 Z" fill="#14161a" />
    <path d="M -900 -120 L -60 -70" stroke={rim} strokeWidth={5} opacity={0.5} />
    {/* lace ruffle */}
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M -64 ${-72 + i * 32} q 26 8 44 -4 q -6 20 -46 ${30}`} fill="#d8cdb6" opacity={0.85} />
    ))}
    {/* palm + fingers */}
    <path d="M -30 -50 Q 40 -66 120 -50 Q 150 -40 150 -10 L 140 40 Q 80 66 0 56 Q -36 50 -36 10 Z" fill="#8a6650" />
    {[0, 1, 2, 3].map((i) => {
      const fy = -40 + i * 22;
      const len = 130 - Math.abs(i - 1.2) * 18;
      const c = grip * 40;
      return <path key={i} d={`M 120 ${fy} Q ${120 + len * 0.6} ${fy - 6 + c * 0.2} ${120 + len - c} ${fy + c * 0.6}`} stroke="#8a6650" strokeWidth={22} strokeLinecap="round" fill="none" />;
    })}
    <path d="M 40 -52 Q 90 -100 150 -96" stroke="#7c5a46" strokeWidth={24} strokeLinecap="round" fill="none" />
    <path d="M -30 -50 Q 40 -66 120 -50 Q 200 -52 250 -44" stroke={rim} strokeWidth={3} fill="none" opacity={0.6} />
    <path d="M -30 56 Q 60 70 140 40" stroke="#3a2618" strokeWidth={8} fill="none" opacity={0.5} />
  </g>
);

/** A rod of polished amber (rubbed with cloth) and paper scraps rising toward it: a "strange force". */
export const AmberAndPaper: React.FC<{x: number; y: number; s?: number; t: number; lift: number; seed?: string}> = ({x, y, s = 1, t, lift, seed = 'amb'}) => {
  const tipX = 40;
  const tipY = -220;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${seed}-amber`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#ffcf73" />
          <stop offset="0.45" stopColor="#d1801f" />
          <stop offset="1" stopColor="#6e3a08" />
        </linearGradient>
      </defs>
      {/* the amber rod, held from above, its tip lowered toward the scraps */}
      <g transform={`translate(${tipX} ${tipY}) rotate(-12)`}>
        <rect x={-26} y={-700} width={52} height={700} rx={24} fill={`url(#${seed}-amber)`} />
        <rect x={-14} y={-680} width={9} height={650} rx={4} fill="#fff4cc" opacity={0.55} />
        <circle cx={0} cy={-8} r={60} fill="#ffc35a" opacity={0.18 + 0.1 * lift} style={{filter: 'blur(18px)'}} />
      </g>
      {/* paper scraps on the table, lifting and turning */}
      {Array.from({length: 14}, (_, i) => {
        const r = random(`${seed}-${i}`);
        const r2 = random(`${seed}-b${i}`);
        const bx = -260 + r * 520;
        const by = 40 + r2 * 40;
        const reach = Math.max(0, Math.min(1, lift * 1.6 - r2 * 0.6));
        const px = bx + (tipX - bx) * reach * 0.85 + noise1(t * 0.05, i) * 10 * reach;
        const py = by + (tipY + 30 - by) * reach * (0.6 + 0.4 * r);
        const rot = r * 360 + reach * (r2 - 0.5) * 300 + noise1(t * 0.04, i + 20) * 20 * reach;
        return (
          <g key={i} transform={`translate(${px} ${py}) rotate(${rot})`}>
            <path d={`M -${14 + r * 10} -9 L ${16 + r2 * 8} -12 L ${12 + r * 6} 11 L -${12 + r2 * 6} 9 Z`} fill="#e8dcc0" opacity={0.95} />
            <path d={`M -${14 + r * 10} -9 L ${16 + r2 * 8} -12`} stroke="#fff" strokeWidth={2} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

/** A wooden tray of six small dishes of material samples labelled A–F (neutral, unidentified tones). */
export const SampleTray: React.FC<{x: number; y: number; s?: number; pick?: number; id: string}> = ({x, y, s = 1, pick = -1, id}) => {
  const tones = ['#7d7468', '#4c4842', '#a49a88', '#5e5446', '#8c8a84', '#2f2c28'];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-330} y={-130} width={660} height={260} rx={14} fill="#3b2716" />
      <rect x={-316} y={-116} width={632} height={232} rx={10} fill="#241710" />
      {tones.map((c, i) => {
        const cx = -210 + (i % 3) * 210;
        const cy = -50 + Math.floor(i / 3) * 110;
        return (
          <g key={i} opacity={pick >= 0 && pick !== i ? 0.6 : 1}>
            <ellipse cx={cx} cy={cy + 6} rx={78} ry={30} fill="#000" opacity={0.4} />
            <ellipse cx={cx} cy={cy} rx={76} ry={28} fill="#cfc4ae" />
            <ellipse cx={cx} cy={cy - 2} rx={60} ry={20} fill={c} />
            {Array.from({length: 7}, (_, k) => (
              <circle key={k} cx={cx - 40 + random(`${id}-${i}-${k}`) * 80} cy={cy - 10 + random(`${id}-y${i}-${k}`) * 16} r={3 + random(`${id}-r${i}-${k}`) * 5} fill="#fff" opacity={0.12} />
            ))}
            <text x={cx - 64} y={cy - 26} fontFamily={FONT.serif} fontSize={30} fontWeight={700} fill="#e9dcc0" opacity={0.9}>
              {'ABCDEF'[i]}
            </text>
          </g>
        );
      })}
    </g>
  );
};

/** A short stack of plain, unidentified grey discs (deliberately neutral; shown blurred and framed tight). */
export const PlainDiscs: React.FC<{x: number; y: number; s?: number; n: number}> = ({x, y, s = 1, n}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({length: Math.floor(n)}, (_, i) => {
      const yy = -i * 22;
      const c = i % 2 ? '#6d6a66' : '#55524e';
      return (
        <g key={i}>
          <path d={`M -120 ${yy - 16} L -120 ${yy} A 120 32 0 0 0 120 ${yy} L 120 ${yy - 16} Z`} fill={c} />
          <ellipse cx={0} cy={yy - 16} rx={120} ry={32} fill="#8a8680" />
        </g>
      );
    })}
  </g>
);

/** Tally marks for the notebook: n marks in groups of five. */
export const Tallies: React.FC<{n: number; x?: number; y?: number}> = ({n, x = 0, y = 0}) => (
  <g transform={`translate(${x} ${y})`} stroke="#3a3020" strokeWidth={5} strokeLinecap="round">
    {Array.from({length: Math.floor(n)}, (_, i) => {
      const g = Math.floor(i / 5);
      const k = i % 5;
      const gx = g * 110;
      return k < 4 ? <line key={i} x1={gx + k * 18} y1={-34} x2={gx + k * 18 + 4} y2={34} /> : <line key={i} x1={gx - 10} y1={20} x2={gx + 70} y2={-20} />;
    })}
  </g>
);
