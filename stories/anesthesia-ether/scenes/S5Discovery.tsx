import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, Flash, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {Vapor, Wisps} from '../../../src/library/Vapor';
import {faceAt, Gallery, GlobeInhaler, HospitalFacade, OpTable, Patient, TheaterShell} from '../art/theater';
import {P, Provenance, Title} from '../art/look';
import {TABLE, TheaterWide} from './shared';

const S = SCENES.discovery;

export const S5Discovery: React.FC = () => {
  const B = rel(BEATS.discovery, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: a public demonstration: a domed hospital at first light, the camera rises toward the dome */}
      <Shot from={0} to={B.yearShot}>
        {(t, dur) => {
          const dawn = tween(t, [0, dur], [0.3, 1]);
          return (
            <AbsoluteFill style={{background: `linear-gradient(180deg, #0d1622 0%, #2a3442 ${40 + dawn * 10}%, #5a4632 75%, #1a120c 100%)`}}>
              <Camera zoom={tween(t, [0, dur], [0.95, 1.25])} y={tween(t, [0, dur], [1150, 900])}>
                <Svg>
                  <circle cx={880} cy={700} r={200} fill={P.goldHot} opacity={0.18 * dawn} style={{filter: 'blur(50px)'}} />
                  <HospitalFacade x={540} y={1380} s={0.98} light={1 - dawn * 0.4} t={t} />
                  <rect x={-200} y={1420} width={1480} height={600} fill="#0e0b09" />
                  {/* people walking toward the entrance */}
                  {Array.from({length: 7}, (_, i) => {
                    const x = tween(t, [0, dur], [-80 + i * 60, 260 + i * 50], (v) => v);
                    return (
                      <g key={i} transform={`translate(${x + (i % 2) * 600} ${1440 + (i % 3) * 18}) scale(${0.5 + (i % 3) * 0.06})`}>
                        <rect x={-14} y={-90} width={28} height={90} fill="#080706" />
                        <circle cx={0} cy={-104} r={14} fill="#080706" />
                        <rect x={-14} y={-140} width={28} height={30} fill="#080706" />
                      </g>
                    );
                  })}
                </Svg>
              </Camera>
              <Dust count={30} seed="d1" color={P.goldHot} opacity={0.35} speed={0.2} />
              <Provenance kind="recreation" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['A DEMONSTRATION', 'THAT CHANGED', 'MEDICINE.']} from={B.public - 4} to={B.yearShot - 2} y={200} size={96} variant="rise" accent={[2]} stagger={6} />

      {/* B: 1846: inside the theatre, the gallery fills; the patient rests in the operating chair */}
      <Shot from={B.yearShot} to={B.inhaleShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.0, 1.15])} y={tween(t, [0, dur], [960, 1060])}>
              <Svg>
                <TheaterWide id="d-b" t={t} day={0.9} back={0.7} fill={tween(t, [0, dur], [0.6, 1])} lean={0.3} cast={{assistants: 1}} />
              </Svg>
            </Camera>
            <LightBeam x={540} y={120} angle={0} length={1500} spread={28} color="#f4e3c0" opacity={0.34} />
            <Dust count={60} seed="d2" color={P.candle} opacity={0.5} speed={0.3} area={{x: 200, y: 200, w: 700, h: 1300}} />
            <Provenance kind="recreation" detail="OPERATING THEATRE, 1846" />
          </AbsoluteFill>
        )}
      </Shot>
      <Flash at={B.y1846} dur={12} color="#fff1d0" peak={0.35} />
      <Title lines={['1846']} from={B.y1846 - 2} to={B.inhaleShot - 2} y={260} size={210} variant="impact" accent={[0]} font={FONT.reveal} tracking={0.06} />

      {/* C: after inhaling a chemical vapour: a dentist (silhouette) holds the glass inhaler to the patient */}
      <Shot from={B.inhaleShot} to={B.operationShot}>
        {(t, dur) => {
          const near = tween(t, [0, 24], [0, 1], easeOut);
          const [fx, fy] = faceAt(TABLE.x, TABLE.y, TABLE.s, 0.7);
          const ix = fx + 30 + 276 * 0.62 + (1 - near) * 120; // mouthpiece tip at the face
          const iy = fy - 20;
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [2.0, 2.2])} x={fx + 120} y={fy + 40}>
                <AbsoluteFill style={{filter: 'blur(4px) brightness(0.7)'}}>
                  <Svg>
                    <TheaterWide id="d-c" t={t} day={0.55} back={0.7} lean={0.6} patient={false} />
                  </Svg>
                </AbsoluteFill>
                <Svg>
                  <OpTable x={TABLE.x} y={TABLE.y} s={TABLE.s} back={0.7} />
                  <Patient x={TABLE.x} y={TABLE.y} s={TABLE.s} back={0.7} breathe={t * 0.07} />
                  {/* the dentist's sleeve and hand, holding the globe */}
                  <path d={`M ${ix + 420} ${iy - 260} Q ${ix + 160} ${iy - 120} ${ix + 40} ${iy + 30}`} stroke="#0a0908" strokeWidth={70} strokeLinecap="round" fill="none" />
                  <path d={`M ${ix + 420} ${iy - 296} Q ${ix + 170} ${iy - 160} ${ix + 50} ${iy - 6}`} stroke={P.blueHot} strokeWidth={4} fill="none" opacity={0.6} />
                  <GlobeInhaler x={ix} y={iy} s={0.62} flip lit={1} id="d-inh" />
                  <ellipse cx={ix + 20} cy={iy + 40} rx={34} ry={24} fill="#3a2a20" />
                  <Wisps x={fx + 24} y={fy - 10} t={t} amount={near} h={120} seed="d-w" opacity={0.5} />
                  <Vapor x={fx + 20} y={fy - 10} t={t} amount={near} rise={160} spread={40} size={14} color="#e6f0f4" opacity={0.35} seed="d-v" blur={8} />
                </Svg>
              </Camera>
              <LightBeam x={600} y={-200} angle={-6} length={1800} spread={16} color="#f4e3c0" opacity={0.3} />
              <Dust count={30} seed="d3" color={P.candle} opacity={0.4} speed={0.2} />
              <Provenance kind="recreation" detail="GLASS INHALER" />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* D: the operation is performed; the patient stays still. Surgeon and dentist at the table, gallery silent */}
      <Shot from={B.operationShot} to={B.galleryShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.25, 1.4])} x={560} y={1120}>
              <Svg>
                <TheaterWide
                  id="d-d"
                  t={t}
                  day={0.85}
                  back={0.7}
                  lean={0.8}
                  cast={{surgeon: 1, assistants: 1, dentist: 1}}
                  work={tween(t, [0, 30], [0.2, 0.9])}
                  dentistProp={<GlobeInhaler x={0} y={20} s={0.36} id="d-inh2" />}
                />
              </Svg>
            </Camera>
            <LightBeam x={520} y={-80} angle={0} length={1700} spread={24} color="#f4e3c0" opacity={0.32} />
            <Dust count={40} seed="d4" color={P.candle} opacity={0.4} speed={0.2} />
            <Provenance kind="recreation" />
          </AbsoluteFill>
        )}
      </Shot>

      {/* E: and for the medical world, everything was about to change: the gallery leans in, gold light swells */}
      <Shot from={B.galleryShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const ev = B.everything - B.galleryShot;
          const swell = tween(t, [ev - 10, ev + 30], [0, 1]);
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.45, 1.7])} x={540} y={760}>
                <Svg>
                  <TheaterShell id="d-e" day={0.6 + swell * 0.4} />
                  <Gallery id="d-eg" t={t} lean={tween(t, [0, dur], [0.6, 1])} rim={P.goldHot} rimO={0.6 + 0.3 * swell} />
                </Svg>
              </Camera>
              <LightBeam x={540} y={-100} angle={0} length={1900} spread={30 + swell * 10} color={P.goldHot} opacity={0.2 + 0.25 * swell} />
              <Dust count={70} seed="d5" color={P.goldHot} opacity={0.4 + 0.3 * swell} speed={0.35} />
              <AbsoluteFill style={{background: '#000', opacity: tween(t, [dur - 10, dur + 2], [0, 1])}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
