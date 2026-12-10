import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, RAPID, RapidCut, SCENES} from '../beats';
import {Camera, Dust, Flash, flicker, LightBeam, noise1, tween, easeOut} from '../../../src/engine/fx';
import {Arc, GlowWire, Sparks, Waveform} from '../../../src/engine/signal';
import {Headline} from '../../../src/engine/Headline';
import {Figure, HEAD_IN_HANDS, LEAN_DESK, mixPose} from '../../../src/library/Figure';
import {Bench, Coil, DeskLamp, Device, TuningFork, WorkshopWall} from '../../../src/library/Workshop';
import {Sketch} from '../../../src/library/Props';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {C, FONT} from '../../../src/engine/theme';

const S = SCENES.struggle;

/** Period galvanometer: needle deflection `v` in [-1,1]. */
const Galvanometer: React.FC<{x: number; y: number; s?: number; v: number}> = ({x, y, s = 1, v}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={260} fill="#2a1d12" />
    <circle r={236} fill="#e3d2a8" />
    {Array.from({length: 21}).map((_, i) => {
      const a = -60 + i * 6;
      return <line key={i} x1={0} y1={-200} x2={0} y2={i % 5 ? -180 : -160} stroke="#2a2016" strokeWidth={i % 5 ? 3 : 6} transform={`rotate(${a})`} />;
    })}
    <text y={130} textAnchor="middle" fontFamily={FONT.serif} fontWeight={700} fontSize={34} letterSpacing="0.12em" fill="#2a2016">
      GALVANOMETER
    </text>
    <line x1={0} y1={60} x2={0} y2={-190} stroke="#8a1a14" strokeWidth={8} strokeLinecap="round" transform={`rotate(${v * 60})`} />
    <circle cy={0} r={22} fill="#1a140e" />
  </g>
);

/** Wire clip snapping onto a terminal with (optional) failed spark. */
const ClipShot: React.FC<{t: number; seed: string; fail?: boolean}> = ({t, seed, fail = true}) => {
  const snap = tween(t, [0, 8], [-160, 0], easeOut);
  return (
    <Camera zoom={1.2} y={1000}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #3a2614, #050403 70%)'}} />
      <Svg>
        <Bench y={1100} light={0.8} />
        <circle cx={540} cy={1080} r={44} fill="#b3894a" />
        <circle cx={540} cy={1080} r={20} fill="#5a3a14" />
        <path d={`M ${-100} ${700 + snap} Q 300 ${760 + snap} 520 ${1040 + snap}`} stroke={C.copper} strokeWidth={14} fill="none" />
        <g transform={`translate(${540} ${1040 + snap}) rotate(-30)`}>
          <rect x={-30} y={-90} width={60} height={110} rx={8} fill="#9a9a9a" />
          <path d="M -30 20 L -10 50 L 10 50 L 30 20" fill="#7a7a7a" />
        </g>
        {fail && <Sparks x={560} y={1060} t={t - 10} seed={seed} size={1.4} />}
        {fail && t > 10 && t < 16 && <Arc a={[520, 1040]} b={[640, 980]} seed={seed} />}
      </Svg>
    </Camera>
  );
};

const LampShot: React.FC<{t: number; dur: number}> = ({t, dur}) => {
  const on = flicker(t, 9, 1.2);
  return (
    <Camera zoom={tween(t, [0, dur], [1.05, 1.15])} x={560} y={1100}>
      <Svg>
        <WorkshopWall light={0.6 * on} />
      </Svg>
      <LightBeam x={360} y={900} angle={-10} length={900} spread={60} opacity={0.5 * on} />
      <Svg>
        <Bench y={1320} light={on} />
        <DeskLamp x={300} y={1320} on={on} />
        {[[420, 1380, -8], [700, 1420, 6]].map(([x, y, r], i) => (
          <Sketch key={i} x={x} y={y} s={0.3} draw={1} cross={1} rot={r} seed={`ls${i}`} />
        ))}
        <Figure who="inventor" x={740} y={1640} s={0.82} pose={mixPose(LEAN_DESK, HEAD_IN_HANDS, tween(t, [0, 16], [0, 1]))} id="inv4" rim={C.tungsten} />
      </Svg>
      <Dust count={40} seed="s4d" color={C.amberHot} opacity={0.4} speed={0.3} area={{x: 100, y: 700, w: 900, h: 700}} />
    </Camera>
  );
};

const SketchShot: React.FC<{t: number; seed: string; dur: number}> = ({t, seed, dur}) => (
  <Camera zoom={tween(t, [0, dur], [1.1, 1.25])} y={960}>
    <AbsoluteFill style={{background: '#100b07'}} />
    <Svg>
      <Sketch x={380} y={900} s={0.8} draw={1} cross={1} rot={-9} seed={seed + 'a'} />
      <Sketch x={700} y={1060} s={0.85} draw={1} cross={1} rot={7} seed={seed + 'b'} />
      <Sketch x={540} y={960} s={0.95} draw={tween(t, [0, dur * 0.6], [0.2, 1])} cross={tween(t, [dur * 0.55, dur * 0.95], [0, 1])} rot={-2} seed={seed} />
    </Svg>
  </Camera>
);

const GalvoShot: React.FC<{t: number; dur: number}> = ({t, dur}) => {
  const v = noise1(t * 0.9, 4) * 0.12 * tween(t, [0, dur * 0.6, dur], [0, 1, 0]);
  return (
    <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} y={960}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2a1d12, #050403 75%)'}} />
      <Svg>
        <Galvanometer x={540} y={860} s={1.2} v={v} />
        <TuningFork x={250} y={1330} s={0.6} vib={1} frame={t} />
        <Coil x={830} y={1330} s={0.7} id="gc" />
        <path d="M 270 1330 Q 540 1400 790 1330" stroke={C.copper} strokeWidth={6} fill="none" />
      </Svg>
    </Camera>
  );
};

const SparkShot: React.FC<{t: number; seed: string}> = ({t, seed}) => (
  <Camera zoom={1.35} y={980} shake={t < 6 ? 1.2 : 0}>
    <AbsoluteFill style={{background: '#050403'}} />
    <Svg>
      <Device x={540} y={1180} s={1} vib={0} frame={t} id={`ds-${seed}`} />
      <Arc a={[600, 960]} b={[760, 900]} seed={seed} intensity={t < 8 ? 1 : 0} />
      <Sparks x={700} y={930} t={t} seed={seed} size={1.6} />
      <circle cx={700} cy={900} r={160} fill="#666" opacity={tween(t, [6, 14, 30], [0, 0.25, 0])} style={{filter: 'blur(40px)'}} />
    </Svg>
  </Camera>
);

type Cut = RapidCut;

export const S4Struggle: React.FC = () => {
  const B = rel(BEATS.struggle, S.from);
  const rapid = RAPID.map((c) => ({...c, from: c.from - S.from, to: c.to - S.from}));
  const render = (c: Cut, t: number, dur: number) =>
    c.kind === 'clip' ? <ClipShot t={t} seed={c.seed} /> : c.kind === 'spark' ? <SparkShot t={t} seed={c.seed} /> : c.kind === 'sketch' ? <SketchShot t={t} seed={c.seed} dur={dur} /> : <GalvoShot t={t} dur={dur} />;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* sketches drawn and crossed out: "unrealistic" */}
      <Shot from={0} to={B.turning} fadeIn={0} fadeOut={4}>
        {(t, dur) => <SketchShot t={t} seed="s0" dur={dur} />}
      </Shot>
      {/* sound → electrical signals: wire clipped on, fails */}
      <Shot from={B.turning} to={B.signals} fadeIn={2} fadeOut={3} blur={false}>
        {(t) => <ClipShot t={t} seed="c1" />}
      </Shot>
      <Shot from={B.signals} to={B.difficult - 4} fadeIn={2} fadeOut={3} blur={false}>
        {(t, dur) => <GalvoShot t={t} dur={dur} />}
      </Shot>
      {/* the inventor under the desk lamp: "incredibly difficult" */}
      <Shot from={B.difficult - 4} to={B.countless} fadeIn={3} fadeOut={2}>
        {(t, dur) => <LampShot t={t} dur={dur} />}
      </Shot>
      {rapid.map((c, i) => (
        <Shot key={i} from={c.from} to={c.to} fadeIn={0} fadeOut={1} blur={false}>
          {(t, dur) => render(c, t, dur)}
        </Shot>
      ))}
      {/* breakthrough: the device hums steadily, a clean signal appears */}
      <Shot from={B.breakthrough - 2} to={S.dur + 8} fadeIn={0}>
        {(t, dur) => {
          const glow = tween(t, [0, 10], [0, 1], easeOut);
          return (
            <Camera zoom={tween(t, [0, dur], [1.1, 1.22])} y={1040}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #5a3a18, #070504 72%)'}} />
              <Svg>
                <Bench y={1240} light={1} />
                <Device x={540} y={1240} s={1.05} vib={0.6} frame={t} glow={glow} id="dbt" />
                <Waveform x={540} y={720} w={860} amp={glow * 0.9} t={t} />
                <GlowWire pts={[[780, 1200], [1200, 1180]]} glow={glow} id="bt-w" pulse={(t % 24) / 24} />
              </Svg>
              <Dust count={70} seed="s4b" color={C.goldHot} opacity={glow} speed={1.2} />
            </Camera>
          );
        }}
      </Shot>
      <Flash at={B.breakthrough} dur={18} color="#ffe3a3" peak={0.85} />
      <Headline lines={['ONE IMPOSSIBLE', 'CHALLENGE.']} from={B.turning + 4} to={B.difficult + 10} y={170} size={100} accent={[0]} />
      <Headline lines={['COUNTLESS', 'EXPERIMENTS.']} from={B.countless} to={B.breakthrough - 4} y={170} size={110} accent={[0]} />
    </AbsoluteFill>
  );
};
