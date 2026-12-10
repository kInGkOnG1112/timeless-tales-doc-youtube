import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {HallStage} from '../art/hall';
import {Candle, NotebookPage, OpTable, TheaterFloor, TheaterShell} from '../art/theater';
import {P, Provenance, Tag, Title} from '../art/look';
import {Eyelids, TABLE} from './shared';

const S = SCENES.mystery;
/** Generic questions in a dramatised notebook (not a quotation from any historical source). */
const NOTES = ['Surgery without pain?', 'Asleep during', 'an operation?', '...and wake again', 'safely?'];

export const S3Mystery: React.FC = () => {
  const B = rel(BEATS.mystery, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: the 1800s: an empty lecture hall, its gas lights coming up one by one */}
      <Shot from={0} to={B.notebookShot}>
        {(t, dur) => {
          const up = tween(t, [B.extraordinary - 10, B.extraordinary + 30], [0.15, 1], easeOut);
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.12, 1.0])} y={tween(t, [0, dur], [1000, 920])}>
                <Svg>
                  <HallStage id="m-a" t={t} light={up} />
                </Svg>
              </Camera>
              <LightBeam x={540} y={260} angle={0} length={1100} spread={30} color={P.candle} opacity={0.25 * up} />
              <Dust count={50} seed="m1" color={P.candle} opacity={0.5 * up} speed={0.3} />
              <Provenance kind="recreation" detail="1840s LECTURE HALL" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['THE 1800s']} from={B.y1800s - 4} to={B.notebookShot - 2} y={200} size={124} variant="serif" uppercase={false} font={FONT.reveal} tracking={0.08} />
      <Tag text="SOMETHING EXTRAORDINARY" from={B.extraordinary} to={B.notebookShot - 2} y={380} />

      {/* B: a strange idea: handwritten questions in a candlelit notebook, a sketch of a glass globe */}
      <Shot from={B.notebookShot} to={B.whatShot}>
        {(t, dur) => (
          <AbsoluteFill style={{background: '#0a0705'}}>
            <Camera zoom={tween(t, [0, dur], [1.0, 1.14])} x={tween(t, [0, dur], [520, 560])} y={tween(t, [0, dur], [880, 1000])}>
              <Svg>
                <rect x={-200} y={-200} width={1480} height={2400} fill="#1e140c" />
                <NotebookPage x={520} y={1000} s={1.05} write={tween(t, [4, dur - 10], [0, 1], (v) => v)} lines={NOTES} font={FONT.hand} sketch={tween(t, [dur * 0.55, dur], [0, 1])} />
                <Candle x={960} y={560} s={1.2} t={t} seed={4} />
              </Svg>
            </Camera>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 70% 30%, rgba(255,199,122,0.12), rgba(0,0,0,0) 40%), radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 85%)'}} />
            <Provenance kind="recreation" detail="NOTEBOOK" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['A STRANGE IDEA.']} from={B.strange - 4} to={B.whatShot - 2} y={210} size={104} variant="rise" accent={[0]} />

      {/* C: what if...? an empty table under a single light; slowly, the eyes close */}
      <Shot from={B.whatShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const c = B.consciousness - B.whatShot;
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.35, 1.6])} x={540} y={1180}>
                <Svg>
                  <TheaterShell id="m-c" day={0.15} tone="blue" />
                  <TheaterFloor light={0.5} tone={P.blueHot} />
                  <OpTable x={TABLE.x} y={TABLE.y} s={TABLE.s} back={0.35} rim={P.blueHot} />
                </Svg>
              </Camera>
              <LightBeam x={540} y={-120} angle={0} length={1800} spread={18} color={P.blueHot} opacity={0.32} />
              <Dust count={40} seed="m3" color={P.blueHot} opacity={0.45} speed={0.2} />
              <Eyelids k={tween(t, [c - 6, c + 30, dur - 20, dur], [0, 0.55, 0.55, 1])} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['AN UNEXPECTED', 'POSSIBILITY.']} from={B.operation - 10} to={S.dur - 4} y={260} size={100} variant="serif" accent={[1]} cool />
    </AbsoluteFill>
  );
};
