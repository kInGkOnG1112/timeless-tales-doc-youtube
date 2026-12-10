import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, noise1, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Clock} from '../../../src/library/Props';
import {Candle, Gallery, GripHand, TheaterShell} from '../art/theater';
import {Bg, P, Provenance, Title} from '../art/look';
import {TheaterWide} from './shared';

const S = SCENES.fear;

export const S2Fear: React.FC = () => {
  const B = rel(BEATS.fear, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: the operating theatre, wide, from high in the gallery: a slow crane down */}
      <Shot from={0} to={B.clockShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [0.98, 1.12])} y={tween(t, [0, dur], [880, 1020])}>
              <Svg>
                <TheaterWide id="f-a" t={t} day={0.85} lean={0.2} cast={{surgeon: 1, assistants: 1}} work={0.2} />
              </Svg>
            </Camera>
            <LightBeam x={540} y={120} angle={0} length={1500} spread={26} color="#f4e3c0" opacity={0.3} />
            <Dust count={60} seed="f1" color={P.candle} opacity={0.5} speed={0.35} area={{x: 200, y: 200, w: 700, h: 1300}} />
            <Provenance kind="recreation" detail="1840s OPERATING THEATRE" />
          </AbsoluteFill>
        )}
      </Shot>

      {/* B: operations were rushed: a clock whose hands race */}
      <Shot from={B.clockShot} to={B.galleryShot}>
        {(t, dur) => {
          const spin = tween(t, [0, dur], [0, 1], (x) => x);
          return (
            <AbsoluteFill>
              <Bg glow={0.8} cy="52%" />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.18])} y={980} rotate={tween(t, [0, dur], [-3, 2])}>
                <Svg>
                  <Clock x={540} y={980} r={300} hour={0.2 + spin * 1.4} minute={spin * 16} />
                  {/* motion smear on the minute hand */}
                  {[1, 2, 3].map((k) => (
                    <line key={k} x1={540} y1={980} x2={540} y2={980 - 300 * 0.78} stroke="#1a140e" strokeWidth={8} strokeLinecap="round" opacity={0.18 / k} transform={`rotate(${(spin * 16 - k * 0.012) * 360} 540 980)`} />
                  ))}
                </Svg>
              </Camera>
              <Dust count={30} seed="f2" color={P.candle} opacity={0.4} speed={0.6} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['BEFORE MODERN', 'ANESTHESIA...']} from={B.before - 2} to={B.galleryShot - 2} y={230} size={100} variant="rise" accent={[1]} />

      {/* C: the gallery: rows of onlookers by candlelight, leaning in */}
      <Shot from={B.galleryShot} to={B.teamShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.5, 1.62])} x={tween(t, [0, dur], [420, 620])} y={800}>
              <Svg>
                <TheaterShell id="f-c" day={0.4} />
                <Gallery id="f-cg" t={t} lean={tween(t, [0, dur], [0.2, 0.9])} rimO={0.75} />
                <Candle x={120} y={1000} s={0.8} t={t} seed={1} />
                <Candle x={980} y={950} s={0.8} t={t} seed={3} />
              </Svg>
            </Camera>
            <Dust count={40} seed="f3" color={P.candle} opacity={0.5} speed={0.3} />
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.7) 80%)'}} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['SURGERY', 'MEANT PAIN.']} from={B.endure - 4} to={B.teamShot - 2} y={240} size={124} variant="impact" accent={[1]} />

      {/* D: surgeons had to work quickly: the team closes in around the table, quick push with a jolt */}
      <Shot from={B.teamShot} to={B.handsShot}>
        {(t, dur) => {
          const work = tween(t, [0, 16], [0.1, 1], easeOut);
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.35, 1.55], easeOut)} x={500} y={1180} shake={0.25}>
                <Svg>
                  <TheaterWide id="f-d" t={t} day={0.7} lean={0.7} cast={{surgeon: 1, assistants: 1}} work={work} />
                </Svg>
              </Camera>
              <LightBeam x={520} y={-60} angle={0} length={1700} spread={22} color="#f4e3c0" opacity={0.26} />
              <Dust count={40} seed="f4" color={P.candle} opacity={0.45} speed={0.8} />
              <Provenance kind="recreation" />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* E: shadows sweep past; the hand on the table edge holds on */}
      <Shot from={B.handsShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => (
          <AbsoluteFill style={{background: '#050403'}}>
            <Camera zoom={tween(t, [0, dur], [1.3, 1.45])} x={640} y={1060}>
              <Svg>
                <rect x={-200} y={-200} width={1480} height={2400} fill="#0b0806" />
                <GripHand x={480} y={1160} s={1.2} grip={1} t={t * 1.6} id="f-hand" />
              </Svg>
            </Camera>
            {/* passing shadows of people working fast */}
            {[0, 1, 2].map((k) => {
              const x = tween(t, [k * 18, k * 18 + 26], [-700, 1300], (v) => v);
              return <AbsoluteFill key={k} style={{background: `linear-gradient(90deg, rgba(0,0,0,0) ${x / 10.8 - 30}%, rgba(0,0,0,0.85) ${x / 10.8}%, rgba(0,0,0,0) ${x / 10.8 + 30}%)`}} />;
            })}
            <LightBeam x={780} y={-120} angle={12 + noise1(t * 0.1, 2) * 2} length={1700} spread={18} color={P.candle} opacity={0.28} />
            <AbsoluteFill style={{background: '#000', opacity: tween(t, [dur - 12, dur + 6], [0, 1])}} />
          </AbsoluteFill>
        )}
      </Shot>
    </AbsoluteFill>
  );
};
