import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Field, Flag, Floodlight, Fence, Hills, PALETTES, Scoreboard, Sky, Stands, Trees, Bleachers, type CrowdMood, type Pal} from '../../../src/library/Stadium';

/**
 * World camera for the jump shots. World = the Athlete rig's centimetres (x right, y up, ground y = 0).
 * `cam` puts world point (x, y) at screen (sx, sy) with k px per cm. Sets are drawn behind the world with
 * parallax (they drift slower than the world and soften with depth), so camera moves read as real dollies.
 */
export type Cam = {x: number; y: number; k: number; sx?: number; sy?: number; roll?: number};
export type WorldMap = {ox: number; oy: number; s: number};
export const worldMap = (c: Cam): WorldMap => ({ox: (c.sx ?? 960) - c.x * c.k, oy: (c.sy ?? 540) + c.y * c.k, s: c.k});
export const lerpCam = (a: Cam, b: Cam, t: number): Cam => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
  k: a.k * Math.pow(b.k / a.k, t),
  sx: (a.sx ?? 960) + ((b.sx ?? 960) - (a.sx ?? 960)) * t,
  sy: (a.sy ?? 540) + ((b.sy ?? 540) - (a.sy ?? 540)) * t,
  roll: (a.roll ?? 0) + ((b.roll ?? 0) - (a.roll ?? 0)) * t,
});

export type SetName = 'mexico' | 'mexicoNight' | 'medford' | 'sepia' | 'gym' | 'lab' | 'modern' | 'black';

/** Reference camera the backdrops are composed for. */
const K0 = 1.6;

const Backdrop: React.FC<{set: SetName; frame: number; cam: Cam; mood?: CrowdMood; dof?: number; light?: number; board?: string[]; boardOn?: number; orbit?: number}> = ({set, frame, cam, mood, dof = 1, light = 1, board, boardOn = 1, orbit = 0}) => {
  const w = worldMap(cam);
  // backdrop scale grows slowly with zoom; horizontal parallax at 30% of world speed; ground line follows the world
  const z = Math.pow(cam.k / K0, 0.32);
  const panX = -(cam.x * cam.k) * 0.3 + orbit;
  const groundY = w.oy;
  const t = `translate(${960 + panX}px, ${groundY}px) scale(${z}) translate(-960px, -860px)`;
  const blur = Math.max(0, (cam.k / K0 - 0.8) * 3.2 * dof);
  const layer = (children: React.ReactNode, depth = 1, extraBlur = 0) => (
    <AbsoluteFill style={{transformOrigin: '0 0', transform: depth === 1 ? t : `translate(${960 + panX * depth}px, ${groundY}px) scale(${Math.pow(z, depth)}) translate(-960px, -860px)`, filter: blur + extraBlur > 0.3 ? `blur(${blur * depth + extraBlur}px)` : undefined}}>
      {children}
    </AbsoluteFill>
  );
  if (set === 'black') return <AbsoluteFill style={{background: '#000'}} />;
  if (set === 'lab') {
    const g = 25 * cam.k;
    const ox = w.ox % g;
    const oy = w.oy % g;
    return (
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 45%, #0f1a2a, #04070c 80%)'}}>
        <svg width={1920} height={1080} style={{position: 'absolute'}}>
          {Array.from({length: Math.ceil(1920 / g) + 2}, (_, i) => (
            <line key={'v' + i} x1={ox + i * g} x2={ox + i * g} y1={0} y2={1080} stroke="#4fb3ff" strokeOpacity={i % 4 === 0 ? 0.13 : 0.05} />
          ))}
          {Array.from({length: Math.ceil(1080 / g) + 2}, (_, i) => (
            <line key={'h' + i} y1={oy + i * g} y2={oy + i * g} x1={0} x2={1920} stroke="#4fb3ff" strokeOpacity={i % 4 === 0 ? 0.13 : 0.05} />
          ))}
          <line x1={0} x2={1920} y1={w.oy} y2={w.oy} stroke="#4fb3ff" strokeOpacity={0.5} strokeWidth={2} />
        </svg>
      </AbsoluteFill>
    );
  }
  if (set === 'gym') {
    const pal = PALETTES.medford;
    return (
      <AbsoluteFill style={{background: '#1c140e'}}>
        {layer(
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <rect x={-400} y={-200} width={2720} height={1100} fill="#2a1f17" />
            {/* roof trusses and hanging lamps */}
            {Array.from({length: 9}, (_, i) => (
              <g key={i}>
                <path d={`M ${-300 + i * 320} 60 L ${-140 + i * 320} 0 L ${20 + i * 320} 60`} fill="none" stroke="#3a2c22" strokeWidth={10} />
                <line x1={-140 + i * 320} y1={0} x2={-140 + i * 320} y2={170} stroke="#3a2c22" strokeWidth={3} />
                <path d={`M ${-170 + i * 320} 190 L ${-110 + i * 320} 190 L ${-120 + i * 320} 170 L ${-160 + i * 320} 170 Z`} fill="#4a3a2c" />
                <circle cx={-140 + i * 320} cy={196} r={60} fill="#ffd9a0" opacity={0.25 * light} style={{filter: 'blur(18px)'}} />
                <circle cx={-140 + i * 320} cy={192} r={8} fill="#fff1cf" opacity={light} />
              </g>
            ))}
            {/* banners */}
            {['OREGON STATE', 'INDOOR TRACK', '1968'].map((txt, i) => (
              <g key={txt}>
                <rect x={180 + i * 620} y={300} width={420} height={70} fill={i === 1 ? '#141414' : '#d8692b'} />
                <text x={390 + i * 620} y={348} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={40} fill={i === 1 ? '#d8692b' : '#141414'} letterSpacing={6}>
                  {txt}
                </text>
              </g>
            ))}
          </svg>,
        )}
        {layer(<Stands frame={frame} pal={{...pal, stands: '#3a2a1e', seat: '#4a3424'}} y0={780} y1={420} rows={10} mood={mood} seed="gym" light={0.7 * light} />, 1)}
        {layer(
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <rect x={-400} y={790} width={2720} height={400} fill="#9a6a3c" />
            {Array.from({length: 40}, (_, i) => (
              <line key={i} x1={-400 + i * 70} x2={-400 + i * 70} y1={790} y2={1100} stroke="#7a5230" strokeOpacity={0.4} />
            ))}
            <rect x={-400} y={830} width={2720} height={60} fill="#b8473a" opacity={0.85} />
          </svg>,
        )}
      </AbsoluteFill>
    );
  }
  const pal: Pal = set === 'mexicoNight' ? PALETTES.mexicoNight : set === 'mexico' ? PALETTES.mexicoDusk : set === 'medford' ? PALETTES.medford : set === 'sepia' ? PALETTES.sepia : PALETTES.modern;
  const stadium = set === 'mexico' || set === 'mexicoNight' || set === 'modern' || set === 'sepia';
  return (
    <AbsoluteFill>
      {layer(<Sky pal={pal} sun={set === 'mexico' ? {x: 1480, y: 380, r: 46} : set === 'medford' ? {x: 1600, y: 160, r: 40} : undefined} />, 0.15)}
      {(set === 'mexico' || set === 'mexicoNight') &&
        layer(
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <Hills y={520} color={set === 'mexico' ? '#5a4a6a' : '#141a2c'} amp={70} seed={3} peaks={[[1500, 120]]} />
          </svg>,
          0.3,
        )}
      {set === 'medford' &&
        layer(
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <Hills y={640} color="#8a9aa8" amp={90} seed={5} peaks={[[1300, 110]]} />
            <Hills y={700} color="#6c7f6a" amp={50} seed={8} />
            <Trees y={760} color="#3d5a3a" seed="mt" count={26} />
          </svg>,
          0.45,
        )}
      {stadium &&
        layer(
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            {/* stadium bowl rim and upper tier */}
            <path d="M -500 340 Q 960 250 2420 340 L 2420 520 L -500 520 Z" fill={pal.stands} />
            <path d="M -500 340 Q 960 250 2420 340" fill="none" stroke={pal.standsLit} strokeWidth={6} />
            {set !== 'sepia' && (
              <>
                <Floodlight x={180} y={130} s={0.9} on={set === 'mexico' ? 0.6 : 1} cone={set === 'mexico' ? 0.06 : 0.16} />
                <Floodlight x={1740} y={120} s={0.9} on={set === 'mexico' ? 0.6 : 1} cone={set === 'mexico' ? 0.06 : 0.16} color={set === 'modern' ? '#e8f4ff' : '#fff2cf'} />
              </>
            )}
            {set === 'sepia' &&
              Array.from({length: 8}, (_, i) => <Flag key={i} x={-100 + i * 300} y={250} s={0.7} t={frame + i * 9} kind="plain" color={['#cdbb98', '#a98f6a', '#e2d3b2'][i % 3]} pole={120} />)}
            {(set === 'mexico' || set === 'mexicoNight') && (
              <>
                <Flag x={760} y={230} s={0.75} t={frame} kind="mexico" pole={110} />
                <Flag x={880} y={222} s={0.75} t={frame + 10} kind="usa" pole={118} />
                <Flag x={1000} y={222} s={0.75} t={frame + 20} kind="ussr" pole={118} />
              </>
            )}
            {board && <Scoreboard x={1240} y={170} w={430} lines={board} on={boardOn} s={0.62} />}
          </svg>,
          0.55,
        )}
      {stadium && layer(<Stands frame={frame} pal={pal} y0={800} y1={350} rows={set === 'sepia' ? 9 : 15} mood={mood} seed={set} light={light * (set === 'mexicoNight' || set === 'modern' ? 0.62 : 0.85)} density={set === 'sepia' ? 0.7 : 1} />, 0.75, 2.2 * dof)}
      {set === 'medford' &&
        layer(
          <svg width={1920} height={1080} style={{position: 'absolute'}}>
            <Fence y={800} />
            <Bleachers x={120} y={800} w={560} rows={6} s={1.2} people={14} frame={frame} mood={mood} />
            <Bleachers x={1300} y={800} w={460} rows={5} s={1.1} people={8} frame={frame} mood={mood} />
          </svg>,
          0.8,
        )}
      {layer(<Field pal={pal} top={800} trackY={815} trackH={60} kind={set === 'medford' || set === 'sepia' ? 'cinder' : 'tartan'} />, 0.9)}
    </AbsoluteFill>
  );
};

/** Near ground (world space): the apron/runway the athlete stands on, drawn exactly at the world's ground line. */
const Ground: React.FC<{set: SetName; w: WorldMap}> = ({set, w}) => {
  if (set === 'lab' || set === 'black') return null;
  const col = set === 'medford' ? '#6f8a44' : set === 'sepia' ? '#8a7d5a' : set === 'gym' ? '#9a6a3c' : set === 'modern' ? '#c2412f' : '#a8452f';
  const top = set === 'medford' || set === 'sepia' ? '#7a5a40' : col;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <rect x={0} y={w.oy} width={1920} height={Math.max(0, 1080 - w.oy)} fill={col} />
      <rect x={0} y={w.oy} width={1920} height={Math.min(40 * w.s, Math.max(0, 1080 - w.oy))} fill={top} />
      <rect x={0} y={w.oy} width={1920} height={2} fill="#fff" opacity={0.12} />
    </svg>
  );
};

/**
 * One jump shot: set backdrop (parallax, depth of field), ground, then world-space children drawn with the
 * camera mapping. `children(w)` gets {ox, oy, s} to pass to Athlete / BarEndOn / LandingPit.
 */
export const JumpWorld: React.FC<{
  set: SetName;
  frame: number;
  cam: Cam;
  mood?: CrowdMood;
  dof?: number;
  light?: number;
  board?: string[];
  boardOn?: number;
  orbit?: number;
  children: (w: WorldMap) => React.ReactNode;
  front?: (w: WorldMap) => React.ReactNode;
}> = ({set, frame, cam, mood, dof, light, board, boardOn, orbit, children, front}) => {
  const w = worldMap(cam);
  return (
    <AbsoluteFill style={{overflow: 'hidden', transform: cam.roll ? `rotate(${cam.roll}deg) scale(${1 + Math.abs(cam.roll) * 0.012})` : undefined}}>
      <Backdrop set={set} frame={frame} cam={cam} mood={mood} dof={dof} light={light} board={board} boardOn={boardOn} orbit={orbit} />
      <Ground set={set} w={w} />
      <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
        {children(w)}
      </svg>
      {front && (
        <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
          {front(w)}
        </svg>
      )}
    </AbsoluteFill>
  );
};

/** Out-of-focus foreground heads (spectators in front of the lens) for depth. */
export const ForegroundHeads: React.FC<{frame: number; count?: number; seed?: string; y?: number; blur?: number; dark?: number}> = ({frame, count = 5, seed = 'fg', y = 1060, blur = 14, dark = 0.85}) => (
  <AbsoluteFill style={{filter: `blur(${blur}px)`, pointerEvents: 'none'}}>
    <svg width={1920} height={1080}>
      {Array.from({length: count}, (_, i) => {
        const x = (i + 0.5) * (1920 / count) + (random(`${seed}${i}`) - 0.5) * 200 + Math.sin(frame / 50 + i) * 6;
        const r = 110 + random(`${seed}r${i}`) * 60;
        return (
          <g key={i} opacity={dark}>
            <ellipse cx={x} cy={y + r * 0.6} rx={r * 1.6} ry={r * 0.9} fill="#0b0a0c" />
            <circle cx={x} cy={y - r * 0.3} r={r * 0.75} fill="#121014" />
          </g>
        );
      })}
    </svg>
  </AbsoluteFill>
);
