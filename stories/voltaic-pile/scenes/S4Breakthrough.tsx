import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {LEAN_DESK, mixPose, STARTLED} from '../../../src/library/Figure';
import {FlowStream, wavePath} from '../../../src/library/Energy';
import {TABLE_Y} from '../art/lab';
import {P, Provenance, Title} from '../art/look';
import {COVER, LabWide} from './shared';

const S = SCENES.breakthrough;

/** Soft lanes of light that drift across the frame (no wires, no sparks). */
const LANES = [
  wavePath([-120, 1300], [1200, 520], 120, 0, 1.2),
  wavePath([-120, 1120], [1200, 700], 90, 1.4, 1.6),
  wavePath([-120, 1480], [1200, 860], 140, 2.6, 1.1),
];

/** Rings of light circling the covered object (for the final push-in). */
const ring = (rx: number, ry: number, cy: number, ph: number): [number, number][] =>
  Array.from({length: 61}, (_, i) => {
    const a = (i / 60) * Math.PI * 2 + ph;
    return [COVER.x + Math.cos(a) * rx, cy + Math.sin(a) * ry];
  });

export const S4Breakthrough: React.FC = () => {
  const B = rel(BEATS.breakthrough, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: not a single flash: one soft pulse of gold in the dark, and it is gone */}
      <Shot from={0} to={B.streamShot} fadeIn={6}>
        {(t, dur) => {
          const p = tween(t, [B.flash - 4, B.flash + 4, B.flash + 40], [0, 1, 0], easeOut);
          const q = tween(t, [B.spark - 2, B.spark + 4, B.spark + 30], [0, 0.45, 0], easeOut);
          return (
            <AbsoluteFill style={{background: '#050403'}}>
              <Camera zoom={1.7} x={COVER.x} y={TABLE_Y - 170}>
                <Svg>
                  <LabWide id="b-a" t={t} light={0.25 + 0.6 * p} moon={0.3} glow={Math.max(p, q)} />
                </Svg>
              </Camera>
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 62%, rgba(255,224,160,${0.35 * Math.max(p, q)}), rgba(0,0,0,0) 45%)`, mixBlendMode: 'screen'}} />
              <AbsoluteFill style={{background: '#000', opacity: tween(t, [0, dur], [0.25, 0.4])}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['NOT JUST', 'A MOMENT.']} from={B.flash - 4} to={B.streamShot - 2} y={230} size={112} variant="rise" accent={[1]} />

      {/* B: something continuous: a stream of light that keeps on going */}
      <Shot from={B.streamShot} to={B.realizeShot}>
        {(t, dur) => {
          const k = tween(t, [0, B.continuous - B.streamShot + 24], [0, 1], easeOut);
          return (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #141a26, #050608 70%)'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.1])}>
                <Svg>
                  <FlowStream paths={LANES} t={t + 400} k={k} seed="b-s" count={34} speed={0.012} size={7} />
                </Svg>
              </Camera>
              <Dust count={50} seed="b2" color={P.goldHot} opacity={0.35} speed={0.4} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['SOMETHING THAT COULD', 'KEEP GOING.']} from={B.continuous - 4} to={B.realizeShot - 2} y={220} size={88} variant="serif" accent={[1]} />

      {/* C: for the first time: the scientist steps back as the light under the cloth holds steady */}
      <Shot from={B.realizeShot} to={B.pushShot}>
        {(t, dur) => {
          const up = tween(t, [0, dur], [0.3, 1], easeOut);
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.15, 1.25])} x={600} y={1120}>
                <Svg>
                  <LabWide id="b-c" t={t} light={0.4 + 0.6 * up} moon={0.4} glow={0.4 + 0.6 * up} figure={1} figureX={790} pose={mixPose(LEAN_DESK, STARTLED, tween(t, [6, 30], [0, 1], easeOut))} />
                </Svg>
              </Camera>
              <LightBeam x={COVER.x} y={TABLE_Y + 40} angle={180} length={1200} spread={40} color={P.goldHot} opacity={0.2 * up} />
              <Dust count={50} seed="b3" color={P.goldHot} opacity={0.5 * up} speed={0.3} />
              <Provenance kind="recreation" detail="LABORATORY" />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* D: push in on the covered object; light circles it, steady; then darkness */}
      <Shot from={B.pushShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const k = tween(t, [0, 30], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.5, 2.3])} x={COVER.x} y={TABLE_Y - 170}>
                <Svg>
                  <LabWide id="b-d" t={t} light={1} moon={0.3} glow={1} lift={tween(t, [0, dur], [0, 0.4])} />
                  <FlowStream paths={[ring(300, 70, TABLE_Y - 120, 0), ring(260, 60, TABLE_Y - 240, 2)]} t={t} k={k} seed="b-r" count={22} speed={0.01} size={5} opacity={0.85} />
                </Svg>
              </Camera>
              <Dust count={40} seed="b4" color={P.goldHot} opacity={0.5} speed={0.3} />
              <AbsoluteFill style={{background: '#000', opacity: tween(t, [B.foreverEnd - B.pushShot + 4, dur - 6], [0, 1])}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
