import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {Candle, NotebookPage} from '../../../src/library/Props';
import {Hand, PlainDiscs, SampleTray, Tallies} from '../art/lab';
import {P, Provenance, Title} from '../art/look';

const S = SCENES.discovery;
/** A dramatised record of repeated trials (generic, not a quotation). */
const TRIALS = ['Trial I', 'Trial II', 'Trial III', 'Again.', 'And again.'];

export const S3Discovery: React.FC = () => {
  const B = rel(BEATS.discovery, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: something unusual: different materials, side by side in a tray; a hand moves between them */}
      <Shot from={0} to={B.stackShot}>
        {(t, dur) => {
          const pick = Math.min(5, Math.floor(tween(t, [B.unusual - 10, dur], [0, 5.99], (v) => v)));
          const cx = -210 + (pick % 3) * 210;
          const cy = -50 + Math.floor(pick / 3) * 110;
          return (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2c1d10, #0a0705 72%)'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.12])} y={tween(t, [0, dur], [960, 1000])}>
                <Svg>
                  <rect x={-200} y={-200} width={1480} height={2400} fill="#20150c" />
                  <SampleTray x={540} y={1000} s={1.3} pick={pick} id="d-tray" />
                  <Hand x={540 + cx * 1.3 + 320} y={1000 + cy * 1.3 - 140} s={0.75} rot={-30} flip grip={0.35} />
                  <Candle x={900} y={600} s={1.1} t={t} seed={6} />
                </Svg>
              </Camera>
              <Dust count={40} seed="d1" color={P.candle} opacity={0.4} speed={0.2} />
              <Provenance kind="recreation" detail="MATERIALS" />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* B: a particular arrangement: plain discs stacked by hand (shallow focus, framed tight) */}
      <Shot from={B.stackShot} to={B.notebookShot}>
        {(t, dur) => {
          const n = tween(t, [0, dur - 10], [3, 9], (v) => v);
          const place = (n % 1) as number;
          return (
            <AbsoluteFill style={{background: '#0b0806'}}>
              <AbsoluteFill style={{filter: 'blur(11px)'}}>
                <Camera zoom={3.0} x={640} y={tween(t, [0, dur], [1020, 980])}>
                  <Svg>
                    <rect x={-200} y={1120} width={1480} height={900} fill="#2a1a0e" />
                    <PlainDiscs x={540} y={1120} n={n} />
                    <Hand x={tween(place, [0, 0.6, 1], [820, 700, 740])} y={1120 - Math.floor(n) * 22 - 40} s={0.6} rot={-4} flip grip={0.5} />
                  </Svg>
                </Camera>
              </AbsoluteFill>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, rgba(255,199,122,0.1), rgba(0,0,0,0) 35%, rgba(0,0,0,0.75) 80%)'}} />
              <Provenance kind="recreation" detail="AN ARRANGEMENT" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['A SIMPLE', 'ARRANGEMENT.']} from={B.arranging - 4} to={B.notebookShot - 2} y={230} size={108} variant="rise" accent={[1]} />

      {/* C: again and again: trial after trial in the notebook, the tallies growing */}
      <Shot from={B.notebookShot} to={S.dur + 8}>
        {(t, dur) => {
          const w = tween(t, [2, dur - 12], [0, 1], (v) => v);
          return (
            <AbsoluteFill style={{background: '#0a0705'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.14])} x={540} y={tween(t, [0, dur], [920, 1000])}>
                <Svg>
                  <rect x={-200} y={-200} width={1480} height={2400} fill="#1e140c" />
                  <NotebookPage x={540} y={980} s={0.95} rot={2} write={w} lines={TRIALS} font={FONT.hand} sketch={1} drawing={<Tallies n={tween(t, [10, dur - 10], [0, 13], easeOut)} x={-200} y={-60} />} id="d-nb" />
                  <Candle x={960} y={560} s={1.1} t={t} seed={7} />
                </Svg>
              </Camera>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 85% 25%, rgba(255,199,122,0.12), rgba(0,0,0,0) 40%), radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 85%)'}} />
              <Provenance kind="recreation" detail="NOTEBOOK" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['AN EXTRAORDINARY', 'RESULT.']} from={B.produced - 4} to={S.dur - 2} y={220} size={98} variant="serif" accent={[1]} />
    </AbsoluteFill>
  );
};
