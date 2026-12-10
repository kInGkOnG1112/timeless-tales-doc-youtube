import React from 'react';
import {AbsoluteFill} from 'remotion';
import {easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {Athlete, CAST} from '../../../src/library/Athlete';
import {jumpPose, LandingPit} from '../../../src/library/HighJump';
import {JumpShot, plan} from '../art/action';
import {Arrow, FishInBoat, PitIcon, Slam, Split} from '../art/kit';
import {Clipping, Grade, KineticWords, P, Provenance, Question, SpeedTag} from '../art/look';
import {CrowdRow} from '../art/people';
import {Cuts, loopTau, phrasesIn, wordIn} from '../art/shots';
import {ForegroundHeads, JumpWorld} from '../art/world';

const ID = 'flop' as const;
const ph = phrasesIn(ID);
const R = (w: string, after: number, cutAt: number) => wordIn(ID, w, after) - (ph[cutAt].from - 6);
const OSU = CAST.fosburyOSU;
const TEEN = CAST.fosburyTeen;

export const S04Flop: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0. "improving his results didn't automatically mean people respected his technique" — a school meet, skeptical faces
        {
          at: 0,
          render: (t, dur) => {
            const pl = plan('flop', 185);
            return (
              <Grade era="warm">
                <JumpShot kind="flop" bar={185} tau={loopTau(t, pl.T, 0.55, 0.3 * pl.T, 1)} frame={t} set="medford" look={TEEN} camFor={() => ({x: 60, y: 200, k: 1.5})} pit="sand" mood={{murmur: 0.8}} />
                <ForegroundHeads frame={t} count={4} seed="f0" y={1080} blur={10} dark={0.9} />
                <Provenance />
                {void dur}
              </Grade>
            );
          },
        },
        // 1. "To spectators, the movement looked strange, almost unnatural." — crowd row reactions
        {
          at: 1,
          render: (t, dur) => (
            <Grade era="warm">
              <AbsoluteFill style={{background: 'linear-gradient(#7a8a96, #3a4a3a)'}} />
              <AbsoluteFill style={{transform: `scale(${1 + t * 0.0007})`}}>
                <CrowdRow frame={t} n={5} seed="f1" y={1560} s={5.6} expr={(i) => (['surprised', 'frustrated', 'curious', 'surprised', 'neutral'] as const)[i]} pose={(i, fr) => ({x: 0, turn: Math.sin(fr / 24 + i * 1.3) * 0.6, tilt: Math.sin(fr / 30 + i) * 8})} />
              </AbsoluteFill>
              <KineticWords words={[{text: 'Strange', at: R('strange', 1, 1)}, {text: 'Unnatural', at: R('unnatural', 1, 1), accent: true}]} to={dur + 6} y={110} size={80} gap={40} />
              <Provenance />
            </Grade>
          ),
        },
        // 2-3. "Imagine watching an athlete run toward a high jump bar, twist… throw himself backward"
        {
          at: 2,
          render: (t, dur) => {
            const pl = plan('flop', 205);
            const throwAt = R('throw', 3, 2);
            const tau = t < throwAt - 40 ? -0.3 * pl.T + Math.min(0.1 * pl.T, ((t / (throwAt - 40)) * 0.1 * pl.T)) : -0.2 * pl.T + ((t - (throwAt - 40)) * 0.45) / 30;
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={205} tau={Math.min(pl.T + 0.6, tau)} frame={t} set="gym" look={OSU} camFor={(com) => ({x: com[0] * 0.5 + 30, y: 160, k: 2.1})} mood={{murmur: 0.6}} />
                <ForegroundHeads frame={t} count={5} seed="f2" y={1100} blur={12} dark={0.9} />
                <SpeedTag text="RECREATION" opacity={0.7} />
                {void dur}
              </Grade>
            );
          },
        },
        // 4-5. "It didn't look like traditional athletic technique. It looked like an accident."
        {
          at: 4,
          render: (t, dur) => {
            const pl = plan('flop', 205);
            const freeze = R('accident', 5, 4);
            const tau = 0.62 * pl.T + Math.min(t, freeze) * 0.004;
            return (
              <Grade era="olympic">
                <AbsoluteFill style={{filter: t >= freeze ? 'saturate(0.3) contrast(1.2)' : undefined}}>
                  <JumpShot kind="flop" bar={205} tau={tau} frame={Math.min(t, freeze)} set="gym" look={OSU} camFor={(com) => ({x: com[0] + 20, y: com[1] - 10, k: 3.4 + Math.min(t, freeze) * 0.004})} mood={{murmur: 0.6}} expr="focused" />
                </AbsoluteFill>
                <Slam text="AN ACCIDENT?" at={freeze} to={dur + 6} y={760} size={120} />
                <SpeedTag text={t >= freeze ? 'FREEZE' : 'SLOW MOTION'} opacity={0.8} />
              </Grade>
            );
          },
        },
        // 6. "One description compared the movement to a fish flopping in a boat" — the gag
        {
          at: 6,
          render: (t, dur) => {
            const pl = plan('flop', 190);
            const split = tween(t, [0, 16], [0, 1], easeOut);
            return (
              <AbsoluteFill style={{background: '#0d1a26'}}>
                <Split
                  p={split}
                  left={
                    <AbsoluteFill style={{background: 'linear-gradient(#8ab4d0, #cfe3ee 60%, #24506e 60%)'}}>
                      <FishInBoat frame={t} x={960} y={640} s={1.1} />
                    </AbsoluteFill>
                  }
                  right={
                    <JumpShot kind="flop" bar={190} tau={loopTau(t, pl.T, 0.7, 0.25 * pl.T, 0.3)} frame={t} set="gym" look={OSU} camFor={() => ({x: 120, y: 170, k: 2.0})} />
                  }
                  lLabel="A FISH IN A BOAT"
                  rLabel="A HIGH JUMPER"
                />
                <Provenance text="ILLUSTRATION" />
                {void dur}
              </AbsoluteFill>
            );
          },
        },
        // 7. "the nickname stuck, the Fosbury Flop."
        {
          at: 7,
          render: (t, dur) => (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2b2216, #060403 80%)'}}>
              <Clipping masthead="THE SPORTS PAGE" date="1960s" headline="THE ‘FOSBURY FLOP’" deck="An odd new way over the bar draws a crowd" x={1150} y={300} rot={4} w={600} from={R('nickname', 7, 7) - 10} to={dur + 6} />
              <Slam text="THE FOSBURY FLOP" at={R('fosbury', 7, 7)} to={dur + 6} y={420} size={140} color={P.goldHot} />
            </AbsoluteFill>
          ),
        },
        // 8-11. "something important happening beneath the strange appearance… the relationship between his body and the bar… the physics"
        {
          at: 8,
          render: (t, dur) => {
            const pl = plan('flop', 200);
            const sci = tween(t, [R('beneath', 8, 8), R('beneath', 8, 8) + 30], [0, 1]);
            const lab = tween(t, [R('physics', 11, 8) - 20, R('physics', 11, 8) + 10], [0, 1]);
            const tau = loopTau(t, pl.T, 0.3, 0.2 * pl.T, 0.5);
            return (
              <AbsoluteFill>
                <AbsoluteFill style={{opacity: 1 - lab}}>
                  <Grade era="olympic">
                    <JumpShot kind="flop" bar={200} tau={tau} frame={t} set="gym" look={OSU} camFor={(com) => ({x: com[0] * 0.5 + 40, y: 170, k: 2.4})} over={{skeleton: sci, body: 1 - sci * 0.5, barLine: tween(t, [R('relationship', 10, 8), R('relationship', 10, 8) + 14], [0, 0.9])}} light={1 - sci * 0.4} />
                  </Grade>
                </AbsoluteFill>
                <AbsoluteFill style={{opacity: lab}}>
                  <JumpShot kind="flop" bar={200} tau={tau} frame={t} set="lab" look={OSU} camFor={(com) => ({x: com[0] * 0.5 + 40, y: 170, k: 2.4})} over={{skeleton: 1, body: 0.25, com: 1, barLine: 0.9}} />
                </AbsoluteFill>
                <KineticWords words={[{text: 'Body', at: R('body', 10, 8)}, {text: '+', at: R('bar', 10, 8) - 4}, {text: 'Bar', at: R('bar', 10, 8), accent: true}]} to={R('physics', 11, 8) - 10} y={110} size={72} gap={26} />
                <Provenance opacity={1 - lab} />
                {void dur}
              </AbsoluteFill>
            );
          },
        },
        // 12-14. "not everyone was convinced… safe… compete at the highest level"
        {
          at: 12,
          render: (t, dur) => (
            <Grade era="film">
              <AbsoluteFill style={{background: 'linear-gradient(#3a3428, #17140e)'}} />
              <AbsoluteFill style={{transform: `scale(${1.02 + t * 0.0006})`}}>
                <CrowdRow frame={t} n={4} seed="f12" y={1580} s={6} expr={(i) => (['frustrated', 'curious', 'neutral', 'frustrated'] as const)[i]} pose={(i, fr) => ({x: 0, turn: Math.sin(fr / 40 + i * 1.7) * 0.5, akimbo: i === 0 ? 1 : 0, lArm: i === 2 ? 40 : 6, lElbow: i === 2 ? 120 : 8})} />
              </AbsoluteFill>
              <Question text="IS IT SAFE?" from={R('safe', 13, 12) - 4} to={dur + 6} y={110} size={60} />
              <Question text="CAN IT WIN AT THE HIGHEST LEVEL?" from={R('compete', 14, 12) - 4} to={dur + 6} y={210} size={52} />
              <Provenance />
            </Grade>
          ),
        },
        // 15-16. "Even the landing was controversial… landed on his upper back and shoulders."
        {
          at: 15,
          render: (t, dur) => {
            const pl = plan('flop', 200);
            const tau = 0.7 * pl.T + (t * 0.22) / 30;
            const tc = Math.min(pl.T + 0.5, tau);
            const lab = tween(t, [R('upper', 16, 15) - 4, R('upper', 16, 15) + 10], [0, 1]);
            return (
              <Grade era="olympic">
                <JumpShot
                  kind="flop"
                  bar={200}
                  tau={tc}
                  frame={t}
                  set="gym"
                  look={OSU}
                  camFor={() => ({x: 190, y: 90, k: 3.2})}
                  front={(w) => (
                    <Arrow a={[w.ox + 470 * w.s, w.oy - 230 * w.s]} b={[w.ox + 260 * w.s, w.oy - 90 * w.s]} p={lab} color={P.goldHot} label="UPPER BACK & SHOULDERS" labelAt={[w.ox + 330 * w.s, w.oy - 250 * w.s]} size={30} />
                  )}
                />
                <SpeedTag text="SLOW MOTION" opacity={0.8} />
                {void dur}
              </Grade>
            );
          },
        },
        // 17-19. Landing areas evolved: sand/sawdust → foam
        {
          at: 17,
          render: (t, dur) => {
            const foamAt = R('foam', 18, 17);
            const pl = plan('flop', 180);
            const pose = jumpPose(pl, Math.min(pl.T + 0.3, 0.7 * pl.T + ((t % 75) * 0.45) / 30)).pose;
            const landX = jumpPose(pl, pl.T).com[0];
            const ps = 1.5;
            return (
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a2a30, #08080a 85%)'}}>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <g opacity={tween(t, [0, 12], [0, 1])}>
                    <PitIcon kind="sand" x={480} y={760} w={600} />
                    <text x={480} y={880} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={48} fill="#e7d6b0" letterSpacing={4}>SAND · SAWDUST · WOOD CHIPS</text>
                    <text x={480} y={930} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={22} fill="#a89c80" letterSpacing={4}>LAND ON YOUR FEET</text>
                  </g>
                  <g opacity={tween(t, [foamAt - 6, foamAt + 8], [0, 1])}>
                    <PitIcon kind="foam" x={1440} y={760} w={600} />
                    <Athlete pose={pose} look={OSU} ox={1440 - landX * ps} oy={610 + 62 * ps - 20} s={ps} />
                    <text x={1440} y={880} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={48} fill={P.goldHot} letterSpacing={4}>FOAM LANDING PITS</text>
                    <text x={1440} y={930} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={22} fill="#c9b97a" letterSpacing={4}>LANDING ON YOUR BACK BECOMES POSSIBLE</text>
                  </g>
                  <Arrow a={[830, 680]} b={[1090, 680]} p={tween(t, [foamAt - 20, foamAt], [0, 1])} color="#efe6d2" width={5} />
                </svg>
                <KineticWords words={[{text: 'The equipment changed', at: R('equipment', 19, 17), accent: true}]} to={dur + 6} y={150} size={68} />
                {void LandingPit}
              </AbsoluteFill>
            );
          },
        },
        // 20-21. "Sometimes innovation doesn't come from one discovery… a new idea meets an environment"
        {
          at: 20,
          render: (t, dur) => {
            const pl = plan('flop', 195);
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={195} tau={loopTau(t, pl.T, 0.5, 0.25 * pl.T, 0.8)} frame={t} set="gym" look={OSU} camFor={() => ({x: 130, y: 180, k: 1.7})} light={0.7} />
                <AbsoluteFill style={{background: 'rgba(0,0,0,0.45)'}} />
                <div style={{position: 'absolute', top: 330, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 40}}>
                  {[
                    {txt: 'NEW IDEA', at: R('idea', 21, 20)},
                    {txt: '+', at: R('meets', 21, 20)},
                    {txt: 'THE RIGHT ENVIRONMENT', at: R('environment', 21, 20)},
                  ].map((x, i) => {
                    const p = tween(t, [x.at - 2, x.at + 10], [0, 1], easeOut);
                    return (
                      <div key={i} style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 84, color: i === 2 ? P.goldHot : '#fff', opacity: p, transform: `scale(${1.3 - 0.3 * p})`, textShadow: '0 6px 30px rgba(0,0,0,0.9)'}}>
                        {x.txt}
                      </div>
                    );
                  })}
                </div>
                <Provenance />
                {void dur}
              </Grade>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
