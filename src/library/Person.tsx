import React from 'react';

/**
 * Anonymous 20th/21st-century person, drawn as a rim-lit silhouette facing right (profile / three-quarter
 * back). Never shows a face. Outfits:
 *  - researcher: 1950s short side-parted hair, glasses glint, shirt + narrow tie, rolled sleeves
 *  - modern: loose hair, hoodie with hood bunched at the back of the neck
 * Origin = hips. Units are canvas px at s = 1 (about 900 px tall standing).
 */
export type Outfit = 'researcher' | 'modern';
export type PersonPose = {
  lean: number; // torso tilt, deg, + = forward (right)
  head: number; // head tilt, deg, + = down/forward
  fShoulder: number; // arm angle from straight down, deg, + = forward
  fElbow: number; // forearm bend, deg, + = forward/up
  bShoulder: number;
  bElbow: number;
  seated: number; // 0 standing … 1 seated (thighs forward)
};

export const P_STAND: PersonPose = {lean: 2, head: 2, fShoulder: 6, fElbow: 8, bShoulder: -4, bElbow: 6, seated: 0};
export const P_TYPE: PersonPose = {lean: 12, head: 10, fShoulder: 38, fElbow: 62, bShoulder: 30, bElbow: 58, seated: 1};
export const P_LOOK: PersonPose = {lean: 6, head: 4, fShoulder: 20, fElbow: 70, bShoulder: 12, bElbow: 60, seated: 1};
export const P_WRITE: PersonPose = {lean: 4, head: -10, fShoulder: 150, fElbow: 10, bShoulder: 2, bElbow: 14, seated: 0};
export const P_THINK: PersonPose = {lean: 8, head: 8, fShoulder: 40, fElbow: 140, bShoulder: 6, bElbow: 20, seated: 0};
export const P_PHONE: PersonPose = {lean: 6, head: 22, fShoulder: 30, fElbow: 96, bShoulder: 24, bElbow: 90, seated: 0};
export const PERSON_POSES = {STAND: P_STAND, TYPE: P_TYPE, LOOK: P_LOOK, WRITE: P_WRITE, THINK: P_THINK, PHONE: P_PHONE};

export const mixPersonPose = (a: PersonPose, b: PersonPose, t: number): PersonPose => {
  const o = {} as PersonPose;
  (Object.keys(a) as (keyof PersonPose)[]).forEach((k) => (o[k] = a[k] + (b[k] - a[k]) * t));
  return o;
};

const TORSO = 330;
const UPPER = 150;
const FORE = 140;
const LIMB = 46;

type Pal = {body: string; detail: string; skin: string};

const Arm: React.FC<{sh: number; el: number; pal: Pal; prop?: React.ReactNode}> = ({sh, el, pal, prop}) => (
  <g transform={`rotate(${-sh})`}>
    <line x1={0} y1={0} x2={0} y2={UPPER} stroke={pal.body} strokeWidth={LIMB} strokeLinecap="round" />
    <g transform={`translate(0 ${UPPER}) rotate(${-el})`}>
      <line x1={0} y1={0} x2={0} y2={FORE} stroke={pal.body} strokeWidth={LIMB - 8} strokeLinecap="round" />
      <ellipse cx={0} cy={FORE + 18} rx={18} ry={24} fill={pal.skin} />
      {prop && <g transform={`translate(0 ${FORE + 24})`}>{prop}</g>}
    </g>
  </g>
);

const Body: React.FC<{pose: PersonPose; outfit: Outfit; pal: Pal; prop?: React.ReactNode}> = ({pose, outfit, pal, prop}) => {
  const st = pose.seated;
  const thigh = 90 * st; // rotate thighs forward when seated
  return (
    <g>
      {/* legs */}
      <g>
        <g transform={`rotate(${-thigh})`}>
          <line x1={-6} y1={0} x2={-6} y2={230} stroke={pal.body} strokeWidth={62} strokeLinecap="round" />
          <g transform={`translate(-6 230) rotate(${thigh})`}>
            <line x1={0} y1={0} x2={0} y2={220} stroke={pal.body} strokeWidth={52} strokeLinecap="round" />
            <path d="M -26 210 L 50 214 Q 62 232 40 240 L -26 240 Z" fill={pal.body} />
          </g>
        </g>
      </g>
      <g transform={`rotate(${pose.lean})`}>
        {/* back arm */}
        <g transform={`translate(-10 ${-TORSO + 40})`}>
          <Arm sh={pose.bShoulder} el={pose.bElbow} pal={pal} />
        </g>
        {/* torso */}
        {outfit === 'modern' ? (
          <path d={`M -70 ${-TORSO + 20} Q -10 ${-TORSO - 6} 60 ${-TORSO + 24} Q 82 ${-TORSO + 120} 70 -10 Q 0 22 -76 -6 Q -96 ${-TORSO + 140} -70 ${-TORSO + 20} Z`} fill={pal.body} />
        ) : (
          <path d={`M -62 ${-TORSO + 24} Q 0 ${-TORSO} 56 ${-TORSO + 26} L 62 -8 Q 0 14 -66 -8 Z`} fill={pal.body} />
        )}
        {outfit === 'modern' ? (
          <>
            {/* bunched hood at the back of the neck + drawstring */}
            <path d={`M -78 ${-TORSO + 30} Q -96 ${-TORSO - 40} -30 ${-TORSO - 34} Q 10 ${-TORSO - 20} 20 ${-TORSO + 10} Q -30 ${-TORSO + 4} -78 ${-TORSO + 30} Z`} fill={pal.body} />
            <path d={`M 34 ${-TORSO + 40} L 40 ${-TORSO + 120}`} stroke={pal.detail} strokeWidth={4} />
            <path d={`M -60 -60 Q 0 -40 64 -60`} stroke={pal.detail} strokeWidth={4} fill="none" opacity={0.6} />
          </>
        ) : (
          <>
            {/* collar + narrow tie + belt */}
            <path d={`M 18 ${-TORSO + 18} L 50 ${-TORSO + 30} L 36 ${-TORSO + 52} Z`} fill={pal.detail} />
            <path d={`M 40 ${-TORSO + 40} L 50 ${-TORSO + 52} L 54 ${-TORSO + 190} L 44 ${-TORSO + 206} L 38 ${-TORSO + 190} Z`} fill={pal.detail} />
            <rect x={-64} y={-30} width={128} height={14} fill={pal.detail} opacity={0.8} />
          </>
        )}
        {/* neck + head */}
        <g transform={`translate(4 ${-TORSO + 6})`}>
          <path d="M -20 0 L -16 -46 L 22 -46 L 26 0 Z" fill={pal.skin} />
          <g transform={`translate(2 -46) rotate(${pose.head})`}>
            {/* skull: back of head on the left, profile on the right, no facial features */}
            <path d="M -60 -50 Q -66 -138 0 -150 Q 62 -152 70 -92 Q 74 -64 70 -46 L 80 -24 Q 82 -16 70 -14 Q 66 4 54 12 Q 30 22 -8 10 Q -52 -4 -60 -50 Z" fill={pal.skin} />
            {outfit === 'modern' ? (
              <path d="M -66 -42 Q -84 -150 6 -160 Q 74 -162 78 -96 Q 50 -124 6 -118 Q -30 -112 -40 -30 Z" fill={pal.body} />
            ) : (
              <>
                <path d="M -64 -58 Q -70 -146 4 -156 Q 66 -158 72 -100 Q 40 -128 -2 -124 L -24 -112 Q -40 -96 -46 -40 Z" fill={pal.body} />
                {/* glasses arm + lens glint */}
                <path d="M -8 -66 L 56 -68" stroke={pal.detail} strokeWidth={5} />
                <ellipse cx={62} cy={-66} rx={8} ry={14} fill="none" stroke={pal.detail} strokeWidth={4} />
              </>
            )}
            <ellipse cx={-10} cy={-64} rx={11} ry={18} fill={pal.skin} />
          </g>
        </g>
        {/* front arm */}
        <g transform={`translate(10 ${-TORSO + 40})`}>
          <Arm sh={pose.fShoulder} el={pose.fElbow} pal={pal} prop={prop} />
        </g>
      </g>
    </g>
  );
};

const mono = (c: string): Pal => ({body: c, detail: c, skin: c});
const DARK: Pal = {body: '#05070c', detail: '#121a2a', skin: '#070a10'};

/** Rim-lit silhouette: `rim` light comes from behind, so the profile stays dark and anonymous. */
export const Person: React.FC<{
  x: number;
  y: number;
  s?: number;
  pose: PersonPose;
  outfit: Outfit;
  id: string;
  rim?: string;
  rimWidth?: number;
  flip?: boolean;
  prop?: React.ReactNode;
  opacity?: number;
}> = ({x, y, s = 1, pose, outfit, id, rim = '#5cc8ff', rimWidth = 7, flip = false, prop, opacity = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} opacity={opacity}>
    <defs>
      <mask id={`${id}-m`} maskUnits="userSpaceOnUse" x={-900} y={-1100} width={1800} height={1700}>
        <Body pose={pose} outfit={outfit} pal={mono('#fff')} />
      </mask>
      <filter id={`${id}-glow`} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation={12} />
      </filter>
    </defs>
    <g opacity={0.4} filter={`url(#${id}-glow)`} transform={`translate(${-rimWidth * 0.6} 0)`}>
      <Body pose={pose} outfit={outfit} pal={mono(rim)} />
    </g>
    <g mask={`url(#${id}-m)`}>
      <rect x={-900} y={-1100} width={1800} height={1700} fill={rim} />
      <g transform={`translate(${rimWidth} ${rimWidth * 0.3})`}>
        <Body pose={pose} outfit={outfit} pal={DARK} />
      </g>
    </g>
    {prop && (
      <g transform={`translate(${rimWidth} ${rimWidth * 0.3})`}>
        <Body pose={pose} outfit={outfit} pal={mono('transparent')} prop={prop} />
      </g>
    )}
  </g>
);

/** Simple office chair for seated Person poses: same x, y, s as the Person (draw it first, behind them). */
export const Seat: React.FC<{x: number; y: number; s?: number; flip?: boolean; color?: string; rim?: string}> = ({x, y, s = 1, flip = false, color = '#070a12', rim = '#1e2c4e'}) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <rect x={-96} y={-300} width={30} height={330} rx={12} fill={color} stroke={rim} strokeWidth={3} />
    <rect x={-90} y={26} width={230} height={30} rx={12} fill={color} stroke={rim} strokeWidth={3} />
    <rect x={14} y={56} width={22} height={170} fill={color} />
    <path d="M -80 250 L 130 250 M 25 226 L 25 250" stroke={color} strokeWidth={18} strokeLinecap="round" />
  </g>
);

/** Desk top (a lit edge line + dark slab), from x0 to x1 at height y. */
export const Desk: React.FC<{x0: number; x1: number; y: number; color?: string; rim?: string}> = ({x0, x1, y, color = '#070a12', rim = '#2b3d6a'}) => (
  <g>
    <rect x={x0} y={y} width={x1 - x0} height={34} fill={color} />
    <rect x={x0} y={y} width={x1 - x0} height={4} fill={rim} />
    <rect x={x1 - 60} y={y + 34} width={24} height={400} fill={color} />
  </g>
);
