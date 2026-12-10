import React from 'react';
import {random} from 'remotion';
import {noise1} from '../../../src/engine/fx';
import {P} from './look';

// Candle and NotebookPage now live in the shared library; re-exported for this story's scenes.
export {Candle, NotebookPage} from '../../../src/library/Props';

/**
 * 1840s operating theatre, drawn as an ARTISTIC RECREATION (not a copy of any photograph): a domed room with
 * a skylight, steep tiers of standing/seated spectators behind wooden rails, a wooden floor and, in the
 * middle, a padded operating chair-table. All pieces are SVG and take canvas px (1080x1920).
 */

/** Dome, skylight and back wall. `day` = skylight brightness. */
export const TheaterShell: React.FC<{id: string; day?: number; tone?: 'gold' | 'blue'}> = ({id, day = 1, tone = 'gold'}) => {
  const sky = tone === 'blue' ? '#cfe6f5' : '#f4e3c0';
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-wall`} cx="0.5" cy="0.25" r="0.85">
          <stop offset="0" stopColor={tone === 'blue' ? '#2a3440' : '#3b2e22'} />
          <stop offset="0.6" stopColor="#15110d" />
          <stop offset="1" stopColor="#070605" />
        </radialGradient>
        <radialGradient id={`${id}-sky`}>
          <stop offset="0" stopColor={sky} stopOpacity={0.95 * day} />
          <stop offset="0.6" stopColor={sky} stopOpacity={0.35 * day} />
          <stop offset="1" stopColor={sky} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={-300} y={-300} width={1680} height={2520} fill={`url(#${id}-wall)`} />
      {/* dome ribs */}
      {Array.from({length: 9}, (_, i) => {
        const x = -260 + i * 200;
        return <path key={i} d={`M 540 150 Q ${(540 + x) / 2} ${120 - Math.abs(x - 540) * 0.05} ${x} 520`} stroke="#2a2119" strokeWidth={10} fill="none" opacity={0.7} />;
      })}
      <path d="M -300 520 Q 540 330 1380 520" stroke="#2e241b" strokeWidth={18} fill="none" />
      {/* skylight / oculus */}
      <ellipse cx={540} cy={150} rx={250} ry={70} fill={`url(#${id}-sky)`} />
      <ellipse cx={540} cy={150} rx={170} ry={44} fill="none" stroke="#3a2d20" strokeWidth={10} />
      {Array.from({length: 8}, (_, i) => (
        <line key={i} x1={540} y1={150} x2={540 + Math.cos((i * Math.PI) / 4) * 170} y2={150 + Math.sin((i * Math.PI) / 4) * 44} stroke="#3a2d20" strokeWidth={5} />
      ))}
    </g>
  );
};

/** Heads-and-shoulders silhouette, rim-lit from above. */
const Spectator: React.FC<{x: number; y: number; r: number; rim: string; tilt: number; hat?: boolean; rimO: number}> = ({x, y, r, rim, tilt, hat, rimO}) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt})`}>
    <path d={`M ${-r * 2.1} ${r * 3.2} Q ${-r * 2} ${r * 1.2} ${-r * 0.7} ${r * 0.95} L ${r * 0.7} ${r * 0.95} Q ${r * 2} ${r * 1.2} ${r * 2.1} ${r * 3.2} Z`} fill="#0b0908" />
    <path d={`M ${-r * 0.4} ${r * 1.0} L 0 ${r * 1.5} L ${r * 0.4} ${r * 1.0}`} fill="#bfb3a0" opacity={0.25} />
    <ellipse cx={0} cy={0} rx={r * 0.82} ry={r} fill="#0e0b09" />
    {hat && <path d={`M ${-r * 0.7} ${-r * 0.6} L ${-r * 0.6} ${-r * 1.9} L ${r * 0.6} ${-r * 1.9} L ${r * 0.7} ${-r * 0.6} Z M ${-r * 1.1} ${-r * 0.6} L ${r * 1.1} ${-r * 0.6}`} fill="#0b0908" stroke="#0b0908" strokeWidth={r * 0.2} />}
    <path d={`M ${-r * 0.7} ${-r * 0.55} Q 0 ${-r * 1.25} ${r * 0.7} ${-r * 0.55}`} stroke={rim} strokeWidth={Math.max(2, r * 0.14)} fill="none" opacity={rimO} />
    <path d={`M ${-r * 1.9} ${r * 1.6} Q ${-r * 1.2} ${r * 1.05} ${-r * 0.5} ${r * 1.0}`} stroke={rim} strokeWidth={Math.max(1.5, r * 0.1)} fill="none" opacity={rimO * 0.7} />
  </g>
);

/**
 * Tiered gallery: `rows` curved tiers of spectators behind rails. lean 0..1 = everyone leans toward the
 * centre (forward and down). `fill` 0..1 = how many seats are taken (the room filling up).
 */
export const Gallery: React.FC<{id: string; t: number; rows?: number; top?: number; step?: number; lean?: number; fill?: number; rim?: string; rimO?: number}> = ({
  id,
  t,
  rows = 6,
  top = 470,
  step = 118,
  lean = 0,
  fill = 1,
  rim = P.candle,
  rimO = 0.55,
}) => (
  <g>
    {Array.from({length: rows}, (_, k) => {
      const y = top + k * step;
      const r = 17 + k * 3.2;
      const n = 13 - Math.floor(k / 2);
      const bow = 60 + k * 10;
      const arcY = (x: number) => y + bow * (1 - Math.pow((x - 540) / 820, 2)) - bow;
      return (
        <g key={k}>
          {/* tier step */}
          <path d={`M -300 ${arcY(-300) + r * 2.6} Q 540 ${y + r * 2.6 + bow} 1380 ${arcY(1380) + r * 2.6} L 1380 ${arcY(1380) + step + 20} Q 540 ${y + step + bow + 20} -300 ${arcY(-300) + step + 20} Z`} fill={k % 2 ? '#1a140f' : '#1e1711'} />
          {Array.from({length: n}, (_, i) => {
            if (random(`${id}-f-${k}-${i}`) > fill) return null;
            const x = -120 + ((i + 0.5 + (random(`${id}-x-${k}-${i}`) - 0.5) * 0.5) / n) * 1320;
            const ln = lean * (8 + k * 2) * (0.6 + 0.4 * random(`${id}-l-${k}-${i}`));
            const dx = (540 - x) * 0.012 * lean;
            const bob = noise1(t * 0.03 + i, k) * 1.5;
            return (
              <Spectator
                key={i}
                x={x + dx}
                y={arcY(x) + ln + bob}
                r={r}
                rim={rim}
                rimO={rimO}
                tilt={(540 - x) * 0.01 * lean + noise1(t * 0.02, i + k) * 2}
                hat={random(`${id}-h-${k}-${i}`) > 0.86}
              />
            );
          })}
          {/* rail with balusters */}
          <path d={`M -300 ${arcY(-300) + r * 2.4} Q 540 ${y + r * 2.4 + bow} 1380 ${arcY(1380) + r * 2.4}`} stroke="#4a3624" strokeWidth={7} fill="none" />
          <path d={`M -300 ${arcY(-300) + r * 2.4 - 3} Q 540 ${y + r * 2.4 + bow - 3} 1380 ${arcY(1380) + r * 2.4 - 3}`} stroke={rim} strokeWidth={1.5} fill="none" opacity={rimO * 0.5} />
        </g>
      );
    })}
  </g>
);

/** Floor of the theatre: a round, lit wooden floor (elliptical in perspective). */
export const TheaterFloor: React.FC<{y?: number; light?: number; tone?: string}> = ({y = 1420, light = 1, tone = P.candle}) => (
  <g>
    <rect x={-300} y={y - 40} width={1680} height={900} fill="#0f0b08" />
    <ellipse cx={540} cy={y + 60} rx={760} ry={190} fill="#22180f" />
    {Array.from({length: 14}, (_, i) => (
      <line key={i} x1={-220 + i * 120} y1={y - 120} x2={-600 + i * 180} y2={y + 260} stroke="#120d09" strokeWidth={4} opacity={0.6} />
    ))}
    <ellipse cx={540} cy={y + 50} rx={420} ry={110} fill={tone} opacity={0.16 * light} style={{filter: 'blur(30px)'}} />
  </g>
);

/**
 * Padded operating chair-table (side view, head end on the right). Feet on y, the pad top at y - 322*s.
 * `back` 0..1 raises the head section (hinged at x = 90) from flat to a reclined chair.
 */
export const HINGE = 90;
export const OpTable: React.FC<{x: number; y: number; s?: number; back?: number; rim?: string}> = ({x, y, s = 1, back = 0.35, rim = P.candle}) => {
  const ang = -back * 38;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* turned legs */}
      {[-250, -90, 70].map((lx, i) => (
        <g key={i} opacity={i === 1 ? 0.6 : 1}>
          <rect x={lx - 11} y={-300} width={22} height={300} rx={6} fill="#24170e" />
          <ellipse cx={lx} cy={-210} rx={17} ry={9} fill="#2e1e12" />
          <ellipse cx={lx} cy={-80} rx={17} ry={9} fill="#2e1e12" />
        </g>
      ))}
      {/* the head section's support strut */}
      <path d={`M ${HINGE + 120} -300 L ${HINGE + 60} -180 L ${HINGE - 40} -180`} stroke="#24170e" strokeWidth={14} fill="none" opacity={back > 0.1 ? 1 : 0} />
      <rect x={-290} y={-300} width={HINGE + 290} height={34} rx={8} fill="#2a1a10" />
      <rect x={-286} y={-322} width={HINGE + 282} height={30} rx={14} fill="#3e2416" />
      <path d={`M -282 -320 L ${HINGE} -320`} stroke={rim} strokeWidth={3} opacity={0.5} />
      {/* raisable head section */}
      <g transform={`translate(${HINGE} -300) rotate(${ang})`}>
        <rect x={0} y={-22} width={250} height={34} rx={8} fill="#2a1a10" />
        <rect x={4} y={-44} width={244} height={30} rx={14} fill="#3e2416" />
        <path d="M 8 -42 L 244 -42" stroke={rim} strokeWidth={3} opacity={0.5} />
      </g>
    </g>
  );
};

/**
 * The patient, lying on the OpTable (same x, y, s). Side view, face up, head to the right; anonymous (no face
 * detail, only a profile edge). `breathe` drives a slow chest rise; `lift` 0..1 raises the head (awake);
 * `grip` lowers the near hand to the table edge.
 */
export const Patient: React.FC<{x: number; y: number; s?: number; back?: number; breathe?: number; lift?: number; rim?: string; grip?: number}> = ({x, y, s = 1, back = 0.35, breathe = 0, lift = 0, rim = P.candle, grip = 0}) => {
  const ang = -back * 38;
  const chest = Math.sin(breathe) * 4;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* legs + hips on the flat section (trousers), shoes at the foot end */}
      <path d={`M -262 -324 L -262 -366 Q -150 -374 -40 -372 Q 30 -392 ${HINGE + 6} -388 L ${HINGE + 6} -324 Z`} fill="#2b231c" />
      <path d="M -150 -372 Q -120 -384 -96 -372" stroke="#4a3c30" strokeWidth={3} fill="none" />
      <path d={`M -262 -366 Q -150 -374 -40 -372 Q 30 -392 ${HINGE + 6} -388`} stroke={rim} strokeWidth={3} fill="none" opacity={0.55} />
      <path d="M -282 -324 L -282 -392 Q -268 -400 -258 -388 L -256 -324 Z" fill="#0d0a08" />
      <g transform={`translate(${HINGE} -322) rotate(${ang})`}>
        {/* torso: linen shirt from hips to shoulders */}
        <path d={`M -4 0 L -4 -64 Q 60 ${-84 - chest} 150 ${-80 - chest} Q 200 ${-76 - chest} 206 -46 L 206 0 Z`} fill={P.linen} />
        <path d={`M -4 -64 Q 60 ${-84 - chest} 150 ${-80 - chest} Q 200 ${-76 - chest} 206 -46`} stroke={rim} strokeWidth={3.5} fill="none" opacity={0.75} />
        <path d="M 40 -50 Q 90 -40 140 -54 M 70 -30 Q 120 -24 170 -34" stroke="#a89c86" strokeWidth={3} fill="none" opacity={0.7} />
        {/* pillow */}
        <rect x={196} y={-40} width={90} height={38} rx={18} fill="#e8e0d0" />
        {/* near arm: upper arm along the body, forearm on the belly, or reaching for the table edge */}
        <path d={`M 176 -50 L 104 -36 L ${40 - grip * 20} ${-50 + grip * 70}`} stroke="#cfc4b0" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx={34 - grip * 20} cy={-50 + grip * 76} r={14} fill="#9a7a60" />
        {/* neck + head, face up */}
        <g transform={`translate(214 -52) rotate(${-lift * 30})`}>
          <rect x={-8} y={-16} width={30} height={26} fill="#8a6a52" />
          <ellipse cx={46} cy={-20} rx={40} ry={34} fill="#8a6a52" />
          <path d="M 50 -54 Q 92 -48 86 -6 Q 70 10 52 8 Q 76 -20 50 -54 Z" fill="#1a130d" />
          <path d="M 14 -38 Q 20 -58 40 -56 L 36 -64 Q 44 -60 48 -54" stroke="#6e5442" strokeWidth={6} fill="none" strokeLinecap="round" />
          <path d="M 8 -30 Q 26 -64 60 -56 Q 90 -46 88 -10" stroke={rim} strokeWidth={4} fill="none" opacity={0.8} />
        </g>
      </g>
    </g>
  );
};

/** Canvas position of the patient's face (for props held to it), given the same x, y, s, back. */
export const faceAt = (x: number, y: number, s: number, back: number): [number, number] => {
  const a = (-back * 38 * Math.PI) / 180;
  const lx = 214 + 40;
  const ly = -70;
  return [x + s * (HINGE + lx * Math.cos(a) - ly * Math.sin(a)), y + s * (-322 + lx * Math.sin(a) + ly * Math.cos(a))];
};

/** Close-up: a hand gripping the edge of the padded table. grip 0..1 tightens and trembles the fingers. */
export const GripHand: React.FC<{x: number; y: number; s?: number; grip: number; t: number; rim?: string; id: string}> = ({x, y, s = 1, grip, t, rim = P.candle, id}) => {
  const tremble = grip * noise1(t * 0.9, 3) * 2.2;
  const curl = grip * 14;
  return (
    <g transform={`translate(${x} ${y + tremble}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-skin`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#a8846a" />
          <stop offset="1" stopColor="#5a4030" />
        </linearGradient>
        <linearGradient id={`${id}-pad`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#5a3420" />
          <stop offset="1" stopColor="#2a160c" />
        </linearGradient>
      </defs>
      {/* table: leather pad top + wooden front edge */}
      <rect x={-900} y={-120} width={1800} height={120} fill={`url(#${id}-pad)`} />
      <path d="M -900 -120 L 900 -120" stroke={rim} strokeWidth={4} opacity={0.55} />
      {Array.from({length: 9}, (_, i) => (
        <circle key={i} cx={-860 + i * 220} cy={-14} r={7} fill="#8a6a3a" opacity={0.7} />
      ))}
      <rect x={-900} y={0} width={1800} height={150} fill="#24160c" />
      <rect x={-900} y={0} width={1800} height={6} fill="#6b4a2a" opacity={0.8} />
      {/* sleeve and wrist from the top */}
      <path d="M -330 -520 Q -250 -400 -150 -250 L -10 -300 Q -90 -440 -150 -560 Z" fill="#cfc4b0" />
      <path d="M -330 -520 Q -250 -400 -150 -250" stroke={rim} strokeWidth={4} fill="none" opacity={0.6} />
      <path d="M -150 -250 Q -120 -200 -60 -150 L 60 -150 Q 40 -230 -10 -300 Z" fill={`url(#${id}-skin)`} />
      {/* back of the hand on the pad */}
      <path d={`M -120 -170 Q -80 -205 40 -200 Q 150 -190 210 -140 L 210 -110 L -110 -110 Z`} fill={`url(#${id}-skin)`} />
      {/* tendons tighten with the grip */}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M ${-40 + i * 10} -190 Q ${20 + i * 40} ${-170 - grip * 6} ${70 + i * 42} -125`} stroke="#c9a488" strokeWidth={3} fill="none" opacity={0.25 + grip * 0.35} />
      ))}
      {/* four fingers over the edge */}
      {[0, 1, 2, 3].map((i) => {
        const fx = 70 + i * 44;
        const len = 130 - Math.abs(i - 1.3) * 16 - curl;
        return (
          <g key={i}>
            <path d={`M ${fx - 19} -130 Q ${fx - 22} -40 ${fx - 16} ${len - 120} Q ${fx} ${len - 100} ${fx + 16} ${len - 120} Q ${fx + 22} -40 ${fx + 19} -130 Z`} fill={`url(#${id}-skin)`} stroke="#3a2618" strokeWidth={2} />
            <ellipse cx={fx} cy={-118} rx={17} ry={10} fill={grip > 0.5 ? '#d8b8a0' : '#b8927a'} opacity={0.7} />
            <path d={`M ${fx - 17} -128 Q ${fx} -140 ${fx + 17} -128`} stroke={rim} strokeWidth={3} fill="none" opacity={0.7} />
          </g>
        );
      })}
      {/* thumb on top */}
      <path d="M -60 -160 Q -10 -130 40 -138 Q 60 -142 58 -128 Q 20 -110 -60 -122 Z" fill="#94735a" />
      <path d="M -120 -170 Q -80 -205 40 -200 Q 150 -190 210 -140" stroke={rim} strokeWidth={4} fill="none" opacity={0.75} />
    </g>
  );
};

/** Open wooden instrument case lined with dark velvet: generic, non-graphic steel instruments that glint. */
export const InstrumentCase: React.FC<{x: number; y: number; s?: number; open: number; glint: number; id: string}> = ({x, y, s = 1, open, glint, id}) => {
  const lid = 1 - open;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <linearGradient id={`${id}-steel`} x1="0" x2="1">
          <stop offset="0" stopColor="#7d8a92" />
          <stop offset={Math.max(0, Math.min(1, glint - 0.08))} stopColor="#9aa8b0" />
          <stop offset={Math.max(0, Math.min(1, glint))} stopColor="#ffffff" />
          <stop offset={Math.max(0, Math.min(1, glint + 0.08))} stopColor="#9aa8b0" />
          <stop offset="1" stopColor="#6d7a82" />
        </linearGradient>
      </defs>
      <rect x={-400} y={-150} width={800} height={300} rx={16} fill="#2a1a10" />
      <rect x={-380} y={-130} width={760} height={260} rx={10} fill="#1f2a22" />
      {/* instruments: long ebony-handled probes and forceps, all closed / at rest */}
      {[-90, -40, 10, 60, 105].map((yy, i) => (
        <g key={i} transform={`translate(${-330 + (i % 2) * 30} ${yy})`}>
          <rect x={0} y={-8} width={220} height={16} rx={8} fill="#141010" />
          <rect x={10} y={-4} width={200} height={3} fill="#3a3030" />
          <path d={i === 2 ? 'M 220 -6 L 520 -2 L 530 0 L 520 2 L 220 6 Z' : 'M 220 -4 L 560 -1 Q 570 0 560 1 L 220 4 Z'} fill={`url(#${id}-steel)`} />
          <rect x={200} y={-10} width={24} height={20} rx={4} fill="#8b8b80" />
        </g>
      ))}
      {/* lid, hinged at the top edge */}
      <g transform={`translate(0 -150) scale(1 ${lid * 1 - open * 0.25})`}>
        <rect x={-400} y={0} width={800} height={300} rx={16} fill="#3a2414" />
        <rect x={-370} y={30} width={740} height={240} rx={12} fill="none" stroke="#6b4a2a" strokeWidth={4} />
      </g>
      <path d="M -400 -150 L 400 -150" stroke={P.candle} strokeWidth={3} opacity={0.5} />
    </g>
  );
};

/**
 * Recreation of a glass-globe ether inhaler of the 1846 type (glass sphere with a sponge, stoppered neck,
 * brass valve and mouthpiece). Used in the dramatised scenes; the real object appears as an archival photo.
 */
export const GlobeInhaler: React.FC<{x: number; y: number; s?: number; rot?: number; lit?: number; id: string; flip?: boolean}> = ({x, y, s = 1, rot = 0, lit = 1, id, flip}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <defs>
      <radialGradient id={`${id}-glass`} cx="0.35" cy="0.3" r="0.8">
        <stop offset="0" stopColor="#ffffff" stopOpacity={0.55 * lit} />
        <stop offset="0.35" stopColor="#cfe6f0" stopOpacity={0.12} />
        <stop offset="0.85" stopColor="#9fc0cf" stopOpacity={0.18} />
        <stop offset="1" stopColor="#e8f6ff" stopOpacity={0.5 * lit} />
      </radialGradient>
      <linearGradient id={`${id}-brass`} x1="0" x2="0" y1="0" y2="1">
        <stop offset="0" stopColor="#f0c878" />
        <stop offset="0.5" stopColor="#9a6a2a" />
        <stop offset="1" stopColor="#4a3010" />
      </linearGradient>
      <clipPath id={`${id}-in`}>
        <circle r={78} />
      </clipPath>
    </defs>
    {/* liquid + sponge inside */}
    <g clipPath={`url(#${id}-in)`}>
      <rect x={-90} y={34} width={180} height={60} fill="#e8d9a8" opacity={0.35} />
      <path d="M -50 40 Q -40 6 -4 14 Q 30 0 50 30 Q 40 50 0 48 Q -40 56 -50 40 Z" fill="#c9a865" opacity={0.75} />
    </g>
    <circle r={80} fill={`url(#${id}-glass)`} stroke="rgba(235,250,255,0.6)" strokeWidth={2.5} />
    <path d="M -50 -40 Q -30 -64 6 -66" stroke="#fff" strokeOpacity={0.7 * lit} strokeWidth={5} fill="none" strokeLinecap="round" />
    {/* stoppered neck (upper left) */}
    <g transform="rotate(-45) translate(0 -80)">
      <rect x={-22} y={-40} width={44} height={44} rx={6} fill={`url(#${id}-glass)`} stroke="rgba(235,250,255,0.6)" strokeWidth={2} />
      <rect x={-18} y={-52} width={36} height={18} rx={4} fill="#c9b79a" />
    </g>
    {/* brass valve + mouthpiece (right) */}
    <rect x={70} y={-18} width={70} height={36} rx={8} fill={`url(#${id}-brass)`} />
    <circle cx={150} cy={0} r={26} fill={`url(#${id}-brass)`} />
    <rect x={146} y={-70} width={8} height={46} fill="#7a5420" />
    <rect x={120} y={-76} width={60} height={12} rx={6} fill={`url(#${id}-brass)`} />
    <path d="M 172 -14 L 250 -18 Q 262 -18 262 -6 L 262 6 Q 262 18 250 18 L 172 14 Z" fill={`url(#${id}-brass)`} />
    <rect x={256} y={-22} width={22} height={44} rx={8} fill="#5a3a14" />
    <path d="M 74 -16 L 276 -20" stroke="#ffe3a3" strokeWidth={2} opacity={0.6 * lit} />
  </g>
);

/**
 * Recreation of a large 1820s granite hospital building with a columned portico and a central dome with a
 * skylight (the type of building the 1846 demonstration took place in). Base at y.
 */
export const HospitalFacade: React.FC<{x: number; y: number; s?: number; light?: number; t: number}> = ({x, y, s = 1, light = 1, t}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {/* wings */}
    <rect x={-520} y={-420} width={1040} height={420} fill="#2c2a28" />
    <rect x={-520} y={-430} width={1040} height={16} fill="#3a3734" />
    {/* windows */}
    {Array.from({length: 2}, (_, row) =>
      [-460, -390, -320, 250, 320, 390].map((wx, i) => {
        const on = random(`hw-${row}-${i}`) > 0.4;
        return <rect key={`${row}-${i}`} x={wx} y={-360 + row * 170} width={44} height={96} fill={on ? P.candle : '#14161a'} opacity={on ? 0.55 * light * (0.85 + 0.15 * noise1(t * 0.05, i + row * 7)) : 1} />;
      }),
    )}
    {/* portico */}
    <rect x={-250} y={-470} width={500} height={470} fill="#34312d" />
    <path d="M -280 -470 L 0 -600 L 280 -470 Z" fill="#3c3935" stroke="#4a4640" strokeWidth={6} />
    <path d="M -230 -480 L 0 -580 L 230 -480 Z" fill="#2e2b28" />
    {Array.from({length: 8}, (_, i) => (
      <g key={i}>
        <rect x={-230 + i * 62} y={-460} width={26} height={430} fill="#4a4640" />
        <rect x={-236 + i * 62} y={-470} width={38} height={14} fill="#55504a" />
        <rect x={-230 + i * 62} y={-460} width={6} height={430} fill="#6a645c" opacity={0.6} />
      </g>
    ))}
    <rect x={-280} y={-30} width={560} height={30} fill="#3c3935" />
    {/* dome on a drum, with skylight */}
    <rect x={-120} y={-700} width={240} height={110} fill="#33302c" />
    {Array.from({length: 5}, (_, i) => (
      <rect key={i} x={-100 + i * 44} y={-684} width={20} height={70} fill={P.candle} opacity={0.4 * light} />
    ))}
    <path d="M -140 -700 Q -140 -850 0 -860 Q 140 -850 140 -700 Z" fill="#3a3632" />
    <path d="M -140 -700 Q -140 -850 0 -860" stroke="#6a645c" strokeWidth={4} fill="none" opacity={0.6} />
    <rect x={-20} y={-900} width={40} height={44} fill="#3a3632" />
    <ellipse cx={0} cy={-900} rx={26} ry={8} fill="#4a4640" />
    <rect x={-560} y={0} width={1120} height={40} fill="#1e1c1a" />
  </g>
);
