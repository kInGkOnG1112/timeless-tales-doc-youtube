import React from 'react';
import {AbsoluteFill} from 'remotion';
import {easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {Athlete, CAST, centerOfMass, standing, type Pt} from '../../../src/library/Athlete';
import {BarEndOn, jumpPose} from '../../../src/library/HighJump';
import {ApproachDiagram, ComMarker, JumpShot, plan, Skeleton} from '../art/action';
import {Arrow, MassMerge, Split, TechLabel} from '../art/kit';
import {ChapterCard, Grade, KineticWords, P, Provenance, Question, SpeedTag} from '../art/look';
import {Cuts, loopTau, phrasesIn, wordIn} from '../art/shots';
import {JumpWorld, worldMap, type WorldMap} from '../art/world';

const ID = 'science' as const;
const ph = phrasesIn(ID);
const R = (w: string, after: number, cutAt: number) => wordIn(ID, w, after) - (ph[cutAt].from - 6);
const FOS = CAST.fosbury;
const RIVAL = CAST.rival;
const BAR = 210;
const STR = plan('straddle', BAR);
const FLP = plan('flop', BAR);

/** Science HUD: thin frame + corner readouts. */
const Hud: React.FC<{label: string; t: number}> = ({label, t}) => (
  <AbsoluteFill style={{pointerEvents: 'none'}}>
    <div style={{position: 'absolute', inset: 40, border: '1px solid rgba(79,209,255,0.22)'}} />
    <div style={{position: 'absolute', left: 60, bottom: 52, fontFamily: FONT.caption, fontWeight: 800, fontSize: 16, letterSpacing: '0.3em', color: P.sci, opacity: 0.7}}>
      {label} · MODEL · T+{(t / 30).toFixed(2)}s
    </div>
    <div style={{position: 'absolute', right: 60, bottom: 52, fontFamily: FONT.caption, fontWeight: 800, fontSize: 16, letterSpacing: '0.3em', color: P.sci, opacity: 0.7}}>ILLUSTRATIVE BIOMECHANICS</div>
  </AbsoluteFill>
);

/** COM height readout bracket from the bar line (screen px). */
const ComBracket: React.FC<{w: WorldMap; com: Pt; bar: number; x: number; label: string; color?: string; o?: number}> = ({w, com, bar, x, label, color = P.com, o = 1}) => {
  const yb = w.oy - bar * w.s;
  const yc = w.oy - com[1] * w.s;
  return (
    <g opacity={o}>
      <line x1={x} x2={x} y1={yb} y2={yc} stroke={color} strokeWidth={3} />
      <line x1={x - 12} x2={x + 12} y1={yc} y2={yc} stroke={color} strokeWidth={3} />
      <line x1={x - 12} x2={x + 12} y1={yb} y2={yb} stroke={P.gold} strokeWidth={3} />
      <text x={x + 22} y={(yb + yc) / 2 - 4} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={40} fill={color}>
        {label}
      </text>
    </g>
  );
};

export const S05Science: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0. "Now, here's the really fascinating part."
        {
          at: 0,
          render: (t, dur) => (
            <AbsoluteFill>
              <JumpShot kind="flop" bar={BAR} tau={0.48 * FLP.T} frame={t} set="lab" look={FOS} camFor={(com) => ({x: com[0], y: com[1] - 30, k: 2.2 + t * 0.003})} over={{skeleton: 1, body: 0.15, com: tween(t, [20, 40], [0, 1])}} />
              <AbsoluteFill style={{background: 'rgba(2,6,12,0.55)'}} />
              <ChapterCard kicker="CHAPTER FOUR" title="THE PHYSICS" from={4} to={dur + 6} color={P.sci} />
            </AbsoluteFill>
          ),
        },
        // 1. "Why did jumping backward work so well?"
        {
          at: 1,
          render: (t, dur) => (
            <AbsoluteFill>
              <JumpShot kind="flop" bar={BAR} tau={loopTau(t, FLP.T, 0.35, 0.2 * FLP.T, 0.3)} frame={t} set="lab" look={FOS} camFor={() => ({x: 80, y: 170, k: 2.0})} over={{skeleton: 0.9, body: 0.35}} />
              <Question text="WHY DID JUMPING BACKWARD WORK?" from={4} to={dur + 6} y={120} />
              <Hud label="FLOP" t={t} />
            </AbsoluteFill>
          ),
        },
        // 2-4. "the center of mass… one imaginary point… average position of all its mass"
        {
          at: 2,
          render: (t, dur) => {
            const pose = {...standing(0, 1), fSh: 10, bSh: -10, fEl: 12, bEl: 12};
            const w = worldMap({x: 0, y: 105, k: 4.4});
            const mergeAt = R('average', 3, 2);
            const merge = tween(t, [mergeAt - 30, mergeAt + 40], [0, 1]);
            const named = R('center', 4, 2);
            return (
              <AbsoluteFill>
                <JumpWorld set="lab" frame={t} cam={{x: 0, y: 105, k: 4.4}}>
                  {() => (
                    <g>
                      <g opacity={1 - merge * 0.6}>
                        <Athlete pose={pose} look={FOS} ox={w.ox} oy={w.oy} s={w.s} expr="neutral" blink={t % 90 < 4 ? 1 : 0} />
                      </g>
                      <Skeleton pose={pose} w={w} opacity={tween(t, [10, 30], [0, 0.8])} />
                      <MassMerge pose={pose} w={w} merge={merge} frame={t} labels={tween(t, [named - 6, named + 8], [0, 1])} />
                    </g>
                  )}
                </JumpWorld>
                <TechLabel text="CENTRE OF MASS" sub="THE BODY'S AVERAGE POSITION OF MASS" from={R('center', 2, 2) - 4} to={dur + 6} color={P.sci} />
                <Hud label="STANDING" t={t} />
              </AbsoluteFill>
            );
          },
        },
        // 5-8. "you don't necessarily need every part of your body to travel higher than that bar at the same time… clear it without knocking it down"
        {
          at: 5,
          render: (t, dur) => {
            const u = tween(t, [0, R('time', 7, 5)], [-0.2, 0.5]);
            const tau = t < R('time', 7, 5) ? u * FLP.T : 0.5 * FLP.T + ((t - R('time', 7, 5)) * 0.2) / 30;
            return (
              <AbsoluteFill>
                <JumpShot kind="flop" bar={BAR} tau={Math.min(FLP.T + 0.4, tau)} frame={t} set="lab" look={FOS} camFor={(com) => ({x: com[0] * 0.5 + 20, y: 175, k: 2.6})} over={{barLine: 1, body: 0.85, skeleton: 0.6}} />
                <KineticWords words={[{text: 'Not every part', at: R('every', 6, 5)}, {text: 'at the same time', at: R('same', 7, 5), accent: true}]} to={R('clear', 8, 5) - 4} y={110} size={60} gap={20} />
                <KineticWords words={[{text: 'Clear it.', at: R('clear', 8, 5)}, {text: "Don't knock it.", at: R('knocking', 8, 5), accent: true}]} to={dur + 6} y={110} size={64} gap={28} />
                <Hud label="FLOP" t={t} />
              </AbsoluteFill>
            );
          },
        },
        // 9-13. Straddle analysed: skeleton, COM, trail, bar line
        {
          at: 9,
          render: (t, dur) => {
            const start = R('straddle', 10, 9) - 10;
            const tau = t < start ? -0.2 * STR.T : Math.min(STR.T + 0.6, -0.2 * STR.T + ((t - start) * 0.28) / 30);
            const pk = jumpPose(STR, STR.tPeak);
            return (
              <AbsoluteFill>
                <JumpShot
                  kind="straddle"
                  bar={BAR}
                  tau={tau}
                  frame={t}
                  set="lab"
                  look={RIVAL}
                  camFor={() => ({x: 0, y: 165, k: 2.9})}
                  over={{skeleton: 1, body: 0.55, com: 1, trail: 1, barLine: 1}}
                  front={(w) => <ComBracket w={w} com={pk.com} bar={BAR} x={w.ox + 260 * w.s} label="COM ≈ +12 cm" o={tween(t, [R('contact', 13, 9) - 30, R('contact', 13, 9)], [0, 1])} />}
                />
                <TechLabel text="THE STRADDLE" sub="FACE DOWN, BODY ROLLS OVER" from={R('straddle', 10, 9) - 4} to={dur + 6} color="#9fb0c4" />
                <SpeedTag text="SLOW MOTION" opacity={0.7} />
                <Hud label="STRADDLE" t={t} />
              </AbsoluteFill>
            );
          },
        },
        // 14-19. The flop analysed, phase by phase (curve, lean, plant, launch, shoulders, arch, hips, legs)
        {
          at: 14,
          render: (t, dur) => {
            const launch = R('launches', 17, 14);
            const legs = R('across', 19, 14);
            const tau = t < launch ? -0.2 * FLP.T + (0.2 * FLP.T * t) / launch : Math.min(FLP.T + 0.5, ((t - launch) / (legs - launch)) * 0.95 * FLP.T);
            const steps = [
              {w: 'curved', a: 15, txt: 'CURVED APPROACH'},
              {w: 'leans', a: 16, txt: 'LEAN AWAY · PLANT'},
              {w: 'launches', a: 17, txt: 'LAUNCH + ROTATE BACKWARD'},
              {w: 'shoulders', a: 18, txt: 'SHOULDERS & HEAD CROSS'},
              {w: 'arches', a: 18, txt: 'BACK ARCHES'},
              {w: 'hips', a: 19, txt: 'HIPS RISE'},
              {w: 'legs', a: 19, txt: 'LEGS LIFTED ACROSS'},
            ];
            const cur = [...steps].reverse().find((s) => t >= R(s.w, s.a, 14) - 4);
            return (
              <AbsoluteFill>
                <JumpShot kind="flop" bar={BAR} tau={tau} frame={t} set="lab" look={FOS} camFor={(com) => ({x: com[0] * 0.55 + 30, y: 170, k: 2.8})} over={{skeleton: 1, body: 0.6, com: 1, trail: 1, barLine: 1}} />
                <TechLabel text="THE FOSBURY FLOP" sub={cur ? cur.txt : 'BACK FIRST, FACE UP'} from={R('fosbury', 14, 14) - 4} to={dur + 6} color={P.gold} />
                <SpeedTag text="SLOW MOTION" opacity={0.7} />
                <Hud label="FLOP" t={t} />
              </AbsoluteFill>
            );
          },
        },
        // 20-24. Freeze at maximum arch: the body bends around the bar
        {
          at: 20,
          render: (t, dur) => {
            const u = tween(t, [0, R('bends', 21, 20)], [0.4, 0.52]);
            const tau = u * FLP.T;
            const zoom = tween(t, [0, dur], [3.4, 4.2]);
            const hipsAt = R('hips', 22, 20);
            const lowAt = R('lower', 23, 20);
            const comAt = R('center', 24, 20);
            return (
              <AbsoluteFill>
                <JumpShot
                  kind="flop"
                  bar={BAR}
                  tau={tau}
                  frame={t}
                  set="lab"
                  look={FOS}
                  camFor={(com) => ({x: com[0] + 10, y: com[1] - 15, k: zoom})}
                  over={{skeleton: 1, body: 0.7, com: tween(t, [comAt - 10, comAt + 6], [0.3, 1]), barLine: 1}}
                  front={(w) => {
                    const pose = jumpPose(FLP, tau).pose;
                    const com = centerOfMass(pose);
                    const M = (q: Pt): Pt => [w.ox + q[0] * w.s, w.oy - q[1] * w.s];
                    const c = M(com);
                    return (
                      <g>
                        <Arrow a={[c[0] - 260, c[1] - 220]} b={[c[0] - 70, c[1] - 60]} p={tween(t, [hipsAt - 6, hipsAt + 8], [0, 1])} color={P.sciHot} label="HIPS PASSING OVER" labelAt={[c[0] - 420, c[1] - 240]} size={26} />
                        <Arrow a={[c[0] - 520, c[1] + 230]} b={[c[0] - 300, c[1] + 120]} p={tween(t, [lowAt - 6, lowAt + 8], [0, 1])} color="#ffb59a" label="LEGS STILL BELOW BAR HEIGHT" labelAt={[c[0] - 760, c[1] + 270]} size={26} />
                      </g>
                    );
                  }}
                />
                <SpeedTag text="FREEZE · MAXIMUM ARCH" opacity={tween(t, [R('bends', 21, 20) - 4, R('bends', 21, 20) + 4], [0, 1])} />
                <Hud label="FLOP" t={t} />
              </AbsoluteFill>
            );
          },
        },
        // 25-28. "Think about that…" — side by side: where the centre of mass peaks in each technique
        {
          at: 25,
          render: (t, dur) => {
            const sPk = jumpPose(STR, STR.tPeak);
            const fPk = jumpPose(FLP, FLP.tPeak);
            const brk = tween(t, [R('mass', 27, 25) - 10, R('mass', 27, 25) + 10], [0, 1]);
            const panel = (kind: 'straddle' | 'flop') => {
              const pk = kind === 'straddle' ? sPk : fPk;
              const cam = {x: pk.com[0], y: BAR - 20, k: 3.3};
              return (
                <JumpShot
                  kind={kind}
                  bar={BAR}
                  tau={kind === 'straddle' ? STR.tPeak : FLP.tPeak}
                  frame={t}
                  set="lab"
                  look={kind === 'straddle' ? RIVAL : FOS}
                  camFor={() => cam}
                  over={{skeleton: 0.8, body: 0.7, com: 1, barLine: 1}}
                  front={(w) => <ComBracket w={w} com={pk.com} bar={BAR} x={w.ox + (pk.com[0] + 70) * w.s} label={kind === 'straddle' ? '+12 cm' : '+2 cm'} o={brk} />}
                />
              );
            };
            return (
              <AbsoluteFill style={{background: '#02060c'}}>
                <Split p={tween(t, [0, 16], [0, 1], easeOut)} left={panel('straddle')} right={panel('flop')} lLabel="STRADDLE" rLabel="FLOP" />
                <div style={{position: 'absolute', bottom: 210, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 24, letterSpacing: '0.2em', color: '#cfefff', opacity: brk}}>
                  CENTRE OF MASS AT ITS HIGHEST POINT, RELATIVE TO THE BAR
                </div>
                <div style={{position: 'absolute', bottom: 170, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 700, fontSize: 17, letterSpacing: '0.2em', color: '#7fa3b8', opacity: brk}}>
                  ILLUSTRATIVE MODEL · A FLOP JUMPER'S COM CAN PASS CLOSE TO, OR EVEN SLIGHTLY BELOW, THE BAR
                </div>
                {void dur}
              </AbsoluteFill>
            );
          },
        },
        // 29-30. "The curved approach also plays an important role…" — top-down J-curve
        {
          at: 29,
          render: (t, dur) => {
            const p = tween(t, [10, dur - 20], [0, 1]);
            return (
              <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 70% at 50% 45%, #0f1a2a, #04070c 80%)'}}>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <ApproachDiagram p={p} x={1120} y={630} s={0.85} labels={1} showStraddle={tween(t, [dur * 0.6, dur * 0.7], [0, 0.6])} />
                </svg>
                <TechLabel text="THE J-CURVE" sub="SEEN FROM ABOVE" from={6} to={dur + 6} color={P.sci} />
                <Hud label="APPROACH" t={t} />
              </AbsoluteFill>
            );
          },
        },
        // 31-32. Take-off: running speed converted into upward velocity and rotation
        {
          at: 31,
          render: (t, dur) => {
            const tau = tween(t, [0, 40], [-0.12 * FLP.T, 0.02]);
            const up = R('upward', 31, 31);
            const rot = R('rotation', 32, 31);
            return (
              <AbsoluteFill>
                <JumpShot
                  kind="flop"
                  bar={BAR}
                  tau={tau}
                  frame={t}
                  set="lab"
                  look={FOS}
                  camFor={() => ({x: FLP.com0[0] + 40, y: 150, k: 3.0})}
                  over={{skeleton: 1, body: 0.5, com: 1, barLine: 0.8}}
                  front={(w) => {
                    const c: Pt = [w.ox + FLP.com0[0] * w.s, w.oy - FLP.com0[1] * w.s];
                    const k = 0.45;
                    return (
                      <g>
                        <Arrow a={[c[0] - FLP.vx * k * 1.4 * w.s * 0.3, c[1]]} b={c} p={tween(t, [6, 24], [0, 1])} color="#9fb0c4" label="RUNNING SPEED" labelAt={[c[0] - 480, c[1] + 50]} size={26} />
                        <Arrow a={c} b={[c[0], c[1] - FLP.vy * k * w.s * 0.25]} p={tween(t, [up - 6, up + 12], [0, 1])} color={P.goldHot} width={8} label="UPWARD VELOCITY — STILL ESSENTIAL" labelAt={[c[0] + 30, c[1] - FLP.vy * k * w.s * 0.25 + 10]} size={28} />
                        <g opacity={tween(t, [rot - 6, rot + 10], [0, 1])}>
                          <path d={`M ${c[0] + 90} ${c[1] - 40} A 110 110 0 1 0 ${c[0] - 40} ${c[1] - 100}`} fill="none" stroke={P.sciHot} strokeWidth={6} style={{filter: `drop-shadow(0 0 8px ${P.sci})`}} />
                          <path d={`M ${c[0] - 40} ${c[1] - 100} l 10 -26 l 18 22 z`} fill={P.sciHot} />
                          <text x={c[0] + 130} y={c[1] + 30} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={26} fill={P.sciHot} letterSpacing={2.5}>
                            BACKWARD ROTATION
                          </text>
                        </g>
                      </g>
                    );
                  }}
                />
                <TechLabel text="TAKE-OFF" sub="SPEED BECOMES HEIGHT + ROTATION" from={6} to={dur + 6} color={P.sci} />
                <Hud label="TAKE-OFF" t={t} />
              </AbsoluteFill>
            );
          },
        },
        // 33-35. "It's not magic, it's biomechanics… worked with the physics of the human body"
        {
          at: 33,
          render: (t, dur) => (
            <AbsoluteFill>
              <JumpShot kind="flop" bar={BAR} tau={loopTau(t, FLP.T, 0.45, 0.2 * FLP.T, 0.3)} frame={t} set="lab" look={FOS} camFor={() => ({x: 90, y: 180, k: 2.0})} over={{skeleton: 1, body: 0.12, com: 1, trail: 1, barLine: 0.6, ghosts: [0.2, 0.35, 0.5, 0.65, 0.8]}} />
              <KineticWords words={[{text: 'Not magic.', at: R('magic', 33, 33)}, {text: 'Biomechanics.', at: R('biomechanics', 33, 33), accent: true}]} to={dur + 6} y={120} size={84} gap={34} />
              <Hud label="FLOP" t={t} />
            </AbsoluteFill>
          ),
        },
        // 36-37. "he wasn't sitting in a laboratory… experimenting through practice" — back to Medford
        {
          at: 36,
          render: (t, dur) => {
            const pl = plan('flop', 180);
            const lab = tween(t, [0, 24], [1, 0]);
            return (
              <AbsoluteFill>
                <Grade era="warm">
                  <JumpShot kind="flop" bar={180} tau={loopTau(t, pl.T, 0.55, 0.3 * pl.T, 0.8)} frame={t} set="medford" look={CAST.fosburyTeen} camFor={() => ({x: 80, y: 170, k: 1.8})} pit="sand" expr="joy" />
                  <Provenance />
                </Grade>
                <AbsoluteFill style={{background: '#04070c', opacity: lab * 0.9}} />
                {void dur}
              </AbsoluteFill>
            );
          },
        },
        // 38-39. "sports science would continue studying for decades… the one nobody thought to try"
        {
          at: 38,
          render: (t, dur) => {
            const tau = loopTau(t, FLP.T, 0.3, 0.2 * FLP.T, 0.4);
            return (
              <AbsoluteFill>
                <JumpShot kind="flop" bar={BAR} tau={tau} frame={t} set="lab" look={CAST.modernA} camFor={() => ({x: 120 - t * 0.2, y: 185, k: 1.9})} over={{skeleton: 1, body: 0.7, com: 1, trail: 0.7}} />
                <div style={{position: 'absolute', left: 120, top: 140, fontFamily: FONT.caption, fontWeight: 800, fontSize: 22, letterSpacing: '0.34em', color: P.sci, opacity: tween(t, [6, 18], [0, 1])}}>DECADES OF STUDY</div>
                {['1970s', '1980s', '1990s', '2000s', 'TODAY'].map((y, i) => (
                  <div key={y} style={{position: 'absolute', left: 120 + i * 150, top: 186, fontFamily: FONT.headline, fontWeight: 700, fontSize: 40, color: '#cfefff', opacity: tween(t, [20 + i * 14, 30 + i * 14], [0, 0.85])}}>
                    {y}
                  </div>
                ))}
                <Question text="THE SOLUTION NOBODY THOUGHT TO TRY" from={R('nobody', 39, 38) - 6} to={dur + 6} y={300} size={54} />
                <Hud label="MOTION CAPTURE" t={t} />
              </AbsoluteFill>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
