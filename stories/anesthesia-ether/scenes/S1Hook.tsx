import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Figure, STAND, mixPose} from '../../../src/library/Figure';
import {Candle, GripHand, InstrumentCase} from '../art/theater';
import {P, Provenance, Title} from '../art/look';
import {TheaterWide, WORK} from './shared';

const S = SCENES.hook;

/** Heartbeat pulse 0..1 at ~70 bpm (frame-based). */
const pulse = (t: number) => {
  const ph = (t % 26) / 26;
  return Math.exp(-ph * 14) + 0.6 * Math.exp(-Math.abs(ph - 0.2) * 30);
};

export const S1Hook: React.FC = () => {
  const B = rel(BEATS.hook, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: black → a hand grips the edge of a padded operating table, slow push in */}
      <Shot from={0} to={B.awakeShot} fadeIn={0}>
        {(t, dur) => {
          const rev = tween(t, [2, 22], [0, 1], easeOut);
          return (
            <AbsoluteFill style={{background: '#050403'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.24])} x={600} y={1020}>
                <Svg>
                  <rect x={-200} y={-200} width={1480} height={2400} fill="#0b0806" />
                  <GripHand x={430} y={1160} s={1.2} grip={tween(t, [8, dur], [0.25, 1])} t={t} id="h-hand" />
                </Svg>
              </Camera>
              <LightBeam x={760} y={-120} angle={14} length={1700} spread={20} color={P.candle} opacity={0.32 * rev} />
              <Dust count={34} seed="h1" color={P.candle} opacity={0.45 * rev} speed={0.25} />
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0), rgba(0,0,0,${0.55 + 0.2 * pulse(t)}) 70%)`}} />
              <AbsoluteFill style={{background: '#000', opacity: 1 - rev}} />
              <Provenance kind="recreation" opacity={tween(t, [14, 24], [0, 1])} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['SURGERY...']} from={B.surgery - 2} to={B.awakeShot - 2} y={300} size={128} variant="serif" accent={[]} tracking={0.12} />

      {/* B: the patient, head raised on the table: wide awake in a dim theatre */}
      <Shot from={B.awakeShot} to={B.trayShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.55, 1.38])} x={tween(t, [0, dur], [780, 760])} y={1100}>
              <Svg>
                <TheaterWide id="h-b" t={t} day={0.25} tone="blue" lift={tween(t, [0, 20], [0.2, 1], easeOut)} fill={0.4} />
              </Svg>
            </Camera>
            <LightBeam x={540} y={-100} angle={0} length={1800} spread={16} color={P.blueHot} opacity={0.22} />
            <AbsoluteFill style={{background: `radial-gradient(ellipse at 60% 55%, rgba(0,0,0,0), rgba(0,0,0,${0.5 + 0.25 * pulse(t + 8)}) 72%)`}} />
            <Provenance kind="recreation" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['WHILE', 'FULLY AWAKE?']} from={B.fully - 4} to={B.trayShot - 2} y={250} size={118} variant="impact" accent={[1]} cool />

      {/* C: no sleep, no relief: the instrument case opens by candlelight, steel glints */}
      <Shot from={B.trayShot} to={B.surgeonShot}>
        {(t, dur) => (
          <AbsoluteFill style={{background: '#070504'}}>
            <Camera zoom={tween(t, [0, dur], [1.12, 1.24])} x={540} y={1020} rotate={tween(t, [0, dur], [-2, 0])}>
              <Svg>
                <rect x={-200} y={600} width={1480} height={1400} fill="#1a110a" />
                <InstrumentCase x={540} y={1060} s={1.05} open={tween(t, [0, 18], [0, 1], easeOut)} glint={tween(t, [10, dur], [-0.2, 1.2])} id="h-case" />
                <Candle x={900} y={830} s={1.1} t={t} seed={2} />
              </Svg>
            </Camera>
            <Dust count={26} seed="h3" color={P.candle} opacity={0.4} speed={0.3} />
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 52%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.75) 75%)'}} />
          </AbsoluteFill>
        )}
      </Shot>

      {/* D: just you and the surgeon: a silhouette steps into the light, then darkness */}
      <Shot from={B.surgeonShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const step = tween(t, [0, dur * 0.7], [0, 1]);
          return (
            <AbsoluteFill style={{background: '#050403'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} y={980}>
                <Svg>
                  <rect x={-200} y={-200} width={1480} height={2400} fill="#0a0807" />
                  <rect x={340} y={380} width={400} height={980} fill="#3a2c1e" opacity={0.8} />
                  <rect x={360} y={400} width={360} height={960} fill={P.candle} opacity={0.55} style={{filter: 'blur(8px)'}} />
                  <path d="M 340 1360 L 740 1360 L 1080 1900 L 0 1900 Z" fill={P.candle} opacity={0.12} />
                  <Figure who="inventor" x={560} y={1360 + step * 120} s={0.9 + step * 0.35} pose={mixPose(STAND, WORK, step * 0.4)} id="h-surgeon" rim={P.goldHot} rimWidth={9} />
                </Svg>
              </Camera>
              {/* the patient's head, foreground, out of focus */}
              <AbsoluteFill style={{filter: 'blur(10px)'}}>
                <Svg>
                  <ellipse cx={140} cy={1660} rx={250} ry={280} fill="#060504" />
                  <path d="M -100 1460 Q 140 1340 360 1520" stroke={P.candle} strokeWidth={10} fill="none" opacity={0.4} />
                </Svg>
              </AbsoluteFill>
              <Dust count={30} seed="h4" color={P.candle} opacity={0.45} speed={0.3} />
              <AbsoluteFill style={{background: '#000', opacity: tween(t, [dur - 14, dur + 4], [0, 1])}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
