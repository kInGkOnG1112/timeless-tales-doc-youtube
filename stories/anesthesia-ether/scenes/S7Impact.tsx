import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {AnesthesiaCart, Clinician, ModernPatient, ModernRoom, Monitor} from '../art/modern';
import {P, Provenance, Tag, Title} from '../art/look';
import {TheaterWide} from './shared';

const S = SCENES.impact;

/** The modern theatre, composed once and reused by the wipe, the hero shot and the final pull-back. */
const ModernOR: React.FC<{t: number; id: string}> = ({t, id}) => (
  <g>
    <ModernRoom id={id} t={t} />
    <AnesthesiaCart x={930} y={1420} s={0.8} t={t} />
    <Monitor x={820} y={760} s={0.9} t={t} />
    <path d="M 820 640 L 820 420 L 760 300" stroke="#4a6070" strokeWidth={12} fill="none" />
    <Clinician x={250} y={1500} s={0.85} t={t} lean={0.4} reach={0.4} seed={1} />
    <ModernPatient x={400} y={1440} s={0.95} t={t} />
    <Clinician x={1000} y={1560} s={0.95} t={t} lean={0.6} reach={0.9} flip seed={2} rim="#e0f2ff" />
  </g>
);

/** Timeline entries: several people shaped early anaesthesia; 1846 was the public turning point. */
const STEPS = [
  {year: '1842', who: 'CRAWFORD LONG', what: 'uses ether in surgery in Georgia · reported 1849'},
  {year: '1845', who: 'HORACE WELLS', what: 'nitrous oxide demonstration in Boston'},
  {year: '1846', who: 'WILLIAM T. G. MORTON', what: 'public ether demonstration · MGH'},
  {year: 'TODAY', who: 'ANESTHESIOLOGY', what: 'a medical specialty in every hospital'},
];

export const S7Impact: React.FC = () => {
  const B = rel(BEATS.impact, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: today: a line of cold light wipes the 1840s theatre into a modern operating room */}
      <Shot from={0} to={B.orShot} fadeIn={10}>
        {(t, dur) => {
          const w = tween(t, [8, dur - 4], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{filter: 'sepia(0.6) brightness(0.85)'}}>
                <Camera zoom={1.1} y={1050}>
                  <Svg>
                    <TheaterWide id="i-a" t={t} day={0.8} back={0.5} lean={0.3} cast={{assistants: 1, surgeon: 1}} work={0.6} />
                  </Svg>
                </Camera>
              </AbsoluteFill>
              <AbsoluteFill style={{clipPath: `inset(0 0 0 ${(1 - w) * 100}%)`}}>
                <Camera zoom={1.1} y={1050}>
                  <Svg>
                    <ModernOR t={t} id="i-a2" />
                  </Svg>
                </Camera>
              </AbsoluteFill>
              <AbsoluteFill style={{left: `${(1 - w) * 100}%`, width: 8, background: '#e8f6ff', boxShadow: '0 0 40px 16px rgba(190,230,255,0.6)', opacity: w > 0 && w < 1 ? 1 : 0}} />
              <Provenance kind="recreation" detail={w < 0.5 ? '1846' : 'TODAY'} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Tag text="1846  →  TODAY" from={6} to={B.orShot - 2} y={300} cool />

      {/* B: countless surgeries possible: the calm modern theatre, monitor beating steadily */}
      <Shot from={B.orShot} to={B.timelineShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.35, 1.2])} x={tween(t, [0, dur], [640, 580])} y={1060}>
              <Svg>
                <ModernOR t={t} id="i-b" />
              </Svg>
            </Camera>
            <LightBeam x={360} y={330} angle={0} length={1200} spread={34} color="#e8f6ff" opacity={0.2} />
            <Dust count={30} seed="i2" color={P.blueHot} opacity={0.3} speed={0.15} />
            <Provenance kind="recreation" detail="TODAY" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['A NEW ERA', 'OF SURGERY.']} from={B.orShot + 2} to={B.timelineShot - 2} y={190} size={112} variant="impact" accent={[1]} cool />

      {/* C: from impossible to routine: a timeline from the pioneers to today */}
      <Shot from={B.timelineShot} to={B.pullShot}>
        {(t, dur) => {
          const grow = tween(t, [4, dur - 20], [0, 1], (v) => v);
          return (
            <AbsoluteFill style={{background: 'linear-gradient(180deg, #160f09 0%, #120f0d 45%, #0c1a24 100%)'}}>
              <Svg>
                <line x1={200} y1={420} x2={200} y2={420 + 900 * grow} stroke="url(#tl-g)" strokeWidth={6} />
                <defs>
                  <linearGradient id="tl-g" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0" stopColor={P.gold} />
                    <stop offset="1" stopColor={P.blueHot} />
                  </linearGradient>
                </defs>
                {STEPS.map((s, i) => {
                  const y = 440 + i * 280;
                  const on = tween(t, [8 + i * (dur - 30) / 4, 20 + i * (dur - 30) / 4], [0, 1], easeOut);
                  const hot = i === 2;
                  const col = i === 3 ? P.blueHot : P.goldHot;
                  return (
                    <g key={i} opacity={on} transform={`translate(${(1 - on) * 30} 0)`}>
                      <circle cx={200} cy={y} r={hot ? 22 : 15} fill={col} style={{filter: `drop-shadow(0 0 ${hot ? 18 : 8}px ${col})`}} />
                      <text x={250} y={y - 26} fontFamily={FONT.headline} fontWeight={700} fontSize={hot ? 84 : 66} fill={col}>
                        {s.year}
                      </text>
                      <text x={252} y={y + 34} fontFamily={FONT.caption} fontWeight={800} fontSize={30} letterSpacing="0.12em" fill={P.white}>
                        {s.who}
                      </text>
                      <text x={252} y={y + 78} fontFamily={FONT.caption} fontWeight={700} fontSize={26} fill="rgba(235,225,205,0.7)">
                        {s.what}
                      </text>
                    </g>
                  );
                })}
              </Svg>
              <Dust count={30} seed="i3" color={P.goldHot} opacity={0.3} speed={0.2} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Tag text="MANY PIONEERS · ONE TURNING POINT" from={B.timelineShot + 4} to={B.pullShot - 2} y={240} />

      {/* D: the greatest discoveries take away our pain: slow pull back from the theatre into the dark */}
      <Shot from={B.pullShot} to={S.dur + 30} fadeOut={0}>
        {(t, dur) => {
          const p = B.painEnd - B.pullShot;
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.3, 0.72])} y={tween(t, [0, dur], [1150, 1000])}>
                <Svg>
                  <ModernOR t={t} id="i-d" />
                </Svg>
              </Camera>
              <Dust count={50} seed="i4" color={P.goldHot} opacity={0.35} speed={0.2} />
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 52%, rgba(0,0,0,0) ${tween(t, [0, dur], [60, 25])}%, rgba(0,0,0,0.95) ${tween(t, [0, dur], [95, 60])}%)`}} />
              <AbsoluteFill style={{background: '#000', opacity: tween(t, [p, p + 20], [0, 0.75])}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['MEDICINE WOULD', 'NEVER BE THE SAME.']} from={B.painEnd + 4} to={S.dur + 20} y={760} size={74} variant="serif" accent={[1]} font={FONT.reveal} weight={800} />
    </AbsoluteFill>
  );
};
