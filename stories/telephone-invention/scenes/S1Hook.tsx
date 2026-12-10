import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, Flash, Layer, tween, easeOut} from '../../../src/engine/fx';
import {GlowWire, sag, Static} from '../../../src/engine/signal';
import {Headline} from '../../../src/engine/Headline';
import {LitHouse, NightSky, Pole, Ridge} from '../../../src/library/World';
import {Figure, LISTEN, SPEAK, STAND, mixPose} from '../../../src/library/Figure';
import {rel, RoomPanel, Shot, Svg} from '../../../src/engine/Shot';
import {C} from '../../../src/engine/theme';

const S = SCENES.hook;

/** Wire route across the night landscape: house A (near, bottom-left) to house B (far, top-right). */
const POLES: [number, number, number][] = [
  [300, 1440, 0.9],
  [470, 1270, 0.72],
  [610, 1130, 0.58],
  [720, 1020, 0.47],
  [800, 940, 0.39],
];
const routePts = (): [number, number][] => {
  const tops: [number, number][] = [[200, 1390] as [number, number], ...POLES.map(([x, y, s]) => [x + 70 * s, y - 400 * s] as [number, number]), [860, 905]];
  const out: [number, number][] = [];
  for (let i = 1; i < tops.length; i++) out.push(...sag(tops[i - 1], tops[i], 26 * (1 - i / tops.length) + 6, 10).slice(i === 1 ? 0 : 1));
  return out;
};
const ROUTE = routePts();

export const S1Hook: React.FC = () => {
  const fr = useCurrentFrame();
  const B = rel(BEATS.hook, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: two distant lights joined by a glowing wire */}
      <Shot from={0} to={B.travel} fadeIn={0} fadeOut={10}>
        {(t) => {
          const zoom = tween(t, [0, B.travel], [1.18, 1.0]);
          const panX = tween(t, [0, B.travel], [-40, 40]);
          const reveal = tween(t, [B.wire, B.hundreds + 30], [0, 1]);
          return (
            <Camera zoom={zoom} x={540 + panX} y={1060}>
              <Svg>
                <NightSky frame={t} id="h1" moon={[860, 360]} />
              </Svg>
              <Layer depth={0.2} panX={panX}>
                <Svg>
                  <Ridge y={980} amp={90} seed="r1" color="#0b1422" />
                  <LitHouse x={880} y={980} s={0.42} id="hB" glow={tween(t, [B.flash, B.flash + 20], [0, 1])} />
                </Svg>
              </Layer>
              <Layer depth={0.5} panX={panX}>
                <Svg>
                  <Ridge y={1180} amp={120} seed="r2" color="#070d16" />
                  {POLES.map(([x, y, s], i) => (
                    <Pole key={i} x={x} y={y} s={s} />
                  ))}
                  <GlowWire pts={ROUTE} reveal={reveal} glow={0.6 + 0.4 * Math.sin(t / 6)} id="hw" />
                </Svg>
              </Layer>
              <Layer depth={0.9} panX={panX}>
                <Svg>
                  <Ridge y={1500} amp={80} seed="r3" color="#03060a" x0={-600} />
                  <LitHouse x={190} y={1560} s={0.9} id="hA" glow={tween(t, [B.flash, B.flash + 14], [0, 1])} />
                </Svg>
              </Layer>
              <Dust count={40} seed="h1d" color={C.moon} opacity={0.35} speed={0.4} />
            </Camera>
          );
        }}
      </Shot>

      {/* B: camera travels along the mysterious line, poles streaming past */}
      <Shot from={B.travel} to={B.rooms}>
        {(t, dur) => {
          const speed = 28;
          const off = t * speed;
          const pulse = tween(t, [0, dur + 8], [0.05, 0.95]);
          const wirePts = (y: number): [number, number][] => {
            const pts: [number, number][] = [];
            const period = 700;
            const start = -((off % period) + period);
            for (let x = start; x < 1080 + period; x += period) pts.push(...sag([x, y], [x + period, y], 70, 14));
            return pts;
          };
          return (
            <Camera zoom={1.05} rotate={tween(t, [0, dur], [-3, 2])}>
              <Svg>
                <NightSky frame={t + 200} id="h2" moon={[300, 420]} />
                <g transform={`translate(${-off * 0.1} 0)`}>
                  <Ridge y={1300} amp={140} seed="r4" color="#0a1320" x0={-200} x1={2400} />
                </g>
                <g transform={`translate(${-off * 0.35} 0)`}>
                  <Ridge y={1520} amp={110} seed="r5" color="#050a12" x0={-200} x1={4000} />
                </g>
                {Array.from({length: 4}).map((_, i) => {
                  const x = ((i * 700 - off) % 2800) + (i * 700 - off < 0 ? 2800 : 0) - 200;
                  return <Pole key={i} x={x} y={2100} s={3.4} />;
                })}
                <GlowWire pts={wirePts(760)} glow={1} id="hw2" width={5} />
                <GlowWire pts={[[-100, 760], [1180, 760]]} glow={0} reveal={0} pulse={pulse} id="hw2p" pulseSize={1.4} />
              </Svg>
              <Dust count={60} seed="h2d" color={C.signal} opacity={0.5} speed={-3} />
            </Camera>
          );
        }}
      </Shot>

      {/* C: two anonymous people in two separate rooms, joined by one line */}
      <Shot from={B.rooms} to={S.dur + 8}>
        {(t, dur) => {
          const c = B.connect - B.rooms;
          const reveal = tween(t, [c, c + 30], [0, 1], easeOut);
          const push = tween(t, [0, dur], [1.0, 1.08]);
          const pts: [number, number][] = [
            [470, 640],
            [620, 700],
            [520, 900],
            [610, 1010],
          ];
          return (
            <Camera zoom={push} y={900}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #0d1522, #000 75%)'}} />
              <Svg>
                <RoomPanel x={330} y={560} w={480} h={460} id="roomA" tone="warm" light={tween(t, [0, 20], [0.3, 1])}>
                  <Figure who="inventor" x={-40} y={200} s={0.42} pose={mixPose(STAND, SPEAK, tween(t, [c, c + 20], [0, 1]))} id="fA" rim={C.tungsten} />
                </RoomPanel>
                <RoomPanel x={750} y={1060} w={480} h={460} id="roomB" tone="cool" light={tween(t, [8, 30], [0.3, 1])}>
                  <Figure who="listener" x={40} y={200} s={0.42} pose={mixPose(STAND, LISTEN, tween(t, [c + 20, c + 44], [0, 1]))} id="fB" rim={C.electric} flip />
                </RoomPanel>
                <GlowWire pts={pts} reveal={reveal} pulse={t > c + 20 ? ((t - c - 20) % 40) / 40 : null} id="hw3" width={4} />
              </Svg>
            </Camera>
          );
        }}
      </Shot>

      <Static opacity={tween(fr, [0, 6, 14, 30], [0.9, 0.9, 0.35, 0])} />
      <Flash at={B.flash} dur={16} color="#cfe0f0" peak={0.55} />
      <Headline lines={['HUNDREDS OF MILES', 'APART...']} from={B.hundreds - 2} to={B.travel - 4} y={250} size={96} accent={[0]} />
      <Headline lines={['ONE VOICE', 'CONNECTS THEM.']} from={B.connect} to={S.dur - 6} y={150} size={96} accent={[0]} variant="rise" />
    </AbsoluteFill>
  );
};
