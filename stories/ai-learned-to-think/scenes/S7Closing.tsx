import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Waveform} from '../../../src/engine/signal';
import {Smartphone} from '../../../src/library/Phones';
import {CodeTyping, DotWorldMap, Laptop, PaintIn} from '../../../src/library/Digital';
import {Desk, P_LOOK, P_PHONE, P_TYPE, Person, Seat} from '../../../src/library/Person';
import {Bg, Label, P, Title} from '../art/look';

const S = SCENES.closing;
type Pt = [number, number];

const ARCS: [Pt, Pt][] = [
  [[-74, 40.7], [-0.1, 51.5]],
  [[-0.1, 51.5], [77.2, 28.6]],
  [[77.2, 28.6], [139.7, 35.7]],
  [[-46.6, -23.5], [-74, 40.7]],
  [[3.4, 6.5], [-0.1, 51.5]],
  [[151.2, -33.9], [103.8, 1.3]],
  [[103.8, 1.3], [77.2, 28.6]],
  [[-122.4, 37.8], [139.7, 35.7]],
  [[28, -26.2], [55.3, 25.3]],
  [[55.3, 25.3], [2.3, 48.9]],
];

const SCREEN_LINES = [0, 1, 2, 3].map((i) => <rect key={i} x={-230} y={-120 + i * 62} width={[420, 300, 380, 240][i]} height={24} rx={12} fill={i % 2 ? P.violet : P.blue} opacity={0.65} />);

export const S7Closing: React.FC = () => {
  const B = rel(BEATS.closing, S.from);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {/* A: a person working with an assistant on a laptop */}
      <Shot from={0} to={B.dev}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={1} cx="66%" cy="52%" />
            <Camera zoom={tween(t, [0, dur], [1.06, 1.0])} y={1000}>
              <Svg>
                <Desk x0={480} x1={1180} y={1242} />
                <Seat x={300} y={1330} s={0.9} />
                <Laptop x={730} y={1040} s={0.85} id="c-lap">
                  {SCREEN_LINES}
                </Laptop>
                <Person x={300} y={1330} s={0.9} pose={P_TYPE} outfit="modern" id="c-p1" rim={P.blueHot} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* B: montage — developer, designer, student, creator */}
      <Shot from={B.dev} to={B.designer} fadeIn={4} fadeOut={4}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={1} />
            <Svg>
              <Laptop x={540} y={1020} s={1.45} id="c-lap2">
                <CodeTyping x={-250} y={-100} lines={['// suggest a fix', 'const total = items', '  .map(i => i.price)', '  .reduce((a, b) => a + b, 0)']} p={tween(t, [0, dur], [0.15, 1])} t={t} size={22} />
              </Laptop>
            </Svg>
            <Label x={540} y={640} text="DEVELOPER" />
          </AbsoluteFill>
        )}
      </Shot>
      <Shot from={B.designer} to={B.student} fadeIn={4} fadeOut={4}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={1} color="rgba(139,108,255,0.35)" />
            <Svg>
              <rect x={150} y={600} width={780} height={680} rx={36} fill="#0b0f18" stroke="#2c3650" strokeWidth={4} />
              <PaintIn x={190} y={640} w={700} h={600} p={tween(t, [0, dur], [0.2, 1], easeOut)} seed="c-art" cells={30} />
            </Svg>
            <Label x={540} y={520} text="DESIGNER" />
          </AbsoluteFill>
        )}
      </Shot>
      <Shot from={B.student} to={B.creator} fadeIn={4} fadeOut={4}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={1} />
            <Svg>
              <Smartphone x={540} y={1010} s={0.82} screen={1}>
                {[0, 1, 2, 3].map((i) => {
                  const mine = i % 2 === 0;
                  const o = tween(t, [i * (dur / 5), i * (dur / 5) + 6], [0, 1]);
                  const w = [230, 280, 200, 260][i];
                  return <rect key={i} x={mine ? 150 - w : -150} y={-280 + i * 130} width={w} height={90} rx={34} fill={mine ? P.blue : '#2a3a6e'} opacity={o} />;
                })}
              </Smartphone>
              <Person x={170} y={1700} s={0.75} pose={P_PHONE} outfit="modern" id="c-p2" rim={P.violetHot} opacity={0.9} />
            </Svg>
            <Label x={540} y={560} text="STUDENT" />
          </AbsoluteFill>
        )}
      </Shot>
      <Shot from={B.creator} to={B.map} fadeIn={4} fadeOut={4}>
        {(t) => (
          <AbsoluteFill>
            <Bg glow={1} color="rgba(139,108,255,0.35)" />
            <Svg>
              <rect x={120} y={700} width={840} height={470} rx={24} fill="#0b1226" stroke="#2c3a66" strokeWidth={3} />
              <Waveform x={540} y={860} w={720} amp={0.7} t={t} color={P.violetHot} />
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} x={160 + i * 156} y={1010} width={140} height={110} rx={10} fill={i % 2 ? '#24407a' : '#3a2f7a'} stroke={P.blueHot} strokeOpacity={0.4} />
              ))}
              <line x1={160 + ((t * 6) % 760)} y1={990} x2={160 + ((t * 6) % 760)} y2={1140} stroke={P.cyan} strokeWidth={4} />
            </Svg>
            <Label x={540} y={600} text="CREATOR" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['WE BUILT MACHINES', 'TO HELP US THINK.']} from={B.today + 2} to={B.student - 6} y={200} size={84} variant="rise" accent={[1]} />
      <Title lines={['NOW THEY HELP', 'US CREATE.']} from={B.student + 2} to={B.map - 4} y={200} size={96} variant="rise" accent={[1]} />

      {/* C: networks spread across the world */}
      <Shot from={B.map} to={B.beginning - 4}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.9} />
            <Camera zoom={tween(t, [0, dur], [1.08, 1.0])} y={990}>
              <Svg>
                <DotWorldMap x={-60} y={760} w={1200} t={t} arcs={ARCS} grow={tween(t, [0, dur], [0.05, 1])} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* D: a person facing a glowing screen; the camera pulls back, the light dims, then the last line */}
      <Shot from={B.beginning - 4} to={S.dur} fadeOut={0}>
        {(t, dur) => {
          const dim = tween(t, [B.final - B.beginning - 12, B.final - B.beginning + 6], [1, 0.35]);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{opacity: dim}}>
                <Bg glow={1.2} cx="50%" cy="44%" />
                <Camera zoom={tween(t, [0, dur], [1.45, 0.92], easeOut)} x={620} y={1000}>
                  <Svg>
                    <rect x={560} y={760} width={440} height={290} rx={16} fill={P.blue} opacity={0.45} style={{filter: 'blur(50px)'}} />
                    <rect x={560} y={760} width={440} height={290} rx={16} fill="#1c3270" stroke={P.blueHot} strokeWidth={3} />
                    {[0, 1, 2].map((i) => (
                      <rect key={i} x={600} y={810 + i * 70} width={[320, 240, 280][i]} height={22} rx={11} fill={i % 2 ? P.violet : P.blue} opacity={0.6} />
                    ))}
                    <rect x={765} y={1050} width={30} height={150} fill="#101626" />
                    <Desk x0={420} x1={1180} y={1200} />
                    <Seat x={300} y={1300} s={0.9} />
                    <Person x={300} y={1300} s={0.9} pose={P_LOOK} outfit="modern" id="c-p3" rim={P.blueHot} />
                  </Svg>
                </Camera>
                <Dust count={60} seed="c-end" color={P.blueHot} opacity={0.6} speed={0.25} />
              </AbsoluteFill>
              <AbsoluteFill style={{background: '#000', opacity: tween(t, [B.final - B.beginning + 30, dur], [0, 0.35])}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['AND THIS IS ONLY', 'THE BEGINNING.']} from={B.final} to={S.dur + 20} y={300} size={96} variant="serif" accent={[1]} />
    </AbsoluteFill>
  );
};
