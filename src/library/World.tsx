import React from 'react';
import {random} from 'remotion';
import {C} from '../engine/theme';

/** Exterior environments (all SVG fragments in 1080x1920 space). */

export const NightSky: React.FC<{frame: number; id: string; stars?: number; moon?: [number, number] | null}> = ({frame, id, stars = 140, moon = [820, 300]}) => (
  <g>
    <defs>
      <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#03060c" />
        <stop offset="0.55" stopColor={C.night} />
        <stop offset="1" stopColor={C.nightHaze} />
      </linearGradient>
      <radialGradient id={`${id}-moon`}>
        <stop offset="0" stopColor={C.moon} stopOpacity={0.9} />
        <stop offset="0.12" stopColor={C.moon} stopOpacity={0.5} />
        <stop offset="1" stopColor={C.moon} stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-400} y={-400} width={1880} height={2720} fill={`url(#${id}-sky)`} />
    {moon && <circle cx={moon[0]} cy={moon[1]} r={420} fill={`url(#${id}-moon)`} />}
    {moon && <circle cx={moon[0]} cy={moon[1]} r={46} fill="#e8f1f8" opacity={0.85} />}
    {Array.from({length: stars}).map((_, i) => {
      const x = random(`${id}-sx${i}`) * 1480 - 200;
      const y = random(`${id}-sy${i}`) * 1300 - 200;
      const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame / (14 + (i % 11)) + i));
      return <circle key={i} cx={x} cy={y} r={0.8 + random(`${id}-sr${i}`) * 2} fill="#dfe9ff" opacity={tw * 0.8} />;
    })}
  </g>
);

/** Rolling ridge silhouette. `y` = baseline height, `amp` = hill height. */
export const Ridge: React.FC<{y: number; amp: number; seed: string; color: string; x0?: number; x1?: number}> = ({y, amp, seed, color, x0 = -600, x1 = 1700}) => {
  const n = 28;
  const pts = Array.from({length: n + 1}, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / n;
    const h = Math.sin(i * 0.7 + random(seed) * 6) * 0.5 + Math.sin(i * 1.9 + random(seed + 'b') * 6) * 0.3 + random(`${seed}-${i}`) * 0.2;
    return `${x.toFixed(0)},${(y - h * amp).toFixed(0)}`;
  });
  return <polygon points={`${x0},2600 ${pts.join(' ')} ${x1},2600`} fill={color} />;
};

/** Distant house with a single warm lit window; optional silhouette inside the window. */
export const LitHouse: React.FC<{x: number; y: number; s?: number; glow?: number; id: string; figure?: React.ReactNode}> = ({x, y, s = 1, glow = 1, id, figure}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <radialGradient id={`${id}-wg`}>
        <stop offset="0" stopColor={C.tungsten} stopOpacity={0.85} />
        <stop offset="1" stopColor={C.amber} stopOpacity={0} />
      </radialGradient>
      <clipPath id={`${id}-wc`}>
        <rect x={-34} y={-118} width={68} height={86} />
      </clipPath>
    </defs>
    <circle cx={0} cy={-80} r={260} fill={`url(#${id}-wg)`} opacity={0.55 * glow} />
    <path d="M -130 0 L -130 -150 L 0 -250 L 130 -150 L 130 0 Z" fill="#06080c" />
    <rect x={70} y={-250} width={26} height={70} fill="#06080c" />
    <rect x={-34} y={-118} width={68} height={86} fill={C.tungsten} opacity={0.35 + 0.65 * glow} />
    <g clipPath={`url(#${id}-wc)`}>{figure}</g>
    <path d="M 0 -118 L 0 -32 M -34 -76 L 34 -76" stroke="#06080c" strokeWidth={6} />
  </g>
);

/** Wooden telegraph pole with a cross-arm; insulators at y-200. */
export const Pole: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#05070a'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-9} y={-420} width={18} height={420} fill={color} />
    <rect x={-80} y={-390} width={160} height={14} fill={color} />
    <rect x={-70} y={-404} width={10} height={16} fill={color} />
    <rect x={60} y={-404} width={10} height={16} fill={color} />
  </g>
);

/** 19th-century main street: false-front buildings with gas lamps, dusty road. */
export const Street: React.FC<{frame: number; layer: 'far' | 'mid' | 'near'; lamp?: number}> = ({frame, layer, lamp = 1}) => {
  if (layer === 'far') {
    return (
      <g>
        {[-200, 80, 330, 560, 830, 1080, 1300].map((x, i) => {
          const h = 420 + random(`sf${i}`) * 260;
          return (
            <g key={i}>
              <rect x={x} y={1180 - h} width={230} height={h} fill="#141418" />
              <rect x={x + 30} y={1180 - h + 60} width={40} height={60} fill={C.tungsten} opacity={random(`sw${i}`) > 0.5 ? 0.35 : 0.08} />
              <rect x={x + 150} y={1180 - h + 60} width={40} height={60} fill={C.tungsten} opacity={random(`sw2${i}`) > 0.5 ? 0.3 : 0.06} />
            </g>
          );
        })}
      </g>
    );
  }
  if (layer === 'mid') {
    return (
      <g>
        {[-260, 120, 520, 900, 1280].map((x, i) => {
          const h = 640 + random(`sm${i}`) * 200;
          const top = 1320 - h;
          return (
            <g key={i}>
              {/* false front with stepped parapet */}
              <path d={`M ${x} 1320 L ${x} ${top + 40} L ${x + 60} ${top + 40} L ${x + 60} ${top} L ${x + 300} ${top} L ${x + 300} ${top + 40} L ${x + 360} ${top + 40} L ${x + 360} 1320 Z`} fill="#1d1a18" />
              <rect x={x + 20} y={top + 80} width={320} height={24} fill="#141210" />
              {/* sign board */}
              <rect x={x + 70} y={top + 120} width={220} height={54} fill="#2a2218" />
              <rect x={x + 90} y={top + 142} width={180} height={8} fill="#4a3a26" />
              {/* windows */}
              {[0, 1, 2].map((k) => (
                <rect key={k} x={x + 46 + k * 100} y={top + 230} width={64} height={110} fill={C.tungsten} opacity={(random(`smw${i}-${k}`) > 0.4 ? 0.55 : 0.12) * (0.85 + 0.15 * Math.sin(frame / 9 + k + i))} />
              ))}
              {/* porch / boardwalk awning */}
              <path d={`M ${x - 10} 1150 L ${x + 370} 1150 L ${x + 360} 1180 L ${x} 1180 Z`} fill="#0e0c0b" />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={x + k * 118} y={1180} width={12} height={140} fill="#0e0c0b" />
              ))}
              <rect x={x + 120} y={1200} width={90} height={120} fill={C.tungsten} opacity={0.32} />
            </g>
          );
        })}
      </g>
    );
  }
  // near: road + gas lamps
  return (
    <g>
      <defs>
        <linearGradient id="road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2c1e" />
          <stop offset="1" stopColor="#120c08" />
        </linearGradient>
        <radialGradient id="lampg">
          <stop offset="0" stopColor={C.amberHot} stopOpacity={0.9} />
          <stop offset="1" stopColor={C.amber} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-400} y={1320} width={1900} height={900} fill="url(#road)" />
      {Array.from({length: 40}).map((_, i) => (
        <ellipse key={i} cx={random(`rd${i}`) * 1600 - 260} cy={1340 + random(`rdy${i}`) * 560} rx={20 + random(`rdr${i}`) * 50} ry={4 + random(`rdq${i}`) * 6} fill="#0c0805" opacity={0.5} />
      ))}
      {[-120, 520, 1160].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy={1000} r={210} fill="url(#lampg)" opacity={0.6 * lamp} />
          <rect x={x - 8} y={1010} width={16} height={420} fill="#070605" />
          <path d={`M ${x - 30} 1010 L ${x + 30} 1010 L ${x + 22} 960 L ${x - 22} 960 Z`} fill={C.amberHot} opacity={0.9 * lamp} />
          <path d={`M ${x - 36} 960 L ${x + 36} 960 L ${x} 930 Z`} fill="#070605" />
        </g>
      ))}
    </g>
  );
};

/** Galloping horse + rider silhouette (profile, facing +x). Origin at hooves line. `phase` in radians. */
export const Rider: React.FC<{x: number; y: number; s?: number; phase: number; color?: string; rim?: string}> = ({x, y, s = 1, phase, color = '#050403', rim = C.amber}) => {
  const leg = (base: number, off: number, hx: number) => {
    const a = Math.sin(phase + off) * 34;
    const k = Math.max(0, Math.cos(phase + off)) * 50;
    return (
      <g transform={`translate(${hx} -230) rotate(${a})`}>
        <rect x={-11} y={0} width={22} height={120} rx={8} fill={color} />
        <g transform={`translate(0 116) rotate(${base * k})`}>
          <rect x={-8} y={0} width={16} height={110} rx={6} fill={color} />
          <rect x={-12} y={100} width={26} height={14} rx={4} fill={color} />
        </g>
      </g>
    );
  };
  const bob = Math.sin(phase * 2) * 8;
  const body = (fill: string) => (
    <g transform={`translate(0 ${bob})`}>
      {leg(-1, 0, -120)}
      {leg(-1, 0.6, -90)}
      {leg(1, Math.PI, 110)}
      {leg(1, Math.PI + 0.6, 140)}
      {/* body */}
      <path d="M -170 -330 Q -190 -250 -150 -220 L 160 -220 Q 200 -240 200 -300 Q 190 -350 120 -350 L -120 -350 Q -160 -350 -170 -330 Z" fill={fill} />
      {/* tail */}
      <path d={`M -170 -330 Q -240 -300 -${250 + Math.sin(phase) * 20} -220 Q -220 -280 -165 -300 Z`} fill={fill} />
      {/* neck + head */}
      <path d="M 120 -350 Q 170 -440 230 -470 L 300 -430 Q 310 -410 290 -400 L 240 -410 Q 210 -360 190 -280 Z" fill={fill} />
      <path d="M 220 -470 L 232 -500 L 244 -468 Z" fill={fill} />
      {/* rider: torso leaning forward, hat, coat tail flying */}
      <g transform="translate(10 -350) rotate(20)">
        <path d="M -40 0 L 40 0 L 30 -150 Q 0 -170 -30 -150 Z" fill={fill} />
        <path d={`M -40 -10 Q -110 ${-30 + Math.sin(phase * 2) * 12} -130 -10 L -40 10 Z`} fill={fill} />
        <circle cx={6} cy={-185} r={34} fill={fill} />
        <rect x={-34} y={-230} width={76} height={36} rx={6} fill={fill} />
        <rect x={-52} y={-200} width={112} height={10} rx={4} fill={fill} />
        <path d="M 20 -120 L 130 -40" stroke={fill} strokeWidth={22} strokeLinecap="round" />
        {/* satchel */}
        <rect x={-60} y={-40} width={50} height={60} rx={8} fill={fill} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform="translate(-5 -3)" opacity={0.9} style={{filter: 'blur(2px)'}}>
        {body(rim)}
      </g>
      {body(color)}
    </g>
  );
};

/** Dust kicked up behind hooves. */
export const DustKick: React.FC<{x: number; y: number; frame: number; seed: string}> = ({x, y, frame, seed}) => (
  <g style={{filter: 'blur(10px)'}}>
    {Array.from({length: 14}).map((_, i) => {
      const age = ((frame + i * 4) % 40) / 40;
      return (
        <circle
          key={i}
          cx={x - age * 380 - random(`${seed}${i}`) * 60}
          cy={y - age * 90 * random(`${seed}y${i}`)}
          r={20 + age * 70}
          fill="#7a5a3a"
          opacity={(1 - age) * 0.35}
        />
      );
    })}
  </g>
);

/**
 * Modern city at night: layered skyline (far haze → near towers), lit windows, light trails on the avenue.
 * Spans x -700..1780 so a camera can pull back. `lights` 0..1 switches windows on; `t` drives trails/flicker.
 */
export const CityNight: React.FC<{t: number; id: string; lights?: number; horizon?: number}> = ({t, id, lights = 1, horizon = 1420}) => {
  const layers = [
    {n: 26, hMin: 260, hMax: 620, wMin: 70, wMax: 130, color: '#121c2c', win: 0.35, wo: 0.35},
    {n: 20, hMin: 380, hMax: 860, wMin: 90, wMax: 170, color: '#0b121e', win: 0.55, wo: 0.6},
    {n: 13, hMin: 520, hMax: 1120, wMin: 130, wMax: 230, color: '#060a12', win: 0.7, wo: 0.9},
  ];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#03050b" />
          <stop offset="0.55" stopColor="#0d1a30" />
          <stop offset="1" stopColor="#3a3346" />
        </linearGradient>
        <radialGradient id={`${id}-haze`} cx="0.5" cy="1" r="0.7">
          <stop offset="0" stopColor="#ffbf6e" stopOpacity={0.35 * lights} />
          <stop offset="1" stopColor="#ffbf6e" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-800} y={-400} width={2700} height={horizon + 400} fill={`url(#${id}-sky)`} />
      <rect x={-800} y={horizon - 900} width={2700} height={900} fill={`url(#${id}-haze)`} />
      {layers.map((L, li) => {
        let x = -760 + random(`${id}-off${li}`) * 80;
        const out: React.ReactNode[] = [];
        for (let i = 0; i < L.n * 2 && x < 1800; i++) {
          const r = random(`${id}-${li}-${i}`);
          const w = L.wMin + (L.wMax - L.wMin) * random(`${id}-w${li}-${i}`);
          const h = L.hMin + (L.hMax - L.hMin) * r * r;
          const top = horizon - h;
          const cols = Math.max(2, Math.floor(w / 22));
          const rows = Math.floor(h / 28);
          const wins: React.ReactNode[] = [];
          for (let cy = 0; cy < rows; cy++) {
            for (let cx = 0; cx < cols; cx++) {
              const q = random(`${id}-q${li}-${i}-${cx}-${cy}`);
              if (q > L.win) continue;
              const on = Math.max(0, Math.min(1, (lights * 1.3 - q / L.win) * 4));
              if (on <= 0) continue;
              const fl = 0.85 + 0.15 * Math.sin(t * 0.07 + q * 40);
              wins.push(<rect key={`${cx}-${cy}`} x={x + 8 + (cx * (w - 16)) / cols} y={top + 16 + cy * 28} width={(w - 16) / cols - 9} height={12} fill={q < L.win * 0.15 ? '#cfe3ff' : '#ffd08a'} opacity={on * fl * L.wo} />);
            }
          }
          out.push(
            <g key={i}>
              <rect x={x} y={top} width={w} height={h + 4} fill={L.color} />
              {li === 2 && r > 0.75 && <line x1={x + w / 2} y1={top} x2={x + w / 2} y2={top - 90} stroke={L.color} strokeWidth={6} />}
              {li === 2 && r > 0.75 && <circle cx={x + w / 2} cy={top - 92} r={5} fill="#ff6a5a" opacity={0.4 + 0.6 * ((Math.floor(t / 20) + i) % 2)} />}
              {wins}
            </g>,
          );
          x += w + 4 + random(`${id}-g${li}-${i}`) * 30;
        }
        return <g key={li}>{out}</g>;
      })}
      {/* the avenue and its light trails */}
      <rect x={-800} y={horizon} width={2700} height={900} fill="#04060a" />
      {[0, 1, 2, 3].map((k) => {
        const yy = horizon + 30 + k * 26;
        const dir = k % 2 ? 1 : -1;
        return (
          <g key={k}>
            <line x1={-800} y1={yy} x2={1900} y2={yy} stroke={dir > 0 ? '#ffcf8a' : '#ff6a5a'} strokeWidth={3} opacity={0.12 * lights} />
            {Array.from({length: 7}, (_, j) => {
              const u = ((t * (6 + k) * dir + j * 420 + k * 130) % 2700 + 2700) % 2700 - 800;
              return <line key={j} x1={u} y1={yy} x2={u + 140 * dir} y2={yy} stroke={dir > 0 ? '#fff0c8' : '#ff8a70'} strokeWidth={4} strokeLinecap="round" opacity={0.7 * lights} style={{filter: 'blur(1.5px)'}} />;
            })}
          </g>
        );
      })}
      <rect x={-800} y={horizon - 20} width={2700} height={60} fill="#ffbf6e" opacity={0.12 * lights} style={{filter: 'blur(20px)'}} />
    </g>
  );
};
