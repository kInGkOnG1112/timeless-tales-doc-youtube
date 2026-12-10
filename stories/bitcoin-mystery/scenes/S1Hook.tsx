import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, flicker, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {DotWorldMap} from '../../../src/library/Digital';
import {BankFacade, CryptoGlyphs, NetworkGraph} from '../../../src/library/Finance';
import {P_LOOK, Person} from '../../../src/library/Person';
import {Bg, P, Title} from '../art/look';
import {Glitch, Workstation} from '../art/rooms';

const S = SCENES.hook;
type Pt = [number, number];
const ARCS: [Pt, Pt][] = [
  [[-74, 40.7], [-0.1, 51.5]],
  [[-0.1, 51.5], [139.7, 35.7]],
  [[103.8, 1.3], [151.2, -33.9]],
  [[-46.6, -23.5], [3.4, 6.5]],
  [[2.3, 48.9], [55.3, 25.3]],
  [[-122.4, 37.8], [-74, 40.7]],
  [[77.2, 28.6], [114.1, 22.4]],
];

export const S1Hook: React.FC = () => {
  const B = rel(BEATS.hook, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: out of black — a silhouette before three screens */}
      <Shot from={0} to={B.netShot} fadeIn={0}>
        {(t, dur) => {
          const on = tween(t, [4, 34], [0, 1], easeOut);
          return (
            <AbsoluteFill style={{opacity: tween(t, [0, 18], [0, 1])}}>
              <Bg glow={on} cx="72%" cy="48%" />
              <Camera zoom={tween(t, [0, dur], [1.3, 1.12])} x={tween(t, [0, dur], [760, 700])} y={980}>
                <Svg>
                  <Workstation t={t} id="h-ws" glow={on} />
                </Svg>
              </Camera>
              <Dust count={40} seed="h1" color={P.amber} opacity={0.5 * on} speed={0.3} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['ONE PERSON CHANGED', 'THE FINANCIAL WORLD.']} from={B.created} to={B.worldShot - 4} y={230} size={84} variant="rise" accent={[1]} />

      {/* B: gold glyphs race through a dark network; an old bank fades into the background */}
      <Shot from={B.netShot} to={B.worldShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.8} tone="blue" cy="60%" />
            <Camera zoom={tween(t, [0, dur], [1.15, 1.0], easeOut)} y={980}>
              <Svg>
                <NetworkGraph x={60} y={540} w={960} h={900} t={t} seed="h-net" build={tween(t, [0, dur * 0.7], [0.2, 1])} packets={26} />
                <CryptoGlyphs t={t} seed="h-gl" count={36} y={480} h={1000} speed={2} opacity={0.8} />
              </Svg>
            </Camera>
            <Svg>
              <BankFacade x={540} y={1330} s={tween(t, [0, dur], [1.15, 0.9])} opacity={tween(t, [0, B.world - B.netShot + 16], [0.95, 0])} />
            </Svg>
          </AbsoluteFill>
        )}
      </Shot>

      {/* C: famous worldwide — lights spread across the map */}
      <Shot from={B.worldShot} to={B.nobodyShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.7} cy="50%" />
            <Camera zoom={tween(t, [0, dur], [1.25, 1.05])} y={960}>
              <Svg>
                <DotWorldMap x={-60} y={720} w={1200} t={t} arcs={ARCS} grow={tween(t, [0, dur], [0.1, 1])} color="#5a4a2a" accent={P.goldHot} />
              </Svg>
            </Camera>
            <Dust count={40} seed="h3" color={P.goldHot} opacity={0.5} speed={0.4} />
          </AbsoluteFill>
        )}
      </Shot>

      {/* D: nobody knows who they are — close on the anonymous profile */}
      <Shot from={B.nobodyShot} to={B.goneShot}>
        {(t, dur) => {
          const k = tween(t, [B.who - B.nobodyShot - 2, B.who - B.nobodyShot + 4, B.who - B.nobodyShot + 10], [0, 0.6, 0]);
          return (
            <Glitch k={k} t={t}>
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 85% 45%, rgba(255,150,40,${0.28 * flicker(t, 3, 0.4)}), #060403 55%, #000 80%)`}} />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.08])} y={960}>
                <Svg>
                  <Person x={330} y={1980} s={2.1} pose={P_LOOK} outfit="modern" id="h-close" rim={P.amber} rimWidth={6} />
                </Svg>
              </Camera>
              <Dust count={30} seed="h4" color={P.amber} opacity={0.5} speed={0.2} />
            </Glitch>
          );
        }}
      </Shot>

      {/* E: back at the desk — then the figure is gone and the screens die */}
      <Shot from={B.goneShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const d = B.disappeared - B.goneShot;
          const g = tween(t, [d - 4, d + 4, d + 22], [0, 0.9, 0]);
          const gone = tween(t, [d, d + 16], [1, 0]);
          const screens = tween(t, [d + 18, d + 26], [1, 0]);
          return (
            <AbsoluteFill style={{opacity: tween(t, [dur - 6, dur + 6], [1, 0])}}>
              <Glitch k={g} t={t}>
                <Bg glow={screens} cx="72%" cy="48%" />
                <Camera zoom={tween(t, [0, dur], [1.05, 1.18])} x={720} y={980}>
                  <Svg>
                    <Workstation t={t} id="h-ws2" glow={screens} personOpacity={gone} />
                  </Svg>
                </Camera>
              </Glitch>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['THEN DISAPPEARED.']} from={B.disappeared - 2} to={S.dur + 4} y={300} size={110} variant="impact" accent={[0]} tracking={0.05} />
    </AbsoluteFill>
  );
};
