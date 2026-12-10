import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {CRT} from '../../../src/library/Computing';
import {BlockChain, CryptoGlyphs, NetworkGraph} from '../../../src/library/Finance';
import {Bg, P, Tag, Title} from '../art/look';

const S = SCENES.breakthrough;
const LOG = ['> START NODE', '> LOOKING FOR PEERS ...', '> FIRST BLOCK CREATED', '> NETWORK RUNNING'];
const BW = 240;
const GAP = 80;
const X0 = 540 - BW / 2;

/** The "one central authority" picture: a single big hub with every computer wired to it. */
const Hub: React.FC<{o: number; t: number}> = ({o, t}) => {
  const n = 12;
  return (
    <g opacity={o}>
      {Array.from({length: n}, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const x = 540 + Math.cos(a) * 380;
        const y = 980 + Math.sin(a) * 380;
        return (
          <g key={i}>
            <line x1={540} y1={980} x2={x} y2={y} stroke={P.gold} strokeOpacity={0.5} strokeWidth={3} />
            <circle cx={540 + Math.cos(a) * 380 * ((t / 30 + i / n) % 1)} cy={980 + Math.sin(a) * 380 * ((t / 30 + i / n) % 1)} r={5} fill={P.goldHot} />
            <rect x={x - 22} y={y - 16} width={44} height={32} rx={4} fill="#0b0e14" stroke={P.blue} strokeWidth={3} />
          </g>
        );
      })}
      <circle cx={540} cy={980} r={110} fill="#1a1206" stroke={P.goldHot} strokeWidth={6} style={{filter: `drop-shadow(0 0 30px ${P.amber})`}} />
      <path d="M 480 1010 L 600 1010 M 490 1000 L 490 950 M 520 1000 L 520 950 M 560 1000 L 560 950 M 590 1000 L 590 950 M 475 945 L 540 915 L 605 945 Z" stroke={P.goldHot} strokeWidth={6} fill="none" />
    </g>
  );
};

export const S4Breakthrough: React.FC = () => {
  const B = rel(BEATS.breakthrough, S.from);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {/* A: 2009 — an early terminal starts the system */}
      <Shot from={0} to={B.ledgerShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.9} cy="55%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} y={1000}>
              <Svg>
                <CRT x={540} y={1010} s={0.95} lines={LOG} p={tween(t, [6, B.live - 4 + 10], [0, 1])} t={t} size={44} color={P.amber} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['2009']} from={B.y2009 - 2} to={B.ledgerShot - 4} y={260} size={230} variant="impact" accent={[0]} tracking={0.04} />
      <Tag text="NETWORK LAUNCHED · JANUARY 2009" from={B.live - 4} to={B.ledgerShot - 4} y={560} />

      {/* B: cryptography + a shared ledger — blocks lock into a chain */}
      <Shot from={B.ledgerShot} to={B.hubShot}>
        {(t, dur) => {
          const built = tween(t, [B.ledger - B.ledgerShot - 16, B.txEnd - B.ledgerShot + 10], [0.6, 5.3]);
          const focus = X0 + BW / 2 + Math.max(0, built - 1) * (BW + GAP);
          return (
            <AbsoluteFill>
              <Bg glow={0.9} cy="52%" />
              <Svg>
                <CryptoGlyphs t={t} seed="b-gl" count={30} opacity={tween(t, [0, B.cryptography - B.ledgerShot + 10, dur], [0.3, 0.9, 0.35])} speed={1.5} />
              </Svg>
              <Camera zoom={tween(t, [0, dur], [1.15, 1.0], easeOut)} x={focus} y={1000}>
                <Svg>
                  <BlockChain x={X0} y={1000} built={built} count={7} seed="b-bc" bw={BW} gap={GAP} t={t} />
                </Svg>
              </Camera>
              <Dust count={30} seed="b2" color={P.goldHot} opacity={0.4} speed={0.3} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* C: not one central authority — computers across a network keep it running */}
      <Shot from={B.hubShot} to={S.dur + 8}>
        {(t, dur) => {
          const c = B.computers - B.hubShot;
          return (
            <AbsoluteFill>
              <Bg glow={0.8} tone="blue" cy="52%" />
              <Camera zoom={tween(t, [0, dur], [1.08, 1.0])} y={980}>
                <Svg>
                  <Hub o={tween(t, [c - 12, c + 4], [1, 0])} t={t} />
                  <NetworkGraph x={70} y={500} w={940} h={960} t={t} seed="b-net" build={tween(t, [c - 6, B.network - B.hubShot + 12], [0, 1])} verify={tween(t, [B.maintain - B.hubShot - 6, dur], [0, 1])} packets={28} />
                </Svg>
              </Camera>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['A NEW FINANCIAL', 'EXPERIMENT.']} from={B.computers} to={S.dur + 4} y={200} size={92} variant="rise" accent={[1]} />
    </AbsoluteFill>
  );
};
