import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, Layer, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Candle} from '../../../src/library/Props';
import {CoveredObject, Hand, LabRoom, LabTable, TABLE_Y} from '../art/lab';
import {P, Provenance, Title} from '../art/look';
import {COVER, LabWide} from './shared';

const S = SCENES.hook;

export const S1Hook: React.FC = () => {
  const B = rel(BEATS.hook, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: from black, a candlelit laboratory; something covered on the table */}
      <Shot from={0} to={B.orbitShot} fadeIn={0}>
        {(t, dur) => {
          const up = tween(t, [6, 50], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{opacity: up}}>
                <Camera zoom={tween(t, [0, dur], [1.05, 1.22])} x={tween(t, [0, dur], [520, 470])} y={tween(t, [0, dur], [1100, 1180])}>
                  <Svg>
                    <LabWide id="h-a" t={t} light={0.5 + 0.5 * up} moon={0.8} />
                  </Svg>
                </Camera>
                <LightBeam x={COVER.x + 60} y={-100} angle={4} length={1500} spread={18} color={P.candle} opacity={0.18} />
                <Dust count={50} seed="h1" color={P.candle} opacity={0.45} speed={0.25} />
              </AbsoluteFill>
              <Provenance kind="recreation" detail="LABORATORY" opacity={up} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* B: a slow orbit around the covered object (parallax: wall slides one way, candles the other) */}
      <Shot from={B.orbitShot} to={B.handShot}>
        {(t, dur) => {
          const u = tween(t, [0, dur], [-1, 1], (v) => v);
          return (
            <AbsoluteFill>
              <Layer depth={1} panX={u * 90} blur={3}>
                <Camera zoom={1.5} x={COVER.x} y={TABLE_Y - 180}>
                  <Svg>
                    <LabRoom id="h-b" t={t} light={0.9} candles={false} table={false} />
                  </Svg>
                </Camera>
              </Layer>
              <Camera zoom={1.6} x={COVER.x + u * 30} y={TABLE_Y - 170}>
                <Svg>
                  <LabTable id="h-b" light={0.9} />
                  <CoveredObject x={COVER.x} y={COVER.y} t={t} rim={P.candle} />
                </Svg>
              </Camera>
              <Layer depth={1} panX={-u * 260} blur={10}>
                <Camera zoom={2.2} x={COVER.x - 160} y={TABLE_Y - 120}>
                  <Svg>
                    <Candle x={COVER.x - 340} y={TABLE_Y + 40} s={1.1} t={t} seed={5} />
                  </Svg>
                </Camera>
              </Layer>
              <Dust count={40} seed="h2" color={P.candle} opacity={0.45} speed={0.3} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* C: an anonymous hand reaches toward the cloth, and stops short */}
      <Shot from={B.handShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const reach = tween(t, [0, dur * 0.75], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [2.0, 2.25])} x={COVER.x + 120} y={TABLE_Y - 130}>
                <Svg>
                  <LabRoom id="h-c" t={t} light={0.8} candles={false} table={false} />
                  <LabTable id="h-c" light={0.8} />
                  <CoveredObject x={COVER.x} y={COVER.y} t={t} />
                  <Hand x={tween(reach, [0, 1], [1180, 830])} y={TABLE_Y - 150} s={0.7} rot={tween(reach, [0, 1], [-14, 6])} flip grip={0.15} />
                </Svg>
              </Camera>
              <Dust count={30} seed="h3" color={P.candle} opacity={0.4} speed={0.2} />
              <AbsoluteFill style={{background: '#000', opacity: tween(t, [dur - 14, dur], [0, 1])}} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      <Title lines={['ONE SIMPLE', 'EXPERIMENT...']} from={B.powerful - 4} to={B.world - 8} y={230} size={104} variant="rise" accent={[1]} />
      <Title lines={['...CHANGED', 'THE WORLD.']} from={B.world - 4} to={B.handShot - 2} y={230} size={112} variant="impact" accent={[1]} />
    </AbsoluteFill>
  );
};
