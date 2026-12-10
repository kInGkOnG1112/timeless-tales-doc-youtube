import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Caret, CodeTyping, DotWorldMap, Laptop} from '../../../src/library/Digital';
import {Desk, P_LOOK, P_PHONE, Person, Seat} from '../../../src/library/Person';
import {Smartphone} from '../../../src/library/Phones';
import {LinkGraph, ResultStack, SearchBox, ServiceTile} from '../../../src/library/Web';
import {Bg, Label, P, Title} from '../art/look';

const S = SCENES.closing;
type Pt = [number, number];
const ARCS: [Pt, Pt][] = [
  [[-74, 40.7], [-0.1, 51.5]],
  [[139.7, 35.7], [151.2, -33.9]],
  [[-46.6, -23.5], [3.4, 6.5]],
  [[77.2, 28.6], [103.8, 1.3]],
  [[2.3, 48.9], [37.6, 55.8]],
  [[-122.4, 37.8], [139.7, 35.7]],
  [[18.4, -33.9], [55.3, 25.3]],
  [[-99.1, 19.4], [-74, 40.7]],
];

/** Phone screen (screen coords: origin centre, 360×740): a search box and answers. */
const PhoneSearch: React.FC<{t: number; query: string; p: number; reveal: number}> = ({t, query, p, reveal}) => (
  <g>
    <rect x={-180} y={-370} width={360} height={740} fill="#0d1320" />
    <SearchBox x={-160} y={-250} w={320} h={70} t={t} query={query} p={p} />
    <g transform="scale(0.42) translate(-380 -380)">
      <ResultStack x={0} y={0} w={760} seed="c-ph" rows={5} reveal={reveal} best={0} />
    </g>
  </g>
);

/** Map on a phone screen: streets, a route drawing itself, two pins. */
const PhoneMap: React.FC<{p: number}> = ({p}) => (
  <g>
    <rect x={-180} y={-370} width={360} height={740} fill="#1a2433" />
    {Array.from({length: 9}, (_, i) => (
      <g key={i} stroke="#2c3a52" strokeWidth={i % 3 === 0 ? 14 : 6}>
        <line x1={-180} y1={-330 + i * 85} x2={180} y2={-300 + i * 85} />
        <line x1={-160 + i * 45} y1={-370} x2={-140 + i * 45} y2={370} />
      </g>
    ))}
    <rect x={40} y={-120} width={110} height={160} rx={10} fill="#1f4030" />
    <path d="M -110 240 L -110 80 L 20 60 L 30 -120 L 110 -200" fill="none" stroke={P.quad[0]} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={900} strokeDashoffset={900 * (1 - p)} />
    <circle cx={-110} cy={240} r={14} fill={P.white} />
    <path d="M 110 -250 a 24 24 0 1 1 0.1 0 Z M 110 -226 L 110 -196" fill={P.quad[1]} stroke={P.quad[1]} strokeWidth={6} opacity={p > 0.9 ? 1 : 0.3} />
  </g>
);

export const S7Closing: React.FC = () => {
  const B = rel(BEATS.closing, S.from);
  const vig = (B.globeShot - B.montageShot) / 4;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: today: a phone, a question, an answer */}
      <Shot from={0} to={B.montageShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.9} cy="52%" />
            <Camera zoom={tween(t, [0, dur], [0.95, 1.1])} y={1000}>
              <Svg>
                <Smartphone x={540} y={1010} s={1.0} screen={tween(t, [0, 10], [0.2, 1])}>
                  <PhoneSearch t={t} query="how far is the moon" p={tween(t, [6, dur * 0.6], [0, 1])} reveal={tween(t, [dur * 0.6, dur], [0, 1])} />
                </Smartphone>
              </Svg>
            </Camera>
            <Dust count={40} seed="c1" color={P.blueHot} opacity={0.4} speed={0.3} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['ONE SEARCH.']} from={B.today - 2} to={B.montageShot + 6} y={300} size={110} variant="impact" accent={[0]} cool />

      {/* B: montage: a student researching, a traveller with a map, a developer reading docs, anyone asking */}
      <Shot from={B.montageShot} to={B.montageShot + vig}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.8} tone="amber" cx="62%" cy="55%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.08])} x={560} y={1060}>
              <Svg>
                <Desk x0={300} x1={1240} y={1230} color="#0a0c12" rim="#5a4630" />
                <Laptop x={760} y={1000} s={0.75} id="c-stu">
                  <g transform="scale(0.36) translate(-760 -420)">
                    <ResultStack x={0} y={0} w={1520} seed="c-stu-r" rows={6} reveal={tween(t, [0, dur], [0.2, 1])} best={1} rowH={140} />
                  </g>
                </Laptop>
                <Seat x={250} y={1340} s={0.8} color="#06080c" rim="#3a2a12" />
                <Person x={250} y={1340} s={0.8} pose={P_LOOK} outfit="modern" id="c-stu-p" rim={P.amberHot} />
              </Svg>
            </Camera>
            <Label x={540} y={520} text="STUDENTS RESEARCHING" />
          </AbsoluteFill>
        )}
      </Shot>
      <Shot from={B.montageShot + vig} to={B.montageShot + vig * 2}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.8} cy="55%" />
            <Camera zoom={tween(t, [0, dur], [1.1, 1.0])} y={1000}>
              <Svg>
                <Smartphone x={540} y={1010} s={0.95} screen={1}>
                  <PhoneMap p={tween(t, [0, dur], [0.1, 1])} />
                </Smartphone>
              </Svg>
            </Camera>
            <Label x={540} y={520} text="TRAVELLERS EXPLORING" />
          </AbsoluteFill>
        )}
      </Shot>
      <Shot from={B.montageShot + vig * 2} to={B.montageShot + vig * 3}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.8} cy="55%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} y={1000}>
              <Svg>
                <Laptop x={540} y={1000} s={1.25} id="c-dev">
                  <CodeTyping x={-260} y={-120} lines={['import docs from "./docs"', 'docs.search("parse json")', '// 1. read the guide', 'return answer']} p={tween(t, [0, dur], [0.2, 1])} t={t} size={24} />
                </Laptop>
                <ServiceTile x={860} y={760} s={0.6} kind="docs" color={P.quad[3]} />
              </Svg>
            </Camera>
            <Label x={540} y={520} text="DEVELOPERS BUILDING" />
          </AbsoluteFill>
        )}
      </Shot>
      <Shot from={B.montageShot + vig * 3} to={B.globeShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.8} tone="amber" cy="55%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.08])} x={540} y={1060}>
              <Svg>
                <Person x={420} y={1500} s={1.0} pose={P_PHONE} outfit="modern" id="c-everyone" rim={P.amberHot} />
                <ServiceTile x={760} y={780} s={tween(t, [2, 12], [0, 0.85], easeOut)} kind="answer" color={P.quad[2]} />
              </Svg>
            </Camera>
            <Label x={540} y={520} text="EVERYONE, EVERY DAY" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['ENDLESS', 'POSSIBILITIES.']} from={B.exactly - 4} to={B.globeShot - 2} y={260} size={100} variant="rise" accent={[1]} />

      {/* C: zoom out: the whole world, connected */}
      <Shot from={B.globeShot} to={B.endShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.8} cy="55%" />
            <Camera zoom={tween(t, [0, dur], [2.0, 0.9], easeOut)} y={1000}>
              <Svg>
                <DotWorldMap x={-110} y={820} w={1300} t={t} arcs={ARCS} grow={tween(t, [0, dur * 0.7], [0.2, 1])} color="#24314d" accent={P.blueHot} />
                <g opacity={0.5}>
                  <LinkGraph x={-200} y={600} w={1480} h={900} seed="c-net" n={70} t={t} build={1} rank={1} pulse={1} color={P.blue} hot={P.amber} top={8} />
                </g>
              </Svg>
            </Camera>
            <Dust count={60} seed="c3" color={P.blueHot} opacity={0.45} speed={0.6} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['THE WORLD AT', 'YOUR FINGERTIPS.']} from={B.changed} to={B.endShot - 2} y={260} size={96} variant="impact" accent={[1]} cool />

      {/* D: the end: one blinking caret in the dark */}
      <Shot from={B.endShot} to={S.dur + 4} fadeOut={0} fadeIn={12}>
        {(t, dur) => (
          <AbsoluteFill style={{background: '#000'}}>
            <Svg>
              <g opacity={tween(t, [0, 14, dur - 20, dur - 4], [0, 0.35, 0.35, 0])}>
                <rect x={170} y={912} width={740} height={96} rx={48} fill="none" stroke={P.blueHot} strokeWidth={2} />
              </g>
              <g opacity={tween(t, [dur - 12, dur - 2], [1, 0])}>
                <Caret x={530} y={988} h={60} t={t} color={P.blueHot} />
              </g>
            </Svg>
          </AbsoluteFill>
        )}
      </Shot>
    </AbsoluteFill>
  );
};
