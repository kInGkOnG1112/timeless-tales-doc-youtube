/**
 * Procedural, jointed 3D people for React Three Fiber.
 *
 * One forward-kinematics skeleton (hips → spine → chest → neck → head, shoulders → elbows → wrists,
 * hips → knees → ankles). Its pose is a table of joint Euler angles computed from the frame (clips below),
 * so any frame renders identically. Looks (face, hair, moustache, clothes, hats) live in CAST3D so every
 * character is the same person in every scene.
 *
 * Axes: the person stands on y=0 facing +Z; their left side is +X.
 * Limb rotations: negative X swings a limb forward, positive X bends knees back; +Z lifts the LEFT arm sideways.
 */
import React from 'react';
import * as THREE from 'three';
import {Ball, Box, Cyl, geo, Lathe, Limb, mat, rng, wobble, type V3} from './core';

/* ================================================================ types */

export type Joint =
  | 'hips'
  | 'spine'
  | 'chest'
  | 'neck'
  | 'head'
  | 'lSh'
  | 'lEl'
  | 'lWr'
  | 'rSh'
  | 'rEl'
  | 'rWr'
  | 'lHip'
  | 'lKnee'
  | 'lAnk'
  | 'rHip'
  | 'rKnee'
  | 'rAnk';
export type Pose = Partial<Record<Joint, V3>> & {y?: number};

export type Expr = {brow?: number; gazeX?: number; gazeY?: number; mouth?: number; smile?: number; blink?: number};

export type Outfit = {
  kind: 'smock' | 'suit' | 'uniform' | 'police' | 'dress' | 'modern' | 'shirt';
  top: string;
  bottom: string;
  shirt?: string;
  tie?: string;
  vest?: string;
  shoes?: string;
  buttons?: string;
  /** jacket hem length below the waist (m) */
  hem?: number;
};
export type HatKind = 'kepi' | 'bowler' | 'cap' | 'homburg' | 'boater' | 'ladyhat' | 'beret';
export type Look = {
  id: string;
  h: number;
  build?: number;
  skin: string;
  hair: string;
  hairStyle: 'short' | 'fringe' | 'receding' | 'bun' | 'side' | 'bald';
  stache?: 'handlebar' | 'walrus' | 'brush' | 'thin';
  stacheColor?: string;
  beard?: 'short' | 'goatee';
  glasses?: boolean;
  female?: boolean;
  /** face width multiplier (Apollinaire's broad face) */
  face?: number;
  /** 0 = tapered, 1 = square jaw */
  jaw?: number;
  /** nose size multiplier */
  nose?: number;
  outfit: Outfit;
  hat?: {kind: HatKind; color: string; band?: string};
};

/* ================================================================ cast */

const SKIN = {olive: '#c08a64', fair: '#e2b293', ruddy: '#d79a7c', tan: '#b97f5a', pale: '#ecc4a8', deep: '#8a5a3c'};

export const CAST3D = {
  /** Vincenzo Peruggia, 1911: about 30, short (1.61 m), lean, dark short hair, thick dark handlebar moustache, olive skin. */
  peruggia: {
    id: 'peruggia',
    h: 1.63,
    build: 0.92,
    skin: SKIN.olive,
    hair: '#17110d',
    hairStyle: 'side',
    jaw: 0.35,
    nose: 1.1,
    stache: 'handlebar',
    stacheColor: '#140e0a',
    outfit: {kind: 'smock', top: '#ece6d8', bottom: '#2a2622', shirt: '#d8d2c4', shoes: '#16110d', buttons: '#cfc6b2'},
  },
  /** Peruggia in civilian clothes: dark jacket, waistcoat, white shirt, dark trousers, flat cap. */
  peruggiaCivil: {
    id: 'peruggiaCivil',
    h: 1.63,
    build: 0.92,
    skin: SKIN.olive,
    hair: '#17110d',
    hairStyle: 'side',
    jaw: 0.35,
    nose: 1.1,
    stache: 'handlebar',
    stacheColor: '#140e0a',
    outfit: {kind: 'suit', top: '#2b2824', bottom: '#24211e', shirt: '#eae6dc', vest: '#3a332b', tie: '#3a2018', shoes: '#120e0b', hem: 0.2},
    hat: {kind: 'cap', color: '#3a342c'},
  },
  /** Pablo Picasso, 1911: about 30, short, dark hair with a forelock, clean-shaven (as in 1908-11 photographs), work jacket. */
  picasso: {
    id: 'picasso',
    h: 1.63,
    build: 1.02,
    skin: SKIN.tan,
    hair: '#0e0b09',
    hairStyle: 'fringe',
    jaw: 0.75,
    nose: 1.0,
    outfit: {kind: 'suit', top: '#44372b', bottom: '#2d2620', shirt: '#e8e1d2', tie: '#1d1a18', shoes: '#18120e', hem: 0.18},
  },
  /** Guillaume Apollinaire: heavy-set, broad round face, short brown hair, clean-shaven, dark suit. */
  apollinaire: {
    id: 'apollinaire',
    h: 1.74,
    build: 1.22,
    face: 1.14,
    jaw: 0.9,
    nose: 0.95,
    skin: SKIN.ruddy,
    hair: '#3b2a1e',
    hairStyle: 'short',
    outfit: {kind: 'suit', top: '#23252b', bottom: '#202227', shirt: '#eeeae0', tie: '#5a1c1c', vest: '#2a2c33', shoes: '#111', hem: 0.24},
  },
  /** Alfredo Geri: middle-aged Florentine antiques dealer, balding, grey moustache, good three-piece suit. */
  geri: {
    id: 'geri',
    h: 1.7,
    build: 1.12,
    skin: SKIN.fair,
    hair: '#8e8880',
    hairStyle: 'bald',
    stache: 'walrus',
    stacheColor: '#9a948c',
    outfit: {kind: 'suit', top: '#3b3a36', bottom: '#33322e', shirt: '#f2eee4', vest: '#4a4740', tie: '#2c2a3a', shoes: '#140f0c', hem: 0.26},
  },
  /** Giovanni Poggi, director of the Uffizi: spectacles, dark moustache and short beard, dark suit. */
  poggi: {
    id: 'poggi',
    h: 1.75,
    build: 1.0,
    skin: SKIN.fair,
    hair: '#2c241e',
    hairStyle: 'short',
    stache: 'brush',
    stacheColor: '#2a221c',
    beard: 'short',
    glasses: true,
    outfit: {kind: 'suit', top: '#1d1f24', bottom: '#1b1c21', shirt: '#f4f0e8', tie: '#151515', shoes: '#0e0e0e', hem: 0.3},
    hat: {kind: 'homburg', color: '#1c1c1e', band: '#0b0b0b'},
  },
  /** Louvre warder (gardien), 1911: dark-blue tunic with brass buttons, kepi. */
  guard: {
    id: 'guard',
    h: 1.74,
    build: 1.08,
    skin: SKIN.fair,
    hair: '#4a3a2c',
    hairStyle: 'short',
    stache: 'brush',
    stacheColor: '#4a3a2c',
    outfit: {kind: 'uniform', top: '#1d2738', bottom: '#1a2131', buttons: '#c9a24a', shoes: '#0d0d0d', hem: 0.32},
    hat: {kind: 'kepi', color: '#1a2233', band: '#a8873a'},
  },
  /** Paris sergent de ville: dark cape over a tunic, kepi. */
  police: {
    id: 'police',
    h: 1.78,
    build: 1.1,
    skin: SKIN.ruddy,
    hair: '#2e241c',
    hairStyle: 'short',
    stache: 'walrus',
    stacheColor: '#2e241c',
    outfit: {kind: 'police', top: '#151a26', bottom: '#151a24', buttons: '#c0a050', shoes: '#0b0b0b', hem: 0.36},
    hat: {kind: 'kepi', color: '#131826', band: '#b8b8c0'},
  },
  /** Plain-clothes detective: dark overcoat, bowler hat. */
  detective: {
    id: 'detective',
    h: 1.76,
    build: 1.12,
    skin: SKIN.fair,
    hair: '#3a2e24',
    hairStyle: 'short',
    stache: 'brush',
    stacheColor: '#3a2e24',
    outfit: {kind: 'suit', top: '#25221f', bottom: '#1e1c1a', shirt: '#ebe6da', tie: '#202020', shoes: '#0f0f0f', hem: 0.45},
    hat: {kind: 'bowler', color: '#141312'},
  },
  /** Newspaper reporter: light suit, straw boater. */
  reporter: {
    id: 'reporter',
    h: 1.72,
    build: 0.98,
    skin: SKIN.pale,
    hair: '#6a4a2c',
    hairStyle: 'side',
    stache: 'thin',
    stacheColor: '#5a3e24',
    outfit: {kind: 'suit', top: '#8a8070', bottom: '#6c6458', shirt: '#f0ece2', tie: '#6a2a1a', shoes: '#2a1d14', hem: 0.2},
    hat: {kind: 'boater', color: '#d8c48e', band: '#1c1c2a'},
  },
  /** Print-shop worker in shirtsleeves. */
  printer: {
    id: 'printer',
    h: 1.7,
    build: 1.0,
    skin: SKIN.fair,
    hair: '#3a2a1c',
    hairStyle: 'short',
    stache: 'brush',
    stacheColor: '#3a2a1c',
    outfit: {kind: 'shirt', top: '#e2dccd', bottom: '#2c2a26', shoes: '#151210', vest: '#3a3630'},
    hat: {kind: 'cap', color: '#2e2a24'},
  },
} satisfies Record<string, Look>;

const MEN_TOPS = ['#2a2724', '#36302a', '#1f2228', '#3e3a33', '#2c2a2e', '#463c30', '#2a2f2a'];
const WOMEN = ['#3a2c36', '#2c3440', '#efe8da', '#5a4a3a', '#e6dccb', '#3e2a2a', '#d7cdb8', '#2a2a30'];
const HATS: HatKind[] = ['bowler', 'homburg', 'boater', 'cap', 'bowler', 'homburg'];
const HAIRS = ['#1a120c', '#3a2a1c', '#5a4028', '#7a6a58', '#2a1e16', '#a08a6a'];
const SKINS = [SKIN.fair, SKIN.pale, SKIN.ruddy, SKIN.fair, SKIN.tan, SKIN.olive];
const MODERN_TOPS = ['#2d5d8a', '#c94a3a', '#e8e4dc', '#2a2a2a', '#6a8a4a', '#d7b14a', '#7a4a8a', '#3a6a6a', '#ececec', '#1d3a5a'];
const MODERN_BOTTOMS = ['#2a3a5a', '#1c1c1c', '#4a4a4a', '#6a5a46', '#203050'];
const MODERN_SKINS = [SKIN.fair, SKIN.pale, SKIN.tan, SKIN.deep, SKIN.olive, SKIN.ruddy, '#6a4430'];

/** A 1911-1914 museum visitor, seeded (same seed → same person). */
export const visitor1911 = (seed: number): Look => {
  const r = rng(seed * 7919 + 13);
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  const female = r() < 0.45;
  if (female)
    return {
      id: 'v' + seed,
      h: 1.55 + r() * 0.12,
      build: 0.9 + r() * 0.15,
      female: true,
      skin: pick(SKINS),
      hair: pick(HAIRS),
      hairStyle: 'bun',
      outfit: {kind: 'dress', top: pick(WOMEN), bottom: pick(WOMEN), shoes: '#1a1410'},
      hat: {kind: 'ladyhat', color: pick(['#2a2420', '#e8dcc4', '#3a2a3a', '#6a5040', '#1c1c24']), band: pick(['#8a2a2a', '#d8c8a8', '#2a4a3a', '#6a5a8a'])},
    };
  const top = pick(MEN_TOPS);
  return {
    id: 'v' + seed,
    h: 1.64 + r() * 0.16,
    build: 0.92 + r() * 0.25,
    skin: pick(SKINS),
    hair: pick(HAIRS),
    hairStyle: pick(['short', 'side', 'receding'] as const),
    stache: r() < 0.7 ? pick(['brush', 'walrus', 'handlebar', 'thin'] as const) : undefined,
    stacheColor: undefined,
    beard: r() < 0.15 ? 'short' : undefined,
    outfit: {kind: 'suit', top, bottom: r() < 0.5 ? top : pick(MEN_TOPS), shirt: '#ece6da', tie: pick(['#1a1a1a', '#5a1c1c', '#1c2a4a', '#3a3a2a']), shoes: '#141010', hem: 0.18 + r() * 0.2},
    hat: r() < 0.85 ? {kind: pick(HATS), color: pick(['#151413', '#2a2620', '#d6c290', '#3a342c']), band: '#111'} : undefined,
  };
};

/** A present-day museum visitor, seeded. */
export const visitorModern = (seed: number): Look => {
  const r = rng(seed * 104729 + 7);
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)];
  const female = r() < 0.5;
  return {
    id: 'm' + seed,
    h: female ? 1.58 + r() * 0.12 : 1.68 + r() * 0.16,
    build: 0.9 + r() * 0.25,
    female,
    skin: pick(MODERN_SKINS),
    hair: pick(['#120c08', '#3a2a1c', '#6a4a2a', '#b08a5a', '#1a1a1a', '#8a8a8a']),
    hairStyle: female ? pick(['bun', 'side'] as const) : pick(['short', 'side', 'receding', 'bald'] as const),
    beard: !female && r() < 0.2 ? 'short' : undefined,
    outfit: {kind: 'modern', top: pick(MODERN_TOPS), bottom: pick(MODERN_BOTTOMS), shoes: pick(['#f0f0f0', '#1a1a1a', '#6a4a2a'])},
    hat: r() < 0.12 ? {kind: 'cap', color: pick(MODERN_TOPS)} : undefined,
  };
};

/* ================================================================ clips */

const add = (a: V3 | undefined, b: V3 | undefined): V3 => [(a?.[0] ?? 0) + (b?.[0] ?? 0), (a?.[1] ?? 0) + (b?.[1] ?? 0), (a?.[2] ?? 0) + (b?.[2] ?? 0)];
const JOINTS: Joint[] = ['hips', 'spine', 'chest', 'neck', 'head', 'lSh', 'lEl', 'lWr', 'rSh', 'rEl', 'rWr', 'lHip', 'lKnee', 'lAnk', 'rHip', 'rKnee', 'rAnk'];

/** Blend two poses (k=0 → a, k=1 → b). */
export const mixPose = (a: Pose, b: Pose, k: number): Pose => {
  const o: Pose = {y: (a.y ?? 0) * (1 - k) + (b.y ?? 0) * k};
  for (const j of JOINTS) {
    const x = a[j] ?? [0, 0, 0];
    const y = b[j] ?? [0, 0, 0];
    o[j] = [x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k, x[2] + (y[2] - x[2]) * k];
  }
  return o;
};
/** Layer b on top of a (angles add). */
export const addPose = (a: Pose, b: Pose): Pose => {
  const o: Pose = {y: (a.y ?? 0) + (b.y ?? 0)};
  for (const j of JOINTS) if (a[j] || b[j]) o[j] = add(a[j], b[j]);
  return o;
};
/** Override only the listed joints of a with b's values, blended by k. */
export const overPose = (a: Pose, b: Pose, k = 1): Pose => {
  const o: Pose = {...a};
  for (const j of JOINTS)
    if (b[j]) {
      const x = a[j] ?? [0, 0, 0];
      const y = b[j]!;
      o[j] = [x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k, x[2] + (y[2] - x[2]) * k];
    }
  if (b.y !== undefined) o.y = (a.y ?? 0) + (b.y - (a.y ?? 0)) * k;
  return o;
};

export const STAND: Pose = {lSh: [0.02, 0, 0.07], rSh: [0.02, 0, -0.07], lEl: [-0.12, 0, 0], rEl: [-0.12, 0, 0], lKnee: [0.02, 0, 0], rKnee: [0.02, 0, 0]};

/** Idle breathing and weight shift; t in frames, seed decorrelates a crowd. */
export const idle = (t: number, seed = 0): Pose => {
  const b = Math.sin(t * 0.07 + seed) * 0.5 + 0.5;
  const s = wobble(t * 0.01, seed);
  return addPose(STAND, {
    chest: [-0.02 * b, 0, 0],
    head: [0.03 * wobble(t * 0.013, seed + 3), 0.12 * wobble(t * 0.008, seed + 5), 0],
    hips: [0, 0.05 * s, 0.015 * s],
    lSh: [0.015 * b, 0, 0],
    rSh: [0.015 * b, 0, 0],
  });
};

/** Walk cycle. ph = phase in radians (2π = two steps ≈ STRIDE metres): derive it from distance walked. */
export const STRIDE = 1.35;
export const walk = (ph: number, amt = 1, stiff = 0): Pose => {
  const s = Math.sin(ph);
  const c = Math.cos(ph);
  const A = 0.42 * amt * (1 - stiff * 0.4);
  return {
    y: -0.018 * Math.abs(c) * amt,
    hips: [0, 0.08 * s * amt, 0.03 * c * amt],
    spine: [0.03 * amt, 0, 0],
    chest: [0, -0.12 * s * amt, -0.02 * c * amt],
    head: [0, 0.06 * s * amt, 0],
    lHip: [-A * s, 0, 0.02],
    rHip: [A * s, 0, -0.02],
    lKnee: [(0.08 + 0.75 * Math.max(0, c) * Math.max(0, s + 0.2)) * amt, 0, 0],
    rKnee: [(0.08 + 0.75 * Math.max(0, -c) * Math.max(0, -s + 0.2)) * amt, 0, 0],
    lAnk: [0.18 * s * amt, 0, 0],
    rAnk: [-0.18 * s * amt, 0, 0],
    lSh: [0.32 * s * amt * (1 - stiff), 0, 0.07],
    rSh: [-0.32 * s * amt * (1 - stiff), 0, -0.07],
    lEl: [-0.25 - 0.15 * Math.max(0, -s) * amt, 0, 0],
    rEl: [-0.25 - 0.15 * Math.max(0, s) * amt, 0, 0],
  };
};

/** Arms holding a flat object in front of the chest (the painting, a newspaper). */
export const CARRY_FRONT: Pose = {lSh: [-0.55, 0.25, 0.12], lEl: [-1.25, 0, 0], lWr: [0, 0, 0.3], rSh: [-0.55, -0.25, -0.12], rEl: [-1.25, 0, 0], rWr: [0, 0, -0.3]};
/** Clutching something flat under the coat against the chest, arms folded in. */
export const CLUTCH: Pose = {lSh: [-0.35, 0.45, 0.05], lEl: [-1.75, 0, 0], rSh: [-0.25, -0.5, -0.05], rEl: [-1.6, 0, 0], chest: [0.06, 0, 0], head: [0.05, 0, 0]};
/** Both hands raised to a wall at head height (lifting a picture off its hooks). */
export const REACH_UP: Pose = {lSh: [-2.35, 0.1, 0.25], lEl: [-0.35, 0, 0], rSh: [-2.35, -0.1, -0.25], rEl: [-0.35, 0, 0], chest: [-0.06, 0, 0], head: [-0.25, 0, 0]};
/** Holding the painting at waist height while stepping back. */
export const LOWER: Pose = {lSh: [-0.75, 0.25, 0.15], lEl: [-0.7, 0, 0], rSh: [-0.75, -0.25, -0.15], rEl: [-0.7, 0, 0], chest: [0.12, 0, 0], head: [0.25, 0, 0], lKnee: [0.25, 0, 0], rKnee: [0.25, 0, 0], lHip: [-0.2, 0, 0], rHip: [-0.2, 0, 0], y: -0.03};
/** Kneeling/crouching work pose. */
export const CROUCH: Pose = {y: -0.32, lHip: [-1.5, 0, 0.1], lKnee: [1.95, 0, 0], lAnk: [-0.4, 0, 0], rHip: [-0.6, 0, -0.1], rKnee: [2.2, 0, 0], rAnk: [0.5, 0, 0], chest: [0.3, 0, 0], head: [0.2, 0, 0]};
/** Seated on a chair or train bench (seat at ~0.46 m). */
export const SIT: Pose = {y: -0.43, lHip: [-1.5, 0, 0.06], rHip: [-1.5, 0, -0.06], lKnee: [1.5, 0, 0], rKnee: [1.5, 0, 0], lSh: [-0.35, 0, 0.1], rSh: [-0.35, 0, -0.1], lEl: [-0.9, 0, 0], rEl: [-0.9, 0, 0], chest: [-0.04, 0, 0]};
/** Hands behind the back (arrested / waiting warder). */
export const HANDS_BEHIND: Pose = {lSh: [0.45, 0, 0.18], lEl: [-0.9, 0.6, 0], rSh: [0.45, 0, -0.18], rEl: [-0.9, -0.6, 0]};
/** Pointing with the right arm. */
export const POINT: Pose = {rSh: [-1.45, -0.15, -0.1], rEl: [-0.08, 0, 0]};
/** Typing / writing at a desk (on top of SIT). */
export const TYPE: Pose = {lSh: [-0.55, 0.12, 0.12], lEl: [-1.0, 0, 0], rSh: [-0.55, -0.12, -0.12], rEl: [-1.0, 0, 0], chest: [0.15, 0, 0], head: [0.2, 0, 0]};
/** Arms crossed. */
export const ARMS_CROSSED: Pose = {lSh: [-0.45, 0.55, 0.05], lEl: [-1.95, 0, 0], rSh: [-0.4, -0.6, -0.05], rEl: [-1.9, 0, 0]};
/** Holding a phone up at face height (modern visitors). */
export const PHONE_UP: Pose = {rSh: [-1.6, -0.35, -0.05], rEl: [-0.9, 0, 0], lSh: [-1.5, 0.35, 0.05], lEl: [-1.0, 0, 0], head: [-0.05, 0, 0]};
/** Holding a magnifying glass / examining (right hand at face, left at the object). */
export const EXAMINE: Pose = {rSh: [-1.05, -0.2, -0.05], rEl: [-1.25, 0, 0], lSh: [-0.75, 0.2, 0.1], lEl: [-0.7, 0, 0], chest: [0.28, 0, 0], head: [0.25, 0, 0]};
/** Shrug of disbelief. */
export const SHRUG: Pose = {lSh: [-0.2, 0, 0.55], lEl: [-1.4, 0.6, 0], rSh: [-0.2, 0, -0.55], rEl: [-1.4, -0.6, 0], head: [0, 0, 0.12], chest: [0, 0, 0]};
/** Lean forward to peer at something. */
export const PEER: Pose = {chest: [0.18, 0, 0], head: [0.12, 0, 0], spine: [0.08, 0, 0], lSh: [0.15, 0, 0.1], rSh: [0.15, 0, -0.1], lEl: [-0.4, 0.5, 0], rEl: [-0.4, -0.5, 0]};

/* ================================================================ figure */

type Attach = {rHand?: React.ReactNode; lHand?: React.ReactNode; chest?: React.ReactNode; root?: React.ReactNode};

const R = (p: Pose, j: Joint): V3 => p[j] ?? [0, 0, 0];

/* ---- sculpted head: one displaced sphere (no seams), proportions per character ---- */

/** Head half-extents (m): x = half-width, y = half-height, z = half-depth. */
const HX = 0.075;
const HY = 0.108;
const HZ = 0.096;
const g2 = (a: number, b: number) => Math.exp(-(a * a + b * b));

/** Displaced-sphere head. fw widens the face; jaw (0..1) squares the jaw; nose scales the nose. */
const headGeometry = (fw: number, jaw: number, nose: number, female: boolean) =>
  geo(`head${fw}|${jaw}|${nose}|${female ? 1 : 0}`, () => {
    const g = new THREE.SphereGeometry(1, 72, 54);
    const p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i);
      const y = p.getY(i);
      const z = p.getZ(i);
      // narrow the lower face toward the chin, keep the cranium round
      const low = Math.max(0, -y);
      const narrow = 1 - (0.28 - jaw * 0.12) * Math.pow(low, 1.6);
      let X = x * HX * fw * narrow;
      let Y = y * HY;
      let Z = z * HZ * (1 - 0.06 * Math.pow(low, 2));
      const front = Math.max(0, z);
      // flatten the face plane slightly and push the back of the skull out
      Z += z < 0 ? z * 0.008 : 0;
      // brow ridge
      Z += 0.0055 * front * g2(x / 0.62, (y - 0.24) / 0.09);
      // eye sockets
      Z -= 0.0085 * front * (g2((x - 0.36) / 0.2, (y - 0.1) / 0.13) + g2((x + 0.36) / 0.2, (y - 0.1) / 0.13));
      // cheekbones
      Z += 0.004 * front * (g2((x - 0.5) / 0.22, (y + 0.12) / 0.18) + g2((x + 0.5) / 0.22, (y + 0.12) / 0.18));
      X += 0.003 * Math.sign(x) * g2((Math.abs(x) - 0.75) / 0.2, (y + 0.1) / 0.2);
      // nose: bridge to tip, longer toward the bottom
      const nb = g2(x / (0.075 + Math.max(0, -y - 0.05) * 0.16), (y + 0.17) / 0.26) * front;
      Z += nose * 0.034 * nb * (0.45 + 0.55 * Math.min(1, Math.max(0, (-y + 0.02) / 0.32)));
      // nostril wings
      Z += nose * 0.005 * front * (g2((x - 0.17) / 0.08, (y + 0.36) / 0.07) + g2((x + 0.17) / 0.08, (y + 0.36) / 0.07));
      // under-nose groove and lips
      Z += 0.003 * front * g2(x / 0.3, (y + 0.56) / 0.07) - 0.0025 * front * g2(x / 0.25, (y + 0.47) / 0.04);
      Z += (female ? 0.004 : 0.0025) * front * g2(x / 0.28, (y + 0.62) / 0.06);
      // chin
      Z += 0.009 * front * g2(x / 0.32, (y + 0.86) / 0.14);
      Y -= 0.006 * front * g2(x / 0.3, (y + 0.9) / 0.12);
      // jaw angle
      X += jaw * 0.006 * Math.sign(x) * g2((Math.abs(x) - 0.7) / 0.2, (y + 0.6) / 0.2) * (z > -0.3 ? 1 : 0);
      p.setXYZ(i, X, Y, Z);
    }
    g.computeVertexNormals();
    return g;
  });

/** Hair as a cap over the top and back of the sculpted head (the hairline sits at the temples). */
const Hair: React.FC<{look: Look}> = ({look}) => {
  const m = mat(look.hair, 0.85);
  const fw = look.face ?? 1;
  const cap = (k: string, theta: number, tilt: number, sc = 1.04, y = 0.004) => (
    <mesh
      geometry={geo('haircap' + k, () => new THREE.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, theta))}
      material={m}
      scale={[HX * fw * sc * 1.02, HY * sc, HZ * sc]}
      position={[0, y, -0.006]}
      rotation={[tilt, 0, 0]}
      castShadow
    />
  );
  const burns = (
    <>
      {[1, -1].map((sd) => (
        <Ball key={sd} r={0.03} scale={[0.22, 1, 0.55]} position={[sd * (HX * fw - 0.002), 0.004, 0.022]} m={m} cast={false} />
      ))}
    </>
  );
  switch (look.hairStyle) {
    case 'bald':
      return (
        <group>
          {/* fringe of hair around the back and sides only (gap at the front, phi = pi/2 is +z) */}
          <mesh geometry={geo('hairring2', () => new THREE.SphereGeometry(1, 48, 24, Math.PI / 2 + 0.95, Math.PI * 2 - 1.9, 1.0, 0.85))} material={m} scale={[HX * fw * 1.05, HY * 1.03, HZ * 1.05]} position={[0, 0.0, -0.004]} />
        </group>
      );
    case 'receding':
      return (
        <>
          {cap('rec2', 1.2, -0.42)}
          {burns}
        </>
      );
    case 'fringe':
      return (
        <>
          {cap('fr2', 1.28, -0.26)}
          {burns}
          {/* Picasso's dark forelock over the right brow */}
          <Ball r={0.03} scale={[1.3, 0.38, 0.5]} position={[-0.018, 0.062, 0.072]} rotation={[0.6, 0, -0.6]} m={m} />
        </>
      );
    case 'bun':
      return (
        <>
          {cap('bun', 1.4, -0.3, 1.05)}
          <Ball r={0.05} position={[0, 0.07, -0.085]} m={m} />
        </>
      );
    case 'side':
      return (
        <>
          {cap('side2', 1.24, -0.34, 1.045, 0.008)}
          {burns}
          {/* side-parted volume over the forehead (Peruggia, 1909-1913 photographs) */}
          <Ball r={0.042} scale={[1.5, 0.32, 1.15]} position={[0.012, 0.094, 0.006]} rotation={[0.2, 0, 0.1]} m={m} />
        </>
      );
    default:
      return (
        <>
          {cap('short2', 1.24, -0.34)}
          {burns}
        </>
      );
  }
};

const Stache: React.FC<{look: Look}> = ({look}) => {
  if (!look.stache) return null;
  const m = mat(look.stacheColor ?? look.hair, 0.9);
  const y = -0.046;
  const z = 0.095;
  switch (look.stache) {
    case 'handlebar': {
      // thick moustache along the upper lip, thinning to upturned waxed tips (Peruggia, Excelsior 1913)
      const beads: React.ReactNode[] = [];
      for (const sd of [1, -1])
        for (let i = 0; i <= 26; i++) {
          const u = i / 26;
          const x = sd * (0.004 + u * 0.056);
          const yy = y - 0.004 * Math.sin(u * Math.PI * 0.9) + 0.016 * Math.pow(Math.max(0, u - 0.62) / 0.38, 2);
          const zz = z - 0.004 - 0.34 * x * x * 9 * (u > 0.5 ? 1.15 : 1);
          const r = 0.0105 * (1 - u * 0.62);
          beads.push(<Ball key={sd + '-' + i} r={r} scale={[1.25, 0.8, 0.9]} m={m} position={[x, yy, zz]} cast={false} seg={12} />);
        }
      return <>{beads}</>;
    }
    case 'walrus':
      return <Ball r={0.026} scale={[1.45, 0.5, 0.5]} m={m} position={[0, y - 0.003, z - 0.004]} />;
    case 'brush':
      return <Ball r={0.021} scale={[1.45, 0.42, 0.45]} m={m} position={[0, y + 0.002, z - 0.003]} />;
    case 'thin':
      return <Ball r={0.02} scale={[1.6, 0.22, 0.35]} m={m} position={[0, y + 0.004, z - 0.002]} />;
  }
};

const Hat: React.FC<{look: Look}> = ({look}) => {
  if (!look.hat) return null;
  const {kind, color, band} = look.hat;
  const m = mat(color, 0.75);
  const mb = mat(band ?? '#111', 0.6);
  const top = 0.078;
  switch (kind) {
    case 'kepi':
      return (
        <group position={[0, top, 0.0]} rotation={[-0.12, 0, 0]}>
          <Cyl r={0.098} r2={0.088} h={0.085} m={m} position={[0, 0.03, 0]} />
          <Cyl r={0.1} h={0.018} m={mb} position={[0, 0.0, 0]} />
          <Box s={[0.15, 0.008, 0.07]} m={mat('#0b0b0b', 0.35)} position={[0, -0.006, 0.105]} rotation={[0.3, 0, 0]} />
        </group>
      );
    case 'bowler':
      return (
        <group position={[0, top - 0.005, 0]}>
          <Ball r={0.105} scale={[1, 0.85, 1.08]} m={m} position={[0, 0.02, 0]} />
          <Cyl r={0.148} h={0.01} m={m} position={[0, -0.005, 0]} seg={28} />
          <Cyl r={0.106} h={0.016} m={mb} position={[0, 0.006, 0]} />
        </group>
      );
    case 'homburg':
      return (
        <group position={[0, top, 0]}>
          <Cyl r={0.1} r2={0.092} h={0.1} m={m} position={[0, 0.04, 0]} />
          <Box s={[0.03, 0.02, 0.15]} m={mat(color, 0.9)} position={[0, 0.088, 0]} />
          <Cyl r={0.155} h={0.01} m={m} position={[0, -0.006, 0]} seg={28} />
          <Cyl r={0.102} h={0.02} m={mb} position={[0, 0.0, 0]} />
        </group>
      );
    case 'boater':
      return (
        <group position={[0, top, 0]}>
          <Cyl r={0.098} h={0.06} m={m} position={[0, 0.022, 0]} />
          <Cyl r={0.165} h={0.008} m={m} position={[0, -0.006, 0]} seg={28} />
          <Cyl r={0.1} h={0.022} m={mb} position={[0, 0.006, 0]} />
        </group>
      );
    case 'cap':
      return (
        <group position={[0, top - 0.01, 0.0]} rotation={[-0.08, 0, 0]}>
          <Ball r={0.112} scale={[1.05, 0.5, 1.1]} m={m} position={[0, 0.01, 0.005]} />
          <Box s={[0.15, 0.01, 0.07]} m={m} position={[0, -0.006, 0.11]} rotation={[0.12, 0, 0]} />
        </group>
      );
    case 'beret':
      return <Ball r={0.12} scale={[1.05, 0.35, 1.05]} m={m} position={[0.01, top + 0.01, -0.01]} rotation={[0, 0, 0.15]} />;
    case 'ladyhat':
      return (
        <group position={[0, top + 0.005, -0.01]} rotation={[-0.1, 0, 0.06]}>
          <Ball r={0.1} scale={[1, 0.65, 1]} m={m} position={[0, 0.03, 0]} />
          <Cyl r={0.24} h={0.012} m={m} position={[0, 0.0, 0]} seg={32} />
          <Cyl r={0.103} h={0.03} m={mb} position={[0, 0.02, 0]} />
          <Ball r={0.035} m={mb} position={[0.07, 0.06, 0.05]} />
        </group>
      );
  }
};

const Head: React.FC<{look: Look; expr: Expr; lo?: boolean}> = ({look, expr, lo}) => {
  const skin = mat(look.skin, 0.62);
  const fw = look.face ?? 1;
  const brow = expr.brow ?? 0;
  const gx = expr.gazeX ?? 0;
  const gy = expr.gazeY ?? 0;
  const blink = expr.blink ?? 0;
  const mouth = expr.mouth ?? 0;
  const smile = expr.smile ?? 0;
  const female = look.female;
  return (
    <group>
      {/* sculpted head */}
      <mesh geometry={headGeometry(fw, look.jaw ?? 0.5, look.nose ?? 1, !!female)} material={skin} castShadow receiveShadow />
      {!lo && (
        <>
          {/* ears */}
          <Ball r={0.026} scale={[0.36, 1, 0.66]} position={[HX * fw + 0.002, -0.012, -0.006]} rotation={[0, 0.25, 0]} m={skin} />
          <Ball r={0.026} scale={[0.36, 1, 0.66]} position={[-HX * fw - 0.002, -0.012, -0.006]} rotation={[0, -0.25, 0]} m={skin} />
          {/* eyes: white, iris, lid */}
          {[1, -1].map((sd) => (
            <group key={sd} position={[0.027 * sd * fw, 0.011, 0.075]}>
              <Ball r={0.0115} m={mat('#e4dccf', 0.3)} cast={false} />
              <Ball r={0.0065} m={mat('#24170f', 0.2)} position={[gx * 0.005, gy * 0.004, 0.0088]} cast={false} />
              {/* upper lid: skin cap that closes with blink */}
              <Ball r={0.0128} scale={[1.05, 0.6 + blink * 0.45, 1]} m={skin} position={[0, 0.0055 - blink * 0.006, 0.0012]} cast={false} />
              {/* brow */}
              <Box s={[0.03, female ? 0.0035 : 0.0065, 0.008]} m={mat(look.hair, 0.9)} position={[0.002 * sd, 0.019 + brow * 0.005, 0.011]} rotation={[0.1, 0, sd * (0.08 - brow * 0.22)]} cast={false} />
            </group>
          ))}
          {/* mouth */}
          <Box s={[0.026 + smile * 0.008, 0.0035 + mouth * 0.012, 0.008]} m={mat(female ? '#8a3a38' : '#5a2a24', 0.5)} position={[0, -0.063, 0.083]} cast={false} />
        </>
      )}
      {look.glasses && (
        <group position={[0, 0.011, 0.092]}>
          {[1, -1].map((sd) => (
            <mesh key={sd} position={[0.027 * sd, 0, 0]} material={mat('#1a1a1a', 0.3, 0.8)}>
              <torusGeometry args={[0.016, 0.0018, 6, 20]} />
            </mesh>
          ))}
          <Box s={[0.02, 0.002, 0.002]} m={mat('#1a1a1a', 0.3, 0.8)} />
        </group>
      )}
      {look.beard === 'short' && <Ball r={0.07} scale={[0.92 * fw, 0.72, 0.9]} position={[0, -0.072, 0.03]} m={mat(look.stacheColor ?? look.hair, 0.95)} />}
      {look.beard === 'goatee' && <Ball r={0.025} scale={[1, 1.3, 0.8]} position={[0, -0.105, 0.07]} m={mat(look.hair, 0.95)} />}
      <Stache look={look} />
      <Hair look={look} />
      <Hat look={look} />
    </group>
  );
};

/**
 * One person. `pose` comes from the clips above (computed from the frame); `expr` drives brows, gaze and mouth.
 * `attach` puts props in the hands (rHand/lHand: at the palm), on the chest, or on the root.
 */
export const Person3D: React.FC<{
  look: Look;
  pose?: Pose;
  expr?: Expr;
  position?: V3;
  rotY?: number;
  attach?: Attach;
  lo?: boolean;
}> = ({look, pose = STAND, expr = {}, position = [0, 0, 0], rotY = 0, attach = {}, lo}) => {
  const k = look.h / 1.75;
  const b = look.build ?? 1;
  const o = look.outfit;
  const top = mat(o.top, o.kind === 'modern' ? 0.85 : 0.82);
  const bottom = mat(o.bottom, 0.85);
  const skin = mat(look.skin, 0.62);
  const shoe = mat(o.shoes ?? '#111', 0.45);
  const shirt = mat(o.shirt ?? '#eee', 0.7);
  const sleeves = o.kind === 'shirt' ? mat(o.top, 0.8) : top;
  const female = look.female;
  const hem = o.hem ?? 0.25;
  const longCoat = o.kind === 'smock' || o.kind === 'police';
  const dress = o.kind === 'dress';

  const arm = (side: 1 | -1) => {
    const sh = side === 1 ? 'lSh' : 'rSh';
    const el = side === 1 ? 'lEl' : 'rEl';
    const wr = side === 1 ? 'lWr' : 'rWr';
    const hand = side === 1 ? attach.lHand : attach.rHand;
    return (
      <group position={[0.185 * side * b, 0.25, 0]} rotation={R(pose, sh)}>
        <Ball r={0.06 * b} scale={[1, 0.9, 0.9]} m={o.kind === 'police' ? top : sleeves} position={[0, -0.01, 0]} />
        <Limb r={0.048 * b} r2={0.042 * b} L={0.29} m={sleeves} />
        <group position={[0, -0.28, 0]} rotation={R(pose, el)}>
          <Limb r={0.042 * b} r2={0.036 * b} L={0.25} m={sleeves} />
          {/* cuff */}
          <Cyl r={0.039 * b} h={0.03} m={o.kind === 'modern' || o.kind === 'shirt' || o.kind === 'dress' ? sleeves : shirt} position={[0, -0.235, 0]} />
          <group position={[0, -0.255, 0]} rotation={R(pose, wr)}>
            <Ball r={0.048} scale={[0.5, 1.0, 0.3]} m={skin} position={[0, -0.045, 0]} />
            <Ball r={0.018} scale={[0.8, 1.4, 0.8]} m={skin} position={[0.0, -0.03, 0.022]} rotation={[0.4, 0, 0]} />
            {hand}
          </group>
        </group>
      </group>
    );
  };

  const leg = (side: 1 | -1) => {
    const hp = side === 1 ? 'lHip' : 'rHip';
    const kn = side === 1 ? 'lKnee' : 'rKnee';
    const an = side === 1 ? 'lAnk' : 'rAnk';
    const legM = dress ? mat('#2a2220', 0.8) : bottom;
    return (
      <group position={[0.092 * side * b, -0.02, 0]} rotation={R(pose, hp)}>
        <Limb r={0.074 * b} r2={0.056 * b} L={0.45} m={legM} />
        <group position={[0, -0.44, 0]} rotation={R(pose, kn)}>
          <Limb r={0.056 * b} r2={0.044} L={0.43} m={legM} />
          <group position={[0, -0.42, 0]} rotation={R(pose, an)}>
            <Ball r={0.06} scale={[0.85, 0.62, 2.0]} m={shoe} position={[0, -0.03, 0.055]} />
          </group>
        </group>
      </group>
    );
  };

  // average thigh swing: coats and skirts follow the legs a little
  const swing = ((R(pose, 'lHip')[0] + R(pose, 'rHip')[0]) / 2) * 0.6;

  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <group scale={[k, k, k]}>
        {attach.root}
        <group position={[0, 0.93 + (pose.y ?? 0), 0]} rotation={R(pose, 'hips')}>
          {/* pelvis */}
          <Lathe k={`pelvis${b}`} pts={[[0.0, -0.1], [0.14 * b, -0.085], [0.165 * b, 0.0], [0.15 * b, 0.11], [0.0, 0.12]]} scale={[1, 1, 0.68]} m={dress ? top : bottom} />
          {leg(1)}
          {leg(-1)}
          {/* skirts of long garments hang from the hips */}
          {(longCoat || dress) && (
            <group rotation={[swing, 0, 0]}>
              <Lathe
                k={dress ? `skirt${b}` : `coat${b}`}
                pts={dress ? [[0.15 * b, 0.1], [0.19 * b, -0.1], [0.27 * b, -0.5], [0.33 * b, -0.9]] : [[0.16 * b, 0.06], [0.19 * b, -0.12], [0.235 * b, -0.36], [0.255 * b, -0.5]]}
                scale={[1, 1, dress ? 0.9 : 0.86]}
                m={dress ? bottom : top}
                seg={28}
              />
            </group>
          )}
          {/* jackets with a hem below the waist */}
          {(o.kind === 'suit' || o.kind === 'uniform') && hem > 0.05 && (
            <group rotation={[swing * 0.6, 0, 0]}>
              <Lathe k={`hem${b}|${hem}`} pts={[[0.165 * b, 0.06], [0.178 * b, -0.04], [0.19 * b, -hem]]} scale={[1, 1, 0.74]} m={top} seg={24} />
            </group>
          )}
          <group position={[0, 0.08, 0]} rotation={R(pose, 'spine')}>
            <group position={[0, 0.1, 0]} rotation={R(pose, 'chest')}>
              {/* torso */}
              <Lathe
                k={`torso${b}${female ? 'f' : ''}`}
                pts={
                  female
                    ? [[0.0, -0.12], [0.13 * b, -0.1], [0.12 * b, 0.0], [0.15 * b, 0.12], [0.16 * b, 0.22], [0.13 * b, 0.28], [0.06, 0.31], [0.0, 0.315]]
                    : [[0.0, -0.12], [0.15 * b, -0.1], [0.155 * b, 0.02], [0.175 * b, 0.14], [0.185 * b, 0.23], [0.15 * b, 0.285], [0.065, 0.31], [0.0, 0.315]]
                }
                scale={[1, 1, 0.66]}
                m={o.kind === 'shirt' ? mat(o.top, 0.8) : top}
              />
              {/* shirt front / waistcoat / tie */}
              {(o.kind === 'suit' || o.kind === 'smock') && (
                <>
                  {/* shirt (or waistcoat) in the V of the jacket, tie, lapels */}
                  <Box s={[0.1, 0.13, 0.02]} m={o.vest ? mat(o.vest, 0.8) : shirt} position={[0, 0.215, 0.1 * b]} rotation={[-0.2, 0, 0]} cast={false} />
                  <Box s={[0.045, 0.05, 0.02]} m={shirt} position={[0, 0.272, 0.092 * b]} rotation={[-0.3, 0, 0]} cast={false} />
                  {o.tie && <Box s={[0.02, 0.11, 0.01]} m={mat(o.tie, 0.6)} position={[0, 0.215, 0.113 * b]} rotation={[-0.2, 0, 0]} cast={false} />}
                  {o.kind === 'suit' && (
                    <>
                      <Box s={[0.05, 0.17, 0.012]} m={mat(o.top, 0.7)} position={[0.052, 0.2, 0.112 * b]} rotation={[-0.18, 0, -0.32]} cast={false} />
                      <Box s={[0.05, 0.17, 0.012]} m={mat(o.top, 0.7)} position={[-0.052, 0.2, 0.112 * b]} rotation={[-0.18, 0, 0.32]} cast={false} />
                    </>
                  )}
                </>
              )}
              {o.kind === 'shirt' && o.vest && <Box s={[0.26 * b, 0.26, 0.2 * b]} m={mat(o.vest, 0.8)} position={[0, 0.1, 0]} />}
              {/* smock: a front placket of buttons */}
              {(o.kind === 'smock' || o.kind === 'uniform' || o.kind === 'police') &&
                [0, 1, 2, 3].map((i) => <Ball key={i} r={0.009} m={mat(o.buttons ?? '#ccc', 0.4, o.kind === 'smock' ? 0 : 0.8)} position={[0, 0.2 - i * 0.075, 0.118 * b - i * 0.002]} cast={false} />)}
              {/* police cape over the shoulders */}
              {o.kind === 'police' && <Lathe k={`cape${b}`} pts={[[0.07, 0.31], [0.2 * b, 0.26], [0.26 * b, 0.1], [0.29 * b, -0.12]]} scale={[1, 1, 0.8]} m={top} seg={28} />}
              {/* collar */}
              <Cyl r={0.058} r2={0.054} h={0.05} m={o.kind === 'modern' || o.kind === 'dress' ? top : o.kind === 'uniform' || o.kind === 'police' ? top : shirt} position={[0, 0.315, 0]} />
              {arm(1)}
              {arm(-1)}
              {attach.chest}
              <group position={[0, 0.315, 0]} rotation={R(pose, 'neck')}>
                <Cyl r={0.048} h={0.09} m={skin} position={[0, 0.04, 0]} />
                <group position={[0, 0.165, 0.008]} rotation={R(pose, 'head')}>
                  <Head look={look} expr={expr} lo={lo} />
                </group>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

/** Distance-driven walk: position along a straight segment and the matching phase (no foot sliding). */
export const walkAlong = (from: V3, to: V3, k: number, phaseOffset = 0) => {
  const d = Math.hypot(to[0] - from[0], to[2] - from[2]);
  const pos: V3 = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k, from[2] + (to[2] - from[2]) * k];
  const rotY = Math.atan2(to[0] - from[0], to[2] - from[2]);
  const ph = ((d * k) / STRIDE) * Math.PI * 2 + phaseOffset;
  return {pos, rotY, ph};
};

/** Thin re-export so scenes don't need to import three for colours. */
export const color = (c: string) => new THREE.Color(c);
