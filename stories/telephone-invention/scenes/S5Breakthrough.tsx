import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Curtain, Dust, Flash, Layer, tween, ease, easeOut} from '../../../src/engine/fx';
import {GlowWire, sag, SoundRings, toPath} from '../../../src/engine/signal';
import {Headline} from '../../../src/engine/Headline';
import {Figure, LISTEN, SPEAK, STARTLED, STAND, mixPose} from '../../../src/library/Figure';
import {Bench, Device} from '../../../src/library/Workshop';
import {NightSky, Pole, Ridge} from '../../../src/library/World';
import {rel, RoomPanel, Shot, Svg} from '../../../src/engine/Shot';
import {C} from '../../../src/engine/theme';

const S = SCENES.breakthrough;

export const S5Breakthrough: React.FC = () => {
  const B = rel(BEATS.breakthrough, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: hush. Macro of a taut wire and membrane, barely trembling */}
      <Shot from={0} to={B.message} fadeIn={10}>
        {(t, dur) => {
          const h = B.history;
          const tremble = tween(t, [0, h, h + 10, dur], [0.15, 0.3, 1, 0.6]);
          const n = 60;
          const wire: [number, number][] = Array.from({length: n + 1}, (_, i) => {
            const u = i / n;
            return [-100 + u * 1280, 980 + Math.sin(u * Math.PI) * Math.sin(t * 1.9) * 22 * tremble + Math.sin(u * Math.PI * 3 + t) * 4 * tremble];
          });
          return (
            <Camera zoom={tween(t, [0, dur], [1.25, 1.4], ease)} x={tween(t, [0, dur], [460, 600])} y={980}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 52%, #3a2614, #050403 70%)'}} />
              <Layer depth={0} blur={16}>
                <Svg>
                  <Device x={160} y={1380} s={1.6} vib={tremble} frame={t} glow={tremble * 0.4} id="d5bg" />
                </Svg>
              </Layer>
              <Svg>
                <path d={toPath(wire)} stroke={C.copper} strokeWidth={12} fill="none" />
                <GlowWire pts={wire} glow={tremble} id="w5a" width={4} />
              </Svg>
              <Layer depth={0} blur={22}>
                <Svg>
                  <circle cx={880} cy={700} r={60} fill={C.goldHot} opacity={0.35} />
                  <circle cx={220} cy={1260} r={90} fill={C.copperHot} opacity={0.25} />
                </Svg>
              </Layer>
              <Dust count={30} seed="s5a" color={C.amberHot} opacity={0.35} speed={0.15} />
            </Camera>
          );
        }}
      </Shot>

      {/* B: a simple message leaves the device and races along the line */}
      <Shot from={B.message} to={B.listener}>
        {(t, dur) => {
          const pulse = tween(t, [10, dur + 4], [0, 1], ease);
          const camX = 540 + pulse * 1800;
          const posts: [number, number][] = Array.from({length: 7}, (_, i) => [700 + i * 420, 900]);
          const line: [number, number][] = [[430, 1020] as [number, number]];
          posts.forEach((p, i) => line.push(...sag(i === 0 ? [430, 1020] : posts[i - 1], p, i === 0 ? 20 : 50, 10).slice(1)));
          return (
            <Camera zoom={1.05} x={camX} y={960}>
              <AbsoluteFill style={{background: "linear-gradient(180deg, #03060c, #0a1220 60%, #050608)", width: 4000, left: -400}} />
              <Svg>
                <g transform={`translate(${camX * 0.85 - 540} 0)`}>
                  <NightSky frame={t} id="s5sky" moon={[900, 380]} />
                  <Ridge y={1150} amp={110} seed="s5r1" color="#0b1422" x0={-800} x1={2200} />
                </g>
                <g transform={`translate(${camX * 0.5 - 270} 0)`}>
                  <Ridge y={1330} amp={120} seed="s5r2" color="#060b13" x0={-800} x1={3200} />
                </g>
                <Bench y={1200} light={0.5} />
                <Figure who="inventor" x={160} y={1720} s={1} pose={SPEAK} id="inv5" rim={C.tungsten} />
                <SoundRings x={300} y={1010} t={t} count={4} period={9} max={150} />
                <Device x={480} y={1200} s={0.7} vib={tween(t, [4, 14], [0, 1])} frame={t} glow={0.5} id="d5b" />
                {posts.map(([x], i) => (
                  <Pole key={i} x={x + 70} y={1320} s={1} />
                ))}
                <GlowWire pts={line} glow={0.4} pulse={pulse} id="w5b" pulseSize={1.3} width={4} />
              </Svg>
              <Dust count={40} seed="s5b" color={C.signal} opacity={0.5} speed={-2} />
            </Camera>
          );
        }}
      </Shot>

      {/* C: somewhere else, another person hears it */}
      <Shot from={B.listener} to={S.dur + 4}>
        {(t, dur) => {
          const heard = B.heard - B.listener;
          const react = tween(t, [heard, heard + 6], [0, 1], easeOut);
          const pose = t < heard ? mixPose(STAND, LISTEN, tween(t, [0, heard - 4], [0, 1])) : mixPose(LISTEN, STARTLED, react);
          return (
            <Camera zoom={tween(t, [0, heard, dur], [1.02, 1.12, 1.2])} y={980} shake={t >= heard && t < heard + 10 ? 0.8 : 0}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #0b1422, #000 72%)'}} />
              <Svg>
                <RoomPanel x={540} y={980} w={900} h={1000} id="room5" tone="cool" light={tween(t, [0, 16], [0.4, 1])}>
                  <Bench y={250} light={0.5} />
                  <Device x={-220} y={250} s={0.7} vib={tween(t, [heard - 6, heard], [0, 1])} frame={t} glow={react * 0.7} id="d5c" />
                  <SoundRings x={-150} y={40} t={t - heard + 4} count={5} period={8} max={260} color={C.electric} />
                  <Figure who="listener" x={200} y={460} s={0.78} pose={pose} id="lis5" rim={C.electric} flip />
                  <GlowWire pts={[[-460, 230], [-260, 240]]} glow={0.3 + react * 0.7} id="w5c" color={C.electric} />
                </RoomPanel>
              </Svg>
            </Camera>
          );
        }}
      </Shot>
      <Flash at={B.heard} dur={12} color="#dff0ff" peak={0.5} />
      <Curtain a={B.blackout - 2} b={B.blackout + 8} out />
      <Headline lines={['A VOICE...']} from={B.message + 4} to={B.traveled - 6} y={220} size={120} accent={[0]} variant="serif" />
      <Headline lines={['...TRAVELED', 'THROUGH A WIRE.']} from={B.traveled - 2} to={B.listener - 4} y={200} size={100} accent={[1]} variant="rise" />
    </AbsoluteFill>
  );
};
