import React from 'react';
import {Athlete, centerOfMass, joints, type Expression, type Look, type Pose, type Pt} from '../../../src/library/Athlete';
import {Apron, BarEndOn, BarFace, jumpPose, LandingPit, planJump, runPose, type JumpKind, type JumpPlan} from '../../../src/library/HighJump';
import type {CrowdMood} from '../../../src/library/Stadium';
import {JumpWorld, type Cam, type SetName, type WorldMap} from './world';
import {P} from './look';

/**
 * Integrate a piecewise speed curve: `keys` are [frame, speed] (speed 1 = real time, 0.25 = 4x slow,
 * 0 = freeze). Returns seconds of story time elapsed at shot frame `t` (starting from 0 at frame 0).
 */
export const speedRamp = (t: number, keys: [number, number][]) => {
  let acc = 0;
  for (let i = 0; i < keys.length; i++) {
    const [f0, s0] = keys[i];
    const f1 = i + 1 < keys.length ? keys[i + 1][0] : Infinity;
    if (t <= f0) break;
    const end = Math.min(t, f1);
    acc += ((end - f0) * s0) / 30;
  }
  return acc;
};

const plans = new Map<string, JumpPlan>();
export const plan = (kind: JumpKind, bar: number, extra: Partial<Parameters<typeof planJump>[0]> = {}) => {
  const key = `${kind}-${bar}-${JSON.stringify(extra)}`;
  if (!plans.has(key)) plans.set(key, planJump({kind, bar, ...extra}));
  return plans.get(key)!;
};

/** Glowing centre-of-mass marker (screen px). */
export const ComMarker: React.FC<{x: number; y: number; s?: number; color?: string; pulse?: number; label?: boolean; opacity?: number}> = ({x, y, s = 1, color = P.com, pulse = 0, label = false, opacity = 1}) => (
  <g opacity={opacity}>
    <circle cx={x} cy={y} r={(26 + pulse * 10) * s} fill={color} opacity={0.18} style={{filter: 'blur(6px)'}} />
    <circle cx={x} cy={y} r={11 * s} fill="none" stroke="#fff" strokeWidth={2.4 * s} />
    <path d={`M ${x - 11 * s} ${y} A ${11 * s} ${11 * s} 0 0 1 ${x} ${y - 11 * s} L ${x} ${y} Z M ${x + 11 * s} ${y} A ${11 * s} ${11 * s} 0 0 1 ${x} ${y + 11 * s} L ${x} ${y} Z`} fill={color} />
    <circle cx={x} cy={y} r={2.4 * s} fill="#fff" />
    {label && (
      <text x={x + 20 * s} y={y - 16 * s} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={20 * s} fill={color} letterSpacing={2}>
        CENTRE OF MASS
      </text>
    )}
  </g>
);

/** Skeleton overlay (bones + joints) from a pose, in world→screen mapping. */
export const Skeleton: React.FC<{pose: Pose; w: WorldMap; color?: string; opacity?: number}> = ({pose, w, color = P.sci, opacity = 1}) => {
  const j = joints(pose);
  const M = (q: Pt): Pt => [w.ox + q[0] * w.s, w.oy - q[1] * w.s];
  const bones: [Pt, Pt][] = [
    [j.hip, j.spine], [j.spine, j.shoulder], [j.shoulder, j.neckTop], [j.neckTop, j.head],
    [j.shoulder, j.f.elbow], [j.f.elbow, j.f.hand], [j.shoulder, j.b.elbow], [j.b.elbow, j.b.hand],
    [j.hip, j.f.knee], [j.f.knee, j.f.ankle], [j.f.ankle, j.f.toe], [j.hip, j.b.knee], [j.b.knee, j.b.ankle], [j.b.ankle, j.b.toe],
  ];
  const pts = [j.hip, j.spine, j.shoulder, j.neckTop, j.f.elbow, j.b.elbow, j.f.knee, j.b.knee, j.f.ankle, j.b.ankle];
  return (
    <g opacity={opacity}>
      {bones.map(([a, b], i) => {
        const A = M(a);
        const B = M(b);
        return <line key={i} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={color} strokeWidth={3.2} strokeLinecap="round" style={{filter: `drop-shadow(0 0 6px ${color})`}} />;
      })}
      {pts.map((q, i) => {
        const A = M(q);
        return <circle key={i} cx={A[0]} cy={A[1]} r={5} fill="#06121c" stroke={color} strokeWidth={2.4} />;
      })}
      {(() => {
        const H = M(j.head);
        return <circle cx={H[0]} cy={H[1]} r={11.5 * w.s} fill="none" stroke={color} strokeWidth={2.4} />;
      })()}
    </g>
  );
};

export type JumpOverlay = {skeleton?: number; com?: number; trail?: number; ghosts?: number[]; body?: number; barLine?: number};

/**
 * A jump in a set: bar, pit, the athlete at story time `tau` (seconds from take-off; negative = the plant),
 * optional science overlays. `camFor(com, pose)` lets the camera follow the action.
 */
export const JumpShot: React.FC<{
  kind: JumpKind;
  bar: number;
  tau: number;
  frame: number;
  set: SetName;
  look: Look;
  camFor: (com: Pt, pose: Pose) => Cam;
  expr?: Expression;
  mood?: CrowdMood;
  pit?: 'foam' | 'sand';
  over?: JumpOverlay;
  knock?: boolean;
  board?: string[];
  orbit?: number;
  rim?: string;
  extra?: Partial<Parameters<typeof planJump>[0]>;
  light?: number;
  dof?: number;
  front?: (w: WorldMap) => React.ReactNode;
}> = ({kind, bar, tau, frame, set, look, camFor, expr = 'focused', mood, pit = 'foam', over = {}, knock = false, board, orbit, rim, extra = {}, light, dof, front}) => {
  const pl = plan(kind, bar, extra);
  const {pose, com, sink} = jumpPose(pl, tau);
  const cam = camFor(com, pose);
  const endOn = kind === 'flop';
  // bar knock: once the body is over the bar, the bar falls
  const knockT = knock ? Math.max(0, (tau - pl.tPeak * 0.95) / 0.45) : 0;
  const drop = knock ? Math.min(1, knockT) : 0;
  const wobble = !knock && tau > pl.tPeak * 0.6 && tau < pl.T + 0.6 ? Math.sin(tau * 60) * Math.exp(-(tau - pl.tPeak * 0.6) * 5) * 1.2 : 0;
  const trailPts: Pt[] = [];
  if (over.trail) {
    const steps = 40;
    for (let i = 0; i <= steps; i++) {
      const tt = Math.min(tau, (i / steps) * pl.T);
      trailPts.push(jumpPose(pl, tt).com);
    }
  }
  return (
    <JumpWorld
      set={set}
      frame={frame}
      cam={cam}
      mood={mood}
      board={board}
      orbit={orbit}
      light={light}
      dof={dof}
      front={front}
    >
      {(w) => {
        const M = (q: Pt): Pt => [w.ox + q[0] * w.s, w.oy - q[1] * w.s];
        const cs = M(com);
        return (
          <g>
            {set !== 'lab' && <Apron ox={w.ox} oy={w.oy} s={w.s} x0={-2000} x1={2000} kind={set === 'medford' || set === 'sepia' ? 'cinder' : 'tartan'} depth={0} />}
            {endOn ? (
              <>
                <LandingPit kind={pit} x0={22} x1={420} ox={w.ox} oy={w.oy} s={w.s} press={sink} pressX={com[0]} h={pit === 'foam' ? 62 : 28} />
                <BarEndOn h={bar} ox={w.ox} oy={w.oy} s={w.s} drop={drop} wobble={wobble} glow={over.barLine ?? 0} />
              </>
            ) : (
              <>
                <LandingPit kind={pit} x0={-260} x1={260} ox={w.ox} oy={w.oy} s={w.s} h={pit === 'foam' ? 46 : 26} color={pit === 'foam' ? '#24395a' : undefined} />
                <BarFace h={bar} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} drop={drop} wobble={wobble} glow={over.barLine ?? 0} />
              </>
            )}
            {(over.ghosts ?? []).map((u, i) => (
              <Athlete key={i} pose={jumpPose(pl, u * pl.T).pose} look={look} ox={w.ox} oy={w.oy} s={w.s} ghost={P.sci} ghostOpacity={0.16} />
            ))}
            {(over.barLine ?? 0) > 0 && (
              <g opacity={over.barLine}>
                <line x1={0} x2={1920} y1={M([0, bar])[1]} y2={M([0, bar])[1]} stroke={P.gold} strokeWidth={2} strokeDasharray="14 10" />
                <text x={60} y={M([0, bar])[1] - 14} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={22} fill={P.gold} letterSpacing={3}>
                  BAR HEIGHT
                </text>
              </g>
            )}
            {(over.body ?? 1) > 0 && <g opacity={over.body ?? 1}><Athlete pose={pose} look={look} ox={w.ox} oy={w.oy} s={w.s} expr={expr} rim={rim} /></g>}
            {(over.skeleton ?? 0) > 0 && <Skeleton pose={pose} w={w} opacity={over.skeleton} />}
            {(over.trail ?? 0) > 0 && trailPts.length > 1 && (
              <path d={`M ${trailPts.map((q) => M(q).map((v) => v.toFixed(1)).join(' ')).join(' L ')}`} fill="none" stroke={P.com} strokeWidth={3} strokeDasharray="8 7" opacity={over.trail} />
            )}
            {(over.com ?? 0) > 0 && <ComMarker x={cs[0]} y={cs[1]} s={Math.min(1.4, Math.max(0.7, w.s / 2))} opacity={over.com} pulse={Math.sin(frame / 6) * 0.5 + 0.5} />}
          </g>
        );
      }}
    </JumpWorld>
  );
};

/** Profile running shot: athlete runs along x at `speed` cm/s; the camera follows. */
export const RunShot: React.FC<{
  t: number;
  frame: number;
  set: SetName;
  look: Look;
  x0: number;
  speed?: number;
  cam: (x: number) => Cam;
  face?: 1 | -1;
  mood?: CrowdMood;
  expr?: Expression;
  bar?: number;
  barAt?: number;
  others?: React.ReactNode;
  slow?: number;
  lean?: number;
  board?: string[];
}> = ({t, frame, set, look, x0, speed = 720, cam, face = 1, mood, expr = 'determined', bar, barAt = 0, slow = 1, lean = 0, board}) => {
  const x = x0 + face * speed * (t / 30) * slow;
  const pose = runPose(x / 420, x, face, 1, lean);
  return (
    <JumpWorld set={set} frame={frame} cam={cam(x)} mood={mood} board={board}>
      {(w) => (
        <g>
          {set !== 'lab' && <Apron ox={w.ox} oy={w.oy} s={w.s} x0={-6000} x1={6000} kind={set === 'medford' || set === 'sepia' ? 'cinder' : 'tartan'} depth={0} />}
          {bar !== undefined && <BarFace h={bar} x0={barAt - 200} x1={barAt + 200} ox={w.ox} oy={w.oy} s={w.s} />}
          <Athlete pose={pose} look={look} ox={w.ox} oy={w.oy} s={w.s} expr={expr} shadow={0.35} />
        </g>
      )}
    </JumpWorld>
  );
};

/**
 * Top-down J-curve approach diagram (screen space): straight run, then a curve into the take-off spot
 * beside the near upright; footprints appear as the dot runs. p 0..1 progress.
 */
export const ApproachDiagram: React.FC<{p: number; x?: number; y?: number; s?: number; showStraddle?: number; labels?: number; lean?: number}> = ({p, x = 960, y = 540, s = 1, showStraddle = 0, labels = 1, lean = 0}) => {
  // bar along x from -200..200 at y=0 (top-down); pit above (y<0); approach from below-right
  const path = (u: number): Pt => {
    if (u < 0.55) {
      const k = u / 0.55;
      return [700 - 10 * k, 620 - 360 * k];
    }
    const k = (u - 0.55) / 0.45;
    const a = (Math.PI / 2) * k;
    return [690 - 560 * Math.sin(a) * 0.9, 260 - 230 * (1 - Math.cos(a)) - 0 * k];
  };
  const N = 60;
  const pts = Array.from({length: N + 1}, (_, i) => path((i / N) * p));
  const tip = path(p);
  const steps = Array.from({length: 9}, (_, i) => (i + 1) / 9).filter((u) => u <= p);
  const T = (q: Pt) => `${x + q[0] * s - 360 * s} ${y + q[1] * s - 280 * s}`;
  return (
    <g>
      {/* pit and bar (top-down) */}
      <rect x={x - 560 * s} y={y - 560 * s} width={400 * s} height={260 * s} fill="#24395a" stroke="#6fb4ff" strokeOpacity={0.5} strokeWidth={2} rx={10 * s} />
      <line x1={x - 560 * s} x2={x - 160 * s} y1={y - 280 * s} y2={y - 280 * s} stroke={P.gold} strokeWidth={6 * s} />
      <circle cx={x - 560 * s} cy={y - 280 * s} r={9 * s} fill="#cfcfcf" />
      <circle cx={x - 160 * s} cy={y - 280 * s} r={9 * s} fill="#cfcfcf" />
      {showStraddle > 0 && (
        <path d={`M ${x + 120 * s} ${y + 300 * s} L ${x - 300 * s} ${y - 260 * s}`} stroke="#8fa0b5" strokeWidth={4} strokeDasharray="10 10" opacity={showStraddle} fill="none" />
      )}
      <path d={`M ${pts.map(T).join(' L ')}`} fill="none" stroke={P.sci} strokeWidth={5} strokeLinecap="round" style={{filter: `drop-shadow(0 0 8px ${P.sci})`}} />
      {steps.map((u, i) => {
        const q = path(u);
        const q2 = path(Math.min(1, u + 0.01));
        const ang = (Math.atan2(q2[1] - q[1], q2[0] - q[0]) * 180) / Math.PI;
        return (
          <g key={i} transform={`translate(${T(q)}) rotate(${ang}) translate(0 ${(i % 2 ? 9 : -9) * s})`}>
            <ellipse rx={11 * s} ry={5 * s} fill="#e9f6ff" opacity={0.75} />
          </g>
        );
      })}
      <g transform={`translate(${T(tip)})`}>
        <circle r={16 * s} fill={P.com} />
        <circle r={30 * s} fill={P.com} opacity={0.2} />
        {lean > 0 && <line x1={0} y1={0} x2={40 * s * lean} y2={-10 * s * lean} stroke="#fff" strokeWidth={3} markerEnd="" />}
      </g>
      {labels > 0 && (
        <g opacity={labels} fontFamily="Inter, sans-serif" fontWeight={800} fill="#dff4ff" letterSpacing={3}>
          <text x={x + 380 * s} y={y + 200 * s} fontSize={22 * s}>STRAIGHT RUN</text>
          {p > 0.6 && <text x={x + 260 * s} y={y - 140 * s} fontSize={22 * s}>CURVE: LEAN AWAY FROM THE BAR</text>}
          {p > 0.95 && <text x={x - 620 * s} y={y - 210 * s} fontSize={22 * s} fill={P.goldHot}>TAKE-OFF</text>}
        </g>
      )}
    </g>
  );
};

/** Convenience: centre of mass of a pose in screen space. */
export const comScreen = (pose: Pose, w: WorldMap): Pt => {
  const c = centerOfMass(pose);
  return [w.ox + c[0] * w.s, w.oy - c[1] * w.s];
};
