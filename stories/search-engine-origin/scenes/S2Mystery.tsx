import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {mixPersonPose, P_LOOK, P_THINK, Person} from '../../../src/library/Person';
import {BrowserWindow, ResultStack, SearchBox, VintageMonitor} from '../../../src/library/Web';
import {Bg, P, Provenance, Tag, Title} from '../art/look';
import {Lab90s} from '../art/rooms';

const S = SCENES.mystery;

/** Retro result list inside a monitor (screen coords 480×360), scrolling by `scroll` px. */
const RetroResults: React.FC<{scroll: number; seed: string; rows?: number; reveal?: number; marks?: number}> = ({scroll, seed, rows = 9, reveal = 1, marks = 0}) => (
  <g>
    <rect x={0} y={0} width={480} height={360} fill="#ffffff" />
    <g transform={`translate(0 ${-scroll})`}>
      <ResultStack x={14} y={16} w={452} seed={seed} rows={rows} variant="retro" rowH={96} reveal={reveal} />
      {Array.from({length: rows}, (_, i) => {
        const v = Math.max(0, Math.min(1, marks * rows - i));
        return v > 0 ? (
          <g key={i} opacity={v} transform={`translate(430 ${50 + i * 96})`} stroke="#d02020" strokeWidth={7} strokeLinecap="round">
            <line x1={-16} y1={-16} x2={16} y2={16} />
            <line x1={16} y1={-16} x2={-16} y2={16} />
          </g>
        ) : null;
      })}
    </g>
  </g>
);

export const S2Mystery: React.FC = () => {
  const B = rel(BEATS.mystery, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: a 1990s computer lab, fluorescent light, beige monitors */}
      <Shot from={0} to={B.windowsShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.15, 1.02])} x={tween(t, [0, dur], [600, 520])} y={1000}>
              <Svg>
                <Lab90s t={t} id="m-lab" pageLoad={tween(t, [6, 50], [0, 1])} />
              </Svg>
            </Camera>
            <Dust count={50} seed="m1" color={P.blueHot} opacity={0.4} speed={0.2} />
            <Provenance kind="recreation" detail="1990s COMPUTER LAB" />
          </AbsoluteFill>
        )}
      </Shot>
      <Tag text="THE 1990s" from={B.y1990s - 4} to={B.windowsShot - 6} y={300} />

      {/* B: the web grows: browser windows multiply until they fill the frame */}
      <Shot from={B.windowsShot} to={B.userShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.6} />
            <Camera zoom={tween(t, [0, dur], [1.25, 0.8], easeOut)} y={1000}>
              <Svg>
                {Array.from({length: 36}, (_, i) => {
                  const st = Math.pow(i, 1.25) * 1.4;
                  const col = i % 6;
                  const row = Math.floor(i / 6);
                  return (
                    <BrowserWindow
                      key={i}
                      x={-260 + col * 280 + (row % 2) * 60}
                      y={250 + row * 250}
                      w={300}
                      h={230}
                      seed={`m-w${i}`}
                      rot={((i * 41) % 10) - 5}
                      loading={tween(t, [st + 3, st + 16], [0, 1])}
                      opacity={tween(t, [st, st + 3], [0, 1])}
                    />
                  );
                })}
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['THE INTERNET', 'WAS GROWING.']} from={B.windowsShot + 4} to={B.userShot - 2} y={260} size={104} variant="impact" accent={[1]} cool />

      {/* C: a lone user, a screen of useless results */}
      <Shot from={B.userShot} to={B.enginesShot}>
        {(t, dur) => {
          const d = B.difficult - B.userShot;
          const pose = mixPersonPose(P_LOOK, P_THINK, tween(t, [d - 6, d + 10], [0, 1]));
          return (
            <AbsoluteFill>
              <Bg glow={0.8} cx="62%" cy="52%" />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} x={600} y={1000}>
                <Svg>
                  <VintageMonitor x={700} y={960} s={0.95} id="m-user-mon" keyboard>
                    <RetroResults scroll={tween(t, [0, dur], [0, 380])} seed="m-bad" rows={9} marks={tween(t, [10, dur], [0, 1])} />
                  </VintageMonitor>
                  <Person x={150} y={1500} s={1.0} pose={pose} outfit="modern" id="m-user" rim={P.blueHot} />
                </Svg>
              </Camera>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['FINDING INFORMATION', 'WAS HARD.']} from={B.useful - 4} to={B.enginesShot + 2} y={230} size={88} variant="rise" accent={[1]} />

      {/* D: search engines existed: a 1990s search page floods with results */}
      <Shot from={B.enginesShot} to={B.rankShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.7} />
            <Camera zoom={tween(t, [0, dur], [1.35, 1.2])} y={940}>
              <Svg>
                <VintageMonitor x={540} y={940} s={1.0} id="m-eng">
                  <rect x={0} y={0} width={480} height={360} fill="#ffffff" />
                  <text x={240} y={44} textAnchor="middle" fontFamily='"Times New Roman", serif' fontSize={28} fontWeight={700} fill="#000080">
                    WEB SEARCH
                  </text>
                  <SearchBox x={30} y={86} w={420} h={40} t={t} variant="retro" query="learn guitar" p={tween(t, [2, 16], [0, 1])} />
                  <g transform={`translate(0 ${-tween(t, [18, dur], [0, 300])})`}>
                    <ResultStack x={20} y={120} w={440} seed="m-flood" rows={9} variant="retro" rowH={70} reveal={tween(t, [16, 30], [0, 1])} />
                  </g>
                </VintageMonitor>
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* E: which websites deserve to come first? rows shuffle without order */}
      <Shot from={B.rankShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const step = Math.floor(t / 14);
          const order = (k: number) => [0, 1, 2, 3, 4].map((_, i) => i).sort((x, y) => Math.sin(x * 12.9 + k * 7.1) - Math.sin(y * 12.9 + k * 7.1));
          const p = (t % 14) / 14;
          const settle = tween(t, [B.challenge - B.rankShot - 6, B.challenge - B.rankShot + 10], [1, 0.25]);
          return (
            <AbsoluteFill>
              <Bg glow={0.7} tone="amber" cy="55%" />
              <Camera zoom={tween(t, [0, dur], [1.05, 1.12])} y={1000}>
                <Svg>
                  <ResultStack x={120} y={700} w={840} seed="m-rank" rows={5} from={order(step)} to={order(step + 1)} p={p} t={t} jitter={settle} rowH={140} />
                  <g opacity={tween(t, [B.first - B.rankShot - 4, B.first - B.rankShot + 6], [0, 1])}>
                    <rect x={100} y={680} width={880} height={142} rx={22} fill="none" stroke={P.amber} strokeWidth={5} strokeDasharray="18 12" />
                    <text x={540} y={640} textAnchor="middle" fontFamily={FONT.headline} fontWeight={700} fontSize={72} fill={P.amberHot} letterSpacing="0.06em" style={{filter: 'drop-shadow(0 0 16px rgba(255,170,60,0.7))'}}>
                      #1 = ?
                    </text>
                  </g>
                </Svg>
              </Camera>
              <AbsoluteFill style={{opacity: tween(t, [dur - 8, dur + 6], [0, 1]), background: '#000'}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};

