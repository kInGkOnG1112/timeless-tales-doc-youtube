import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Waveform} from '../../../src/engine/signal';
import {FONT} from '../../../src/engine/theme';
import {ChatWindow, CodeTyping, Laptop, PaintIn} from '../../../src/library/Digital';
import {Desk, P_LOOK, Person, Seat} from '../../../src/library/Person';
import {Bg, Label, P, Title} from '../art/look';

const S = SCENES.hook;

const PROMPT = 'Can you write me a poem about the ocean?';
const ANSWER = 'Waves fold the moonlight into silver lines, and the tide keeps every secret it finds.';
const STORY = 'Once upon a time, a lighthouse keeper found a message in a bottle. It was addressed to her, written forty years before she was born…';
const CODE = ['def build_app(idea):', '    screens = design(idea)', '    for s in screens:', '        s.connect(api)', '    return launch(screens)'];

/** Horizontal glitch slices + RGB split, intensity 0..1 (the "rewind" into the past). */
const Glitch: React.FC<{k: number; t: number; children: React.ReactNode}> = ({k, t, children}) => {
  if (k <= 0) return <>{children}</>;
  const slices = 9;
  return (
    <AbsoluteFill>
      {Array.from({length: slices}, (_, i) => {
        const off = (random(`gl-${i}-${Math.floor(t / 2)}`) - 0.5) * 160 * k;
        const top = (i / slices) * 100;
        return (
          <AbsoluteFill key={i} style={{clipPath: `inset(${top}% 0 ${100 - top - 100 / slices}% 0)`, transform: `translateX(${off}px)`}}>
            {children}
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{background: `rgba(92,200,255,${0.25 * k})`, mixBlendMode: 'screen', transform: `translateX(${12 * k}px)`}} />
      <AbsoluteFill style={{background: `rgba(139,108,255,${0.2 * k})`, mixBlendMode: 'screen', transform: `translateX(${-12 * k}px)`}} />
    </AbsoluteFill>
  );
};

export const S1Hook: React.FC = () => {
  const B = rel(BEATS.hook, S.from);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {/* A: black → blinking cursor → a question typed to an unknown entity */}
      <Shot from={0} to={B.send} fadeIn={0} fadeOut={6}>
        {(t) => {
          const typeP = tween(t, [B.typeA, B.typeB], [0, 1]);
          const glow = tween(t, [0, B.typeA + 10], [0, 1]);
          return (
            <AbsoluteFill>
              <Bg glow={glow} cy="50%" />
              <Camera zoom={tween(t, [0, B.send], [1.12, 1.02], easeOut)} y={1000}>
                <ChatWindow x={70} y={860} w={940} prompt={PROMPT} answer="" typeP={typeP * 0.999} answerP={0} t={t} />
              </Camera>
              <Dust count={30} seed="h1" color={P.blueHot} opacity={0.5 * glow} speed={0.3} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      <Title lines={['WHAT IF A MACHINE', 'COULD THINK?']} from={6} to={B.send - 4} y={300} size={104} variant="rise" accent={[1]} />

      {/* B: the reply streams back */}
      <Shot from={B.send} to={B.montage} fadeIn={4}>
        {(t) => {
          const ans = tween(t, [B.answerA - B.send, B.answerB - B.send], [0, 1]);
          return (
            <AbsoluteFill>
              <Bg glow={1.2} cy="40%" />
              <Camera zoom={tween(t, [0, B.montage - B.send], [1.0, 1.06])} y={900}>
                <ChatWindow x={70} y={560} w={940} prompt={PROMPT} answer={ANSWER} typeP={1} answerP={ans} t={t} />
              </Camera>
              <Dust count={40} seed="h2" color={P.blueHot} opacity={0.5} speed={0.4} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* C: rapid capabilities — write · images · problems */}
      <Shot from={B.montage} to={B.images - 6} fadeIn={3} fadeOut={3} blur={false}>
        {(t) => {
          const shown = STORY.slice(0, Math.round(tween(t, [4, B.images - 6 - B.montage], [0.05, 0.75]) * STORY.length));
          return (
            <AbsoluteFill>
              <Bg glow={0.8} />
              <div style={{position: 'absolute', left: 110, right: 110, top: 640, fontFamily: FONT.serif, fontWeight: 600, fontSize: 68, lineHeight: 1.25, color: P.white, textShadow: '0 0 24px rgba(92,200,255,0.4)'}}>
                {shown}
                <span style={{color: P.cyan}}>{Math.floor(t / 6) % 2 ? '|' : ''}</span>
              </div>
              <Label x={540} y={560} text="WRITING" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Shot from={B.images - 6} to={B.problems - 10} fadeIn={3} fadeOut={3} blur={false}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.9} color="rgba(139,108,255,0.35)" />
            <Svg>
              <PaintIn x={170} y={580} w={740} h={740} p={tween(t, [0, dur], [0.05, 1], easeOut)} seed="h-img" />
            </Svg>
            <Label x={540} y={500} text="IMAGES" />
          </AbsoluteFill>
        )}
      </Shot>
      <Shot from={B.problems - 10} to={B.software} fadeIn={3} fadeOut={5} blur={false}>
        {(t, dur) => {
          const steps = ['x² − 5x + 6 = 0', '(x − 2)(x − 3) = 0', 'x = 2   or   x = 3  ✓'];
          return (
            <AbsoluteFill>
              <Bg glow={0.8} />
              {steps.map((s, i) => {
                const o = tween(t, [i * (dur / 4), i * (dur / 4) + 8], [0, 1], easeOut);
                return (
                  <div key={i} style={{position: 'absolute', top: 650 + i * 150, width: '100%', textAlign: 'center', opacity: o, transform: `translateY(${(1 - o) * 30}px)`, fontFamily: FONT.caption, fontWeight: 800, fontSize: 76, color: i === 2 ? P.cyan : P.white, textShadow: i === 2 ? '0 0 30px rgba(92,242,255,0.7)' : 'none'}}>
                    {s}
                  </div>
                );
              })}
              <Label x={540} y={560} text="PROBLEM SOLVING" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['CREATE. WRITE. ANSWER.']} from={B.montage + 4} to={B.software - 6} y={250} size={92} variant="impact" accent={[0]} tracking={0.06} />

      {/* D: helping build software — code on a laptop, a voice waveform above */}
      <Shot from={B.software} to={B.overnight}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={1} cy="55%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} y={1000}>
              <Svg>
                <Waveform x={540} y={560} w={760} amp={0.55 + 0.35 * Math.sin(t / 5)} t={t} color={P.violetHot} />
                <Laptop x={540} y={1050} s={1.5} id="h-lap">
                  <CodeTyping x={-250} y={-110} lines={CODE} p={tween(t, [2, dur - 6], [0, 1])} t={t} size={23} />
                </Laptop>
              </Svg>
            </Camera>
            <Label x={540} y={400} text="BUILDING SOFTWARE" />
          </AbsoluteFill>
        )}
      </Shot>

      {/* E: pull back — a person facing the glowing screen; then the image glitches backwards in time */}
      <Shot from={B.overnight} to={S.dur + 8} fadeOut={0}>
        {(t) => {
          const g = tween(t, [B.glitch - B.overnight, B.glitch - B.overnight + 12], [0, 1]);
          const out = tween(t, [B.glitch - B.overnight + 6, B.glitch - B.overnight + 16], [1, 0]);
          return (
            <AbsoluteFill style={{opacity: out}}>
              <Glitch k={g} t={t}>
                <Bg glow={0.9} cx="62%" cy="50%" />
                <Camera zoom={tween(t, [0, 80], [1.35, 1.0], easeOut)} x={600} y={1000}>
                  <Svg>
                    <Desk x0={460} x1={1180} y={1206} />
                    <Seat x={300} y={1300} s={0.85} />
                    <Laptop x={720} y={980} s={0.95} id="h-lap2">
                      <rect x={-250} y={-150} width={500} height={300} fill="#0d1838" />
                      {[0, 1, 2, 3].map((i) => (
                        <rect key={i} x={-220} y={-120 + i * 60} width={i % 2 ? 300 : 420} height={22} rx={11} fill={i % 2 ? P.blue : P.violet} opacity={0.6} />
                      ))}
                    </Laptop>
                    <Person x={300} y={1300} s={0.85} pose={P_LOOK} outfit="modern" id="h-p" rim={P.blueHot} />
                  </Svg>
                </Camera>
              </Glitch>
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
