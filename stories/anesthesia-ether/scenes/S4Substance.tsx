import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Figure, mixPose, SPEAK, STAND, type Pose} from '../../../src/library/Figure';
import {Flask} from '../../../src/library/Glassware';
import {Vapor, Wisps} from '../../../src/library/Vapor';
import {Audience, HallStage, SeatedVolunteer} from '../art/hall';
import {OpTable, TheaterFloor, TheaterShell} from '../art/theater';
import {P, Provenance, Title} from '../art/look';
import {TABLE} from './shared';

const S = SCENES.substance;
/** Arm raised high, showing the flask to the room. */
const RAISE: Pose = {...STAND, lean: -4, head: -10, fShoulder: 150, fElbow: 10, bShoulder: 10, bElbow: 20};

/** The flask as held in the lecturer's hand (prop coordinates: the hand). */
const HeldFlask: React.FC = () => <Flask x={0} y={60} s={0.55} liquid="rgba(220,235,240,0.5)" level={0.3} id="s-flask" lit={1} />;

export const S4Substance: React.FC = () => {
  const B = rel(BEATS.substance, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: on stage, an anonymous lecturer raises a glass vessel; a vapour curls up; the audience leans in */}
      <Shot from={0} to={B.stageShot}>
        {(t, dur) => {
          const raise = tween(t, [0, 22], [0, 1], easeOut);
          // the hand's canvas position at full raise (figure at 420,1240, s 0.7, facing right)
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.05, 1.22])} x={500} y={tween(t, [0, dur], [1000, 920])}>
                <Svg>
                  <HallStage id="s-a" t={t} light={0.75} />
                  <Figure who="inventor" x={420} y={1240} s={0.7} pose={mixPose(SPEAK, RAISE, raise)} id="s-lect" rim={P.goldHot} prop={<HeldFlask />} />
                  <Vapor x={tween(t, [0, 22], [560, 520])} y={tween(t, [0, 22], [900, 620])} t={t} amount={tween(t, [8, 30], [0, 1])} rise={420} spread={70} size={30} color="#e6eef2" opacity={0.42} seed="s-v1" />
                  <Audience id="s-aud" t={t} y={1460} lean={tween(t, [0, dur], [0.2, 1])} />
                </Svg>
              </Camera>
              <LightBeam x={540} y={180} angle={6} length={1300} spread={20} color={P.goldHot} opacity={0.3} />
              <Dust count={40} seed="s1" color={P.candle} opacity={0.45} speed={0.3} />
              <Provenance kind="recreation" detail="PUBLIC DEMONSTRATION, 1840s" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['A STRANGE', 'SUBSTANCE...']} from={B.substance - 4} to={B.stageShot - 2} y={200} size={110} variant="rise" accent={[1]} />

      {/* B: it could make people unconscious: a volunteer in the chair drifts into sleep */}
      <Shot from={B.stageShot} to={B.tableShot}>
        {(t, dur) => {
          const u = B.unconscious - B.stageShot;
          const slump = tween(t, [u - 10, u + 24], [0, 1]);
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.3, 1.45])} x={560} y={1020}>
                <Svg>
                  <HallStage id="s-b" t={t} light={0.7} />
                  <SeatedVolunteer x={460} y={1240} s={0.72} slump={slump} t={t} rim={P.goldHot} />
                  <Figure who="inventor" x={760} y={1240} s={0.7} pose={mixPose(SPEAK, STAND, slump * 0.6)} id="s-lect2" rim={P.goldHot} flip prop={<HeldFlask />} />
                  <Wisps x={470} y={790} t={t} amount={tween(t, [0, 12, u + 20, dur], [0.4, 0.8, 0.5, 0.2])} h={260} seed="s-w" />
                  <Audience id="s-aud2" t={t} y={1520} rows={2} lean={tween(t, [u, u + 30], [0.4, 1])} />
                </Svg>
              </Camera>
              <LightBeam x={520} y={200} angle={0} length={1300} spread={22} color={P.goldHot} opacity={0.28} />
              <Dust count={36} seed="s2" color={P.candle} opacity={0.4} speed={0.3} />
              <Provenance kind="recreation" />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* C: but was it safe? the vapour drifts over an empty operating table in the dark */}
      <Shot from={B.tableShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.2, 1.4])} x={560} y={1200} rotate={tween(t, [0, dur], [1.5, -1])}>
              <Svg>
                <TheaterShell id="s-c" day={0.15} tone="blue" />
                <TheaterFloor light={0.4} tone={P.blueHot} />
                <OpTable x={TABLE.x} y={TABLE.y} s={TABLE.s} back={0.35} rim={P.blueHot} />
                <Vapor x={-100} y={1150} t={t} dir={80} rise={1300} spread={120} size={70} count={22} amount={0.9} color="#cfe0ea" opacity={0.3} seed="s-drift" life={140} blur={22} />
              </Svg>
            </Camera>
            <LightBeam x={560} y={-100} angle={0} length={1800} spread={16} color={P.blueHot} opacity={0.26} />
            <AbsoluteFill style={{background: '#000', opacity: tween(t, [dur - 12, dur + 6], [0, 1])}} />
            <Provenance kind="recreation" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['SAFE ENOUGH', 'FOR SURGERY?']} from={B.safely - 6} to={S.dur - 6} y={240} size={104} variant="impact" accent={[1]} cool />
    </AbsoluteFill>
  );
};
