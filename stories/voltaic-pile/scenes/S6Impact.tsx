import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {CRT} from '../../../src/library/Computing';
import {Laptop} from '../../../src/library/Digital';
import {VoltaicPile} from '../../../src/library/Energy';
import {Candlestick, Smartphone} from '../../../src/library/Phones';
import {TelegraphKey} from '../../../src/library/Props';
import {Coil} from '../../../src/library/Workshop';
import {CityNight} from '../../../src/library/World';
import {P, Provenance, Tag, Title} from '../art/look';

const S = SCENES.impact;

/** A 19th-century galvanometer: a brass ring dial with a swinging needle. */
const Galvanometer: React.FC<{x: number; y: number; s?: number; swing: number}> = ({x, y, s = 1, swing}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={110} width={300} height={40} rx={8} fill="#3b2716" />
    <circle r={140} fill="#1a1410" stroke="#b08a4a" strokeWidth={14} />
    <circle r={118} fill="#e4d6b4" opacity={0.92} />
    {Array.from({length: 13}, (_, i) => {
      const a = ((-60 + i * 10) * Math.PI) / 180 - Math.PI / 2;
      return <line key={i} x1={Math.cos(a) * 96} y1={Math.sin(a) * 96} x2={Math.cos(a) * 110} y2={Math.sin(a) * 110} stroke="#3a2a18" strokeWidth={i % 6 === 0 ? 4 : 2} />;
    })}
    <g transform={`rotate(${swing})`}>
      <line x1={0} y1={10} x2={0} y2={-104} stroke="#1a1410" strokeWidth={5} strokeLinecap="round" />
    </g>
    <circle r={10} fill="#b08a4a" />
  </g>
);

/** The quick cuts: telegraph → telephone → computer → phone (each centred, with a short label). */
const ERAS = ['TELEGRAPH', 'TELEPHONE', 'COMPUTING', 'TODAY'];

export const S6Impact: React.FC = () => {
  const B = rel(BEATS.impact, S.from);
  const cut = (B.cityShot - B.cutsShot) / 4;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: from the pile to the first electrical laboratories: coil and galvanometer */}
      <Shot from={0} to={B.cutsShot}>
        {(t, dur) => (
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #2a2016, #070605 72%)'}}>
            <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} x={540} y={980}>
              <Svg>
                <rect x={-200} y={1180} width={1480} height={900} fill="#22160c" />
                <VoltaicPile x={200} y={1200} s={0.85} t={t} orbit={1.2} flow={1} glow={0.5} wire={1} id="i-pile" />
                <Coil x={560} y={1190} s={1.4} glow={0.4} id="i-coil" />
                <Galvanometer x={830} y={1060} s={0.75} swing={-28 + 8 * Math.sin(t * 0.15)} />
              </Svg>
            </Camera>
            <LightBeam x={540} y={-100} angle={0} length={1500} spread={26} color={P.goldHot} opacity={0.2} />
            <Dust count={40} seed="i1" color={P.goldHot} opacity={0.4} speed={0.25} />
            <Provenance kind="recreation" detail="19th-CENTURY LAB" />
          </AbsoluteFill>
        )}
      </Shot>

      {/* B: quick cuts through what came after */}
      {ERAS.map((era, i) => {
        const a = Math.round(B.cutsShot + i * cut);
        const b = Math.round(B.cutsShot + (i + 1) * cut);
        return (
          <React.Fragment key={era}>
            <Shot from={a} to={b} fadeIn={3} fadeOut={3}>
              {(t, dur) => (
                <AbsoluteFill style={{background: i < 2 ? 'radial-gradient(ellipse at 50% 55%, #2a2016, #070605 70%)' : 'radial-gradient(ellipse at 50% 55%, #121d2c, #04060a 70%)'}}>
                  <Camera zoom={tween(t, [0, dur], [1.0, 1.08])} y={960}>
                    <Svg>
                      {i === 0 && <TelegraphKey x={540} y={980} s={1.0} down={t % 12 < 5 ? 1 : 0} glow={0.6} />}
                      {i === 1 && (
                        <g transform="translate(540 940) scale(1.3)">
                          <Candlestick />
                        </g>
                      )}
                      {i === 2 && <CRT x={540} y={920} s={1.2} lines={['RUN', 'READY.']} p={tween(t, [0, dur], [0.2, 1])} t={t} />}
                      {i === 3 && (
                        <g>
                          <Laptop x={440} y={980} s={0.9} id="i-lap" />
                          <Smartphone x={800} y={1000} s={0.8} screen={1} />
                        </g>
                      )}
                    </Svg>
                  </Camera>
                  <Dust count={30} seed={`i2-${i}`} color={i < 2 ? P.goldHot : P.blueHot} opacity={0.4} speed={0.4} />
                </AbsoluteFill>
              )}
            </Shot>
            <Tag text={era} from={a + 2} to={b - 2} y={1250} cool={i >= 2} />
          </React.Fragment>
        );
      })}

      <Title lines={['FROM A SIMPLE', 'EXPERIMENT...']} from={B.invention - 6} to={B.cityShot - 2} y={200} size={100} variant="rise" accent={[1]} />

      {/* C: a city at night, pulling back: a world powered by discovery */}
      <Shot from={B.cityShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const lights = tween(t, [0, 40], [0.3, 1], easeOut);
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.9, 1.0], easeOut)} x={540} y={tween(t, [0, dur], [1180, 980], easeOut)}>
                <Svg>
                  <CityNight t={t} id="i-city" lights={lights} horizon={1420} />
                </Svg>
              </Camera>
              <Dust count={50} seed="i3" color={P.goldHot} opacity={0.35} speed={0.3} />
              <AbsoluteFill style={{background: '#000', opacity: tween(t, [B.technologyEnd - B.cityShot + 6, dur - 4], [0, 1])}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['...TO A WORLD POWERED', 'BY DISCOVERY.']} from={B.shape - 6} to={S.dur - 10} y={220} size={84} variant="serif" accent={[1]} font={FONT.reveal} weight={800} />
    </AbsoluteFill>
  );
};
