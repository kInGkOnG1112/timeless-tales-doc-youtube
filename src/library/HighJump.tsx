import React from 'react';
import {centerOfMass, extent, joints, type Pose, type Pt, STAND_HIP} from './Athlete';

/**
 * High-jump motion library and props, in the Athlete rig's world centimetres (y up, ground at 0).
 *
 * Jumps are physical: the centre of mass follows a ballistic arc (g = 981 cm/s²) from take-off to landing,
 * and the body pose (keyframed joint angles, Catmull-Rom smoothed) is hung on it, so the COM marker the
 * science scene draws is the real centre of mass of the pose on screen.
 *
 * Views. All three jumps are seen side-on:
 *  - flop and scissors: looking ALONG the bar (the bar is a cross-section dot at x = 0), the classic
 *    biomechanics view where the arch over the bar is visible;
 *  - straddle: looking at the FACE of the bar (the bar is a long line), body lying face-down along it.
 */

export const G = 981;
type Angles = Omit<Pose, 'x' | 'y' | 'face'>;
type Key = {u: number; a: Partial<Angles>};
const KEYS_ORDER: (keyof Angles)[] = ['trunk', 'arch', 'neck', 'fSh', 'fEl', 'bSh', 'bEl', 'fHip', 'fKnee', 'fAnk', 'bHip', 'bKnee', 'bAnk'];
const BASE: Angles = {trunk: 2, arch: 0, neck: 4, fSh: 6, fEl: 10, bSh: -6, bEl: 8, fHip: 2, fKnee: 2, fAnk: 0, bHip: -2, bKnee: 2, bAnk: 0};

/** Catmull-Rom (non-uniform, clamped) interpolation of keyed angles. */
const sampleKeys = (keys: Key[], u: number): Angles => {
  const full = keys.map((k, i) => {
    const prev = i > 0 ? keys.slice(0, i).reduce<Angles>((acc, kk) => ({...acc, ...kk.a}), BASE) : BASE;
    return {u: k.u, a: {...prev, ...k.a} as Angles};
  });
  if (u <= full[0].u) return full[0].a;
  if (u >= full[full.length - 1].u) return full[full.length - 1].a;
  let i = 0;
  while (u > full[i + 1].u) i++;
  const k0 = full[Math.max(0, i - 1)];
  const k1 = full[i];
  const k2 = full[i + 1];
  const k3 = full[Math.min(full.length - 1, i + 2)];
  const t = (u - k1.u) / (k2.u - k1.u);
  const h = k2.u - k1.u;
  const out = {} as Angles;
  for (const key of KEYS_ORDER) {
    const p1 = k1.a[key];
    const p2 = k2.a[key];
    const m1 = k1 === k0 ? 0 : ((p2 - k0.a[key]) / (k2.u - k0.u)) * h;
    const m2 = k3 === k2 ? 0 : ((k3.a[key] - p1) / (k3.u - k1.u)) * h;
    const t2 = t * t;
    const t3 = t2 * t;
    out[key] = (2 * t3 - 3 * t2 + 1) * p1 + (t3 - 2 * t2 + t) * m1 + (-2 * t3 + 3 * t2) * p2 + (t3 - t2) * m2;
  }
  return out;
};

/* ------------------------------------------------------------------ cycles */

/** Running stride. `phase` in strides (any real), `x` root x (cm), `speed` 0..1 sprint intensity. */
export const runPose = (phase: number, x: number, face: 1 | -1 = 1, speed = 1, lean = 0): Pose => {
  const a = 2 * Math.PI * phase;
  const s = Math.sin(a);
  const c = Math.cos(a);
  const k = 0.6 + 0.4 * speed;
  return {
    x,
    y: STAND_HIP - 7 + 6 * Math.abs(Math.sin(a)) * k,
    face,
    trunk: 6 + 8 * speed + lean,
    arch: 0,
    neck: -2,
    fHip: 22 + 44 * s * k,
    bHip: 22 - 44 * s * k,
    fKnee: 22 + 95 * Math.max(0, c) * k + 10,
    bKnee: 22 + 95 * Math.max(0, -c) * k + 10,
    fAnk: 12 * s,
    bAnk: -12 * s,
    fSh: -48 * s * k + 8,
    bSh: 48 * s * k + 8,
    fEl: 88,
    bEl: 88,
  };
};

/** Walking stride. */
export const walkPose = (phase: number, x: number, face: 1 | -1 = 1, lean = 2): Pose => {
  const a = 2 * Math.PI * phase;
  const s = Math.sin(a);
  const c = Math.cos(a);
  return {
    x,
    y: STAND_HIP - 1.6 + 1.6 * Math.abs(Math.cos(a)),
    face,
    trunk: 3 + lean,
    arch: 0,
    neck: 4,
    fHip: 4 + 24 * s,
    bHip: 4 - 24 * s,
    fKnee: 6 + 38 * Math.max(0, c) ** 1.4,
    bKnee: 6 + 38 * Math.max(0, -c) ** 1.4,
    fAnk: 6 * s,
    bAnk: -6 * s,
    fSh: -20 * s,
    bSh: 20 * s,
    fEl: 18,
    bEl: 18,
  };
};

/* ------------------------------------------------------------------ jumps */

export type JumpKind = 'flop' | 'straddle' | 'scissors';

const FLOP: Key[] = [
  // plant: leaning back toward the bar, take-off (far) leg planted, free knee starting to drive
  {u: -0.2, a: {trunk: -12, arch: 0, neck: -4, bHip: -8, bKnee: 14, bAnk: -10, fHip: 18, fKnee: 72, fAnk: 10, fSh: 18, fEl: 80, bSh: 6, bEl: 70}},
  // take-off: tall, free knee up, arms driving
  {u: 0, a: {trunk: -6, arch: 0, neck: -6, bHip: -16, bKnee: 4, bAnk: 34, fHip: 86, fKnee: 96, fAnk: 10, fSh: 150, fEl: 30, bSh: 112, bEl: 40}},
  // rising and rotating backward
  {u: 0.2, a: {trunk: -30, arch: -8, neck: 2, bHip: -4, bKnee: 60, bAnk: 20, fHip: 30, fKnee: 84, fSh: 100, fEl: 24, bSh: 62, bEl: 30}},
  // shoulders crossing: still fairly upright so they pass high, the back starting to arch
  {u: 0.34, a: {trunk: -50, arch: -34, neck: 10, fHip: 2, fKnee: 70, fAnk: 30, bHip: 4, bKnee: 66, bAnk: 30, fSh: 20, fEl: 18, bSh: 4, bEl: 16}},
  // over the bar: arched, hips highest, knees bent, legs hanging
  {u: 0.48, a: {trunk: -92, arch: -60, neck: 18, fHip: -46, fKnee: 80, fAnk: 34, bHip: -40, bKnee: 74, bAnk: 34, fSh: -16, fEl: 12, bSh: -28, bEl: 10}},
  // chin tucks, hips flex: legs start to come up
  {u: 0.64, a: {trunk: -122, arch: -24, neck: 32, fHip: 34, fKnee: 46, bHip: 28, bKnee: 52, fSh: 50, fEl: 14, bSh: 34, bEl: 12}},
  // legs whipped up and over, nearly straight
  {u: 0.82, a: {trunk: -140, arch: -6, neck: 46, fHip: 92, fKnee: 12, fAnk: 6, bHip: 86, bKnee: 14, bAnk: 6, fSh: 62, fEl: 10, bSh: 48, bEl: 10}},
  // landing on the upper back and shoulders
  {u: 1, a: {trunk: -152, arch: 0, neck: 52, fHip: 100, fKnee: 16, bHip: 96, bKnee: 18, fSh: 76, fEl: 8, bSh: 64, bEl: 8}},
  // rolling back down onto the mat, legs settling
  {u: 1.35, a: {trunk: -108, arch: 0, neck: 30, fHip: 86, fKnee: 38, bHip: 80, bKnee: 44, fSh: 70, fEl: 20, bSh: 60, bEl: 20}},
  {u: 1.9, a: {trunk: -96, arch: 0, neck: 18, fHip: 48, fKnee: 66, bHip: 42, bKnee: 70, fSh: 40, fEl: 30, bSh: 30, bEl: 30}},
];

const STRADDLE: Key[] = [
  {u: -0.2, a: {trunk: -10, neck: -4, bHip: -6, bKnee: 16, bAnk: -8, fHip: 30, fKnee: 30, fSh: 30, fEl: 60, bSh: 10, bEl: 60}},
  // take-off: lead (near) leg kicked high and straight
  {u: 0, a: {trunk: -4, neck: -4, bHip: -14, bKnee: 4, bAnk: 32, fHip: 104, fKnee: 8, fAnk: -10, fSh: 140, fEl: 30, bSh: 96, bEl: 30}},
  {u: 0.24, a: {trunk: 40, neck: -10, bHip: -6, bKnee: 46, fHip: 118, fKnee: 6, fSh: 120, fEl: 20, bSh: 70, bEl: 30}},
  // over the bar: face down, body along the bar, lead leg draping, trail knee out
  {u: 0.5, a: {trunk: 90, arch: 6, neck: -24, fHip: 70, fKnee: 10, fAnk: 0, bHip: -28, bKnee: 96, bAnk: 10, fSh: 70, fEl: 20, bSh: 30, bEl: 40}},
  {u: 0.75, a: {trunk: 128, arch: 6, neck: -30, fHip: 60, fKnee: 20, bHip: 20, bKnee: 86, fSh: 60, fEl: 30, bSh: 50, bEl: 40}},
  {u: 1, a: {trunk: 150, arch: 0, neck: -30, fHip: 80, fKnee: 30, bHip: 60, bKnee: 60, fSh: 90, fEl: 30, bSh: 80, bEl: 30}},
  {u: 1.6, a: {trunk: 170, arch: 0, neck: -20, fHip: 90, fKnee: 40, bHip: 80, bKnee: 50, fSh: 100, fEl: 30, bSh: 90, bEl: 30}},
];

const SCISSORS: Key[] = [
  {u: -0.2, a: {trunk: -6, neck: 0, bHip: -10, bKnee: 14, bAnk: -8, fHip: 30, fKnee: 50, fSh: 20, fEl: 70, bSh: 10, bEl: 70}},
  {u: 0, a: {trunk: -10, neck: 0, bHip: -16, bKnee: 4, bAnk: 30, fHip: 96, fKnee: 6, fAnk: -8, fSh: 110, fEl: 30, bSh: 80, bEl: 30}},
  {u: 0.32, a: {trunk: -18, neck: 2, bHip: 6, bKnee: 30, fHip: 92, fKnee: 4, fSh: 90, fEl: 30, bSh: 70, bEl: 30}},
  // the scissor: lead leg drops past the bar as the trail leg swings up
  {u: 0.58, a: {trunk: -12, neck: 4, bHip: 88, bKnee: 8, fHip: 14, fKnee: 8, fSh: 70, fEl: 30, bSh: 50, bEl: 30}},
  {u: 0.85, a: {trunk: -2, neck: 6, bHip: 70, bKnee: 16, fHip: 4, fKnee: 12, fSh: 40, fEl: 40, bSh: 30, bEl: 40}},
  {u: 1, a: {trunk: 8, neck: 8, bHip: 40, bKnee: 30, fHip: 18, fKnee: 28, fAnk: 0, fSh: 30, fEl: 40, bSh: 20, bEl: 40}},
  {u: 1.5, a: {trunk: 6, neck: 6, bHip: 8, bKnee: 10, fHip: 12, fKnee: 14, fSh: 10, fEl: 20, bSh: 0, bEl: 20}},
];

const KEYS: Record<JumpKind, Key[]> = {flop: FLOP, straddle: STRADDLE, scissors: SCISSORS};

export type JumpSpec = {
  kind: JumpKind;
  /** bar height, cm */
  bar: number;
  /** COM peak relative to the bar (cm). Flop: a little below. Straddle: just above. Scissors: well above. */
  clearance?: number;
  /** where the take-off foot is planted, cm from the bar (x < 0 = approach side) */
  takeoffX?: number;
  /** horizontal distance from take-off to the COM peak, cm */
  toPeak?: number;
  /** landing-surface height (top of the mat / pit), cm */
  landY?: number;
  face?: 1 | -1;
};

const comOffset = (a: Angles, face: 1 | -1): Pt => {
  const c = centerOfMass({...a, x: 0, y: 0, face});
  return c;
};

/** Pre-computed flight for a jump spec: timing (s) and the COM ballistic arc. */
export const planJump = (spec: JumpSpec) => {
  const keys = KEYS[spec.kind];
  const face: 1 | -1 = spec.face ?? (spec.kind === 'flop' ? -1 : 1);
  const clearance = spec.clearance ?? (spec.kind === 'flop' ? 2 : spec.kind === 'straddle' ? 12 : 26);
  const takeoffX = spec.takeoffX ?? (spec.kind === 'flop' ? -95 : spec.kind === 'straddle' ? -30 : -80);
  const toPeak = spec.toPeak ?? (spec.kind === 'flop' ? 106 : spec.kind === 'straddle' ? 30 : 90);
  const landY = spec.landY ?? 60;
  // take-off COM: pose at u = 0 standing on the take-off foot
  const a0 = sampleKeys(keys, 0);
  const off0 = comOffset(a0, face);
  const j0 = joints({...a0, x: 0, y: 0, face});
  const footLow = Math.min(j0.b.heel[1], j0.b.toe[1]);
  const com0: Pt = [takeoffX + (off0[0] - j0.b.toe[0]), off0[1] - footLow];
  const peak: Pt = [com0[0] + toPeak, spec.bar + clearance];
  const rise = Math.max(20, peak[1] - com0[1]);
  const vy = Math.sqrt(2 * G * rise);
  const tPeak = vy / G;
  const vx = toPeak / tPeak;
  // land: COM at landY + ~32 cm (lying on the mat)
  const comLand = landY + (spec.kind === 'scissors' ? 95 : 32);
  const drop = peak[1] - comLand;
  const tFall = Math.sqrt((2 * Math.max(1, drop)) / G);
  const T = tPeak + tFall;
  return {spec, keys, face, com0, vx, vy, T, tPeak, peak, landY};
};
export type JumpPlan = ReturnType<typeof planJump>;

/**
 * Pose of a jump `tau` seconds after take-off (negative = the plant, down to -0.2 T).
 * After landing (tau > T) the body settles onto the mat; `sink` reports how far the mat is pressed (cm).
 */
export const jumpPose = (plan: JumpPlan, tau: number): {pose: Pose; com: Pt; sink: number; u: number} => {
  const {keys, face, com0, vx, vy, T, landY} = plan;
  const u = tau / T;
  const a = sampleKeys(keys, u);
  const off = comOffset(a, face);
  let com: Pt;
  let sink = 0;
  if (tau < 0) {
    // plant: COM moving in at run speed, lowering slightly
    com = [com0[0] + vx * 1.4 * tau, com0[1] + tau * 60];
  } else if (tau <= T) {
    com = [com0[0] + vx * tau, com0[1] + vy * tau - 0.5 * G * tau * tau];
  } else {
    // landing: decelerate into the mat, then settle
    const dt = tau - T;
    const vLand = vy - G * T;
    const k = 1 - Math.exp(-dt * 9);
    const comLandY = com0[1] + vy * T - 0.5 * G * T * T;
    sink = Math.min(18, -vLand * 0.03) * Math.sin(Math.min(1, dt / 0.35) * Math.PI) * Math.exp(-dt * 2);
    com = [com0[0] + vx * T + vx * 0.25 * k, comLandY - sink - k * (plan.spec.kind === 'scissors' ? 0 : 6)];
  }
  const pose: Pose = {...a, face, x: com[0] - off[0], y: com[1] - off[1]};
  if (plan.spec.kind !== 'scissors' && tau > T * 0.9) {
    // never sink through the mat
    const e = extent(pose);
    const floor = landY - sink;
    if (e.min < floor) pose.y += floor - e.min;
  }
  if (tau < 0 || plan.spec.kind === 'scissors') {
    // planted / landing on the feet: keep the lowest foot on the ground
    const e = extent(pose);
    const floor = tau < 0 ? 0 : tau > T ? 0 : -1e9;
    if (e.min < floor) pose.y += floor - e.min;
  }
  return {pose, com: centerOfMass(pose), sink, u};
};

/** Lowest point of the body's surface inside the x window [x0, x1] (cm), for bar clearance / knock checks. */
export const bodyLowAt = (pose: Pose, x0: number, x1: number) => {
  const j = joints(pose);
  const segs: [Pt, Pt, number][] = [
    [j.hip, j.spine, 11], [j.spine, j.shoulder, 10.5], [j.shoulder, j.neckTop, 5], [j.head, j.head, 11.5],
    [j.hip, j.f.knee, 8], [j.hip, j.b.knee, 8], [j.f.knee, j.f.ankle, 5.5], [j.b.knee, j.b.ankle, 5.5], [j.f.ankle, j.f.toe, 4], [j.b.ankle, j.b.toe, 4],
  ];
  let low = Infinity;
  for (const [a, b, r] of segs) {
    for (let i = 0; i <= 20; i++) {
      const p: Pt = [a[0] + (b[0] - a[0]) * (i / 20), a[1] + (b[1] - a[1]) * (i / 20)];
      if (p[0] + r >= x0 && p[0] - r <= x1) low = Math.min(low, p[1] - r);
    }
  }
  return low;
};

/* ------------------------------------------------------------------ props (world cm → svg via ox, oy, s) */

type W = {ox: number; oy: number; s: number};
const P = (w: W, x: number, y: number): Pt => [w.ox + x * w.s, w.oy - y * w.s];

/**
 * Bar seen end-on (cross-section view: flop/scissors). Draws the near upright with its peg and the bar's end.
 * `drop` 0..1 knocks the bar off; `wobble` (cm) makes it vibrate.
 */
export const BarEndOn: React.FC<W & {h: number; x?: number; drop?: number; wobble?: number; color?: string; standColor?: string; glow?: number}> = ({ox, oy, s, h, x = 0, drop = 0, wobble = 0, color = '#e9e4d6', standColor = '#8d8a82', glow = 0}) => {
  const w = {ox, oy, s};
  const base = P(w, x - 6, 0);
  const top = P(w, x - 6, h + 30);
  const by = h - drop * drop * (h - 6) + wobble;
  const bx = x + drop * 40;
  const b = P(w, bx, by);
  return (
    <g>
      <rect x={base[0] - 2.2 * s} y={top[1]} width={4.4 * s} height={base[1] - top[1]} fill={standColor} />
      <rect x={base[0] - 14 * s} y={base[1] - 3 * s} width={28 * s} height={3 * s} fill={standColor} />
      <rect x={base[0] - 1 * s} y={P(w, 0, h)[1]} width={5 * s} height={1.6 * s} fill="#4a4740" />
      {glow > 0 && <circle cx={b[0]} cy={b[1]} r={9 * s} fill={color} opacity={0.25 * glow} style={{filter: `blur(${4 * s}px)`}} />}
      <circle cx={b[0]} cy={b[1]} r={2.1 * s} fill={color} stroke="#3a3630" strokeWidth={0.5 * s} />
    </g>
  );
};

/**
 * Bar seen face-on (straddle view, and the wide stadium shots): two uprights and the long bar between them.
 * Classic painted bar with alternating bands. `sag` bows it slightly, `drop` knocks it off one end.
 */
export const BarFace: React.FC<W & {h: number; x0?: number; x1?: number; drop?: number; wobble?: number; bands?: [string, string]; standColor?: string; glow?: number}> = ({
  ox, oy, s, h, x0 = -200, x1 = 200, drop = 0, wobble = 0, bands = ['#f1ede2', '#c33a2c'], standColor = '#7e7b74', glow = 0,
}) => {
  const w = {ox, oy, s};
  const n = 10;
  const yL = h + wobble;
  const yR = h + wobble - drop * drop * (h - 4);
  const seg = Array.from({length: n}, (_, i) => {
    const t0 = i / n;
    const t1 = (i + 1) / n;
    const yy = (t: number) => yL + (yR - yL) * t - Math.sin(t * Math.PI) * 1.2 * (1 - drop);
    const a = P(w, x0 + (x1 - x0) * t0, yy(t0));
    const b = P(w, x0 + (x1 - x0) * t1, yy(t1));
    return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={bands[i % 2]} strokeWidth={3.6 * s} />;
  });
  const up = (x: number) => {
    const a = P(w, x, 0);
    const b = P(w, x, h + 40);
    return (
      <g key={x}>
        <rect x={a[0] - 2.4 * s} y={b[1]} width={4.8 * s} height={a[1] - b[1]} fill={standColor} />
        <rect x={a[0] - 16 * s} y={a[1] - 3 * s} width={32 * s} height={3 * s} fill={standColor} />
        {Array.from({length: 12}, (_, i) => (
          <line key={i} x1={a[0] - 2.4 * s} x2={a[0] + 2.4 * s} y1={P(w, 0, 60 + i * 15)[1]} y2={P(w, 0, 60 + i * 15)[1]} stroke="#3e3c37" strokeWidth={0.6 * s} />
        ))}
      </g>
    );
  };
  const gl = P(w, (x0 + x1) / 2, h);
  return (
    <g>
      {up(x0 - 4)}
      {up(x1 + 4)}
      {glow > 0 && <ellipse cx={gl[0]} cy={gl[1]} rx={((x1 - x0) / 2) * s} ry={8 * s} fill={bands[0]} opacity={0.22 * glow} style={{filter: `blur(${6 * s}px)`}} />}
      {seg}
    </g>
  );
};

/**
 * Landing area. 'foam': a 1960s foam-rubber mat (blocks under a cover); 'sand': an old raised sand / sawdust pit.
 * Spans x0..x1 (cm). `press` (cm) dents it where something landed at `pressX`.
 */
export const LandingPit: React.FC<W & {kind: 'foam' | 'sand'; x0: number; x1: number; h?: number; press?: number; pressX?: number; color?: string; endOn?: boolean}> = ({
  ox, oy, s, kind, x0, x1, h, press = 0, pressX = 0, color, endOn = false,
}) => {
  const w = {ox, oy, s};
  const H = h ?? (kind === 'foam' ? 60 : 26);
  if (kind === 'sand') {
    const a = P(w, x0, 0);
    const b = P(w, x1, H);
    return (
      <g>
        <rect x={a[0]} y={b[1]} width={b[0] - a[0]} height={a[1] - b[1]} fill={color ?? '#b39867'} />
        <path d={`M ${a[0]} ${b[1]} Q ${(a[0] + b[0]) / 2} ${b[1] - 6 * s} ${b[0]} ${b[1]}`} fill={color ?? '#b39867'} />
        {Array.from({length: 40}, (_, i) => (
          <circle key={i} cx={a[0] + ((i * 37) % 100) / 100 * (b[0] - a[0])} cy={b[1] + ((i * 53) % 100) / 100 * (a[1] - b[1])} r={0.8 * s} fill="#8a7248" opacity={0.6} />
        ))}
        <rect x={a[0] - 4 * s} y={a[1] - 8 * s} width={4 * s} height={8 * s} fill="#6b5236" />
        <rect x={b[0]} y={a[1] - 8 * s} width={4 * s} height={8 * s} fill="#6b5236" />
      </g>
    );
  }
  const top = (x: number) => {
    const d = press * Math.exp(-(((x - pressX) / 60) ** 2));
    return P(w, x, H - d);
  };
  const N = 24;
  const pts = Array.from({length: N + 1}, (_, i) => top(x0 + ((x1 - x0) * i) / N));
  const g0 = P(w, x0, 0);
  const g1 = P(w, x1, 0);
  const c = color ?? (endOn ? '#2f5d8a' : '#2f5d8a');
  return (
    <g>
      <path d={`M ${g0[0]} ${g0[1]} L ${pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' L ')} L ${g1[0]} ${g1[1]} Z`} fill={c} stroke="#132a40" strokeWidth={0.8 * s} />
      <path d={`M ${pts.map((p) => `${p[0].toFixed(1)} ${(p[1] + 5 * s).toFixed(1)}`).join(' L ')}`} fill="none" stroke="#ffffff" strokeOpacity={0.18} strokeWidth={2 * s} />
      {Array.from({length: 5}, (_, i) => {
        const x = x0 + ((x1 - x0) * (i + 0.5)) / 5;
        const a = P(w, x, 4);
        const b = top(x);
        return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1] + 6 * s} stroke="#132a40" strokeOpacity={0.45} strokeWidth={0.8 * s} />;
      })}
      <rect x={g0[0]} y={g0[1] - 6 * s} width={g1[0] - g0[0]} height={6 * s} fill="#0f2236" opacity={0.6} />
    </g>
  );
};

/** Run-up / apron surface strip (cinder for the 1960s, tartan for modern). */
export const Apron: React.FC<W & {x0: number; x1: number; kind?: 'cinder' | 'tartan' | 'grass'; depth?: number}> = ({ox, oy, s, x0, x1, kind = 'cinder', depth = 40}) => {
  const a = P({ox, oy, s}, x0, 0);
  const b = P({ox, oy, s}, x1, 0);
  const col = kind === 'tartan' ? '#b2473a' : kind === 'grass' ? '#4f6b33' : '#8e6248';
  return (
    <g>
      <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={depth * s} fill={col} />
      <rect x={a[0]} y={a[1]} width={b[0] - a[0]} height={2 * s} fill="#fff" opacity={0.08} />
    </g>
  );
};
