import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, Flash, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {DotWorldMap} from '../../../src/library/Digital';
import {Coin, CryptoGlyphs, NetworkGraph} from '../../../src/library/Finance';
import {P_STAND, Person} from '../../../src/library/Person';
import {P, Tag, Title} from '../art/look';

const S = SCENES.reveal;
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
];

/** "IDENTITY: UNKNOWN" file card: a faceless silhouette, redacted fields, and a stamp. */
const IdCard: React.FC<{t: number; stamp: number}> = ({t, stamp}) => (
  <g>
    <rect x={90} y={500} width={900} height={660} rx={24} fill="#0d0a06" stroke={P.gold} strokeWidth={3} style={{filter: `drop-shadow(0 0 30px rgba(255,150,40,0.3))`}} />
    <rect x={130} y={570} width={320} height={420} rx={12} fill="#060504" stroke="#3a2a12" strokeWidth={3} />
    <clipPath id="rv-id-clip">
      <rect x={130} y={570} width={320} height={420} rx={12} />
    </clipPath>
    <g clipPath="url(#rv-id-clip)">
      <Person x={280} y={1210} s={1.0} pose={P_STAND} outfit="modern" id="rv-id-p" rim={P.amber} />
      <text x={380} y={700} textAnchor="middle" fill={P.goldHot} opacity={0.5 + 0.2 * Math.sin(t / 6)} fontFamily={FONT.headline} fontWeight={700} fontSize={110}>
        ?
      </text>
    </g>
    {['ALIAS', 'REAL NAME', 'NATIONALITY', 'LOCATION'].map((k, i) => (
      <g key={k}>
        <text x={490} y={600 + i * 100} fill="#a8946a" fontFamily={FONT.caption} fontWeight={800} fontSize={22} letterSpacing="0.2em">
          {k}
        </text>
        {i === 0 ? (
          <text x={490} y={640} fill={P.goldHot} fontFamily={FONT.reveal} fontWeight={800} fontSize={34}>
            SATOSHI NAKAMOTO
          </text>
        ) : (
          <rect x={490} y={614 + i * 100} width={[0, 380, 300, 340][i]} height={34} fill="#2a2216" />
        )}
      </g>
    ))}
    <g transform={`translate(540 1075) rotate(-5) scale(${1 + 0.6 * (1 - stamp)})`} opacity={stamp}>
      <rect x={-330} y={-56} width={660} height={112} rx={10} fill="none" stroke={P.orange} strokeWidth={8} />
      <text x={0} y={26} textAnchor="middle" fill={P.orange} fontFamily={FONT.headline} fontWeight={700} fontSize={76} letterSpacing="0.08em">
        IDENTITY: UNKNOWN
      </text>
    </g>
  </g>
);

export const S6Reveal: React.FC = () => {
  const B = rel(BEATS.reveal, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: a slow move through dark digital space — then the name */}
      <Shot from={0} to={B.coinShot} fadeIn={0}>
        {(t, dur) => {
          const glow = tween(t, [B.name - 2, B.name + 30], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: `radial-gradient(circle at 50% 46%, rgba(255,170,60,${0.4 * glow}), rgba(255,110,30,${0.14 * glow}) 30%, #000 62%)`}} />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.35])} y={960}>
                <Svg>
                  <NetworkGraph x={40} y={300} w={1000} h={1320} t={t} seed="r-net" cols={6} rows={9} build={1} packets={12} color="#20324e" nodeSize={12} />
                  <CryptoGlyphs t={t} seed="r-gl" count={30} opacity={0.35} speed={0.6} />
                </Svg>
              </Camera>
              <Dust count={70} seed="r1" color={P.goldHot} opacity={0.3 + 0.5 * glow} speed={0.5} />
              <Flash at={B.name} dur={16} color="#ffe2a8" peak={0.85} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['SATOSHI', 'NAKAMOTO']} from={B.name} to={B.coinShot - 4} y={760} size={126} variant="impact" font={FONT.reveal} weight={800} tracking={0.06} stagger={6} accent={[0, 1]} />
      <Tag text="THE NAME ON THE 2008 WHITE PAPER" from={B.nameEnd + 2} to={B.coinShot - 4} y={1080} />

      {/* B: the coin turns — and shows its symbol on "Bitcoin" */}
      <Shot from={B.coinShot} to={B.mapShot}>
        {(t, dur) => {
          const land = B.bitcoin - B.coinShot;
          const ang = tween(t, [0, land], [Math.PI * 6, 0], easeOut);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: `radial-gradient(circle at 50% 50%, rgba(255,160,50,${0.2 + 0.25 * tween(t, [land - 4, land + 10], [0, 1])}), #050302 55%, #000 80%)`}} />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.06])} y={960}>
                <Svg>
                  <Coin x={540} y={940} r={270} t={t} flip={Math.cos(ang)} symbol={t >= land - 6} glow={tween(t, [land - 6, land + 8], [0.4, 1.2])} id="r-coin" />
                </Svg>
              </Camera>
              <Dust count={50} seed="r2" color={P.goldHot} opacity={0.6} speed={0.6} />
              <Flash at={land} dur={12} color="#ffd88a" peak={0.5} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['BITCOIN']} from={B.bitcoin - 2} to={B.mapShot - 4} y={300} size={150} variant="impact" font={FONT.reveal} weight={800} accent={[0]} tracking={0.08} />

      {/* C: the ledger network spreads across the world */}
      <Shot from={B.mapShot} to={B.idShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #1a1206, #050302 70%)'}} />
            <Camera zoom={tween(t, [0, dur], [1.35, 1.0], easeOut)} y={980}>
              <Svg>
                <DotWorldMap x={-60} y={760} w={1200} t={t} arcs={ARCS} grow={tween(t, [0, dur], [0.05, 1])} color="#5a4a2a" accent={P.goldHot} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* D: still unproven — the file stays open */}
      <Shot from={B.idShot} to={B.personShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #1a1206, #050302 72%)'}} />
            <Camera zoom={tween(t, [0, dur], [1.04, 1.0])} y={900}>
              <Svg>
                <IdCard t={t} stamp={tween(t, [B.proven - B.idShot - 2, B.proven - B.idShot + 6], [0, 1], easeOut)} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* E: one person … or a group */}
      <Shot from={B.personShot} to={S.dur + 8}>
        {(t) => {
          const one = tween(t, [B.person - B.personShot - 10, B.person - B.personShot + 4], [0, 1]);
          const many = tween(t, [B.group - B.personShot - 6, B.group - B.personShot + 8], [0, 1], easeOut);
          const xs = [140, 300, 780, 940, 220, 860];
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(255,150,40,0.22), #060403 50%, #000 80%)'}} />
              <Svg>
                {xs.map((x, i) => (
                  <g key={i} opacity={many * (i < 4 ? 0.85 : 0.6)}>
                    <Person x={x} y={i < 4 ? 1080 : 1000} s={i < 4 ? 0.58 : 0.45} pose={P_STAND} outfit={i % 2 ? 'researcher' : 'modern'} id={`r-g${i}`} rim={i % 2 ? P.blue : P.amber} flip={x > 540} />
                  </g>
                ))}
                <g opacity={one}>
                  <Person x={540} y={1100} s={0.75} pose={P_STAND} outfit="modern" id="r-one" rim={P.goldHot} />
                </g>
              </Svg>
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
