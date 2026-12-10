import React from 'react';

/**
 * 1870s character rig (profile, facing +x). Feet on y=0, ~940 units tall at s=1.
 * Two fixed character designs, used identically in every scene (see the CharacterSheet still):
 *  - 'inventor': knee-length frock coat, waistcoat, high collar + bow tie, wavy swept hair, full beard.
 *  - 'listener': shirt sleeves rolled to the elbow, waistcoat, no coat, short hair, moustache.
 * Always rendered as a back-lit silhouette with a rim light, so no face is ever readable.
 * Angles are degrees; for limbs 0 = hanging straight down, positive = swung forward.
 */
export type Pose = {
  lean: number;
  head: number;
  bob: number;
  fThigh: number; fKnee: number; bThigh: number; bKnee: number;
  fShoulder: number; fElbow: number; bShoulder: number; bElbow: number;
};
export type Character = 'inventor' | 'listener';

export const STAND: Pose = {lean: 2, head: 4, bob: 0, fThigh: 2, fKnee: 0, bThigh: -2, bKnee: 0, fShoulder: 4, fElbow: 10, bShoulder: -2, bElbow: 8};
export const LEAN_DESK: Pose = {...STAND, lean: 24, head: 24, fShoulder: 44, fElbow: 34, bShoulder: 36, bElbow: 40};
export const SOLDER: Pose = {...STAND, lean: 30, head: 30, fShoulder: 70, fElbow: 18, bShoulder: 56, bElbow: 30, fThigh: 4, bThigh: -4};
export const HEAD_IN_HANDS: Pose = {...STAND, lean: 28, head: 38, fShoulder: 96, fElbow: 132, bShoulder: 90, bElbow: 138};
export const LISTEN: Pose = {...STAND, lean: 18, head: 18, fShoulder: 34, fElbow: 56, bShoulder: 12, bElbow: 24};
export const STARTLED: Pose = {...STAND, lean: -10, head: -14, bob: 6, fShoulder: 40, fElbow: 70, bShoulder: 30, bElbow: 60, fThigh: 8, bThigh: -10, bKnee: 8};
export const SPEAK: Pose = {...STAND, lean: 14, head: 6, fShoulder: 60, fElbow: 64, bShoulder: 10, bElbow: 20};

export const POSES = {STAND, LEAN_DESK, SOLDER, HEAD_IN_HANDS, LISTEN, STARTLED, SPEAK};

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

type Palette = {coat: string; coatShade: string; trousers: string; skin: string; hair: string; vest: string; shirt: string; shoe: string; line: string};
const DARK: Palette = {coat: '#24282c', coatShade: '#16191c', trousers: '#0b0d0f', skin: '#16110e', hair: '#090807', vest: '#0f1215', shirt: '#2b2a27', shoe: '#060606', line: 'rgba(0,0,0,0.55)'};
const mono = (c: string): Palette => ({coat: c, coatShade: c, trousers: c, skin: c, hair: c, vest: c, shirt: c, shoe: c, line: 'transparent'});

const Leg: React.FC<{thigh: number; knee: number; pal: Palette; back?: boolean}> = ({thigh, knee, pal, back}) => {
  const fill = back && pal.line !== 'transparent' ? '#07090a' : pal.trousers;
  return (
    <g transform={`rotate(${-thigh})`}>
      <path d={`M -34 -10 L 32 -10 L 26 ${THIGH} L -26 ${THIGH} Z`} fill={fill} />
      <g transform={`translate(0 ${THIGH}) rotate(${knee})`}>
        <path d={`M -26 -4 L 26 -4 L 22 ${SHIN} L -22 ${SHIN} Z`} fill={fill} />
        <g transform={`translate(0 ${SHIN}) rotate(${-knee + thigh})`}>
          <path d="M -24 -6 L 24 -8 Q 62 -6 74 6 Q 76 14 66 16 L -26 16 Q -30 6 -24 -6 Z" fill={pal.shoe} />
        </g>
      </g>
    </g>
  );
};

const Arm: React.FC<{shoulder: number; elbow: number; pal: Palette; who: Character; back?: boolean; prop?: React.ReactNode}> = ({shoulder, elbow, pal, who, back, prop}) => {
  const sleeve = who === 'inventor' ? (back ? pal.coatShade : pal.coat) : pal.shirt;
  const fore = who === 'inventor' ? sleeve : pal.skin; // rolled sleeves: bare forearm
  return (
    <g transform={`rotate(${-shoulder})`}>
      <path d={`M -30 -12 Q 0 -26 30 -12 L 25 ${UPPER} L -23 ${UPPER} Z`} fill={sleeve} />
      <g transform={`translate(0 ${UPPER}) rotate(${-elbow})`}>
        {who === 'listener' && <path d={`M -27 -10 L 27 -10 L 25 18 L -25 18 Z`} fill={pal.shirt} />}
        <path d={`M -24 -6 L 24 -6 L 20 ${FORE} L -19 ${FORE} Z`} fill={fore} />
        {who === 'inventor' && <path d={`M -20 ${FORE - 18} L 21 ${FORE - 18} L 20 ${FORE} L -19 ${FORE} Z`} fill={pal.coatShade} />}
        <g transform={`translate(0 ${FORE + 4})`}>
          <path d="M -16 -4 L 16 -4 Q 22 20 14 40 Q 4 50 -8 44 Q -18 30 -16 -4 Z" fill={pal.skin} />
          <path d="M 14 6 Q 30 18 22 30" stroke={pal.skin} strokeWidth={10} fill="none" strokeLinecap="round" />
          {prop && <g transform={`translate(4 34) rotate(${shoulder + elbow})`}>{prop}</g>}
        </g>
      </g>
    </g>
  );
};

const Head: React.FC<{pal: Palette; who: Character}> = ({pal, who}) => (
  <>
    <path d="M -48 -40 Q -52 -112 4 -122 Q 54 -124 60 -76 Q 62 -60 60 -52 L 74 -30 Q 76 -24 64 -22 Q 62 -8 58 0 Q 54 14 36 16 Q 10 18 -14 6 Q -44 -6 -48 -40 Z" fill={pal.skin} />
    {who === 'inventor' ? (
      <>
        {/* full wavy hair with volume on top */}
        <path d="M -54 -40 Q -66 -120 -10 -140 Q 30 -152 58 -118 Q 70 -100 60 -84 Q 44 -108 10 -108 Q -26 -104 -36 -60 Q -40 -48 -40 -36 Z" fill={pal.hair} />
        {/* full beard from ear to chin */}
        <path d="M -16 -34 Q -10 -10 0 6 Q 18 40 44 40 Q 62 36 66 10 Q 66 -6 60 -14 Q 48 -8 34 -12 Q 14 -18 -2 -34 Z" fill={pal.hair} />
      </>
    ) : (
      <>
        {/* short cropped hair */}
        <path d="M -52 -46 Q -56 -116 6 -126 Q 54 -128 60 -86 Q 34 -104 -4 -102 Q -30 -96 -40 -44 Z" fill={pal.hair} />
        {/* moustache */}
        <path d="M 46 -16 Q 60 -20 68 -12 Q 58 -8 46 -10 Z" fill={pal.hair} />
      </>
    )}
    <ellipse cx={-6} cy={-50} rx={10} ry={16} fill={pal.skin} stroke={pal.line} strokeWidth={2} />
  </>
);

const Body: React.FC<{pose: Pose; pal: Palette; who: Character; prop?: React.ReactNode}> = ({pose, pal, who, prop}) => {
  const hipY = -(THIGH + SHIN + 16) + pose.bob;
  return (
    <g transform={`translate(0 ${hipY})`}>
      <Leg thigh={pose.bThigh} knee={pose.bKnee} pal={pal} back />
      <g transform={`rotate(${pose.lean}) translate(0 ${-TORSO + 30})`}>
        <Arm shoulder={pose.bShoulder} elbow={pose.bElbow} pal={pal} who={who} back />
      </g>
      <Leg thigh={pose.fThigh} knee={pose.fKnee} pal={pal} />
      <g transform={`rotate(${pose.lean})`}>
        {who === 'inventor' ? (
          <>
            {/* frock coat: fitted torso, skirt to the knee, split at the back */}
            <path
              d={`M -58 ${-TORSO + 14} Q -66 ${-TORSO + 120} -60 -20 L -82 200 L -20 206 L -10 60 L 8 206 L 60 200 L 48 -20 Q 58 ${-TORSO + 120} 46 ${-TORSO + 18} Q 0 ${-TORSO - 6} -58 ${-TORSO + 14} Z`}
              fill={pal.coat}
            />
            <path d={`M 26 ${-TORSO + 28} L 48 ${-TORSO + 30} L 48 -20 L 30 -10 Z`} fill={pal.vest} />
            <path d={`M 22 ${-TORSO + 24} L 34 ${-TORSO + 120} L 30 -20`} stroke={pal.line} strokeWidth={3} fill="none" />
            <path d={`M -62 ${-TORSO + 40} Q -30 ${-TORSO + 70} -10 ${-TORSO + 140}`} stroke={pal.line} strokeWidth={2} fill="none" opacity={0.6} />
          </>
        ) : (
          <>
            {/* shirt + waistcoat, no coat */}
            <path d={`M -54 ${-TORSO + 14} Q -60 ${-TORSO + 120} -50 -6 L 46 -6 Q 56 ${-TORSO + 120} 44 ${-TORSO + 18} Q 0 ${-TORSO - 6} -54 ${-TORSO + 14} Z`} fill={pal.shirt} />
            <path d={`M -50 ${-TORSO + 50} Q -54 ${-TORSO + 140} -46 10 L 42 10 L 50 ${-TORSO + 60} L 30 ${-TORSO + 40} Q -10 ${-TORSO + 30} -50 ${-TORSO + 50} Z`} fill={pal.vest} />
            <path d={`M 34 ${-TORSO + 70} L 34 0`} stroke={pal.line} strokeWidth={3} />
          </>
        )}
        {/* high collar + bow tie */}
        <path d={`M -10 ${-TORSO + 4} L 40 ${-TORSO + 10} L 48 ${-TORSO + 34} L 18 ${-TORSO + 40} Z`} fill={pal.coatShade} />
        <path d={`M 44 ${-TORSO + 22} l 16 -10 l 0 22 Z M 44 ${-TORSO + 22} l -10 -9 l 0 18 Z`} fill={pal.vest} />
        <g transform={`translate(12 ${-TORSO + 6})`}>
          <path d="M -18 0 L -16 -50 L 22 -50 L 26 0 Z" fill={pal.skin} />
          <g transform={`translate(4 -50) rotate(${pose.head})`}>
            <Head pal={pal} who={who} />
          </g>
        </g>
        <g transform={`translate(0 ${-TORSO + 30})`}>
          <Arm shoulder={pose.fShoulder} elbow={pose.fElbow} pal={pal} who={who} prop={prop} />
        </g>
      </g>
    </g>
  );
};

/** Rim-lit silhouette character. `rim` = light from behind, never on the face side. */
export const Figure: React.FC<{
  who: Character;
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
}> = ({who, x, y, s = 1, pose, id, rim = '#ffc27a', rimWidth = 7, flip = false, prop, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
    <defs>
      <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={-800} y={-1400} width={1600} height={1600}>
        <Body pose={pose} pal={mono('#fff')} who={who} />
      </mask>
      <linearGradient id={`${id}-coat`} x1="0" x2="1" y1="0" y2="0.3">
        <stop offset="0" stopColor="#3e4246" />
        <stop offset="0.45" stopColor="#202428" />
        <stop offset="1" stopColor="#0f1215" />
      </linearGradient>
      <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation={10} />
      </filter>
    </defs>
    <g opacity={0.35} filter={`url(#${id}-glow)`} transform={`translate(${-rimWidth * 0.6} 0)`}>
      <Body pose={pose} pal={mono(rim)} who={who} />
    </g>
    <g mask={`url(#${id}-m)`}>
      <rect x={-800} y={-1400} width={1600} height={1600} fill={rim} />
      <g transform={`translate(${rimWidth} ${rimWidth * 0.35})`}>
        <Body pose={pose} pal={{...DARK, coat: `url(#${id}-coat)`}} who={who} />
      </g>
    </g>
    {prop && (
      <g transform={`translate(${rimWidth} ${rimWidth * 0.35})`}>
        <Body pose={pose} pal={mono('transparent')} who={who} prop={prop} />
      </g>
    )}
  </g>
);
