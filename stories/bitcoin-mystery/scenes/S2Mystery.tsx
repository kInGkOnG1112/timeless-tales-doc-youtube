import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeIn, easeOut, flicker, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {BankFacade, CitySkyline, CryptoGlyphs, ForumWindow, Newsprint, NewsTV, OldMonitor, Ticker, TradingScreen} from '../../../src/library/Finance';
import {P_LOOK, P_STAND, Person, Seat} from '../../../src/library/Person';
import {Bg, P, Title} from '../art/look';

const S = SCENES.mystery;

export const S2Mystery: React.FC = () => {
  const B = rel(BEATS.mystery, S.from);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {/* A: 2008 — the financial district at night */}
      <Shot from={0} to={B.screensShot}>
        {(t) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: 'linear-gradient(180deg, #02040a 0%, #0a1222 45%, #1c1208 70%, #050403 100%)'}} />
            <Svg>
              <g transform={`translate(${-t * 0.3} 0)`}>
                <CitySkyline y={1260} seed="m-far" layer="far" lit={0.35} t={t} />
              </g>
              <g transform={`translate(${-t * 0.7} 0)`}>
                <CitySkyline y={1340} seed="m-mid" layer="mid" lit={0.45} t={t} />
              </g>
              <g transform={`translate(${-60 - t * 1.4} 0)`}>
                <CitySkyline y={1480} seed="m-near" layer="near" lit={0.3} t={t} />
              </g>
              <Ticker y={1660} t={t} />
            </Svg>
            <Dust count={30} seed="m1" color={P.amber} opacity={0.35} speed={0.2} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['2008']} from={B.y2008 - 2} to={B.screensShot - 4} y={300} size={230} variant="impact" accent={[0]} tracking={0.04} />

      {/* B: a major financial crisis — screens full of falling lines */}
      <Shot from={B.screensShot} to={B.trustShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(255,60,40,${0.12 * flicker(t, 5, 0.5)}), #050403 70%)`}} />
            <Camera zoom={tween(t, [0, dur], [1.12, 1.0], easeOut)} y={960}>
              <Svg>
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <TradingScreen key={i} x={50 + (i % 2) * 500} y={400 + Math.floor(i / 2) * 340} w={480} h={310} t={t + i * 9} seed={`m-ts${i}`} fall={tween(t, [0, B.crisis - B.screensShot + 10], [0.3, 1])} label={['INDEX', 'BANKS', 'CREDIT', 'HOUSING', 'MARKETS', 'RATES'][i]} />
                ))}
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* C: trust shaken — the bank façade fractures, newspapers pile up */}
      <Shot from={B.trustShot} to={B.tvShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.8} cy="60%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.08])} y={1000} shake={tween(t, [B.shaken - B.trustShot - 2, B.shaken - B.trustShot + 6, B.shaken - B.trustShot + 18], [0, 0.6, 0])}>
              <Svg>
                <BankFacade x={540} y={1300} s={1.25} crack={tween(t, [B.shaken - B.trustShot - 6, B.shaken - B.trustShot + 12], [0, 1], easeOut)} />
                {[0, 1, 2].map((i) => {
                  const land = tween(t, [8 + i * 10, 26 + i * 10], [0, 1], easeIn);
                  return <Newsprint key={i} x={[300, 760, 540][i]} y={-500 + land * ([1150, 1200, 1250][i] + 500)} w={380} h={500} seed={`m-np${i}`} rot={[-14, 11, -3][i] * (1 - 0.4 * land)} section={['MARKETS', 'FINANCE', 'BUSINESS'][i]} />;
                })}
              </Svg>
            </Camera>
            <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(5,4,3,0) 62%, rgba(5,4,3,0.85) 72%, rgba(5,4,3,0.85) 82%, rgba(5,4,3,0.3) 95%)'}} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['THE WORLD WAS', 'LOSING TRUST.']} from={B.trust - 2} to={B.postShot - 4} y={220} size={96} variant="rise" accent={[1]} />

      {/* D: people watching the financial news */}
      <Shot from={B.tvShot} to={B.postShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: `radial-gradient(ellipse at 66% 46%, rgba(80,140,255,${0.25 * flicker(t, 2, 0.6)}), #04060c 55%, #000 85%)`}} />
            <Camera zoom={tween(t, [0, dur], [1.08, 1.0])} y={1000}>
              <Svg>
                <NewsTV x={720} y={860} s={0.95}>
                  <TradingScreen x={-250} y={-145} w={500} h={230} t={t} seed="m-tv" fall={1} label="MARKETS" />
                </NewsTV>
                <rect x={-100} y={1320} width={1300} height={600} fill="#030305" />
                <Seat x={220} y={1300} s={0.8} color="#050608" rim="#1d2a44" />
                <Person x={220} y={1300} s={0.8} pose={P_LOOK} outfit="modern" id="m-v1" rim={P.blueHot} />
                <Person x={470} y={1160} s={0.78} pose={P_STAND} outfit="researcher" id="m-v2" rim={P.blue} opacity={0.95} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* E: a mysterious idea, circulating online — an anonymous post on an old monitor */}
      <Shot from={B.postShot} to={S.dur + 8}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.9} cy="50%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.3], easeOut)} y={960}>
              <Svg>
                <CryptoGlyphs t={t} seed="m-gl" count={18} opacity={0.35} />
                <OldMonitor x={540} y={900} s={1.5} id="m-mon" tower={false}>
                  <ForumWindow x={-205} y={-135} w={410} lines={3} p={tween(t, [6, B.online - B.postShot], [0, 1])} seed="m-post" title="NEW POST" />
                </OldMonitor>
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
    </AbsoluteFill>
  );
};
