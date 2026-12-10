import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, clamp, Dust, flicker, Layer, LightBeam, tween} from '../../../src/engine/fx';
import {Headline} from '../../../src/engine/Headline';
import {BENCH_Y, LabBench, LabShelves, LabWall, PendantLamp} from '../art/Lab';
import {HOLD_DISH, LEAN_BENCH, MICROSCOPE, mixPose, Scientist, STAND, walkPose} from '../../../src/library/Scientist';
import {PetriDish} from '../art/PetriDish';
import {Microscope} from '../../../src/library/Microscope';
import {BacteriaField} from '../art/BacteriaField';
import {Shot} from './shared';

/** He approaches, lifts the dish to the light, looks closer, then the microscope — and we zoom in. */
export const S4Twist: React.FC = () => {
  const fr = useCurrentFrame();
  const S = SCENES.twist;
  const B = {
    hl1: BEATS.twist.hl1 - S.from,
    pickup: BEATS.twist.pickup - S.from,
    closer: BEATS.twist.closer - S.from,
    micro: BEATS.twist.microscope - S.from,
    hl2: BEATS.twist.hl2 - S.from,
    iris: BEATS.twist.iris - S.from,
  };
  const lamp = flicker(fr, 21, 0.8);
  const SCI_X = 330;
  const FEET = 1712;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* Shot A+B — approach, pick up, raise to the light, look closer */}
      <Shot from={0} to={B.micro} fadeIn={0}>
        {(t) => {
          const walkEnd = Math.max(20, B.pickup - 22);
          const x = tween(t, [0, walkEnd], [-160, SCI_X]);
          const walkAmt = interpolate(t, [0, 6, walkEnd - 10, walkEnd], [1, 1, 1, 0], clamp);
          const lean = interpolate(t, [walkEnd - 4, walkEnd + 12], [0, 1], clamp);
          const lift = interpolate(t, [B.pickup, B.pickup + 22], [0, 1], clamp);
          let pose = mixPose(STAND, walkPose(t * 0.21, 1), walkAmt);
          pose = mixPose(pose, LEAN_BENCH, lean * (1 - lift));
          pose = mixPose(pose, HOLD_DISH, lift);
          const held = lift > 0.35;
          const dishProp = (
            <g transform="translate(40 -6)">
              <PetriDish r={62} tilt={0.55} growth={0.95} halo={0.55} glow={0.9} frame={t} id="s4held" seed="hookdish" />
            </g>
          );
          const zoom = tween(t, [0, B.pickup, B.closer, B.micro], [1.25, 1.4, 2.0, 2.6]);
          const fx = tween(t, [0, B.pickup, B.closer], [420, 470, 520]);
          const fy = tween(t, [0, B.pickup, B.closer], [1180, 1080, 960]);
          return (
            <Camera zoom={zoom} x={fx} y={fy}>
              <Layer depth={0} blur={2 + (zoom - 1.25) * 6}>
                <LabWall lamp={0.75 * lamp} win={0.6} />
                <LabShelves lamp={0.7} />
              </Layer>
              <Layer depth={0} blur={(zoom - 1.25) * 3}>
                <LabBench lamp={0.85 * lamp} frame={t} stack microscope />
                <PendantLamp x={640} y={560} on={lamp} />
              </Layer>
              <LightBeam x={640} y={630} angle={0} spread={46} length={700} opacity={0.3 * lamp} blur={30} />
              <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
                {!held && (
                  <g transform={`translate(560 ${BENCH_Y - 60})`}>
                    <PetriDish r={70} tilt={0.36} growth={0.95} halo={0.5} glow={0.4} frame={t} id="s4bench" seed="hookdish" />
                  </g>
                )}
                <ellipse cx={x + 10} cy={FEET} rx={170} ry={26} fill="#000" opacity={0.6} />
                <Scientist x={x} y={FEET} s={0.98} pose={pose} id="s4sci" rimWidth={8} prop={held ? dishProp : undefined} />
              </svg>
              {/* the lamp glowing through the raised dish */}
              <AbsoluteFill style={{background: `radial-gradient(circle 260px at 640px 640px, rgba(255,214,150,${0.35 * lift}), rgba(0,0,0,0) 70%)`, mixBlendMode: 'screen'}} />
              <Dust count={50} seed="s4a" opacity={0.6} />
            </Camera>
          );
        }}
      </Shot>

      {/* Shot C — at the microscope */}
      <Shot from={B.micro} to={B.iris + 14}>
        {(t, dur) => {
          const knob = tween(t, [10, dur], [0, 0.6]);
          return (
            <AbsoluteFill style={{background: '#050403'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.35])} x={tween(t, [0, dur], [540, 600])} y={tween(t, [0, dur], [1100, 930])}>
                <AbsoluteFill style={{background: 'radial-gradient(ellipse 700px 900px at 620px 900px, #3a2616 0%, #120b06 60%, #040302 100%)'}} />
                <Layer depth={0} blur={9}>
                  <LabShelves lamp={0.6} />
                </Layer>
                <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
                  <rect x={-300} y={1500} width={1700} height={40} fill="#5e3a1d" />
                  <rect x={-300} y={1540} width={1700} height={500} fill="#140b05" />
                  <Microscope x={700} y={1500} s={1.75} lit={1} knob={knob} id="s4ms" />
                  <Scientist x={300} y={2120} s={1.5} pose={MICROSCOPE} id="s4sciM" rimWidth={10} />
                </svg>
                <LightBeam x={760} y={-80} angle={8} spread={16} length={2100} opacity={0.38 * lamp} blur={26} />
              </Camera>
              <Dust count={50} seed="s4c" opacity={0.6} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* Shot D — iris into the eyepiece view */}
      <Shot from={B.iris} to={S.dur} fadeIn={0} fadeOut={0} blur={false}>
        {(t, dur) => {
          const iris = interpolate(t, [0, 16], [0, 1], clamp);
          const radius = 60 + iris * 560;
          return (
            <AbsoluteFill style={{clipPath: `circle(${radius}px at 540px 900px)`}}>
              <Camera zoom={tween(t, [0, dur], [1.35, 1.15])} x={360} y={1150}>
                <BacteriaField frame={t + 300} growth={1} zone={tween(t, [0, dur], [520, 760])} id="s4bf" hud={1} labels={false} tint="amber" />
              </Camera>
              <AbsoluteFill style={{background: 'radial-gradient(circle 560px at 540px 900px, rgba(0,0,0,0) 72%, rgba(0,0,0,0.9) 100%)'}} />
              <AbsoluteFill style={{boxShadow: 'inset 0 0 0 4000px rgba(0,0,0,0)'}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      {fr >= B.iris && (
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <circle cx={540} cy={900} r={60 + interpolate(fr - B.iris, [0, 16], [0, 1], clamp) * 560} fill="none" stroke="#c9a15a" strokeWidth={6} opacity={0.6} />
        </svg>
      )}

      <Headline lines={['WHAT LOOKED LIKE', 'A MISTAKE...']} from={B.hl1} to={B.micro - 6} y={230} size={112} accent={[1]} />
      <Headline lines={['...WAS SOMETHING', 'EXTRAORDINARY.']} from={B.hl2} to={S.dur} y={200} size={104} accent={[1]} />
    </AbsoluteFill>
  );
};
