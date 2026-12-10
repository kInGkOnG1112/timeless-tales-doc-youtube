import React from 'react';

/**
 * Articulated 2.5D athlete rig, measured in real centimetres (a 193 cm high jumper), so bars, pits and the
 * centre of mass are physically consistent: a 2.24 m bar really is 224 units high.
 *
 * World space: x right, y UP, origin on the ground. <Athlete> maps it to SVG px with `ox, oy` (ground origin)
 * and `s` (px per cm). The rig is drawn in profile (side view) for every athletic motion; <AthleteFront> draws
 * the front / back / three-quarter views for walking, standing and portraits. Faces carry expressions.
 *
 * Pose angles (degrees). Directions are measured clockwise from straight up, in the athlete's own frame
 * (positive = toward where he faces). `face` mirrors the whole figure.
 *   trunk  lower-torso angle (+ leans forward, -90 = lying on his back with head toward his "behind")
 *   arch   upper-torso bend relative to the lower torso (- = arched backward, the Flop)
 *   neck   head relative to the upper torso (+ chin down)
 *   *Sh / *El   shoulder flexion (+ arm forward/up) and elbow flexion
 *   *Hip / *Knee / *Ank   hip flexion (+ thigh forward/up), knee flexion (+), ankle plantar-flexion (+ toes down)
 * f* = near-side limbs (drawn in front), b* = far side.
 */
export type Pose = {
  x: number;
  y: number;
  face: 1 | -1;
  trunk: number;
  arch: number;
  neck: number;
  fSh: number;
  fEl: number;
  bSh: number;
  bEl: number;
  fHip: number;
  fKnee: number;
  fAnk: number;
  bHip: number;
  bKnee: number;
  bAnk: number;
};

export type Pt = [number, number];
export type Expression = 'neutral' | 'determined' | 'frustrated' | 'curious' | 'confident' | 'joy' | 'focused' | 'surprised';

/** Segment lengths, cm. Standing hip height 105, head top 193. */
export const SEG = {lowT: 26, upT: 30, neck: 9, headR: 11.5, ua: 33, fa: 27, hand: 9, th: 49, sh: 48, ankle: 8, foot: 26};
export const STAND_HIP = SEG.th + SEG.sh + SEG.ankle;

const D2R = Math.PI / 180;
const dir = (a: number): Pt => [Math.sin(a * D2R), Math.cos(a * D2R)];
const add = (p: Pt, d: Pt, k: number): Pt => [p[0] + d[0] * k, p[1] + d[1] * k];
const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

export type Joints = {
  hip: Pt;
  spine: Pt;
  shoulder: Pt;
  neckTop: Pt;
  head: Pt;
  headAbs: number;
  f: Limbs;
  b: Limbs;
  /** absolute angles (own frame) for drawing */
  a: {low: number; up: number};
};
type Limbs = {elbow: Pt; wrist: Pt; hand: Pt; knee: Pt; ankle: Pt; heel: Pt; toe: Pt; foreAbs: number; footAbs: number; armAbs: number; thighAbs: number; shankAbs: number};

/** Forward kinematics: every joint in world cm (y up). */
export const joints = (p: Pose): Joints => {
  const hipL: Pt = [0, 0];
  const low = p.trunk;
  const up = p.trunk + p.arch;
  const headAbs = up + p.neck;
  const spine = add(hipL, dir(low), SEG.lowT);
  const shoulder = add(spine, dir(up), SEG.upT);
  const neckTop = add(shoulder, dir(headAbs), SEG.neck);
  const head = add(neckTop, dir(headAbs), SEG.headR);
  const limbs = (sh: number, el: number, hp: number, kn: number, an: number): Limbs => {
    const armAbs = up + 180 - sh;
    const elbow = add(shoulder, dir(armAbs), SEG.ua);
    const foreAbs = armAbs - el;
    const wrist = add(elbow, dir(foreAbs), SEG.fa);
    const hand = add(wrist, dir(foreAbs), SEG.hand);
    const thighAbs = low + 180 - hp;
    const knee = add(hipL, dir(thighAbs), SEG.th);
    const shankAbs = thighAbs + kn;
    const ankle = add(knee, dir(shankAbs), SEG.sh);
    const footAbs = shankAbs - 90 + an;
    const heel = add(add(ankle, dir(shankAbs), SEG.ankle), dir(footAbs), -4);
    const toe = add(heel, dir(footAbs), SEG.foot);
    return {elbow, wrist, hand, knee, ankle, heel, toe, foreAbs, footAbs, armAbs, thighAbs, shankAbs};
  };
  const j: Joints = {
    hip: hipL,
    spine,
    shoulder,
    neckTop,
    head,
    headAbs,
    f: limbs(p.fSh, p.fEl, p.fHip, p.fKnee, p.fAnk),
    b: limbs(p.bSh, p.bEl, p.bHip, p.bKnee, p.bAnk),
    a: {low, up},
  };
  // mirror by facing, then move to the root position
  const m = (q: Pt): Pt => [p.x + q[0] * p.face, p.y + q[1]];
  const ml = (l: Limbs): Limbs => ({...l, elbow: m(l.elbow), wrist: m(l.wrist), hand: m(l.hand), knee: m(l.knee), ankle: m(l.ankle), heel: m(l.heel), toe: m(l.toe)});
  return {...j, hip: m(j.hip), spine: m(j.spine), shoulder: m(j.shoulder), neckTop: m(j.neckTop), head: m(j.head), f: ml(j.f), b: ml(j.b)};
};

/** Segment masses (Winter / Dempster fractions of body mass) at their segment centres. */
export const massPoints = (p: Pose): [Pt, number][] => {
  const j = joints(p);
  const parts: [Pt, number][] = [
    [lerp(j.neckTop, j.head, 0.6), 0.081],
    [lerp(j.hip, j.spine, 0.5), 0.26],
    [lerp(j.spine, j.shoulder, 0.5), 0.237],
  ];
  for (const l of [j.f, j.b]) {
    parts.push([lerp(j.shoulder, l.elbow, 0.436), 0.028], [lerp(l.elbow, l.hand, 0.5), 0.022], [lerp(j.hip, l.knee, 0.433), 0.1], [lerp(l.knee, l.ankle, 0.433), 0.0465], [lerp(l.heel, l.toe, 0.5), 0.0145]);
  }
  return parts;
};

export const centerOfMass = (p: Pose): Pt => {
  const j = joints(p);
  const parts: [Pt, number][] = [
    [lerp(j.neckTop, j.head, 0.6), 0.081],
    [lerp(j.hip, j.spine, 0.5), 0.26],
    [lerp(j.spine, j.shoulder, 0.5), 0.237],
  ];
  for (const l of [j.f, j.b]) {
    parts.push([lerp(j.shoulder, l.elbow, 0.436), 0.028], [lerp(l.elbow, l.hand, 0.5), 0.022], [lerp(j.hip, l.knee, 0.433), 0.1], [lerp(l.knee, l.ankle, 0.433), 0.0465], [lerp(l.heel, l.toe, 0.5), 0.0145]);
  }
  const x = parts.reduce((a, [q, w]) => a + q[0] * w, 0);
  const y = parts.reduce((a, [q, w]) => a + q[1] * w, 0);
  return [x, y];
};

/** Lowest / highest point of the body (cm), for ground contact and bar clearance checks. */
export const extent = (p: Pose) => {
  const j = joints(p);
  const pts = [j.hip, j.spine, j.shoulder, j.head, j.f.knee, j.b.knee, j.f.ankle, j.b.ankle, j.f.toe, j.b.toe, j.f.heel, j.b.heel, j.f.hand, j.b.hand, j.f.elbow, j.b.elbow];
  const ys = pts.map((q) => q[1]);
  return {min: Math.min(...ys) - 2, max: Math.max(...ys, j.head[1] + SEG.headR)};
};

export const mixPose = (a: Pose, b: Pose, t: number): Pose => {
  const o = {...a} as Pose;
  (Object.keys(a) as (keyof Pose)[]).forEach((k) => {
    if (k === 'face') return;
    (o as Record<string, number>)[k] = (a[k] as number) + ((b[k] as number) - (a[k] as number)) * t;
  });
  o.face = t < 0.5 ? a.face : b.face;
  return o;
};

/** Neutral standing pose at x (cm). */
export const standing = (x = 0, face: 1 | -1 = 1): Pose => ({
  x, y: STAND_HIP, face, trunk: 2, arch: 0, neck: 4,
  fSh: 6, fEl: 10, bSh: -6, bEl: 8, fHip: 2, fKnee: 2, fAnk: 0, bHip: -2, bKnee: 2, bAnk: 0,
});

/* ------------------------------------------------------------------ outfits & characters */

export type Outfit = {
  /** singlet / shirt / jacket */
  top: string;
  topTrim: string;
  sleeves: 'none' | 'short' | 'long';
  bottom: string;
  bottomTrim?: string;
  legs: 'shorts' | 'pants';
  socks: string;
  shoe: string;
  shoeTrim: string;
  /** chest lettering in front view */
  chest?: string;
  chestColor?: string;
  bib?: boolean;
  cap?: string;
};
export type Look = {skin: string; skinShade: string; hair: string; hairStyle: 'short-side' | 'crop' | 'bald-ish' | 'wavy' | 'flat-top'; build: number; outfit: Outfit; brows?: string; ink?: string};

export const OUTFITS = {
  /** Medford High School, early 1960s: black singlet with gold trim */
  medford: {top: '#1d1d22', topTrim: '#d9a43a', sleeves: 'none', bottom: '#1d1d22', bottomTrim: '#d9a43a', legs: 'shorts', socks: '#e9e4d8', shoe: '#2a2624', shoeTrim: '#e9e4d8'},
  /** Oregon State, 1967-68: orange singlet, black trim */
  oregonState: {top: '#d8692b', topTrim: '#141414', sleeves: 'none', bottom: '#141414', bottomTrim: '#d8692b', legs: 'shorts', socks: '#efebe2', shoe: '#1f1c1a', shoeTrim: '#efebe2', chest: 'OSU', chestColor: '#141414'},
  /** USA, Mexico City 1968: white singlet, navy and red trim, navy shorts */
  usa68: {top: '#f1efe8', topTrim: '#1c2b5a', sleeves: 'none', bottom: '#1c2b5a', bottomTrim: '#b3262c', legs: 'shorts', socks: '#f1efe8', shoe: '#1c2b5a', shoeTrim: '#f1efe8', chest: 'USA', chestColor: '#1c2b5a', bib: true},
  /** USSR, 1968: red singlet with white lettering */
  ussr: {top: '#b8262b', topTrim: '#f1efe8', sleeves: 'none', bottom: '#f1efe8', legs: 'shorts', socks: '#f1efe8', shoe: '#2b2b2b', shoeTrim: '#d7d2c5', chest: 'СССР', chestColor: '#f1efe8', bib: true},
  /** an anonymous 1960s competitor */
  generic60s: {top: '#2f5b3f', topTrim: '#efe8d6', sleeves: 'none', bottom: '#efe8d6', legs: 'shorts', socks: '#efe8d6', shoe: '#2b2b2b', shoeTrim: '#efe8d6', bib: true},
  /** high-school coach: windbreaker, slacks, cap */
  coachHS: {top: '#7a1f1f', topTrim: '#e8dfc8', sleeves: 'long', bottom: '#3b3a37', legs: 'pants', socks: '#3b3a37', shoe: '#2a1d14', shoeTrim: '#2a1d14', cap: '#7a1f1f'},
  /** college coach: grey sweatshirt, dark slacks */
  coachCollege: {top: '#8e8f8c', topTrim: '#d8692b', sleeves: 'long', bottom: '#26272b', legs: 'pants', socks: '#26272b', shoe: '#1d1712', shoeTrim: '#1d1712', chest: 'OSC', chestColor: '#d8692b'},
  /** official / judge: navy blazer, grey trousers */
  official: {top: '#1f2a44', topTrim: '#d8c48a', sleeves: 'long', bottom: '#6d6f73', legs: 'pants', socks: '#2a2a2a', shoe: '#141414', shoeTrim: '#141414'},
  /** journalist: tan suit */
  press: {top: '#8a7656', topTrim: '#5a4a32', sleeves: 'long', bottom: '#6e5e44', legs: 'pants', socks: '#2a2a2a', shoe: '#2a1d14', shoeTrim: '#2a1d14'},
  /** modern kits for the legacy montage (no real people or brands) */
  modernTeal: {top: '#0f8f8a', topTrim: '#e9ff6a', sleeves: 'none', bottom: '#0b3b4a', legs: 'shorts', socks: '#e9ff6a', shoe: '#e9ff6a', shoeTrim: '#0b3b4a', bib: true},
  modernRed: {top: '#d32f45', topTrim: '#ffffff', sleeves: 'none', bottom: '#1b1b2e', legs: 'shorts', socks: '#ffffff', shoe: '#ffffff', shoeTrim: '#d32f45', bib: true},
  modernBlue: {top: '#2457d6', topTrim: '#ffd23f', sleeves: 'none', bottom: '#2457d6', legs: 'shorts', socks: '#ffd23f', shoe: '#ff6b2c', shoeTrim: '#ffffff', bib: true},
  modernBlack: {top: '#18181b', topTrim: '#ff4fa3', sleeves: 'none', bottom: '#18181b', legs: 'shorts', socks: '#18181b', shoe: '#ff4fa3', shoeTrim: '#ffffff', bib: true},
} satisfies Record<string, Outfit>;

const FAIR = {skin: '#e9c3a0', skinShade: '#c99b78'};
/** Consistent character looks. Fosbury: lean 193 cm, fair, short dark-brown side-parted hair. */
export const CAST = {
  fosburyTeen: {...FAIR, hair: '#4a3121', hairStyle: 'short-side', build: 0.92, outfit: OUTFITS.medford, brows: '#3a2618'},
  fosburyOSU: {...FAIR, hair: '#4a3121', hairStyle: 'short-side', build: 0.95, outfit: OUTFITS.oregonState, brows: '#3a2618'},
  fosbury: {...FAIR, hair: '#4a3121', hairStyle: 'short-side', build: 0.95, outfit: OUTFITS.usa68, brows: '#3a2618'},
  caruthers: {skin: '#7a4f33', skinShade: '#5a3622', hair: '#1a1210', hairStyle: 'crop', build: 1.0, outfit: OUTFITS.usa68},
  gavrilov: {skin: '#e6bf9c', skinShade: '#c39675', hair: '#6a4a2c', hairStyle: 'wavy', build: 0.98, outfit: OUTFITS.ussr},
  rival: {skin: '#d7aa83', skinShade: '#b38563', hair: '#2a1d15', hairStyle: 'flat-top', build: 1.0, outfit: OUTFITS.generic60s},
  coachHS: {skin: '#e0b592', skinShade: '#bf8f6c', hair: '#8a8580', hairStyle: 'bald-ish', build: 1.15, outfit: OUTFITS.coachHS},
  coachCollege: {skin: '#dcb08a', skinShade: '#b98a66', hair: '#3a2c22', hairStyle: 'flat-top', build: 1.1, outfit: OUTFITS.coachCollege},
  official: {skin: '#c99a73', skinShade: '#a67753', hair: '#2b2420', hairStyle: 'short-side', build: 1.1, outfit: OUTFITS.official},
  press: {skin: '#e3b997', skinShade: '#c09170', hair: '#5a4532', hairStyle: 'wavy', build: 1.05, outfit: OUTFITS.press},
  modernA: {skin: '#8a5a3c', skinShade: '#6a4128', hair: '#141010', hairStyle: 'crop', build: 1.0, outfit: OUTFITS.modernTeal},
  modernB: {skin: '#efc9a6', skinShade: '#cfa07d', hair: '#c8a46a', hairStyle: 'wavy', build: 0.97, outfit: OUTFITS.modernRed},
  modernC: {skin: '#5e3b27', skinShade: '#432a1b', hair: '#0e0b0a', hairStyle: 'flat-top', build: 1.0, outfit: OUTFITS.modernBlue},
  modernD: {skin: '#d6a982', skinShade: '#b4845f', hair: '#1e1612', hairStyle: 'short-side', build: 0.98, outfit: OUTFITS.modernBlack},
} satisfies Record<string, Look>;

/* ------------------------------------------------------------------ drawing helpers */

const INK = '#16110d';
const capsule = (a: Pt, b: Pt, ra: number, rb: number) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 0.001;
  const nx = -dy / L;
  const ny = dx / L;
  const f = (v: number) => v.toFixed(2);
  return `M ${f(a[0] + nx * ra)} ${f(a[1] + ny * ra)} L ${f(b[0] + nx * rb)} ${f(b[1] + ny * rb)} A ${f(rb)} ${f(rb)} 0 0 0 ${f(b[0] - nx * rb)} ${f(b[1] - ny * rb)} L ${f(a[0] - nx * ra)} ${f(a[1] - ny * ra)} A ${f(ra)} ${f(ra)} 0 0 0 ${f(a[0] + nx * ra)} ${f(a[1] + ny * ra)} Z`;
};
const shade = (hex: string, k: number) => {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(v * k))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

/** Profile head, drawn in head-local space: x = facing direction, y down (SVG), centred on the skull. */
const ProfileHead: React.FC<{look: Look; expr: Expression; blink?: number; far?: boolean}> = ({look, expr, blink = 0}) => {
  const r = SEG.headR;
  const ink = look.ink ?? INK;
  const brow = look.brows ?? shade(look.hair, 0.8);
  const browY = expr === 'surprised' ? -5.2 : expr === 'frustrated' ? -3 : expr === 'curious' ? -4.6 : -4;
  const browTilt = expr === 'determined' || expr === 'focused' ? 1.4 : expr === 'frustrated' ? -1.6 : expr === 'surprised' ? -0.6 : 0;
  const eyeH = (expr === 'surprised' ? 2.2 : expr === 'focused' || expr === 'determined' ? 1.1 : 1.6) * (1 - blink);
  const mouth =
    expr === 'joy'
      ? 'M 5.5 6.2 Q 8.4 9.4 10.6 6.4 Q 8.4 7.4 5.5 6.2 Z'
      : expr === 'confident'
        ? 'M 6 6.8 Q 8.6 8.2 10.4 6.2'
        : expr === 'frustrated'
          ? 'M 6 7.6 Q 8.2 6.4 10.2 7.4'
          : expr === 'surprised'
            ? 'M 7.8 6.2 a 1.4 1.8 0 1 0 0.1 0 Z'
            : 'M 6.2 7 L 10.2 7';
  const hair =
    look.hairStyle === 'bald-ish'
      ? `M ${-r} -1 Q ${-r - 0.5} ${-r * 0.4} ${-r * 0.4} ${-r * 0.65} L ${-r * 0.1} ${-r * 0.4} Q ${-r * 0.7} ${-r * 0.1} ${-r * 0.85} 3 Z`
      : look.hairStyle === 'crop'
        ? `M ${-r - 0.6} 1 Q ${-r - 1} ${-r - 1} 0 ${-r - 1.2} Q ${r * 0.7} ${-r - 0.6} ${r * 0.85} ${-r * 0.45} Q 2 ${-r * 0.75} ${-r * 0.4} ${-r * 0.3} Q ${-r * 0.75} 0 ${-r * 0.8} 3 Z`
        : look.hairStyle === 'flat-top'
          ? `M ${-r - 0.6} 2 L ${-r - 0.4} ${-r - 2.4} L ${r * 0.55} ${-r - 2.4} Q ${r * 0.9} ${-r * 0.8} ${r * 0.7} ${-r * 0.5} Q 1 ${-r * 0.7} ${-r * 0.4} ${-r * 0.2} Q ${-r * 0.75} 0 ${-r * 0.8} 3 Z`
          : look.hairStyle === 'wavy'
            ? `M ${-r - 1.4} 3 Q ${-r - 3} ${-r - 1} -1 ${-r - 2.6} Q ${r * 0.8} ${-r - 2.4} ${r * 1.0} ${-r * 0.35} Q ${r * 0.3} ${-r * 0.95} ${-r * 0.2} ${-r * 0.35} Q ${-r * 0.75} 0 ${-r * 0.75} 3.5 Z`
            : // short-side: Fosbury, short side-parted with a lifted front
              `M ${-r - 1} 2.5 Q ${-r - 2} ${-r - 0.5} ${-r * 0.2} ${-r - 2.2} Q ${r * 0.6} ${-r - 3.2} ${r * 1.02} ${-r * 0.55} Q ${r * 0.55} ${-r * 0.9} ${r * 0.1} ${-r * 0.62} Q ${-r * 0.45} ${-r * 0.5} ${-r * 0.7} 0 Q ${-r * 0.8} 2 ${-r * 0.75} 4 Z`;
  return (
    <g>
      {/* neck */}
      <path d={`M -4 6 L -5 ${r + 6} L 4 ${r + 6} L 5.5 7 Z`} fill={look.skinShade} />
      {/* skull + face profile: forehead, brow ridge, nose, lips, chin, jaw */}
      <path
        d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${r * 0.72} ${-r * 0.7} Q ${r * 0.98} ${-r * 0.4} ${r * 0.98} -2.2 L ${r + 3.4} 2.2 Q ${r + 3.2} 3.4 ${r + 0.6} 3.6 L ${r + 0.8} 5.6 Q ${r + 1.2} 6.6 ${r + 0.2} 7.4 Q ${r + 0.8} 8.6 ${r - 0.4} 9.8 Q ${r - 1.2} 12 ${r - 5} 12.2 Q ${-1} 12.4 -4 8 Q ${-r + 0.5} 6.5 ${-r} 0 Z`}
        fill={look.skin}
        stroke={ink}
        strokeWidth={0.55}
        strokeLinejoin="round"
      />
      {/* cheek shade and jaw line */}
      <path d={`M -2 9.5 Q 3 12 ${r - 5} 12.2 Q 2 10.5 -1 7 Z`} fill={look.skinShade} opacity={0.6} />
      {/* ear */}
      <path d="M -3.2 -1.6 Q -0.4 -2.4 -0.2 1.2 Q -0.6 4 -3 3.6 Q -4.4 1 -3.2 -1.6 Z" fill={look.skinShade} stroke={ink} strokeWidth={0.4} />
      {/* eye */}
      <ellipse cx={r * 0.62} cy={-1.2} rx={1.05} ry={Math.max(0.15, eyeH * 0.7)} fill={ink} />
      {/* brow */}
      <path d={`M ${r * 0.38} ${browY - browTilt * 0.3} L ${r * 0.95} ${browY + browTilt * 0.5}`} stroke={brow} strokeWidth={1.3} strokeLinecap="round" />
      {/* mouth */}
      <path d={mouth} fill={expr === 'joy' || expr === 'surprised' ? '#5a2a22' : 'none'} stroke={ink} strokeWidth={0.7} strokeLinecap="round" />
      {/* hair */}
      <path d={hair} fill={look.hair} stroke={shade(look.hair, 0.7)} strokeWidth={0.4} />
      {look.outfit.cap && <path d={`M ${-r - 1} -2 Q ${-r} ${-r - 3} 0 ${-r - 3} Q ${r} ${-r - 3} ${r + 0.5} -3 L ${r + 7} -2.4 Q ${r + 6} -0.8 ${r} -1.2 Z`} fill={look.outfit.cap} stroke={INK} strokeWidth={0.4} />}
    </g>
  );
};

/**
 * Profile athlete. `ox, oy`: SVG px of the world origin (ground). `s`: px per cm.
 * Optional `ghost` renders it as a flat translucent silhouette (for overlays / motion trails).
 */
export const Athlete: React.FC<{
  pose: Pose;
  look: Look;
  ox?: number;
  oy?: number;
  s?: number;
  expr?: Expression;
  blink?: number;
  ghost?: string;
  ghostOpacity?: number;
  /** subtle cool/warm rim light along the back */
  rim?: string;
  shadow?: number;
}> = ({pose, look, ox = 0, oy = 0, s = 1, expr = 'neutral', blink = 0, ghost, ghostOpacity = 0.35, rim, shadow = 0}) => {
  const j = joints(pose);
  const P = (q: Pt): Pt => [ox + q[0] * s, oy - q[1] * s];
  const o = look.outfit;
  const b = look.build;
  const ink = look.ink ?? INK;
  const sw = 0.6 * s;
  const far = (c: string) => shade(c, 0.74);
  type Shape = {d: string; c: string};
  /** one body part: silhouette outline first, then fills, so overlapping capsules merge without seams */
  const Part: React.FC<{shapes: Shape[]; deco?: React.ReactNode}> = ({shapes, deco}) =>
    ghost ? (
      <g>{shapes.map((sh, i) => <path key={i} d={sh.d} fill={ghost} />)}</g>
    ) : (
      <g>
        {shapes.map((sh, i) => <path key={'o' + i} d={sh.d} fill={ink} stroke={ink} strokeWidth={sw * 2} strokeLinejoin="round" />)}
        {shapes.map((sh, i) => <path key={'f' + i} d={sh.d} fill={sh.c} />)}
        {deco}
      </g>
    );

  const leg = (l: Limbs, isFar: boolean) => {
    const c = (col: string) => (isFar ? far(col) : col);
    const hip = P(j.hip);
    const knee = P(l.knee);
    const ankle = P(l.ankle);
    const heel = P(l.heel);
    const toe = P(l.toe);
    const pants = o.legs === 'pants';
    const shortsEnd = lerp(hip, knee, 0.4);
    const legC = pants ? c(o.bottom) : c(look.skin);
    const shoe = `M ${ankle[0].toFixed(1)} ${(ankle[1]).toFixed(1)} L ${heel[0].toFixed(1)} ${heel[1].toFixed(1)} L ${toe[0].toFixed(1)} ${toe[1].toFixed(1)} Q ${lerp(toe, ankle, 0.4)[0].toFixed(1)} ${(lerp(toe, ankle, 0.4)[1] - 3 * s).toFixed(1)} ${ankle[0].toFixed(1)} ${ankle[1].toFixed(1)} Z`;
    const shapes: Shape[] = [
      {d: capsule(hip, knee, 8.4 * s * b, 6 * s * b), c: legC},
      {d: capsule(knee, ankle, 6 * s * b, 3.8 * s), c: legC},
    ];
    if (!pants) shapes.push({d: capsule(lerp(knee, ankle, 0.74), ankle, 4.3 * s, 4.1 * s), c: c(o.socks)});
    if (!pants) shapes.push({d: capsule(hip, shortsEnd, 9.4 * s * b, 9 * s * b), c: c(o.bottom)});
    shapes.push({d: shoe, c: c(o.shoe)});
    // shorts hem trim: a thin band across the thigh
    const dx = knee[0] - hip[0];
    const dy = knee[1] - hip[1];
    const L = Math.hypot(dx, dy) || 1;
    const n: Pt = [(-dy / L) * 9 * s * b, (dx / L) * 9 * s * b];
    const hem = lerp(hip, knee, 0.37);
    return (
      <Part
        shapes={shapes}
        deco={
          <>
            {!pants && o.bottomTrim && <line x1={hem[0] + n[0]} y1={hem[1] + n[1]} x2={hem[0] - n[0]} y2={hem[1] - n[1]} stroke={c(o.bottomTrim)} strokeWidth={1.8 * s} />}
            <path d={`M ${lerp(heel, toe, 0.18).join(' ')} L ${lerp(heel, toe, 0.68).join(' ')}`} stroke={c(o.shoeTrim)} strokeWidth={1.4 * s} strokeLinecap="round" />
          </>
        }
      />
    );
  };
  const arm = (l: Limbs, isFar: boolean) => {
    const c = (col: string) => (isFar ? far(col) : col);
    const sh = P(j.shoulder);
    const el = P(l.elbow);
    const wr = P(l.wrist);
    const hd = P(l.hand);
    const long = o.sleeves === 'long';
    const shapes: Shape[] = [
      {d: capsule(sh, el, 5 * s * b, 4 * s * b), c: long ? c(o.top) : c(look.skin)},
      {d: capsule(el, wr, 4 * s * b, 3 * s), c: long ? c(o.top) : c(look.skin)},
      {d: capsule(wr, hd, 3.3 * s, 3.5 * s), c: c(look.skin)},
    ];
    if (o.sleeves === 'short') shapes.push({d: capsule(sh, lerp(sh, el, 0.45), 5.8 * s * b, 5.2 * s * b), c: c(o.top)});
    return <Part shapes={shapes} />;
  };

  const hip = P(j.hip);
  const sp = P(j.spine);
  const sh = P(j.shoulder);
  const torsoShapes: Shape[] = [
    {d: capsule(sh, P(j.neckTop), 4.5 * s, 4.2 * s), c: look.skin},
    {d: capsule(hip, sp, 11.2 * s * b, 10.6 * s * b), c: o.top},
    {d: capsule(sp, sh, 10.6 * s * b, 9.4 * s * b), c: o.top},
    {d: capsule(lerp(sp, sh, 0.15), lerp(sp, sh, 0.8), 11 * s * b, 10.6 * s * b), c: o.top},
    {d: capsule(hip, lerp(hip, sp, 0.28), 11.8 * s * b, 11.4 * s * b), c: o.bottom},
  ];
  const bibC = lerp(sp, sh, 0.3);
  const torso = (
    <Part
      shapes={torsoShapes}
      deco={
        <>
          {o.sleeves === 'none' && <path d={capsule(lerp(sp, sh, 0.84), sh, 5.6 * s, 6 * s)} fill="none" stroke={o.topTrim} strokeWidth={1.3 * s} />}
          {o.bib && (
            <rect x={bibC[0] - 5 * s} y={bibC[1] - 4.5 * s} width={10 * s} height={9 * s} rx={1 * s} fill="#f4f1e8" stroke={ink} strokeWidth={sw * 0.5} transform={`rotate(${(j.a.up * pose.face).toFixed(1)} ${bibC[0]} ${bibC[1]})`} />
          )}
          {rim && <path d={capsule(hip, sh, 11.2 * s * b, 9.4 * s * b)} fill="none" stroke={rim} strokeWidth={1.6 * s} opacity={0.45} />}
        </>
      }
    />
  );
  const hc = P(j.head);
  const headRot = j.headAbs * pose.face; // own-frame clockwise from up; profile head is drawn facing +x at 0
  return (
    <g>
      {shadow > 0 && <ellipse cx={ox + j.hip[0] * s} cy={oy + 1.5 * s} rx={38 * s} ry={5 * s} fill="#000" opacity={shadow * Math.max(0, 1 - j.hip[1] / 400)} />}
      <g opacity={ghost ? ghostOpacity : 1}>
        {arm(j.b, true)}
        {leg(j.b, true)}
        {torso}
        <g transform={`translate(${hc[0].toFixed(2)} ${hc[1].toFixed(2)}) rotate(${headRot.toFixed(2)}) scale(${(s * pose.face).toFixed(4)} ${s.toFixed(4)})`}>
          {ghost ? <circle r={SEG.headR} fill={ghost} /> : <ProfileHead look={look} expr={expr} blink={blink} />}
        </g>
        {leg(j.f, false)}
        {arm(j.f, false)}
      </g>
    </g>
  );
};

/* ------------------------------------------------------------------ front / back / three-quarter */

export type FrontPose = {
  x: number;
  /** vertical bob (cm) */
  bob?: number;
  /** body sway (deg) */
  lean?: number;
  /** arm raise from the side (deg, + outward/up) and elbow bend */
  lArm?: number;
  rArm?: number;
  lElbow?: number;
  rElbow?: number;
  /** leg step: knee lift (0..1) for walking toward / away from camera */
  lStep?: number;
  rStep?: number;
  /** head turn (-1 left … 1 right) and tilt (deg) */
  turn?: number;
  tilt?: number;
  /** arms raised overhead in celebration (0..1) */
  cheer?: number;
  /** hands on hips (0..1) */
  akimbo?: number;
};

const FrontFace: React.FC<{look: Look; expr: Expression; turn: number; blink: number}> = ({look, expr, turn, blink}) => {
  const ink = look.ink ?? INK;
  const brow = look.brows ?? shade(look.hair, 0.8);
  const fx = turn * 3.6; // features shift with head turn
  const eyeH = (expr === 'surprised' ? 2 : expr === 'focused' || expr === 'determined' ? 1.05 : 1.5) * (1 - blink);
  const bt = expr === 'determined' || expr === 'focused' ? 1.1 : expr === 'frustrated' ? -1.3 : expr === 'surprised' ? -0.5 : 0;
  const by = expr === 'surprised' ? -6.4 : expr === 'curious' ? -5.6 : -5;
  const mouth =
    expr === 'joy'
      ? `M ${fx - 4.2} 6 Q ${fx} 11 ${fx + 4.2} 6 Q ${fx} 7.6 ${fx - 4.2} 6 Z`
      : expr === 'confident'
        ? `M ${fx - 3.6} 6.6 Q ${fx} 8.6 ${fx + 3.8} 6`
        : expr === 'frustrated'
          ? `M ${fx - 3.4} 7.8 Q ${fx} 6 ${fx + 3.4} 7.8`
          : expr === 'surprised'
            ? `M ${fx - 1.6} 7.2 a 1.6 2 0 1 0 3.2 0 a 1.6 2 0 1 0 -3.2 0 Z`
            : `M ${fx - 3.2} 7 Q ${fx} 7.6 ${fx + 3.2} 7`;
  const W = 10.2;
  const hair =
    look.hairStyle === 'bald-ish'
      ? `M ${-W} -1 Q ${-W - 0.6} -7 ${-W + 2} -8.6 L ${-W + 3} -5 Z M ${W} -1 Q ${W + 0.6} -7 ${W - 2} -8.6 L ${W - 3} -5 Z`
      : look.hairStyle === 'crop'
        ? `M ${-W - 0.4} -1 Q ${-W - 1} -14.4 0 -14.6 Q ${W + 1} -14.4 ${W + 0.4} -1 Q ${W - 1} -9 0 -10 Q ${-W + 1} -9 ${-W - 0.4} -1 Z`
        : look.hairStyle === 'flat-top'
          ? `M ${-W - 0.4} -1 L ${-W - 0.2} -15.6 L ${W + 0.2} -15.6 L ${W + 0.4} -1 Q ${W - 1} -9.6 0 -10.6 Q ${-W + 1} -9.6 ${-W - 0.4} -1 Z`
          : look.hairStyle === 'wavy'
            ? `M ${-W - 1.4} 1 Q ${-W - 3} -15 ${-1} -15.6 Q ${W + 3} -15 ${W + 1.4} 1 Q ${W} -8 ${W - 4} -9.6 Q 0 -8 ${-W + 3} -10 Q ${-W} -8 ${-W - 1.4} 1 Z`
            : // short-side part (Fosbury): parting on his right, front lifted and swept
              `M ${-W - 0.8} 0 Q ${-W - 1.6} -15 ${-1.5 + fx * 0.3} -16.4 Q ${W + 2.2} -16 ${W + 0.8} 0 Q ${W - 0.5} -8 ${W - 3} -10.4 Q ${fx * 0.4 + 2} -9.2 ${-3.4 + fx * 0.3} -11.4 Q ${-W + 0.5} -9.4 ${-W - 0.8} 0 Z`;
  return (
    <g>
      <path d="M -4.6 8 L -5 18 L 5 18 L 4.6 8 Z" fill={look.skinShade} />
      {/* ears */}
      <ellipse cx={-W - 0.6 + Math.max(0, turn) * 1.5} cy={0.6} rx={1.6} ry={3.2} fill={look.skinShade} stroke={ink} strokeWidth={0.4} />
      <ellipse cx={W + 0.6 + Math.min(0, turn) * 1.5} cy={0.6} rx={1.6} ry={3.2} fill={look.skinShade} stroke={ink} strokeWidth={0.4} />
      {/* long, lean face with a strong jaw */}
      <path d={`M ${-W} -4 Q ${-W} -13.4 0 -13.4 Q ${W} -13.4 ${W} -4 Q ${W} 6 ${W - 3} 10 Q ${W - 5.6} 13.6 0 13.8 Q ${-W + 5.6} 13.6 ${-W + 3} 10 Q ${-W} 6 ${-W} -4 Z`} fill={look.skin} stroke={ink} strokeWidth={0.55} />
      <path d={`M ${-W + 1} 4 Q ${-W + 3} 11 0 13.6 Q ${-W + 4} 9 ${-W + 1} 4 Z`} fill={look.skinShade} opacity={0.5} />
      {/* eyes */}
      <ellipse cx={fx - 4} cy={-1.4} rx={1.3} ry={Math.max(0.15, eyeH * 0.75)} fill={ink} />
      <ellipse cx={fx + 4} cy={-1.4} rx={1.3} ry={Math.max(0.15, eyeH * 0.75)} fill={ink} />
      {/* brows */}
      <path d={`M ${fx - 6.4} ${by - bt * 0.4} L ${fx - 2} ${by + bt}`} stroke={brow} strokeWidth={1.3} strokeLinecap="round" />
      <path d={`M ${fx + 6.4} ${by - bt * 0.4} L ${fx + 2} ${by + bt}`} stroke={brow} strokeWidth={1.3} strokeLinecap="round" />
      {/* nose */}
      <path d={`M ${fx + 0.4} -1 L ${fx + 1.4 + turn * 1.2} 3.6 L ${fx - 0.6} 4`} fill="none" stroke={shade(look.skinShade, 0.8)} strokeWidth={0.7} strokeLinecap="round" />
      <path d={mouth} fill={expr === 'joy' || expr === 'surprised' ? '#5a2a22' : 'none'} stroke={ink} strokeWidth={0.75} strokeLinecap="round" />
      <path d={hair} fill={look.hair} stroke={shade(look.hair, 0.7)} strokeWidth={0.4} />
      {look.outfit.cap && <path d={`M ${-W - 1} -6 Q ${-W - 1} -16 0 -16 Q ${W + 1} -16 ${W + 1} -6 Z M ${-W + 1} -6 L ${W - 1} -6 L ${W - 1 + fx * 0.6} -3 L ${-W + 1 + fx * 0.6} -3 Z`} fill={look.outfit.cap} stroke={INK} strokeWidth={0.4} />}
    </g>
  );
};

const BackHead: React.FC<{look: Look}> = ({look}) => {
  const W = 10.2;
  return (
    <g>
      <path d="M -4.6 8 L -5 18 L 5 18 L 4.6 8 Z" fill={look.skinShade} />
      <ellipse cx={-W - 0.6} cy={0.6} rx={1.6} ry={3.2} fill={look.skinShade} />
      <ellipse cx={W + 0.6} cy={0.6} rx={1.6} ry={3.2} fill={look.skinShade} />
      <path d={`M ${-W} -4 Q ${-W} -13.4 0 -13.4 Q ${W} -13.4 ${W} -4 Q ${W} 8 0 12 Q ${-W} 8 ${-W} -4 Z`} fill={look.skinShade} stroke={INK} strokeWidth={0.5} />
      {look.hairStyle !== 'bald-ish' && <path d={`M ${-W - 0.6} 2 Q ${-W - 1.4} -15.4 0 -15.6 Q ${W + 1.4} -15.4 ${W + 0.6} 2 Q 0 6 ${-W - 0.6} 2 Z`} fill={look.hair} stroke={shade(look.hair, 0.7)} strokeWidth={0.4} />}
      {look.outfit.cap && <path d={`M ${-W - 1} -4 Q ${-W - 1} -16 0 -16 Q ${W + 1} -16 ${W + 1} -4 Z`} fill={look.outfit.cap} />}
    </g>
  );
};

/** Front / back / three-quarter athlete (standing, walking toward/away, celebrating). Feet on y = 0. */
export const AthleteFront: React.FC<{
  pose: FrontPose;
  look: Look;
  view?: 'front' | 'back' | 'threeQuarter';
  ox?: number;
  oy?: number;
  s?: number;
  expr?: Expression;
  blink?: number;
  shadow?: number;
}> = ({pose, look, view = 'front', ox = 0, oy = 0, s = 1, expr = 'neutral', blink = 0, shadow = 0.35}) => {
  const o = look.outfit;
  const b = look.build;
  const ink = look.ink ?? INK;
  const sw = 0.55;
  const q = view === 'threeQuarter' ? 0.8 : 1; // horizontal foreshortening
  const bob = pose.bob ?? 0;
  const cheer = pose.cheer ?? 0;
  const ak = pose.akimbo ?? 0;
  const turn = view === 'threeQuarter' ? 0.55 + (pose.turn ?? 0) * 0.4 : (pose.turn ?? 0);
  const hipY = -(STAND_HIP + bob);
  const shY = hipY - SEG.lowT - SEG.upT + 2;
  const hipW = 10.5 * b;
  const shW = 19 * b;
  const legX = 7.2 * b;
  /** outline pass then fill pass: overlapping capsules merge into one clean silhouette */
  const TwoPass: React.FC<{shapes: [string, string][]}> = ({shapes}) => (
    <g>
      {shapes.map(([d], i) => <path key={'o' + i} d={d} fill={ink} stroke={ink} strokeWidth={sw * 2.2} strokeLinejoin="round" />)}
      {shapes.map(([d, c], i) => <path key={'f' + i} d={d} fill={c} />)}
    </g>
  );
  const legs = [-1, 1].map((side) => {
    const step = (side < 0 ? pose.lStep : pose.rStep) ?? 0;
    const kneeY = hipY + SEG.th * (1 - step * 0.18);
    const footY = -step * 10;
    const x = side * legX;
    const isPants = o.legs === 'pants';
    const legC = isPants ? o.bottom : look.skin;
    const shapes: [string, string][] = [
      [capsule([x, hipY], [x * 0.98, kneeY], 8.4 * b, 6.2 * b), legC],
      [capsule([x * 0.98, kneeY], [x * 0.95, footY - SEG.ankle], 6.2 * b, 3.9), legC],
    ];
    if (!isPants) shapes.push([capsule([x * 0.97, footY - SEG.ankle - 14], [x * 0.95, footY - SEG.ankle], 4.4, 4.1), o.socks]);
    if (!isPants) shapes.push([capsule([x, hipY], [x, hipY + SEG.th * 0.4], 9.4 * b, 9 * b), o.bottom]);
    shapes.push([`M ${x * 0.95 - 5.6} ${footY} L ${x * 0.95 - 5} ${footY - 9} L ${x * 0.95 + 5} ${footY - 9} L ${x * 0.95 + 5.6} ${footY} Z`, o.shoe]);
    return (
      <g key={side}>
        <TwoPass shapes={shapes} />
        {!isPants && o.bottomTrim && <line x1={x - 9.4 * b} x2={x + 9.4 * b} y1={hipY + SEG.th * 0.36} y2={hipY + SEG.th * 0.36} stroke={o.bottomTrim} strokeWidth={1.8} />}
      </g>
    );
  });
  const arms = [-1, 1].map((side) => {
    const raise = ((side < 0 ? pose.lArm : pose.rArm) ?? 6) * (1 - cheer) + 160 * cheer;
    const bend = ((side < 0 ? pose.lElbow : pose.rElbow) ?? 8) * (1 - cheer) * (1 - ak) + 110 * ak * (1 - cheer);
    const raiseA = raise * (1 - ak) + 50 * ak * (1 - cheer);
    const sx = side * shW;
    const a1 = (180 - raiseA) * side; // angle from up, mirrored per side
    const el: Pt = [sx + Math.sin((a1 * Math.PI) / 180) * SEG.ua, shY - Math.cos((a1 * Math.PI) / 180) * SEG.ua];
    const a2 = a1 + bend * side;
    const hd: Pt = [el[0] + Math.sin((a2 * Math.PI) / 180) * (SEG.fa + SEG.hand), el[1] - Math.cos((a2 * Math.PI) / 180) * (SEG.fa + SEG.hand)];
    const long = o.sleeves === 'long';
    return (
      <g key={side}>
        <TwoPass
          shapes={[
            [capsule([sx, shY + 4], el, 5 * b, 4.1 * b), long ? o.top : look.skin],
            [capsule(el, hd, 4.1 * b, 3.3), long ? o.top : look.skin],
            [`M ${hd[0] - 3.8} ${hd[1]} a 3.8 3.8 0 1 0 7.6 0 a 3.8 3.8 0 1 0 -7.6 0 Z`, look.skin],
          ]}
        />
      </g>
    );
  });
  const torso = `M ${-shW - 4} ${shY + 2} Q 0 ${shY - 6} ${shW + 4} ${shY + 2} L ${hipW + 3} ${hipY + 2} Q 0 ${hipY + 6} ${-hipW - 3} ${hipY + 2} Z`;
  const singlet = o.sleeves === 'none';
  return (
    <g transform={`translate(${ox} ${oy}) scale(${s * q} ${s}) translate(${pose.x / q} 0) rotate(${pose.lean ?? 0} 0 ${hipY})`}>
      {shadow > 0 && <ellipse cx={0} cy={1} rx={26 * b} ry={5} fill="#000" opacity={shadow} />}
      {legs}
      {view === 'back' && arms}
      <path d={torso} fill={o.top} stroke={ink} strokeWidth={sw} />
      {singlet && (
        <>
          {/* shoulders/neck skin of a singlet + trim */}
          <path d={`M ${-shW - 4} ${shY + 2} Q ${-shW} ${shY - 4} ${-9} ${shY - 4} L ${-6} ${shY + 8} Q ${-shW + 4} ${shY + 14} ${-shW - 4} ${shY + 16} Z`} fill={look.skin} stroke={ink} strokeWidth={sw} />
          <path d={`M ${shW + 4} ${shY + 2} Q ${shW} ${shY - 4} ${9} ${shY - 4} L ${6} ${shY + 8} Q ${shW - 4} ${shY + 14} ${shW + 4} ${shY + 16} Z`} fill={look.skin} stroke={ink} strokeWidth={sw} />
          {view !== 'back' && <path d={`M -9 ${shY - 4} Q 0 ${shY + 8} 9 ${shY - 4}`} fill={look.skin} stroke={o.topTrim} strokeWidth={1.4} />}
        </>
      )}
      {view !== 'back' && o.chest && (
        <text x={turn * 3} y={shY + 24} textAnchor="middle" fontFamily="Oswald, Arial Narrow, sans-serif" fontWeight={700} fontSize={9.5} fill={o.chestColor ?? '#111'} letterSpacing={0.6}>
          {o.chest}
        </text>
      )}
      {view !== 'back' && o.bib && <rect x={-7 + turn * 3} y={shY + 27} width={14} height={11} rx={1} fill="#f4f1e8" stroke={ink} strokeWidth={0.4} />}
      {o.legs === 'shorts' && <path d={`M ${-hipW - 3} ${hipY - 4} L ${hipW + 3} ${hipY - 4} L ${hipW + 3} ${hipY + 8} L ${-hipW - 3} ${hipY + 8} Z`} fill={o.bottom} stroke={ink} strokeWidth={sw} />}
      {view !== 'back' && arms}
      <g transform={`translate(0 ${shY - SEG.neck - SEG.headR + 2}) rotate(${pose.tilt ?? 0})`}>{view === 'back' ? <BackHead look={look} /> : <FrontFace look={look} expr={expr} turn={turn} blink={blink} />}</g>
    </g>
  );
};
