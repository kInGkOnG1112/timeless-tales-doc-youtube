import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {DotWorldMap} from '../../../src/library/Digital';
import {CitySkyline, Coin, NetworkGraph} from '../../../src/library/Finance';
import {P_LOOK, P_PHONE, P_STAND, P_TYPE, Person, Seat, type PersonPose} from '../../../src/library/Person';
import {Bg, Label, P, Title} from '../art/look';

const S = SCENES.closing;
type Pt = [number, number];
const ARCS: [Pt, Pt][] = [
  [[-74, 40.7], [-0.1, 51.5]],
  [[-0.1, 51.5], [77.2, 28.6]],
  [[77.2, 28.6], [139.7, 35.7]],
  [[-46.6, -23.5], [-74, 40.7]],
  [[3.4, 6.5], [-0.1, 51.5]],
  [[151.2, -33.9], [103.8, 1.3]],
  [[103.8, 1.3], [114.1, 22.4]],
  [[-122.4, 37.8], [139.7, 35.7]],
  [[28, -26.2], [55.3, 25.3]],
  [[55.3, 25.3], [2.3, 48.9]],
  [[-99.1, 19.4], [-46.6, -23.5]],
  [[37.6, 55.8], [13.4, 52.5]],
  [[36.8, -1.3], [28, -26.2]],
  [[126.9, 37.5], [139.7, 35.7]],
];

const PANELS: {x: number; y: number; label: string; pose: PersonPose; seated: boolean; rim: string; seed: string}[] = [
  {x: 60, y: 380, label: 'EUROPE', pose: P_TYPE, seated: true, rim: P.amber, seed: 'c-p0'},
  {x: 560, y: 380, label: 'ASIA', pose: P_PHONE, seated: false, rim: P.blue, seed: 'c-p1'},
  {x: 60, y: 900, label: 'AMERICAS', pose: P_STAND, seated: false, rim: P.blue, seed: 'c-p2'},
  {x: 560, y: 900, label: 'AFRICA', pose: P_LOOK, seated: true, rim: P.amber, seed: 'c-p3'},
];

export const S7Closing: React.FC = () => {
  const B = rel(BEATS.closing, S.from);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {/* A: the gold coin floats above the network */}
      <Shot from={0} to={B.peopleShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={1} cy="40%" />
            <Camera zoom={tween(t, [0, dur], [1.06, 1.0])} y={960}>
              <Svg>
                <NetworkGraph x={40} y={1000} w={1000} h={560} t={t} seed="c-net" cols={7} rows={4} build={1} packets={20} nodeSize={14} />
                <Coin x={540} y={720 + Math.sin(t / 14) * 16} r={200} t={t} symbol flip={Math.cos(t / 40) * 0.3 + 0.7} id="c-coin" />
              </Svg>
            </Camera>
            <Dust count={40} seed="c1" color={P.goldHot} opacity={0.5} speed={0.4} />
          </AbsoluteFill>
        )}
      </Shot>

      {/* B: anonymous people in different parts of the world */}
      <Shot from={B.peopleShot} to={B.globeShot}>
        {(t) => (
          <AbsoluteFill>
            <Bg glow={0.6} />
            <Svg>
              {PANELS.map((p, i) => {
                const o = tween(t, [i * 5, i * 5 + 8], [0, 1], easeOut);
                return (
                  <g key={i} opacity={o}>
                    <clipPath id={`c-clip${i}`}>
                      <rect x={p.x} y={p.y} width={460} height={480} rx={18} />
                    </clipPath>
                    <g clipPath={`url(#c-clip${i})`}>
                      <rect x={p.x} y={p.y} width={460} height={480} fill={i % 2 ? '#060a14' : '#0e0904'} />
                      <g transform={`translate(${p.x} ${p.y + 40}) scale(0.43)`}>
                        <CitySkyline y={900} seed={p.seed} layer="far" lit={0.4} x0={-100} x1={1180} t={t} />
                      </g>
                      {p.seated && <Seat x={p.x + 170} y={p.y + 380} s={0.42} />}
                      <Person x={p.x + 170} y={p.y + (p.seated ? 380 : 300)} s={0.42} pose={p.pose} outfit="modern" id={`c-pp${i}`} rim={p.rim} />
                    </g>
                    <rect x={p.x} y={p.y} width={460} height={480} rx={18} fill="none" stroke={p.rim} strokeOpacity={0.5} strokeWidth={3} />
                  </g>
                );
              })}
            </Svg>
            {PANELS.map((p, i) => (
              <Label key={i} x={p.x + 230} y={p.y + 24} text={p.label} size={22} opacity={tween(t, [i * 5 + 4, i * 5 + 12], [0, 0.9])} />
            ))}
          </AbsoluteFill>
        )}
      </Shot>

      {/* C: pull back — the connected global network */}
      <Shot from={B.globeShot} to={S.dur} fadeOut={0}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #140e06, #030202 70%)'}} />
            <Camera zoom={tween(t, [0, B.final - B.globeShot], [1.7, 0.9], easeOut)} y={980}>
              <Svg>
                <DotWorldMap x={-60} y={760} w={1200} t={t} arcs={ARCS} grow={tween(t, [0, dur * 0.6], [0.2, 1])} color="#5a4a2a" accent={P.goldHot} />
              </Svg>
            </Camera>
            <AbsoluteFill style={{background: '#000', opacity: tween(t, [B.final - B.globeShot, B.final - B.globeShot + 16], [0, 0.94])}} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['WHO IS', 'SATOSHI NAKAMOTO?']} from={B.who - 4} to={S.dur + 20} y={760} size={104} variant="impact" font={FONT.reveal} weight={800} tracking={0.04} stagger={8} accent={[1]} />
    </AbsoluteFill>
  );
};
