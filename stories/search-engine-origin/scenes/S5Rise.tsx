import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {DotWorldMap, ServerCorridor} from '../../../src/library/Digital';
import {P_TYPE} from '../../../src/library/Person';
import {SearchBox, ServerRack, ServiceTile, type ServiceKind} from '../../../src/library/Web';
import {Bg, P, Provenance, Tag, Title} from '../art/look';
import {StartupGarage, StudentsLab} from '../art/rooms';

const S = SCENES.rise;
const Q = P.quad;
type Pt = [number, number];
const ARCS: [Pt, Pt][] = [
  [[-122.2, 37.4], [-74, 40.7]],
  [[-74, 40.7], [-0.1, 51.5]],
  [[-0.1, 51.5], [77.2, 28.6]],
  [[2.3, 48.9], [139.7, 35.7]],
  [[-122.2, 37.4], [-46.6, -23.5]],
  [[77.2, 28.6], [151.2, -33.9]],
  [[13.4, 52.5], [36.8, -1.3]],
  [[103.8, 1.3], [139.7, 35.7]],
  [[-99.1, 19.4], [-58.4, -34.6]],
];

export const S5Rise: React.FC = () => {
  const B = rel(BEATS.rise, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: the research project: the lab, and the first improvised hardware beside it */}
      <Shot from={0} to={B.companyShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.25, 1.0], easeOut)} x={tween(t, [0, dur], [540, 600])} y={1020}>
              <Svg>
                <StudentsLab t={t} id="r-lab" poses={[P_TYPE, P_TYPE]} board={1} />
                <g opacity={tween(t, [10, 30], [0, 1])}>
                  <ServerRack x={1150} y={1560} s={0.9} t={t} seed="r-first" units={9} homemade />
                </g>
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['FROM A', 'RESEARCH PROJECT...']} from={B.started - 2} to={B.companyShot + 4} y={230} size={96} variant="rise" accent={[1]} />

      {/* B: …became a company: a small rented space, the door rolls up to daylight */}
      <Shot from={B.companyShot} to={B.serversShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.05, 1.15])} y={1060}>
              <Svg>
                <StartupGarage t={t} id="r-gar" door={tween(t, [0, dur], [0.05, 0.75], easeOut)} racks={0.4} />
              </Svg>
            </Camera>
            <Dust count={50} seed="r2" color="#ffe2b0" opacity={0.5} speed={0.3} />
            <Provenance kind="recreation" detail="AN EARLY OFFICE" />
          </AbsoluteFill>
        )}
      </Shot>
      <Tag text="A COMPANY" from={B.company - 4} to={B.serversShot + 4} y={320} />

      {/* C: from a small operation… hardware multiplies, then a corridor of servers */}
      <Shot from={B.serversShot} to={B.servicesShot}>
        {(t, dur) => {
          const half = dur * 0.45;
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{opacity: tween(t, [half, half + 10], [1, 0])}}>
                <Bg glow={0.5} tone="amber" />
                <Camera zoom={tween(t, [0, half + 10], [1.3, 0.85])} y={1100}>
                  <Svg>
                    {Array.from({length: 15}, (_, i) => {
                      const col = i % 5;
                      const row = Math.floor(i / 5);
                      const v = tween(t, [i * 2, i * 2 + 6], [0, 1]);
                      return v > 0 ? (
                        <g key={i} opacity={v}>
                          <ServerRack x={60 + col * 240} y={900 + row * 380} s={0.62} t={t} seed={`r-m${i}`} units={8} homemade={row === 0} />
                        </g>
                      ) : null;
                    })}
                  </Svg>
                </Camera>
              </AbsoluteFill>
              <AbsoluteFill style={{opacity: tween(t, [half, half + 10], [0, 1])}}>
                <Svg>
                  <ServerCorridor t={t} travel={tween(t, [half, dur], [0, 120])} light={1} seed="r-corr" />
                </Svg>
              </AbsoluteFill>
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* D: a service that helps people find answers, discover businesses: the box gets faster, tiles appear */}
      <Shot from={B.servicesShot} to={B.worldShot}>
        {(t, dur) => {
          const pop = (at: number) => tween(t, [at, at + 10], [0, 1], easeOut);
          const a = B.answers - B.servicesShot;
          const bz = B.businesses - B.servicesShot;
          const tiles: [ServiceKind, number, number, string, number][] = [
            ['answer', 270, 1080, Q[0], a - 4],
            ['store', 810, 1080, Q[1], bz - 4],
            ['image', 180, 760, Q[2], bz + 6],
            ['video', 900, 760, Q[3], bz + 12],
          ];
          return (
            <AbsoluteFill>
              <Bg glow={0.9} cy="50%" />
              <Camera zoom={tween(t, [0, dur], [1.1, 1.0], easeOut)} y={980}>
                <Svg>
                  <SearchBox x={140} y={920} w={800} t={t} query={t < a ? 'how do tides work' : 'bakery open now'} p={t < a ? tween(t, [0, a - 6], [0, 1]) : tween(t, [a + 2, bz - 4], [0, 1])} glow={1.2} />
                  {tiles.map(([k, x, y, c, at]) => (
                    <ServiceTile key={k} x={x} y={y} s={0.95 * pop(at)} kind={k} color={c} opacity={pop(at)} />
                  ))}
                </Svg>
              </Camera>
              <Provenance kind="recreation" detail="GENERIC INTERFACE" />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* E: explore the world, access information in seconds: the network spans the globe */}
      <Shot from={B.worldShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const kinds: ServiceKind[] = ['map', 'mail', 'docs', 'translate', 'image', 'answer'];
          return (
            <AbsoluteFill>
              <Bg glow={0.8} cy="58%" />
              <Camera zoom={tween(t, [0, dur], [1.35, 0.95], easeOut)} y={1000}>
                <Svg>
                  <DotWorldMap x={-110} y={820} w={1300} t={t} arcs={ARCS} grow={tween(t, [0, dur * 0.8], [0.05, 1])} color="#24314d" accent={P.blueHot} />
                  {kinds.map((k, i) => {
                    const ang = (i / kinds.length) * Math.PI * 2 + t * 0.012;
                    const v = tween(t, [8 + i * 6, 18 + i * 6], [0, 1], easeOut);
                    return <ServiceTile key={k} x={540 + Math.cos(ang) * 420} y={1060 + Math.sin(ang) * 230} s={0.6 * v} kind={k} color={Q[i % 4]} opacity={v} />;
                  })}
                </Svg>
              </Camera>
              <Dust count={60} seed="r5" color={P.blueHot} opacity={0.4} speed={0.6} />
              <AbsoluteFill style={{opacity: tween(t, [dur - 10, dur + 2], [0, 1]), background: '#000'}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['...TO A GLOBAL', 'TECHNOLOGY GIANT.']} from={B.explore - 2} to={S.dur - 6} y={250} size={96} variant="impact" accent={[1]} cool />
    </AbsoluteFill>
  );
};
