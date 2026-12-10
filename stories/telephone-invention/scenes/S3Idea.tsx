import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, flicker, Layer, LightBeam, tween, easeOut} from '../../../src/engine/fx';
import {GlowWire, SoundRings, toPath} from '../../../src/engine/signal';
import {Headline} from '../../../src/engine/Headline';
import {Figure, LEAN_DESK, SOLDER, SPEAK, mixPose} from '../../../src/library/Figure';
import {BatteryJar, Bench, Coil, DeskLamp, Device, TuningFork, WorkshopWall} from '../../../src/library/Workshop';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {C} from '../../../src/engine/theme';

const S = SCENES.idea;

export const S3Idea: React.FC = () => {
  const B = rel(BEATS.idea, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: an anonymous inventor in a dim workshop */}
      <Shot from={0} to={B.what} fadeIn={0}>
        {(t, dur) => {
          const on = tween(t, [B.inventor - 14, B.inventor - 4], [0.15, 1]) * flicker(t, 3, 0.8);
          const spark = tween(t, [B.extraordinary - 2, B.extraordinary + 8, B.extraordinary + 40], [0, 1, 0.4]);
          const pan = tween(t, [0, dur], [-30, 30]);
          return (
            <Camera zoom={tween(t, [0, dur], [1.0, 1.16])} x={560} y={1060}>
              <Layer depth={0.2} panX={pan}>
                <Svg>
                  <WorkshopWall light={on * 0.8} />
                </Svg>
              </Layer>
              <LightBeam x={420} y={860} angle={-8} length={900} spread={60} opacity={0.45 * on} />
              <Layer depth={0.6} panX={pan}>
                <Svg>
                  <Bench y={1300} light={0.3 + on * 0.7} />
                  <BatteryJar x={170} y={1310} s={0.9} />
                  <Coil x={330} y={1300} s={0.6} glow={spark} id="ic" />
                  <TuningFork x={940} y={1300} s={0.7} vib={spark} frame={t} />
                  <DeskLamp x={260} y={1300} s={1} on={on} />
                  <Figure who="inventor" x={720} y={1640} s={0.95} pose={mixPose(LEAN_DESK, SOLDER, tween(t, [B.extraordinary - 20, B.extraordinary], [0, 1]))} id="inv3" rim={C.tungsten} />
                </Svg>
              </Layer>
              <Layer depth={0.9} panX={pan}>
                <Svg>
                  <circle cx={560} cy={1260} r={60 + spark * 80} fill={C.goldHot} opacity={spark * 0.5} style={{filter: 'blur(30px)'}} />
                </Svg>
              </Layer>
              <Dust count={70} seed="s3d" color={C.amberHot} opacity={0.4 + spark * 0.6} speed={0.5} area={{x: 100, y: 700, w: 900, h: 800}} />
            </Camera>
          );
        }}
      </Shot>

      {/* B: the concept — a voice becomes a vibration, becomes a current in a wire */}
      <Shot from={B.what} to={S.dur + 8}>
        {(t, dur) => {
          const voiceAt = B.voice - B.what;
          const travelAt = B.travel - B.what;
          const membrane = tween(t, [voiceAt + 6, voiceAt + 20], [0, 1]);
          const current = tween(t, [travelAt - 6, dur], [0, 1], easeOut);
          const wire: [number, number][] = Array.from({length: 40}, (_, i) => [640 + i * 20, 1080 + Math.sin(i * 0.9 + t * 0.6) * 26 * current * Math.sin((i / 39) * Math.PI)]);
          const push = tween(t, [travelAt - 10, dur], [1, 1.35]);
          return (
            <Camera zoom={push} x={tween(t, [travelAt - 10, dur], [540, 700])} y={1040}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 45% 55%, #2a1e14, #050404 70%)'}} />
              <Svg>
                <Bench y={1240} light={0.6} />
                {/* speaking silhouette (cropped at left edge, face never visible) */}
                <Figure who="inventor" x={60} y={1890} s={1.25} pose={SPEAK} id="inv3b" rim={C.tungsten} rimWidth={9} />
                <SoundRings x={250} y={880} t={t - voiceAt + 12} count={6} period={10} max={240} dir={20} arc={80} />
                <Device x={560} y={1240} s={0.95} vib={membrane} frame={t} glow={membrane * 0.6} id="dev3" />
                <path d={toPath(wire)} stroke={C.copper} strokeWidth={6} fill="none" />
                <GlowWire pts={wire} glow={current} reveal={current} id="w3" color={C.signal} width={4} />
              </Svg>
              <Dust count={30} seed="s3e" color={C.signal} opacity={0.6} speed={0.6} area={{x: 400, y: 800, w: 600, h: 500}} />
            </Camera>
          );
        }}
      </Shot>

      <Headline lines={['WHAT IF', 'THE HUMAN VOICE...']} from={B.what + 6} to={B.travel - 8} y={180} size={96} accent={[1]} />
      <Headline lines={['...COULD TRAVEL', 'THROUGH A WIRE?']} from={B.travel - 4} to={S.dur - 4} y={180} size={96} accent={[1]} variant="rise" />
    </AbsoluteFill>
  );
};
