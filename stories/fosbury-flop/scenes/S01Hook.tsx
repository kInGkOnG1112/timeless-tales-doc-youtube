import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {clamp, Dust, easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {Athlete, AthleteFront, CAST, standing} from '../../../src/library/Athlete';
import {BarFace, jumpPose} from '../../../src/library/HighJump';
import {Stands, PALETTES, Sky} from '../../../src/library/Stadium';
import {JumpShot, plan, RunShot, speedRamp} from '../art/action';
import {FlashFrame, Grade, KineticWords, P, Provenance, Question, SpeedTag, Letterbox} from '../art/look';
import {Bokeh, CloseUp, CrowdRow} from '../art/people';
import {Cuts, phrasesIn, wordIn} from '../art/shots';
import {JumpWorld} from '../art/world';

const ID = 'hook' as const;
const ph = phrasesIn(ID);
const W = (w: string, after: number, end = false) => wordIn(ID, w, after, end);
const FLOP = plan('flop', 224);

/** Takeoff-relative time for the hero flop: slow turn, slow-motion flight, freeze on "somehow". */
const heroTau = (sceneFrame: number) => {
  const s0 = ph[8].from - 6;
  const throwF = W('throw', 8) - s0;
  const freezeF = W('somehow', 8) - s0;
  const t = sceneFrame - s0;
  const pre = 0.2 * FLOP.T;
  const v1 = pre / (throwF / 30); // the plant and turn, stretched over "you turn your back to the challenge"
  const flightBeforeFreeze = 0.48 * FLOP.T; // freeze at the top of the arch
  const v2 = flightBeforeFreeze / ((freezeF - throwF) / 30);
  return -pre + speedRamp(t, [[0, v1], [throwF, v2], [freezeF, 0]]);
};

export const S01Hook: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0. From black: a lone athlete seen from behind, a bar far away under the lights
        {
          at: 0,
          render: (t, dur) => {
            const up = tween(t, [10, 90], [0, 1], easeOut);
            const push = tween(t, [0, dur], [0, 1]);
            return (
              <Grade era="olympic">
                <AbsoluteFill style={{opacity: up}}>
                  <JumpWorld set="mexicoNight" frame={t} cam={{x: 0, y: 120 + push * 20, k: 0.9 + push * 0.25, sy: 560}} mood={{murmur: 0.6, flashes: 0.1}} light={0.8}>
                    {(w) => <BarFace h={224} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} glow={0.6} />}
                  </JumpWorld>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <AthleteFront look={CAST.fosbury} pose={{x: 0, bob: Math.sin(t / 22) * 0.8}} view="back" ox={470 - push * 30} oy={1560} s={4.6 + push * 0.4} shadow={0} />
                  </svg>
                  <Dust count={40} seed="h0" color="#fff2cf" opacity={0.35} speed={0.2} />
                </AbsoluteFill>
                <Letterbox amount={1 - tween(t, [dur - 30, dur], [0, 1])} />
              </Grade>
            );
          },
        },
        // 1. "There is a correct way": the straddle, clean and textbook (sepia demo)
        {
          at: 1,
          render: (t, dur) => {
            const tau = -0.2 * plan('straddle', 190).T + speedRamp(t, [[0, 0.55]]);
            return (
              <Grade era="sepia">
                <JumpShot kind="straddle" bar={190} tau={tau} frame={t} set="sepia" look={CAST.rival} camFor={() => ({x: 20, y: 150, k: 1.9 + t * 0.0015})} mood={{murmur: 0.2}} pit="sand" expr="focused" />
                <KineticWords words={[{text: 'The correct way', at: 8}]} to={dur + 4} y={110} size={70} />
                <Provenance text="ILLUSTRATION" />
              </Grade>
            );
          },
        },
        // 2. "taught by coaches, practiced by champions": three jumpers in perfect sync
        {
          at: 2,
          render: (t) => {
            const tau = -0.2 * plan('straddle', 180).T + speedRamp(t, [[0, 0.5]]);
            const pose = jumpPose(plan('straddle', 180), tau).pose;
            return (
              <Grade era="sepia">
                <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #6a5840, #1c160f 85%)'}}>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {[340, 960, 1580].map((cx, i) => (
                      <g key={i}>
                        <BarFace h={180} x0={-150} x1={150} ox={cx} oy={900} s={1.3} bands={['#e9dcc2', '#8a5a3a']} />
                        <Athlete pose={{...pose, x: pose.x}} look={[CAST.rival, CAST.gavrilov, CAST.caruthers][i]} ox={cx} oy={900} s={1.3} expr="focused" />
                      </g>
                    ))}
                    <rect x={0} y={900} width={1920} height={180} fill="#2a2016" />
                  </svg>
                  <KineticWords words={[{text: 'Taught', at: W('taught', 2) - ph[2].from + 6}, {text: 'Practiced', at: W('practiced', 2) - ph[2].from + 6}]} to={9999} y={120} size={76} gap={60} />
                </AbsoluteFill>
              </Grade>
            );
          },
        },
        // 3. "accepted by the entire sporting world": the stadium applauds
        {
          at: 3,
          render: (t, dur) => (
            <Grade era="film">
              <AbsoluteFill>
                <Sky pal={PALETTES.mexicoDusk} sun={{x: 1500, y: 300, r: 50}} />
                <AbsoluteFill style={{transform: `scale(${1.15 + t * 0.0012}) translateX(${-t * 0.6}px)`}}>
                  <Stands frame={t} pal={PALETTES.mexicoDusk} y0={1100} y1={260} rows={16} mood={{erupt: 0.35, flags: 1, flashes: 0.3}} seed="h3" scale={1.4} />
                </AbsoluteFill>
                <KineticWords words={[{text: 'Accepted', at: 6}, {text: 'by everyone', at: 16, accent: true}]} to={dur + 4} y={430} size={96} />
              </AbsoluteFill>
            </Grade>
          ),
        },
        // 4. "Now imagine deciding the correct way is actually wrong": the athlete's face
        {
          at: 4,
          render: (t, dur) => (
            <Grade era="olympic">
              <Bokeh frame={t} />
              <CloseUp look={CAST.fosbury} expr={t < dur * 0.45 ? 'curious' : 'determined'} frame={t} x={1240} faceY={330} s={9.5} push={tween(t, [0, dur], [0, 1])} />
              <KineticWords words={[{text: 'Correct', at: W('correct', 4) - ph[4].from + 4}, {text: '→', at: W('actually', 4) - ph[4].from}, {text: 'Wrong', at: W('wrong', 4) - ph[4].from + 2, accent: true}]} to={dur + 4} y={160} size={84} gap={30} />
              <Provenance />
            </Grade>
          ),
        },
        // 5. "Not because of a better coach, not because of superior equipment"
        {
          at: 5,
          render: (t, dur) => {
            const a = W('coach', 5) - ph[5].from + 4;
            const b = W('equipment', 5) - ph[5].from + 2;
            const strike = (at: number) => tween(t, [at + 10, at + 20], [0, 1], easeOut);
            const line = (txt: string, at: number, y: number) => (
              <div style={{position: 'absolute', top: y, left: 0, right: 0, textAlign: 'center', opacity: tween(t, [at - 6, at + 4], [0, 1])}}>
                <span style={{position: 'relative', fontFamily: FONT.headline, fontWeight: 700, fontSize: 92, color: '#d9d0c0', letterSpacing: '0.04em'}}>
                  {txt}
                  <span style={{position: 'absolute', left: -10, right: -10, top: '52%', height: 8, background: P.red, transform: `scaleX(${strike(at)})`, transformOrigin: 'left'}} />
                </span>
              </div>
            );
            return (
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #1d1a20, #050506 80%)'}}>
                {line('A BETTER COACH', a, 330)}
                {line('BETTER EQUIPMENT', b, 520)}
                <Dust count={30} seed="h5" color="#fff" opacity={0.2} speed={0.2} />
                {void dur}
              </AbsoluteFill>
            );
          },
        },
        // 6. "you simply cannot do what everybody else is doing": a failed straddle, bar falls
        {
          at: 6,
          render: (t) => {
            const pl = plan('straddle', 196, {clearance: -14});
            const tau = -0.2 * pl.T + speedRamp(t, [[0, 0.42]]);
            return (
              <Grade era="film">
                <JumpShot kind="straddle" bar={196} tau={tau} frame={t} set="mexicoNight" look={CAST.fosbury} camFor={() => ({x: 10, y: 140, k: 2.0})} mood={{murmur: 0.5}} knock expr="frustrated" extra={{clearance: -14}} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 7. "you try something that looks completely ridiculous": the run-up
        {
          at: 7,
          render: (t, dur) => (
            <Grade era="olympic">
              <RunShot t={t} frame={t} set="mexicoNight" look={CAST.fosbury} x0={-2600} speed={640} cam={(x) => ({x: x + 70, y: 115, k: 2.3, roll: -1})} mood={{murmur: 0.7, flashes: 0.25}} />
              <Question text="SOMETHING… RIDICULOUS" from={W('ridiculous', 7) - ph[7].from - 4} to={dur + 6} y={110} size={60} />
              <SpeedTag text="RECREATION" opacity={0.7} />
            </Grade>
          ),
        },
        // 8. "turn your back… throw yourself backward… and somehow": slow-mo flop, freeze, orbit
        {
          at: 8,
          render: (t, dur) => {
            const sf = t + (ph[8].from - 6);
            const tau = heroTau(sf);
            const freezeF = W('somehow', 8) - (ph[8].from - 6);
            const orbit = tween(t, [freezeF, dur], [0, -320]);
            const k = tween(t, [0, freezeF, dur], [2.3, 2.6, 3.0]);
            return (
              <Grade era="olympic">
                <JumpShot
                  kind="flop"
                  bar={224}
                  tau={tau}
                  frame={t >= freezeF ? freezeF : t}
                  set="mexicoNight"
                  look={CAST.fosbury}
                  camFor={(com) => ({x: com[0] * 0.55 + 10 + orbit * 0.08, y: Math.max(160, com[1] * 0.7 + 40), k, roll: tween(t, [freezeF, dur], [0, 3])})}
                  mood={{hush: 0.8, flashes: t >= freezeF ? 0 : 0.2}}
                  orbit={orbit}
                  rim="#9fd0ff"
                  expr="focused"
                />
                <SpeedTag text={t >= freezeF ? 'FREEZE' : 'SLOW MOTION'} opacity={tween(t, [W('throw', 8) - (ph[8].from - 6), W('throw', 8) - (ph[8].from - 6) + 8], [0, 1])} />
                <Letterbox amount={tween(t, [freezeF - 10, freezeF], [0, 1])} />
                <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.55) 100%)', opacity: tween(t, [freezeF, freezeF + 10], [0, 1])}} />
              </Grade>
            );
          },
        },
        // 9. "you win." release the freeze: landing, the bar stays, the stadium explodes
        {
          at: 9,
          lead: 4,
          fade: 0,
          render: (t) => {
            const tau = 0.48 * FLOP.T + speedRamp(t, [[0, 0.5], [16, 1]]);
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={224} tau={tau} frame={t} set="mexicoNight" look={CAST.fosbury} camFor={(com) => ({x: com[0] * 0.6 + 40, y: 150, k: 2.2})} mood={{erupt: tween(t, [10, 30], [0, 1]), flags: 1, flashes: 0.8}} expr="joy" />
                <FlashFrame at={12} dur={14} peak={0.5} />
              </Grade>
            );
          },
        },
        // 10. "In 1968, one American athlete did exactly that." — Mexico City at dusk
        {
          at: 10,
          render: (t, dur) => (
            <Grade era="film">
              <JumpWorld set="mexico" frame={t} cam={{x: -t * 2, y: 280, k: 1.25}} mood={{murmur: 0.4, flags: 0.8}}>
                {(w) => <BarFace h={224} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} />}
              </JumpWorld>
              <div style={{position: 'absolute', top: 210, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.reveal, fontWeight: 800, fontSize: 240, color: '#fff', letterSpacing: `${0.3 - 0.2 * tween(t, [0, 40], [0, 1], easeOut)}em`, opacity: tween(t, [4, 24], [0, 1]) * tween(t, [dur - 8, dur], [1, 0]), textShadow: '0 10px 60px rgba(0,0,0,0.7)'}}>
                1968
              </div>
            </Grade>
          ),
        },
        // 11. "His name was Dick Fosbury" — the name reveal
        {
          at: 11,
          lead: 8,
          render: (t, dur) => {
            const nameAt = W('dick', 11) - ph[11].from + 8;
            const p = tween(t, [nameAt, nameAt + 20], [0, 1], easeOut);
            return (
              <Grade era="olympic">
                <Bokeh frame={t} colors={['#ffd38a', '#9fc4ff', '#fff1d6']} />
                <CloseUp look={CAST.fosbury} expr="confident" frame={t} x={1380} faceY={330} s={9} push={tween(t, [0, dur], [0, 1])} />
                <div style={{position: 'absolute', left: 130, top: 370, opacity: p}}>
                  <div style={{fontFamily: FONT.caption, fontWeight: 700, fontSize: 26, letterSpacing: '0.5em', color: P.gold}}>HIS NAME WAS</div>
                  <div style={{fontFamily: FONT.reveal, fontWeight: 800, fontSize: 132, color: '#fff', letterSpacing: `${0.02 + (1 - p) * 0.2}em`, lineHeight: 1.05, textShadow: '0 8px 40px rgba(0,0,0,0.8)'}}>
                    DICK
                    <br />
                    FOSBURY
                  </div>
                  <div style={{marginTop: 18, width: 380 * p, height: 3, background: P.gold}} />
                </div>
                <Provenance />
              </Grade>
            );
          },
        },
        // 12. "the technique that made spectators question what they were watching…"
        {
          at: 12,
          render: (t, dur) => (
            <Grade era="film">
              <AbsoluteFill style={{background: 'linear-gradient(#2a2430, #0f0c12)'}} />
              <AbsoluteFill style={{transform: `scale(${1 + t * 0.0008})`}}>
                <CrowdRow frame={t} n={5} seed="h12" y={1560} s={5.6} expr={(i) => (['surprised', 'curious', 'frustrated', 'surprised', 'curious', 'neutral'] as const)[i]} pose={(i, fr) => ({x: 0, turn: Math.sin(fr / 30 + i) * 0.4, tilt: Math.sin(fr / 40 + i * 2) * 6})} />
              </AbsoluteFill>
              <Question text="WAIT… WHY WOULD ANYONE JUMP LIKE THAT?" from={W('question', 12) - ph[12].from} to={dur + 4} y={90} size={58} />
              <Provenance />
            </Grade>
          ),
        },
        // 13. "But before the world celebrated his strange technique," — rewind into the past
        {
          at: 13,
          render: (t, dur) => {
            const r = tween(t, [0, dur], [0, 1]);
            const tau = 0.6 * FLOP.T - r * 0.8 * FLOP.T; // the jump runs backwards
            return (
              <AbsoluteFill style={{filter: `sepia(${r}) saturate(${1 - 0.5 * r}) contrast(1.1)`}}>
                <JumpShot kind="flop" bar={224} tau={tau} frame={t} set="mexicoNight" look={CAST.fosbury} camFor={() => ({x: 40, y: 160, k: 2.0})} mood={{murmur: 0.3}} />
                <AbsoluteFill style={{background: `repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0 2px, transparent 2px 5px)`, opacity: 0.6}} />
                <div style={{position: 'absolute', right: 70, top: 56, fontFamily: FONT.caption, fontWeight: 800, fontSize: 22, letterSpacing: '0.3em', color: '#fff', opacity: 0.8}}>◀◀ REWIND</div>
              </AbsoluteFill>
            );
          },
        },
        // 14. "there was a young athlete struggling to clear a bar" — Medford, a teenager knocks the bar
        {
          at: 14,
          render: (t) => {
            const pl = plan('straddle', 168, {clearance: -14});
            const tau = -0.2 * pl.T + speedRamp(t, [[0, 0.5]]);
            return (
              <Grade era="warm">
                <JumpShot kind="straddle" bar={168} tau={tau} frame={t} set="medford" look={CAST.fosburyTeen} camFor={() => ({x: 20, y: 130, k: 2.0})} knock pit="sand" expr="frustrated" extra={{clearance: -14}} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 15. Title: THE MAN WHO JUMPED BACKWARDS
        {
          at: 15,
          render: (t, dur) => {
            const p = tween(t, [6, 40], [0, 1], easeOut);
            const tau = 0.48 * FLOP.T;
            return (
              <AbsoluteFill style={{background: '#030406'}}>
                <AbsoluteFill style={{opacity: 0.35 * p, filter: 'blur(1px) saturate(0.6)'}}>
                  <JumpShot kind="flop" bar={224} tau={tau} frame={0} set="black" look={CAST.fosbury} camFor={(com) => ({x: com[0], y: com[1] - 10, k: 3.2 + t * 0.004})} over={{body: 1}} />
                </AbsoluteFill>
                <div style={{position: 'absolute', top: 360, left: 0, right: 0, textAlign: 'center'}}>
                  <div style={{fontFamily: FONT.caption, fontWeight: 700, fontSize: 26, letterSpacing: '0.6em', color: P.gold, opacity: tween(t, [20, 40], [0, 1])}}>A TIMELESS TALES STORY</div>
                  <div style={{marginTop: 18, fontFamily: FONT.reveal, fontWeight: 800, fontSize: 112, color: '#f7f0e3', letterSpacing: `${0.03 + (1 - p) * 0.25}em`, opacity: p, textShadow: '0 10px 50px rgba(0,0,0,0.9)'}}>THE MAN WHO</div>
                  <div style={{fontFamily: FONT.reveal, fontWeight: 800, fontSize: 132, color: P.goldHot, letterSpacing: `${0.03 + (1 - p) * 0.25}em`, opacity: p, textShadow: '0 0 40px rgba(255,190,80,0.5), 0 10px 50px rgba(0,0,0,0.9)'}}>
                    JUMPED BACKWARDS
                  </div>
                </div>
                <AbsoluteFill style={{background: '#000', opacity: interpolate(t, [dur - 12, dur], [0, 1], clamp)}} />
              </AbsoluteFill>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
