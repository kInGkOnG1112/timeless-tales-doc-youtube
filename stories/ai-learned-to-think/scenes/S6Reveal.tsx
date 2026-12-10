import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, Flash, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Waveform} from '../../../src/engine/signal';
import {FONT} from '../../../src/engine/theme';
import {ChatWindow, CodeTyping, HeadNet, NeuralNet, PaintIn} from '../../../src/library/Digital';
import {Label, P, Tag, Title} from '../art/look';

const S = SCENES.reveal;

const PROMPT = 'Explain how a rainbow forms, simply.';
const ANSWER = 'Sunlight bends as it enters raindrops, splits into its colours, and reflects back toward your eyes.';

/** A 2×2 grid of capability tiles; each lights when its word is spoken. */
const Tile: React.FC<{x: number; y: number; on: number; label: string; children: React.ReactNode}> = ({x, y, on, label, children}) => (
  <g opacity={0.3 + 0.7 * on}>
    <rect x={x} y={y} width={430} height={430} rx={28} fill="#0b1430" stroke={on > 0.5 ? P.cyan : '#22365f'} strokeWidth={on > 0.5 ? 4 : 2} style={on > 0.5 ? {filter: `drop-shadow(0 0 16px rgba(92,242,255,${0.6 * on}))`} : undefined} />
    {children}
    <text x={x + 215} y={y + 400} textAnchor="middle" fill={on > 0.5 ? P.white : '#5a6b8f'} fontFamily={FONT.caption} fontWeight={800} fontSize={28} letterSpacing="0.3em">
      {label}
    </text>
  </g>
);

export const S6Reveal: React.FC = () => {
  const B = rel(BEATS.reveal, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: darkness, then the name */}
      <Shot from={0} to={B.netShot} fadeIn={0}>
        {(t) => {
          const glow = tween(t, [B.called - 10, B.name], [0, 1]);
          const after = tween(t, [B.name, B.name + 40], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: `radial-gradient(circle at 50% 46%, rgba(70,130,255,${0.45 * glow}), rgba(139,108,255,${0.18 * glow}) 30%, #000 62%)`}} />
              <Svg>
                <g opacity={0.5 * after}>
                  <HeadNet cx={540} cy={900} s={1.6} t={t} seed="r-head" count={170} build={after} />
                </g>
              </Svg>
              <Dust count={70} seed="r1" color={P.blueHot} opacity={0.7 * glow} speed={0.5} />
              <Flash at={B.name} dur={16} color="#cfe8ff" peak={0.9} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['ARTIFICIAL', 'INTELLIGENCE']} from={B.name} to={B.netShot - 4} y={760} size={112} variant="impact" font={FONT.reveal} weight={800} tracking={0.06} stagger={6} accent={[1]} />
      <Tag text="TERM COINED FOR DARTMOUTH, 1956" from={B.nameEnd + 2} to={B.netShot - 4} y={1060} />

      {/* B: inside the network — generative AI */}
      <Shot from={B.netShot} to={B.tilesShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, #1a2560, ${P.bg} 72%)`}} />
            <Camera zoom={tween(t, [0, dur], [1.25, 1.0], easeOut)} y={1000}>
              <Svg>
                <NeuralNet x={90} y={620} w={900} h={820} layers={[5, 8, 10, 8, 5]} t={t} seed="r-nn" activity={1} accent={P.violetHot} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['GENERATIVE AI']} from={B.generative - 2} to={B.tilesShot - 4} y={300} size={130} variant="impact" accent={[0]} tracking={0.04} />

      {/* C: text · images · audio · more */}
      <Shot from={B.tilesShot} to={B.chatShot}>
        {(t) => {
          const on = (at: number) => tween(t, [at - B.tilesShot - 4, at - B.tilesShot + 4], [0, 1]);
          const lines = ['def greet(name):', '    return f"Hi {name}!"'];
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, #121d46, ${P.bg} 72%)`}} />
              <Svg>
                <Tile x={90} y={430} on={on(B.text)} label="TEXT">
                  {[0, 1, 2, 3, 4].map((k) => (
                    <rect key={k} x={130} y={490 + k * 52} width={Math.min(350, 350 * tween(t, [B.text - B.tilesShot + k * 4, B.text - B.tilesShot + k * 4 + 10], [0, [1, 0.8, 0.95, 0.7, 0.5][k]]))} height={20} rx={10} fill={P.blueHot} opacity={0.8} />
                  ))}
                </Tile>
                <Tile x={560} y={430} on={on(B.images)} label="IMAGES">
                  <PaintIn x={600} y={470} w={350} h={290} p={tween(t, [B.images - B.tilesShot, B.images - B.tilesShot + 26], [0, 1])} seed="r-img" cells={22} />
                </Tile>
                <Tile x={90} y={900} on={on(B.audio)} label="AUDIO">
                  <Waveform x={305} y={1080} w={360} amp={0.25 + 0.6 * on(B.audio)} t={t} color={P.violetHot} />
                </Tile>
                <Tile x={560} y={900} on={on(B.more)} label="AND MORE">
                  <CodeTyping x={590} y={990} lines={lines} p={tween(t, [B.more - B.tilesShot, B.more - B.tilesShot + 20], [0, 1])} t={t} size={20} />
                </Tile>
              </Svg>
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* D: 2022 — a modern chat assistant (generic interface) */}
      <Shot from={B.chatShot} to={B.millionsShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, #172a66, ${P.bg} 72%)`}} />
            <Camera zoom={tween(t, [0, dur], [1.04, 1.0])} y={960}>
              <ChatWindow x={70} y={640} w={940} prompt={PROMPT} answer={ANSWER} typeP={tween(t, [0, 18], [0.3, 1])} answerP={tween(t, [26, dur - 4], [0, 1])} t={t} />
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['2022']} from={B.y2022 - 2} to={B.chatgpt - 4} y={260} size={170} variant="impact" accent={[0]} />
      <Title lines={['CHATGPT — 2022']} from={B.chatgpt - 2} to={B.millionsShot - 4} y={250} size={104} variant="impact" accent={[0]} tracking={0.04} />
      <Tag text="PUBLIC RELEASE · NOVEMBER 2022" from={B.chatgpt + 10} to={B.millionsShot - 4} y={420} />

      {/* E: into the hands of millions — screens light up everywhere */}
      <Shot from={B.millionsShot} to={S.dur + 8}>
        {(t, dur) => {
          const cols = 9;
          const rows = 15;
          const lit = tween(t, [4, dur * 0.75], [0.05, 1.05]);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, #0f1a44, ${P.bg} 75%)`}} />
              <Camera zoom={tween(t, [0, dur], [1.6, 1.0], easeOut)} y={960}>
                <Svg>
                  {Array.from({length: cols * rows}, (_, k) => {
                    const i = k % cols;
                    const j = Math.floor(k / cols);
                    const r = random(`r-ph-${k}`);
                    const d = Math.hypot(i - 4, j - 7) / 8.1;
                    const on = lit > d * 0.9 + r * 0.1;
                    const x = 70 + i * 110;
                    const y = 120 + j * 120;
                    return (
                      <g key={k}>
                        <rect x={x} y={y} width={60} height={104} rx={12} fill="#0b0f1a" stroke="#23314f" strokeWidth={2} />
                        {on && (
                          <>
                            <rect x={x + 5} y={y + 6} width={50} height={92} rx={8} fill={r < 0.3 ? '#2a3a8a' : '#17306a'} />
                            <rect x={x + 10} y={y + 20} width={30} height={10} rx={5} fill={P.blueHot} opacity={0.9} />
                            <rect x={x + 18} y={y + 40} width={32} height={10} rx={5} fill={P.violetHot} opacity={0.9} />
                          </>
                        )}
                      </g>
                    );
                  })}
                </Svg>
              </Camera>
              {/* keep the caption zone calm over the busy grid */}
              <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(3,5,11,0) 58%, rgba(3,5,11,0.88) 70%, rgba(3,5,11,0.88) 82%, rgba(3,5,11,0.2) 95%)'}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
