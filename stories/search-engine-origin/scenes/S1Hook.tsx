import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, Flash, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Caret} from '../../../src/library/Digital';
import {BrowserWindow, LinkGraph, ResultStack, SearchBox} from '../../../src/library/Web';
import {Bg, P, Provenance, Title} from '../art/look';
import {Glitch} from '../art/fx';

const S = SCENES.hook;
const QUERIES = ['how do airplanes fly', 'best pizza near me', 'why is the sky blue', 'learn to code', 'weather tomorrow', 'how to tie a tie', 'cheap flights', 'what is a black hole', 'translate hello', 'symptoms of flu', 'history of rome', 'easy dinner recipes'];

export const S1Hook: React.FC = () => {
  const B = rel(BEATS.hook, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: black → a glowing caret → the box draws around it → a question is typed */}
      <Shot from={0} to={B.wallShot} fadeIn={0}>
        {(t, dur) => {
          const box = tween(t, [16, 34], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <Bg glow={box * 0.8} cy="50%" />
              <Camera zoom={tween(t, [0, dur], [1.5, 1.18])} y={900}>
                <Svg>
                  {box < 0.05 ? (
                    <Caret x={530} y={928} h={56} t={t + 4} color={P.blueHot} />
                  ) : (
                    <g opacity={box}>
                      <SearchBox x={540 - 430 * box} y={900} w={860 * box} t={t} query={QUERIES[0]} p={tween(t, [36, dur - 4], [0, 1])} />
                    </g>
                  )}
                </Svg>
              </Camera>
              <Dust count={30} seed="h1" color={P.blueHot} opacity={0.4 * box} speed={0.3} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['BILLIONS OF SEARCHES.']} from={B.billions} to={B.wallShot + 14} y={360} size={96} variant="impact" accent={[0]} cool />

      {/* B: pull back: a wall of boxes, everyone typing at once; results stack in layers */}
      <Shot from={B.wallShot} to={B.pastShot}>
        {(t, dur) => {
          const z = tween(t, [0, dur], [1.0, 0.82], easeOut);
          return (
            <AbsoluteFill>
              <Bg glow={0.9} cy="48%" />
              <Camera zoom={z} y={980}>
                <Svg>
                  {QUERIES.slice(1, 10).map((q, i) => {
                    const row = Math.floor(i / 3);
                    const col = i % 3;
                    const st = i * 3;
                    return (
                      <g key={i} opacity={tween(t, [st, st + 10], [0, 0.5])}>
                        <SearchBox x={-150 + col * 470} y={520 + row * 140 + (col % 2) * 40} w={420} h={78} t={t + i * 3} query={q} p={tween(t, [st + 4, st + 34], [0, 1])} caret={false} />
                      </g>
                    );
                  })}
                  <g transform={`translate(0 ${tween(t, [0, dur], [0, -20])})`}>
                    <SearchBox x={140} y={1010} w={800} t={t} query={QUERIES[0]} glow={1.3} />
                    <ResultStack x={140} y={1100} w={800} seed="h-res" rows={4} reveal={tween(t, [6, 44], [0, 1])} rowH={118} best={0} />
                  </g>
                  {/* layers of results behind */}
                  {[0, 1].map((k) => (
                    <g key={k} opacity={tween(t, [20 + k * 12, 40 + k * 12], [0, 0.3 - k * 0.1])} transform={`translate(${(k + 1) * 46} ${-(k + 1) * 46})`}>
                      <ResultStack x={140} y={1100} w={800} seed={`h-res${k}`} rows={4} rowH={118} />
                    </g>
                  ))}
                </Svg>
              </Camera>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['ONE SIMPLE BOX.']} from={B.box - 4} to={B.pastShot - 2} y={300} size={104} variant="impact" accent={[0]} />

      {/* C: glitch back in time: the box breaks into a pile of 1990s browser windows */}
      <Shot from={B.pastShot} to={B.mazeShot} fadeIn={0}>
        {(t, dur) => {
          const g = tween(t, [0, 4, 14], [0.9, 0.7, 0]);
          return (
            <Glitch k={g} t={t}>
              <Bg glow={0.6} cy="50%" />
              <Camera zoom={tween(t, [0, dur], [1.08, 0.94])} y={1000} rotate={tween(t, [0, dur], [-1, 1])}>
                <Svg>
                  {Array.from({length: 14}, (_, i) => {
                    const st = i * 5;
                    return (
                      <BrowserWindow
                        key={i}
                        x={-60 + ((i * 263) % 760)}
                        y={400 + ((i * 197) % 640)}
                        w={480}
                        h={360}
                        seed={`h-bw${i}`}
                        rot={((i * 37) % 18) - 9}
                        loading={tween(t, [st + 2, st + 26], [0, 1])}
                        opacity={tween(t, [st, st + 4], [0, 1])}
                        active={i === 13}
                      />
                    );
                  })}
                </Svg>
              </Camera>
              <Provenance kind="recreation" detail="1990s WEB" opacity={tween(t, [10, 20], [0, 1])} />
            </Glitch>
          );
        }}
      </Shot>
      <Flash at={B.pastShot} dur={8} color="#cfe0ff" peak={0.5} />
      <Title lines={["BUT IT WASN'T", 'ALWAYS THIS EASY.']} from={B.but} to={B.mazeShot + 30} y={250} size={92} variant="rise" accent={[1]} />

      {/* D: pull back into an endless maze of links */}
      <Shot from={B.mazeShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.5} cy="55%" />
            <Camera zoom={tween(t, [0, dur], [2.2, 1.0], easeOut)} y={tween(t, [0, dur], [980, 1000])} rotate={tween(t, [0, dur], [6, 0])}>
              <Svg>
                <LinkGraph x={-160} y={260} w={1400} h={1500} seed="h-maze" n={90} t={t} build={tween(t, [0, dur * 0.7], [0.4, 1])} chaos={1} pageIcons color="#6f8fbf" edgeColor="#8aa6d0" />
              </Svg>
            </Camera>
            <Dust count={40} seed="h4" color={P.blueHot} opacity={0.4} speed={0.4} />
            <AbsoluteFill style={{opacity: tween(t, [dur - 8, dur + 6], [0, 1]), background: '#000'}} />
          </AbsoluteFill>
        )}
      </Shot>
    </AbsoluteFill>
  );
};
