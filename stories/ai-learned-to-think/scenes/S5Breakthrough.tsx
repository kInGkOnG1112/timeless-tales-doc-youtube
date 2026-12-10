import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, Flash, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Waveform} from '../../../src/engine/signal';
import {FONT} from '../../../src/engine/theme';
import {Mainframe} from '../../../src/library/Computing';
import {CodeTyping, DataStream, NeuralNet, PaintIn, ServerCorridor} from '../../../src/library/Digital';
import {Label, P, Title} from '../art/look';

const S = SCENES.breakthrough;
type Pt = [number, number];

/** Streams from every edge of the frame converging on a bright core at (540, 980). */
const streams: Pt[][] = Array.from({length: 16}, (_, i) => {
  const a = (i / 16) * Math.PI * 2;
  const r0 = 1300;
  const start: Pt = [540 + Math.cos(a) * r0, 980 + Math.sin(a) * r0];
  const mid: Pt = [540 + Math.cos(a + 0.5) * 520, 980 + Math.sin(a + 0.5) * 520];
  return Array.from({length: 24}, (_, k) => {
    const u = k / 23;
    return [(1 - u) ** 2 * start[0] + 2 * (1 - u) * u * mid[0] + u * u * 540, (1 - u) ** 2 * start[1] + 2 * (1 - u) * u * mid[1] + u * u * 980] as Pt;
  });
});

/** A recognition bracket that locks onto a tile. */
const Lock: React.FC<{x: number; y: number; w: number; h: number; p: number}> = ({x, y, w, h, p}) => {
  if (p <= 0) return null;
  const pad = 40 * (1 - p);
  const c = 34;
  const L = (sx: number, sy: number, dx: number, dy: number) => `M ${sx} ${sy + dy * c} L ${sx} ${sy} L ${sx + dx * c} ${sy}`;
  const x0 = x - pad;
  const y0 = y - pad;
  const x1 = x + w + pad;
  const y1 = y + h + pad;
  return (
    <path d={[L(x0, y0, 1, 1), L(x1, y0, -1, 1), L(x0, y1, 1, -1), L(x1, y1, -1, -1)].join(' ')} stroke={P.cyan} strokeWidth={6} fill="none" opacity={p} style={{filter: `drop-shadow(0 0 10px ${P.cyan})`}} />
  );
};

const RULES = ['if  shape == "round":', '    label("ball")', 'elif  shape == "square":', '    label("box")', 'else:', '    error("unknown")'];

export const S5Breakthrough: React.FC = () => {
  const B = rel(BEATS.breakthrough, S.from);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {/* A: old hardware gives way to a modern data center */}
      <Shot from={0} to={B.dataShot}>
        {(t, dur) => {
          const morph = tween(t, [B.powerful - 26, B.powerful + 4], [0, 1]);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{opacity: 1 - morph}}>
                <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #121a2c, #020308 70%)'}} />
                <Svg>
                  <Mainframe x={540} y={1500} s={0.95} t={t} activity={0.6 + 0.4 * tween(t, [0, 30], [0, 1])} seed="k-mf" />
                </Svg>
              </AbsoluteFill>
              <AbsoluteFill style={{opacity: morph}}>
                <Svg>
                  <ServerCorridor t={t} travel={t * 1.5} light={morph} />
                </Svg>
              </AbsoluteFill>
              <Flash at={B.powerful} dur={12} color="#bfe6ff" peak={0.55} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['MORE', 'COMPUTING POWER.']} from={B.powerful - 2} to={B.dataShot - 4} y={220} size={100} variant="impact" accent={[1]} />

      {/* B: massive amounts of data stream in */}
      <Shot from={B.dataShot} to={B.netShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: `radial-gradient(circle at 50% 51%, rgba(92,200,255,${0.25 + 0.2 * tween(t, [0, dur], [0, 1])}), ${P.navy} 30%, ${P.bg} 70%)`}} />
            <Camera zoom={tween(t, [0, dur], [1.15, 1.0], easeOut)} y={980}>
              <Svg>
                <DataStream paths={streams} t={t} seed="k-ds" count={12} speed={0.016} width={4} />
                <circle cx={540} cy={980} r={60 + 8 * Math.sin(t / 4)} fill={P.white} opacity={0.85} style={{filter: 'blur(14px)'}} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['MORE DATA.']} from={B.massive - 2} to={B.netShot - 4} y={260} size={130} variant="impact" accent={[0]} />

      {/* C: a new generation of learning systems — a neural network builds and lights up */}
      <Shot from={B.netShot} to={B.tilesShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 52%, #14224a, ${P.bg} 70%)`}} />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} y={960}>
              <Svg>
                <NeuralNet x={130} y={600} w={820} h={760} layers={[4, 7, 9, 7, 4]} t={t} seed="k-nn" build={tween(t, [0, dur * 0.7], [0, 1])} activity={tween(t, [10, dur], [0.3, 1])} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['A NEW WAY', 'TO LEARN.']} from={B.learning - 2} to={B.tilesShot - 4} y={220} size={110} variant="rise" accent={[1]} />

      {/* D: patterns recognised across text, images and sound */}
      <Shot from={B.tilesShot} to={B.rulesShot}>
        {(t, dur) => {
          const tiles: {x: number; y: number; label: string}[] = [
            {x: 120, y: 420, label: 'TEXT'},
            {x: 120, y: 800, label: 'IMAGES'},
            {x: 120, y: 1180, label: 'SOUND'},
          ];
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, #101c3e, ${P.bg} 72%)`}} />
              <Svg>
                {tiles.map((tl, i) => {
                  const lock = tween(t, [10 + i * (dur / 4), 22 + i * (dur / 4)], [0, 1], easeOut);
                  return (
                    <g key={i}>
                      <rect x={tl.x} y={tl.y} width={840} height={300} rx={22} fill="#0b1430" stroke="#22365f" strokeWidth={2} />
                      {i === 0 &&
                        [0, 1, 2, 3].map((k) => <rect key={k} x={tl.x + 40} y={tl.y + 50 + k * 56} width={[700, 620, 740, 420][k]} height={22} rx={11} fill={lock > 0.5 && k === 1 ? P.cyan : '#2c3f70'} />)}
                      {i === 1 && <PaintIn x={tl.x + 270} y={tl.y + 20} w={300} h={260} p={0.4 + 0.6 * lock} seed="k-img" cells={20} />}
                      {i === 2 && <Waveform x={tl.x + 420} y={tl.y + 150} w={720} amp={0.7} t={t} color={lock > 0.5 ? P.cyan : '#3a5a90'} />}
                      <Lock x={tl.x} y={tl.y} w={840} h={300} p={lock} />
                    </g>
                  );
                })}
              </Svg>
              {tiles.map((tl, i) => (
                <Label key={i} x={tl.x + 40} y={tl.y - 50} text={tl.label} align="left" size={26} opacity={tween(t, [i * 6, i * 6 + 10], [0, 1])} />
              ))}
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* E: no longer just following simple instructions — hand-written rules dissolve into a network */}
      <Shot from={B.rulesShot} to={B.paintShot}>
        {(t, dur) => {
          const dissolve = tween(t, [B.instructions - B.rulesShot - 6, dur], [0, 1]);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, #101a38, ${P.bg} 72%)`}} />
              <Svg>
                <g opacity={1 - dissolve} transform={`translate(${dissolve * -40} 0)`}>
                  <CodeTyping x={120} y={700} lines={RULES} p={tween(t, [0, 30], [0.3, 1])} t={t} size={40} lineGap={1.6} />
                  {RULES.map((_, i) => (
                    <line key={i} x1={110} y1={688 + i * 64} x2={110 + 880 * tween(t, [B.instructions - B.rulesShot + i * 3, B.instructions - B.rulesShot + i * 3 + 10], [0, 1])} y2={688 + i * 64} stroke="#ff8a8a" strokeWidth={4} opacity={0.7} />
                  ))}
                </g>
                {Array.from({length: 60}, (_, i) => {
                  const r = random(`k-dust-${i}`);
                  const x = 120 + r * 840 + dissolve * (random(`k-dx-${i}`) - 0.5) * 400;
                  const y = 660 + random(`k-dy-${i}`) * 400 - dissolve * 200 * r;
                  return <circle key={i} cx={x} cy={y} r={3} fill={P.blueHot} opacity={dissolve * (1 - dissolve * 0.5)} />;
                })}
                <g opacity={dissolve}>
                  <NeuralNet x={160} y={620} w={760} h={600} layers={[4, 6, 6, 4]} t={t} seed="k-nn2" activity={1} />
                </g>
              </Svg>
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* F: learning patterns from information — a blank canvas paints itself; a sentence completes */}
      <Shot from={B.paintShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const p = tween(t, [6, B.information - B.paintShot + 6], [0, 1]);
          const start = 'The sky at dusk is ';
          const done = 'painted in violet and gold.';
          const typed = done.slice(0, Math.round(tween(t, [B.patterns - B.paintShot, B.information - B.paintShot + 8], [0, 1]) * done.length));
          const black = tween(t, [B.hush - B.paintShot, B.hush - B.paintShot + 8], [1, 0]);
          return (
            <AbsoluteFill style={{opacity: black}}>
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 55%, #1a1e4a, ${P.bg} 72%)`}} />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.08])} y={960}>
                <Svg>
                  <PaintIn x={170} y={640} w={740} h={640} p={p} seed="k-paint" cells={34} />
                </Svg>
                <div style={{position: 'absolute', top: 420, left: 100, right: 100, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 52, lineHeight: 1.25, color: P.white}}>
                  {start}
                  <span style={{color: P.cyan, textShadow: '0 0 20px rgba(92,242,255,0.6)'}}>{typed}</span>
                </div>
              </Camera>
              <Dust count={50} seed="k-f" color={P.violetHot} opacity={0.6} speed={0.6} />
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
