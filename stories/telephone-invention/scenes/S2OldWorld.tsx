import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, Layer, LightBeam, PaperBg, tween, ease, easeOut} from '../../../src/engine/fx';
import {GlowWire} from '../../../src/engine/signal';
import {Headline, Kicker} from '../../../src/engine/Headline';
import {DustKick, Rider, Street} from '../../../src/library/World';
import {Calendar, Clock, Letter, TelegraphKey} from '../../../src/library/Props';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {C, FONT} from '../../../src/engine/theme';

const S = SCENES.oldworld;

/** Morse-ish on/off pattern for the telegraph key (deterministic). */
const morse = (t: number) => {
  const pattern = [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0];
  return pattern[Math.floor(t / 3) % pattern.length];
};

export const S2OldWorld: React.FC = () => {
  const B = rel(BEATS.oldworld, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: dusk street of a 19th-century town, a messenger gallops through */}
      <Shot from={0} to={B.letter} fadeIn={0}>
        {(t, dur) => {
          const pan = tween(t, [0, dur], [-60, 80]);
          const riderX = tween(t, [6, dur + 6], [-300, 1400], (x) => x);
          return (
            <Camera zoom={tween(t, [0, dur], [1.12, 1.04])} x={540} y={1050}>
              <AbsoluteFill style={{background: 'linear-gradient(180deg, #120d14 0%, #3a2418 55%, #6a3a1c 70%, #1a1008 100%)'}} />
              <Layer depth={0.15} panX={pan}>
                <Svg>
                  <Street frame={t} layer="far" />
                </Svg>
              </Layer>
              <Layer depth={0.45} panX={pan}>
                <Svg>
                  <Street frame={t} layer="mid" />
                </Svg>
              </Layer>
              <Layer depth={0.8} panX={pan}>
                <Svg>
                  <Street frame={t} layer="near" lamp={0.9 + 0.1 * Math.sin(t / 5)} />
                  <DustKick x={riderX - 120} y={1540} frame={t} seed="dk" />
                  <Rider x={riderX} y={1560} s={0.95} phase={t * 0.55} rim={C.amber} />
                </Svg>
              </Layer>
              <Dust count={50} seed="s2d" color={C.amberHot} opacity={0.5} speed={0.8} area={{x: 0, y: 900, w: 1080, h: 900}} />
            </Camera>
          );
        }}
      </Shot>

      {/* B: a handwritten letter is folded and sealed */}
      <Shot from={B.letter} to={B.telegraph}>
        {(t, dur) => {
          const sealAt = B.seal - B.letter;
          return (
            <Camera zoom={tween(t, [0, dur], [1.0, 1.12])} y={900}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #4a3320, #0c0805 75%)'}} />
              <PaperBg style={{opacity: 0.12, mixBlendMode: 'overlay'}} />
              <LightBeam x={820} y={-100} angle={-22} length={1900} spread={40} opacity={0.35} />
              <Svg>
                <Letter x={540} y={1020} s={1.1} write={tween(t, [0, sealAt - 8], [0.35, 1])} fold={tween(t, [sealAt - 14, sealAt - 2], [0, 1])} seal={tween(t, [sealAt, sealAt + 6], [0, 1], easeOut)} />
              </Svg>
            </Camera>
          );
        }}
      </Shot>

      {/* C: a telegraph key taps coded signals down a wire */}
      <Shot from={B.telegraph} to={B.distance}>
        {(t, dur) => {
          const on = morse(t);
          const pts: [number, number][] = [
            [770, 960],
            [900, 900],
            [1200, 880],
          ];
          return (
            <Camera zoom={tween(t, [0, dur], [1.15, 1.02])} x={tween(t, [0, dur], [480, 600])} y={1000}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 55%, #3a2a1a, #060504 70%)'}} />
              <Svg>
                <TelegraphKey x={480} y={1060} s={1.15} down={on} glow={on} />
                <GlowWire pts={pts} glow={on ? 1 : 0.2} id="tg" color={C.signal} width={4} />
                {/* light dots/dashes sent down the line */}
                {Array.from({length: 8}).map((_, i) => {
                  const k = t - i * 6;
                  if (k < 0 || !morse(k)) return null;
                  const p = (k % 48) / 48;
                  return <circle key={i} cx={770 + p * 520} cy={960 - p * 80} r={10} fill={C.goldHot} opacity={1 - p} />;
                })}
              </Svg>
              <Kicker text="· — ·   — — ·   · · —" from={6} to={dur} y={600} />
            </Camera>
          );
        }}
      </Shot>

      {/* D: long distances — a route crawling across an old map */}
      <Shot from={B.distance} to={B.hours - 4}>
        {(t, dur) => {
          const route: [number, number][] = [
            [200, 1300],
            [330, 1150],
            [300, 980],
            [480, 860],
            [640, 900],
            [760, 720],
            [900, 600],
          ];
          const p = tween(t, [0, dur], [0, 0.55], ease);
          return (
            <Camera zoom={tween(t, [0, dur], [1.2, 1.0])} x={tween(t, [0, dur], [360, 560])} y={tween(t, [0, dur], [1150, 940])}>
              <AbsoluteFill style={{background: '#2a1d10'}} />
              <PaperBg style={{opacity: 0.9, filter: 'sepia(0.9) brightness(0.55) contrast(1.1)'}} />
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0), rgba(0,0,0,0.75) 80%)'}} />
              <Svg>
                {/* coast / rivers */}
                <path d="M -40 520 Q 200 600 260 760 T 520 1040 T 980 1400 L 1200 1400" stroke="#3a2a18" strokeWidth={6} fill="none" opacity={0.7} />
                <path d="M 600 300 Q 640 520 720 640 T 1000 1000" stroke="#4a5a6a" strokeWidth={5} fill="none" opacity={0.5} />
                {Array.from({length: 40}).map((_, i) => (
                  <path key={i} d={`M ${random(`m${i}`) * 1080} ${300 + random(`mm${i}`) * 1300} l 14 -24 l 14 24`} stroke="#3a2a18" strokeWidth={3} fill="none" opacity={0.45} />
                ))}
                <path d={route.map((q, i) => `${i ? 'L' : 'M'} ${q[0]} ${q[1]}`).join(' ')} stroke="#2a1608" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" fill="none" />
                <GlowWire pts={route} reveal={p} glow={0.5} id="map" color={C.amber} width={5} />
                {[route[0], route[route.length - 1]].map(([x, y], i) => (
                  <g key={i}>
                    <circle cx={x} cy={y} r={18} fill="#7a1a14" />
                    <circle cx={x} cy={y} r={34} fill="none" stroke="#7a1a14" strokeWidth={4} />
                  </g>
                ))}
                <text x={200} y={1370} textAnchor="middle" fontFamily={FONT.serifItalic} fontSize={44} fill="#2a1608">
                  here
                </text>
                <text x={900} y={540} textAnchor="middle" fontFamily={FONT.serifItalic} fontSize={44} fill="#2a1608">
                  there
                </text>
              </Svg>
            </Camera>
          );
        }}
      </Shot>

      {/* E: hours → days → weeks */}
      <Shot from={B.hours - 4} to={S.dur + 8}>
        {(t, dur) => {
          const daysAt = B.days - B.hours + 4;
          const weeksAt = B.weeks - B.hours + 4;
          const spin = tween(t, [0, daysAt], [0, 3], (x) => x);
          const showCal = t >= daysAt - 4;
          return (
            <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} y={940}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2a1d12, #050403 75%)'}} />
              <Svg>
                {!showCal && <Clock x={540} y={960} r={300} hour={spin / 12 + 0.3} minute={spin} />}
                {showCal && (
                  <g transform={`translate(540 960) scale(${tween(t, [daysAt - 4, daysAt + 6], [0.85, 1], easeOut)}) translate(-540 -960)`}>
                    {t < weeksAt ? (
                      <Calendar x={540} y={960} label={String(1 + Math.floor((t - daysAt) / 4))} next={String(2 + Math.floor((t - daysAt) / 4))} peel={((t - daysAt) % 4) / 4} />
                    ) : (
                      <Calendar x={540} y={960} label="WK 2" next="WK 3" peel={tween(t, [weeksAt + 6, weeksAt + 20], [0, 1])} />
                    )}
                  </g>
                )}
              </Svg>
            </Camera>
          );
        }}
      </Shot>

      <Kicker text="The 1800s" from={B.y1800s - 6} to={B.letter - 6} y={420} />
      <Headline lines={['THE WORLD WAS', 'DISCONNECTED.']} from={B.y1800s} to={B.letter - 4} y={150} size={100} accent={[1]} />
      <Headline lines={['MESSAGES', 'TOOK TIME.']} from={B.hours} to={S.dur - 6} y={180} size={110} accent={[1]} variant="rise" />
    </AbsoluteFill>
  );
};
