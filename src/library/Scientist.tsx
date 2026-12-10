import React from 'react';

/**
 * 1920s scientist character rig (profile, facing +x). Feet on y=0, ~940 units tall at s=1.
 * Clothing (consistent everywhere): long white lab coat over dark waistcoat, bow tie, dark trousers,
 * leather shoes, slicked-back hair. Rendered as a backlit silhouette with a rim light so the face
 * is never readable before the reveal.
 * Angles are degrees; for limbs 0 = hanging straight down, positive = swung forward.
 */
export type Pose = {
  lean: number; // torso forward lean
  head: number; // head tilt down (+)
  bob: number; // vertical hip offset (px, + = down)
  hipDrop: number; // for sitting/crouch (px)
  fThigh: number; fKnee: number; bThigh: number; bKnee: number; // front/back leg
  fShoulder: number; fElbow: number; bShoulder: number; bElbow: number; // arms (elbow = extra forward bend)
  coatFlare: number; // hem swing
};

export const STAND: Pose = {lean: 2, head: 4, bob: 0, hipDrop: 0, fThigh: 2, fKnee: 0, bThigh: -2, bKnee: 0, fShoulder: 4, fElbow: 10, bShoulder: -2, bElbow: 8, coatFlare: 0};
export const LEAN_BENCH: Pose = {...STAND, lean: 22, head: 22, fShoulder: 38, fElbow: 30, bShoulder: 30, bElbow: 34};
export const HOLD_DISH: Pose = {...STAND, lean: 6, head: -6, fShoulder: 62, fElbow: 70, bShoulder: 14, bElbow: 20};
export const MICROSCOPE: Pose = {...STAND, lean: 34, head: 26, fShoulder: 52, fElbow: 46, bShoulder: 40, bElbow: 58, fThigh: 4, bThigh: -4};

/** Walk cycle pose at phase p (radians). */
export const walkPose = (p: number, amount = 1): Pose => ({
  lean: 5,
  head: 3,
  bob: -Math.abs(Math.cos(p)) * 10 * amount + 5 * amount,
  hipDrop: 0,
  fThigh: Math.sin(p) * 24 * amount,
  fKnee: Math.max(0, -Math.cos(p)) * 34 * amount + 4,
  bThigh: -Math.sin(p) * 24 * amount,
  bKnee: Math.max(0, Math.cos(p)) * 34 * amount + 4,
  fShoulder: -Math.sin(p) * 18 * amount + 4,
  fElbow: 14 + Math.max(0, -Math.sin(p)) * 10,
  bShoulder: Math.sin(p) * 18 * amount,
  bElbow: 14 + Math.max(0, Math.sin(p)) * 10,
  coatFlare: Math.sin(p * 2) * 4 * amount,
});

export const mixPose = (a: Pose, b: Pose, t: number): Pose => {
  const o = {} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((k) => (o[k] = a[k] + (b[k] - a[k]) * t));
  return o;
};

const THIGH = 235;
const SHIN = 225;
const UPPER = 165;
const FORE = 150;
const TORSO = 320;

type Palette = {coat: string; coatShade: string; trousers: string; skin: string; hair: string; vest: string; shoe: string; line: string};
const DARK: Palette = {coat: '#2a2f33', coatShade: '#1a1e21', trousers: '#0b0d0f', skin: '#17120f', hair: '#0a0908', vest: '#0f1215', shoe: '#060606', line: 'rgba(0,0,0,0.55)'};
const mono = (c: string): Palette => ({coat: c, coatShade: c, trousers: c, skin: c, hair: c, vest: c, shoe: c, line: 'transparent'});

const Leg: React.FC<{thigh: number; knee: number; pal: Palette; back?: boolean}> = ({thigh, knee, pal, back}) => (
  <g transform={`rotate(${-thigh})`}>
    <path d={`M -34 -10 L 32 -10 L 26 ${THIGH} L -26 ${THIGH} Z`} fill={back ? pal.coatShade === pal.coat ? pal.trousers : '#07090a' : pal.trousers} />
    <g transform={`translate(0 ${THIGH}) rotate(${knee})`}>
      <path d={`M -26 -4 L 26 -4 L 22 ${SHIN} L -22 ${SHIN} Z`} fill={back ? (pal.coatShade === pal.coat ? pal.trousers : '#07090a') : pal.trousers} />
      <g transform={`translate(0 ${SHIN}) rotate(${-knee + thigh})`}>
        <path d="M -24 -6 L 24 -8 Q 62 -6 74 6 Q 76 14 66 16 L -26 16 Q -30 6 -24 -6 Z" fill={pal.shoe} />
      </g>
    </g>
  </g>
);

const Arm: React.FC<{shoulder: number; elbow: number; pal: Palette; back?: boolean; prop?: React.ReactNode}> = ({shoulder, elbow, pal, back, prop}) => (
  <g transform={`rotate(${-shoulder})`}>
    <path d={`M -30 -12 Q 0 -26 30 -12 L 25 ${UPPER} L -23 ${UPPER} Z`} fill={back ? pal.coatShade : pal.coat} />
    <g transform={`translate(0 ${UPPER}) rotate(${-elbow})`}>
      <path d={`M -24 -6 L 24 -6 L 20 ${FORE} L -19 ${FORE} Z`} fill={back ? pal.coatShade : pal.coat} />
      <path d={`M -20 ${FORE - 18} L 21 ${FORE - 18} L 20 ${FORE} L -19 ${FORE} Z`} fill={pal.coatShade} />
      <g transform={`translate(0 ${FORE + 4})`}>
        <path d="M -16 -4 L 16 -4 Q 22 20 14 40 Q 4 50 -8 44 Q -18 30 -16 -4 Z" fill={pal.skin} />
        <path d="M 14 6 Q 30 18 22 30" stroke={pal.skin} strokeWidth={10} fill="none" strokeLinecap="round" />
        {prop && <g transform={`translate(4 34) rotate(${shoulder + elbow})`}>{prop}</g>}
      </g>
    </g>
  </g>
);

const Body: React.FC<{pose: Pose; pal: Palette; prop?: React.ReactNode}> = ({pose, pal, prop}) => {
  const hipY = -(THIGH + SHIN + 16) + pose.bob + pose.hipDrop;
  return (
    <g transform={`translate(0 ${hipY})`}>
      {/* back leg + back arm sit behind torso */}
      <Leg thigh={pose.bThigh} knee={pose.bKnee} pal={pal} back />
      <g transform={`rotate(${pose.lean}) translate(0 ${-TORSO + 30})`}>
        <Arm shoulder={pose.bShoulder} elbow={pose.bElbow} pal={pal} back />
      </g>
      <Leg thigh={pose.fThigh} knee={pose.fKnee} pal={pal} />
      <g transform={`rotate(${pose.lean})`}>
        {/* coat: shoulders to below knee, flares with walk */}
        <path
          d={`M -58 ${-TORSO + 14} Q -66 ${-TORSO + 120} -64 -40 L ${-78 - pose.coatFlare} 250 L ${64 + pose.coatFlare} 250 L 52 -40 Q 58 ${-TORSO + 120} 46 ${-TORSO + 18} Q 0 ${-TORSO - 6} -58 ${-TORSO + 14} Z`}
          fill={pal.coat}
        />
        {/* waistcoat + shirt front glimpse */}
        <path d={`M 26 ${-TORSO + 28} L 48 ${-TORSO + 30} L 50 -30 L 30 -20 Z`} fill={pal.vest} />
        {/* coat details */}
        <path d={`M 22 ${-TORSO + 24} L 34 ${-TORSO + 120} L 30 248`} stroke={pal.line} strokeWidth={3} fill="none" />
        <path d={`M -58 60 L -18 60`} stroke={pal.line} strokeWidth={3} />
        <path d={`M -62 ${-TORSO + 40} Q -30 ${-TORSO + 70} -10 ${-TORSO + 140}`} stroke={pal.line} strokeWidth={2} fill="none" opacity={0.6} />
        {/* collar + bow tie */}
        <path d={`M -10 ${-TORSO + 4} L 40 ${-TORSO + 10} L 48 ${-TORSO + 34} L 18 ${-TORSO + 40} Z`} fill={pal.coatShade} />
        <path d={`M 44 ${-TORSO + 22} l 16 -10 l 0 22 Z M 44 ${-TORSO + 22} l -10 -9 l 0 18 Z`} fill={pal.vest} />
        {/* neck + head */}
        <g transform={`translate(12 ${-TORSO + 6})`}>
          <path d="M -18 0 L -16 -50 L 22 -50 L 26 0 Z" fill={pal.skin} />
          <g transform={`translate(4 -50) rotate(${pose.head})`}>
            {/* skull + face profile (nose, brow, chin) */}
            <path d="M -48 -40 Q -52 -112 4 -122 Q 54 -124 60 -76 Q 62 -60 60 -52 L 74 -30 Q 76 -24 64 -22 Q 62 -8 58 0 Q 54 14 36 16 Q 10 18 -14 6 Q -44 -6 -48 -40 Z" fill={pal.skin} />
            {/* slicked hair */}
            <path d="M -52 -46 Q -58 -118 6 -128 Q 56 -130 62 -82 Q 34 -104 -4 -100 Q -30 -96 -40 -40 Z" fill={pal.hair} />
            {/* ear */}
            <ellipse cx={-6} cy={-50} rx={10} ry={16} fill={pal.skin} stroke={pal.line} strokeWidth={2} />
          </g>
        </g>
        {/* front arm */}
        <g transform={`translate(0 ${-TORSO + 30})`}>
          <Arm shoulder={pose.fShoulder} elbow={pose.fElbow} pal={pal} prop={prop} />
        </g>
      </g>
    </g>
  );
};

/** Rim-lit silhouette character. `rim` = light from the left/back, never on the face side. */
export const Scientist: React.FC<{
  x: number;
  y: number;
  s?: number;
  pose: Pose;
  id: string;
  rim?: string;
  rimWidth?: number;
  flip?: boolean;
  prop?: React.ReactNode;
  opacity?: number;
}> = ({x, y, s = 1, pose, id, rim = '#ffc27a', rimWidth = 7, flip = false, prop, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
    <defs>
      <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={-800} y={-1400} width={1600} height={1600}>
        <Body pose={pose} pal={mono('#fff')} />
      </mask>
      <linearGradient id={`${id}-coat`} x1="0" x2="1" y1="0" y2="0.3">
        <stop offset="0" stopColor="#4a4f52" />
        <stop offset="0.45" stopColor="#262b2f" />
        <stop offset="1" stopColor="#111417" />
      </linearGradient>
      <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation={10} />
      </filter>
    </defs>
    {/* soft bloom of the rim */}
    <g opacity={0.35} filter={`url(#${id}-glow)`} transform={`translate(${-rimWidth * 0.6} 0)`}>
      <Body pose={pose} pal={mono(rim)} />
    </g>
    <g mask={`url(#${id}-m)`}>
      <rect x={-800} y={-1400} width={1600} height={1600} fill={rim} />
      <g transform={`translate(${rimWidth} ${rimWidth * 0.35})`}>
        <Body pose={pose} pal={{...DARK, coat: `url(#${id}-coat)`}} />
      </g>
    </g>
    {/* hand-held prop rides the same skeleton but is drawn outside the silhouette mask */}
    {prop && (
      <g transform={`translate(${rimWidth} ${rimWidth * 0.35})`}>
        <Body pose={pose} pal={mono('transparent')} prop={prop} />
      </g>
    )}
  </g>
);
