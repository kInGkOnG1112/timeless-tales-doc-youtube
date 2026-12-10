import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BenchHeroDish} from './shared';
import {BEATS, SCENES} from '../beats';
import {Camera, clamp, Dust, Flash, flicker, Layer, LightBeam, tween} from '../../../src/engine/fx';
import {Headline} from '../../../src/engine/Headline';
import {BENCH_Y, LabBench, LabShelves, LabWall} from '../art/Lab';

/** Darkness → a narrow beam reveals the bench → rapid push into a mysterious dish. */
export const S1Hook: React.FC = () => {
  const fr = useCurrentFrame();
  const S = SCENES.hook;
  const B = {
    beamOn: BEATS.hook.beamOn - S.from,
    push: BEATS.hook.push - S.from,
    hl1: BEATS.hook.hl1 - S.from,
    hl2: BEATS.hook.hl2 - S.from,
    ruined: BEATS.hook.ruined - S.from,
  };
  const fl = flicker(fr, 3, 1.4);
  const beam = interpolate(fr, [B.beamOn, B.beamOn + 6, B.beamOn + 9, B.beamOn + 30], [0, 0.8, 0.3, 1], clamp) * fl;
  const dishX = 540;
  const dishY = BENCH_Y - 72;
  // camera: slow creep, rapid push, then a slow drift on the dish
  const zoom = fr < B.push ? tween(fr, [0, B.push], [1.05, 1.15]) : tween(fr, [B.push, B.push + 42, S.dur], [1.15, 3.1, 3.55]);
  const fy = tween(fr, [B.push, B.push + 42], [1020, dishY + 10]);
  const dof = tween(fr, [B.push, B.push + 42], [0, 1]);
  const ruined = interpolate(fr, [B.ruined, B.ruined + 30], [0, 1], clamp);
  const ambient = interpolate(fr, [B.beamOn + 10, B.push + 50], [0.12, 0.42], clamp);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <Camera zoom={zoom} x={dishX} y={fy} rotate={tween(fr, [0, S.dur], [-0.8, 0.6])}>
        <AbsoluteFill style={{opacity: ambient, filter: `saturate(${1 - ruined * 0.4})`}}>
          <Layer depth={0} blur={dof * 9}>
            <LabWall lamp={0.25} win={0.15} />
          </Layer>
          <Layer depth={0} blur={dof * 7}>
            <LabShelves lamp={0.3} />
          </Layer>
        </AbsoluteFill>
        <AbsoluteFill style={{opacity: Math.min(1, ambient * 2.2)}}>
          <LabBench lamp={beam * 0.9} frame={fr} stack={false} microscope />
        </AbsoluteFill>
        {/* pool of light on the dish */}
        <AbsoluteFill
          style={{
            background: `radial-gradient(ellipse 340px 170px at ${dishX}px ${dishY + 10}px, rgba(255,205,140,${0.5 * beam}), rgba(255,180,100,0) 70%)`,
            mixBlendMode: 'screen',
          }}
        />
        <BenchHeroDish x={dishX} y={dishY} r={112} growth={tween(fr, [0, S.dur], [0.62, 0.86])} halo={0.28} frame={fr} light={beam} id="hookdish" />
      </Camera>
      <LightBeam x={600} y={-60} angle={4} spread={12 + beam * 4} length={2300} opacity={0.42 * beam} blur={26} />
      <LightBeam x={600} y={-60} angle={4} spread={4} length={2300} opacity={0.3 * beam} blur={8} />
      <Dust count={80} seed="hook" opacity={0.9 * beam} area={{x: 330, y: 0, w: 520, h: 1500}} />
      {/* darkness that the beam carves away */}
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 520px 900px at 560px 980px, rgba(0,0,0,0) 30%, rgba(0,0,0,0.88) 100%)', opacity: 1 - dof * 0.4}} />
      <AbsoluteFill style={{background: '#000', opacity: interpolate(fr, [0, B.beamOn + 2], [1, 0], clamp)}} />
      <Flash at={B.hl1} peak={0.32} dur={12} />
      <Headline lines={['ONE TINY', 'ACCIDENT...']} from={B.hl1} to={B.hl2 - 14} y={300} size={150} accent={[1]} stagger={4} />
      <Headline lines={['CHANGED', 'MILLIONS', 'OF LIVES.']} from={B.hl2} to={B.ruined - 4} y={250} size={140} accent={[1]} stagger={5} />
    </AbsoluteFill>
  );
};
