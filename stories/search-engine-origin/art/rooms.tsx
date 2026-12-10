import React from 'react';
import {AbsoluteFill, Img, interpolate, random, staticFile} from 'remotion';
import {clamp, flicker} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {NightSky} from '../../../src/library/World';
import {Desk, P_TYPE, Person, Seat, type PersonPose} from '../../../src/library/Person';
import {BrowserWindow, LinkGraph, ServerRack, VintageMonitor, WEB} from '../../../src/library/Web';
import {T} from '../timing';
import {P} from './look';

/* ------------------------------------------------------------------------------------------------ */
/** Fluorescent ceiling panels in perspective (top of frame), with a faint flicker. */
const Fluorescents: React.FC<{t: number; light?: number}> = ({t, light = 1}) => (
  <g>
    {[0, 1, 2].map((row) =>
      [-1, 0, 1].map((col) => {
        const y = 60 + row * 110;
        const w = 220 - row * 50;
        const x = 540 + col * (340 - row * 80) - w / 2;
        const f = flicker(t + row * 13 + col * 7, row * 3 + col, 0.25);
        return <rect key={`${row}${col}`} x={x} y={y} width={w} height={36 - row * 8} rx={4} fill="#e8f2ff" opacity={(0.7 - row * 0.15) * f * light} style={{filter: 'drop-shadow(0 0 18px rgba(200,225,255,0.8))'}} />;
      }),
    )}
  </g>
);

/** Greeked lines + a mini page on a monitor screen (screen coords 480×360). */
export const ScreenPage: React.FC<{seed: string; loading?: number; tone?: number}> = ({seed, loading = 1, tone}) => (
  <BrowserWindow x={14} y={12} w={452} h={336} seed={seed} loading={loading} tone={tone} />
);

/**
 * A 1990s university computer lab: fluorescent ceiling, a window with blinds, two rows of beige monitors
 * with greeked pages. `user` seats a rim-lit silhouette at the front-left station. Canvas px.
 */
export const Lab90s: React.FC<{t: number; id: string; glow?: number; user?: PersonPose | null; userOpacity?: number; pageLoad?: number}> = ({t, id, glow = 1, user = P_TYPE, userOpacity = 1, pageLoad = 1}) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="#0d1017" />
    <rect x={-200} y={600} width={1480} height={420} fill="#151a24" />
    {/* window with blinds (night outside) */}
    <rect x={120} y={330} width={840} height={300} fill="#0b1426" stroke="#2a3346" strokeWidth={6} />
    {Array.from({length: 14}, (_, i) => (
      <rect key={i} x={120} y={336 + i * 21} width={840} height={9} fill="#2a3242" opacity={0.85} />
    ))}
    <Fluorescents t={t} light={glow} />
    <rect x={-200} y={1010} width={1480} height={1100} fill="#090b10" />
    {/* back row */}
    <Desk x0={-100} x1={1180} y={1000} color="#0c0f16" rim="#3a4560" />
    {[140, 400, 660, 920].map((x, i) => (
      <VintageMonitor key={i} x={x} y={880} s={0.36} id={`${id}-b${i}`} glow={glow * (0.7 + 0.3 * random(`${id}-g${i}`))}>
        <ScreenPage seed={`${id}-bp${i}`} loading={pageLoad} />
      </VintageMonitor>
    ))}
    <ellipse cx={540} cy={1230} rx={620} ry={240} fill={P.blueHot} opacity={0.07 * glow} style={{filter: 'blur(40px)'}} />
    {/* front row */}
    <Desk x0={-200} x1={1280} y={1440} color="#0a0c12" rim="#4a5878" />
    <VintageMonitor x={560} y={1225} s={0.62} id={`${id}-f0`} glow={glow}>
      <ScreenPage seed={`${id}-fp0`} loading={pageLoad} />
    </VintageMonitor>
    <VintageMonitor x={1010} y={1225} s={0.62} id={`${id}-f1`} glow={glow * 0.8}>
      <ScreenPage seed={`${id}-fp1`} loading={pageLoad} tone={2} />
    </VintageMonitor>
    {user && (
      <g opacity={userOpacity}>
        <Seat x={180} y={1560} s={0.78} color="#06080c" rim="#26314a" />
        <Person x={180} y={1560} s={0.78} pose={user} outfit="modern" id={`${id}-u`} rim={P.blueHot} />
      </g>
    )}
  </g>
);

/* ------------------------------------------------------------------------------------------------ */
const Palm: React.FC<{x: number; y: number; s?: number; sway: number}> = ({x, y, s = 1, sway}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#05070b">
    <path d={`M -10 0 Q ${-20 + sway * 4} -300 ${10 + sway * 8} -620 L ${26 + sway * 8} -620 Q ${0 + sway * 4} -300 12 0 Z`} />
    {Array.from({length: 9}, (_, i) => {
      const a = -170 + i * 40 + sway * 3;
      return <path key={i} d="M 0 0 Q 90 -40 190 30 Q 100 -10 0 12 Z" transform={`translate(${18 + sway * 8} -620) rotate(${a})`} />;
    })}
  </g>
);

/**
 * A university quad at night: a long sandstone-style arcade of round arches lit warm from inside,
 * tiled roof, palms. Inspired by 1990s California campuses, not a specific building.
 */
export const CampusArcade: React.FC<{t: number; id: string; glow?: number}> = ({t, id, glow = 1}) => {
  const arches = 9;
  const aw = 150;
  return (
    <g>
      <NightSky frame={t} id={`${id}-sky`} stars={110} moon={[830, 380]} />
      {/* roof + wall */}
      <path d="M -200 860 L 1280 860 L 1280 910 L -200 910 Z" fill="#1a0f0b" />
      <rect x={-200} y={905} width={1480} height={470} fill="#2a2018" />
      <rect x={-200} y={905} width={1480} height={470} fill={P.amber} opacity={0.08 * glow} />
      {Array.from({length: arches}, (_, i) => {
        const x = -110 + i * aw;
        const lit = 0.55 + 0.45 * flicker(t + i * 9, i, 0.15);
        return (
          <g key={i}>
            <path d={`M ${x + 18} 1375 L ${x + 18} 1080 A ${aw / 2 - 18} ${aw / 2 - 18} 0 0 1 ${x + aw - 18} 1080 L ${x + aw - 18} 1375 Z`} fill="#3a2614" />
            <path d={`M ${x + 18} 1375 L ${x + 18} 1080 A ${aw / 2 - 18} ${aw / 2 - 18} 0 0 1 ${x + aw - 18} 1080 L ${x + aw - 18} 1375 Z`} fill={P.amber} opacity={0.5 * lit * glow} />
            <rect x={x + aw / 2 - 6} y={1040} width={12} height={20} fill="#ffe2a8" opacity={0.9 * glow} style={{filter: 'drop-shadow(0 0 12px #ffcf8a)'}} />
          </g>
        );
      })}
      {/* upper windows, one lit late */}
      {Array.from({length: 7}, (_, i) => (
        <rect key={i} x={-40 + i * 170} y={940} width={60} height={70} fill={i === 4 ? '#ffd59a' : '#120c08'} opacity={i === 4 ? 0.9 * glow : 1} style={i === 4 ? {filter: 'drop-shadow(0 0 16px #ffb35c)'} : undefined} />
      ))}
      <rect x={-200} y={1375} width={1480} height={800} fill="#07080b" />
      <path d="M 300 2000 L 470 1375 L 610 1375 L 780 2000 Z" fill="#141210" />
      <Palm x={60} y={1500} s={1.25} sway={Math.sin(t * 0.03)} />
      <Palm x={1010} y={1560} s={1.4} sway={Math.sin(t * 0.026 + 1)} />
    </g>
  );
};

/* ------------------------------------------------------------------------------------------------ */
/**
 * Two student researchers at night, seen as rim-lit silhouettes (no faces), facing their monitors,
 * a whiteboard of nodes and arrows behind them. `screen(i)` draws on each monitor (screen coords 480×360).
 */
export const StudentsLab: React.FC<{t: number; id: string; glow?: number; poses?: [PersonPose, PersonPose]; screen?: (i: number) => React.ReactNode; board?: number}> = ({
  t,
  id,
  glow = 1,
  poses = [P_TYPE, P_TYPE],
  screen,
  board = 1,
}) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="#0a0d14" />
    {/* whiteboard with a hand-drawn graph */}
    <rect x={150} y={420} width={780} height={420} rx={8} fill="#1d2330" stroke="#3a4560" strokeWidth={6} />
    <g opacity={0.75 * board}>
      <LinkGraph x={200} y={460} w={680} h={340} seed={`${id}-wb`} n={14} t={t} build={board} rank={0.6} color="#9fb4d8" hot={P.amberHot} edgeColor="#9fb4d8" />
    </g>
    <rect x={-200} y={1270} width={1480} height={900} fill="#07090e" />
    <ellipse cx={540} cy={1080} rx={520} ry={260} fill={P.blueHot} opacity={0.1 * glow} style={{filter: 'blur(50px)'}} />
    <Desk x0={-200} x1={1280} y={1270} color="#090b11" rim="#45537a" />
    {[0, 1].map((i) => (
      <VintageMonitor key={i} x={i ? 690 : 390} y={1070} s={0.48} id={`${id}-m${i}`} glow={glow}>
        {screen ? screen(i) : <ScreenPage seed={`${id}-p${i}`} />}
      </VintageMonitor>
    ))}
    <Seat x={130} y={1420} s={0.72} color="#06080c" rim="#26314a" />
    <Person x={130} y={1420} s={0.72} pose={poses[0]} outfit="modern" id={`${id}-a`} rim={P.amberHot} />
    <Seat x={950} y={1420} s={0.72} flip color="#06080c" rim="#26314a" />
    <Person x={950} y={1420} s={0.72} pose={poses[1]} outfit="modern" id={`${id}-b`} rim={P.blueHot} flip />
  </g>
);

/* ------------------------------------------------------------------------------------------------ */
/**
 * A small startup space: a converted garage with the roll-up door half open to daylight, a desk with a
 * beige monitor and improvised server shelves. `racks` 0..1 grows the hardware.
 */
export const StartupGarage: React.FC<{t: number; id: string; door?: number; racks?: number}> = ({t, id, door = 0.5, racks = 0.3}) => (
  <g>
    <rect x={-200} y={-200} width={1480} height={2320} fill="#16130f" />
    {/* roll-up door: daylight below it */}
    <defs>
      <linearGradient id={`${id}-day`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#bcd4ea" />
        <stop offset="0.62" stopColor="#f6e2bc" />
        <stop offset="0.63" stopColor="#7d8a5a" />
        <stop offset="1" stopColor="#c9b48a" />
      </linearGradient>
    </defs>
    <rect x={140} y={360} width={800} height={720} fill={`url(#${id}-day)`} />
    {/* driveway, a tree and a hedge outside */}
    <path d="M 420 1080 L 520 806 L 600 806 L 700 1080 Z" fill="#d8c8a6" />
    <rect x={190} y={760} width={150} height={60} rx={30} fill="#4f6a3e" />
    <rect x={760} y={770} width={170} height={52} rx={26} fill="#4f6a3e" />
    <rect x={826} y={600} width={14} height={180} fill="#5a4630" />
    <circle cx={833} cy={580} r={80} fill="#5f7d48" />
    <g>
      {Array.from({length: 12}, (_, i) => (
        <rect key={i} x={140} y={360 + i * 60 * (1 - door)} width={800} height={58 * (1 - door)} fill="#3a342c" stroke="#24201a" strokeWidth={3} />
      ))}
    </g>
    <rect x={120} y={340} width={840} height={20} fill="#2a241c" />
    <path d={`M 140 1080 L 940 1080 L 1280 1600 L -200 1600 Z`} fill="#f3dcb0" opacity={0.12 + 0.2 * door} />
    <rect x={-200} y={1080} width={1480} height={1100} fill="#0f0d0a" />
    <path d={`M 140 1080 L 940 1080 L 1280 1700 L -200 1700 Z`} fill="#ffe2b0" opacity={0.08 + 0.14 * door} />
    {/* racks along the right wall */}
    {[0, 1, 2].map((i) => {
      const v = interpolate(racks * 3 - i, [0, 1], [0, 1], clamp);
      return v > 0 ? (
        <g key={i} opacity={v}>
          <ServerRack x={830 + i * 130} y={1420 + i * 30} s={0.62 + i * 0.1} t={t} seed={`${id}-r${i}`} units={9} homemade />
        </g>
      ) : null;
    })}
    <Desk x0={-200} x1={620} y={1400} color="#0b0906" rim="#5a4630" />
    <VintageMonitor x={300} y={1200} s={0.55} id={`${id}-mon`} glow={1}>
      <ScreenPage seed={`${id}-page`} tone={0} />
    </VintageMonitor>
  </g>
);

/* ------------------------------------------------------------------------------------------------ */
/**
 * The 2003 photograph of Larry Page and Sergey Brin (CC BY 2.0, Ehud Kenan), shown as published:
 * full colour, cropped and panned, with its credit line always on screen while it is visible.
 * `focus` 0 = Page (left), 1 = Brin (right).
 */
const PHOTO = {src: 'historical-photos/page-brin-2003.jpg', w: 1541, h: 1073, page: [430, 450], brin: [1140, 470]} as const;
export const FounderPhoto: React.FC<{t: number; dur: number; focus: number; zoom: number; opacity?: number}> = ({t, focus, zoom, opacity = 1}) => {
  const fx = PHOTO.page[0] + (PHOTO.brin[0] - PHOTO.page[0]) * focus;
  const fy = PHOTO.page[1] + (PHOTO.brin[1] - PHOTO.page[1]) * focus;
  const scale = 1.75 * zoom; // image px → canvas px
  const left = 540 - fx * scale;
  const top = 900 - fy * scale;
  const sweep = interpolate(t, [4, 60], [-0.3, 1.3], clamp);
  return (
    <AbsoluteFill style={{background: '#05070b', opacity}}>
      <Img src={staticFile(T.ASSET + PHOTO.src)} style={{position: 'absolute', left, top, width: PHOTO.w * scale, height: PHOTO.h * scale, filter: 'contrast(1.05) saturate(0.95) brightness(0.95)'}} />
      <AbsoluteFill
        style={{
          background: `linear-gradient(105deg, rgba(255,230,190,0) ${sweep * 100 - 14}%, rgba(255,226,170,0.16) ${sweep * 100}%, rgba(255,230,190,0) ${sweep * 100 + 14}%)`,
          mixBlendMode: 'screen',
        }}
      />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,7,11,0.92) 0%, rgba(5,7,11,0.2) 26%, rgba(5,7,11,0) 40%, rgba(5,7,11,0) 66%, rgba(5,7,11,0.9) 84%, #05070b 100%)'}} />
    </AbsoluteFill>
  );
};

/** On-screen photo credit (required by CC BY 2.0). */
export const PhotoCredit: React.FC<{opacity?: number; y?: number}> = ({opacity = 1, y = 1380}) => (
  <div
    style={{
      position: 'absolute',
      top: y,
      width: '100%',
      textAlign: 'center',
      opacity,
      fontFamily: FONT.caption,
      fontWeight: 700,
      fontSize: 22,
      letterSpacing: '0.08em',
      color: 'rgba(230,236,248,0.8)',
      textShadow: '0 0 10px #000',
    }}
  >
    Photo: Ehud Kenan, 2003 · CC BY 2.0 · via Wikimedia Commons
  </div>
);

/** An archival image file from historical-photos/, shown as published on a lit card. */
export const ArchivalImage: React.FC<{file: string; x: number; y: number; w: number; h: number; opacity?: number; bg?: string; pad?: number; glow?: string}> = ({
  file,
  x,
  y,
  w,
  h,
  opacity = 1,
  bg = '#ffffff',
  pad = 30,
  glow = 'rgba(169,200,245,0.25)',
}) => (
  <div
    style={{
      position: 'absolute',
      left: x - w / 2 - pad,
      top: y - h / 2 - pad,
      width: w + pad * 2,
      height: h + pad * 2,
      background: bg,
      borderRadius: 18,
      opacity,
      boxShadow: `0 40px 90px rgba(0,0,0,0.8), 0 0 120px ${glow}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    <Img src={staticFile(T.ASSET + 'historical-photos/' + file)} style={{width: w, height: h, objectFit: 'contain'}} />
  </div>
);

/** HTML-free dark stage. */
export const Stage: React.FC<{tone?: string}> = ({tone = WEB.bg}) => <AbsoluteFill style={{background: tone}} />;
