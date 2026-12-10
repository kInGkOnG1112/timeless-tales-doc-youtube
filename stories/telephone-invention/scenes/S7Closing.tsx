import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Curtain, Dust, tween, ease, easeOut} from '../../../src/engine/fx';
import {GlowWire, SoundRings, Waveform} from '../../../src/engine/signal';
import {Headline} from '../../../src/engine/Headline';
import {Brick, Candlestick, EraLabel, Rotary, Smartphone} from '../../../src/library/Phones';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {ASSET} from '../timing';
import {C} from '../../../src/engine/theme';

const S = SCENES.closing;
const GAP = 620;
const ERAS = ['1876', 'EARLY 1900s', 'MID 1900s', '1980s', 'TODAY'];

export const S7Closing: React.FC = () => {
  const B = rel(BEATS.closing, S.from);
  const endA = B.sometimes - 6;
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: from a wire to the pocket — a timeline of telephones */}
      <Shot from={0} to={endA} fadeIn={10}>
        {(t) => {
          const p = tween(t, [6, B.pockets + 6], [0, 4], ease);
          const camX = 540 + p * GAP;
          return (
            <Camera zoom={1} x={camX} y={900}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #1e160e, #030303 70%)', width: 5000, left: -1000}} />
              {/* the 1876 instrument, as the archival illustration in a small gold frame */}
              <div style={{position: 'absolute', left: 540 - 170, top: 900 - 290, width: 340, height: 520, border: `6px solid ${C.gold}`, boxShadow: '0 0 60px rgba(232,185,96,0.25)', overflow: 'hidden'}}>
                <Img src={staticFile(ASSET + 'historical-photos/liquid-transmitter-1876.png')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.6) brightness(0.9)'}} />
              </div>
              <Svg>
                <GlowWire pts={[[540, 1260], [540 + 3 * GAP, 1260]]} reveal={tween(p, [0, 3], [0, 1], (x) => x)} glow={0.5} id="tl" color={C.gold} width={4} />
                {/* last segment fades: the wire gives way to wireless */}
                {[Candlestick, Rotary, Brick].map((Item, i) => {
                  const k = i + 1;
                  const near = 1 - Math.min(1, Math.abs(p - k));
                  return (
                    <g key={i} transform={`translate(${540 + k * GAP} 920) scale(${0.9 + near * 0.25})`} opacity={0.35 + near * 0.65}>
                      <Item />
                    </g>
                  );
                })}
                <Smartphone x={540 + 4 * GAP} y={900} s={0.62 + Math.max(0, p - 3) * 0.15} screen={tween(p, [3.4, 4], [0, 1])}>
                  <Waveform x={0} y={0} w={300} amp={0.6} t={t} />
                </Smartphone>
                {ERAS.map((e, i) => (
                  <g key={e} transform={`translate(${540 + i * GAP} 1340)`}>
                    <EraLabel text={e} y={0} opacity={0.4 + 0.6 * (1 - Math.min(1, Math.abs(p - i)))} />
                  </g>
                ))}
              </Svg>
              <Dust count={40} seed="s7a" color={C.goldHot} opacity={0.4} speed={-1.5} />
            </Camera>
          );
        }}
      </Shot>

      {/* B: a glowing phone in the dark; a voice that refuses to stay silent */}
      <Shot from={endA} to={B.final + 6}>
        {(t, dur) => {
          const v = B.voice - endA;
          const amp = tween(t, [v - 4, v + 8], [0.25, 1]);
          return (
            <Camera zoom={tween(t, [0, dur], [1.0, 1.12], ease)} y={880}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, #14181f, #000 60%)'}} />
              <Svg>
                <SoundRings x={540} y={880} t={t - v} count={6} period={12} max={520} arc={360} color={C.goldHot} opacity={0.6} />
                <Smartphone x={540} y={880} s={1.05} screen={tween(t, [0, 14], [0.6, 1], easeOut)}>
                  <Waveform x={0} y={0} w={320} amp={amp} t={t} color={C.goldHot} />
                </Smartphone>
              </Svg>
              <Dust count={60} seed="s7b" color={C.goldHot} opacity={0.5} speed={0.5} />
            </Camera>
          );
        }}
      </Shot>

      {/* C: final card */}
      <Shot from={B.final} to={S.dur + 30} fadeIn={12}>
        {() => <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 46%, #1e160e, #000 65%)'}} />}
      </Shot>
      <Headline lines={['FROM A', 'SIMPLE WIRE...']} from={8} to={B.pockets - 10} y={170} size={100} accent={[1]} variant="rise" />
      <Headline lines={['...TO A', 'CONNECTED WORLD.']} from={B.pockets - 6} to={endA - 2} y={170} size={100} accent={[1]} />
      <Headline lines={['HISTORY', 'CHANGES', 'EVERYTHING.']} from={B.final + 4} to={S.dur + 40} y={700} size={130} accent={[2]} stagger={7} />
      <Curtain a={S.dur - 16} b={S.dur} out />
    </AbsoluteFill>
  );
};
