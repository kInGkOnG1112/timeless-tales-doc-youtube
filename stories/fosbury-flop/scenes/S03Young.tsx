import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {Athlete, AthleteFront, CAST, mixPose} from '../../../src/library/Athlete';
import {BarFace, jumpPose, type JumpKind} from '../../../src/library/HighJump';
import {JumpShot, plan, RunShot} from '../art/action';
import {DateCard, HeightBoard, TechLabel} from '../art/kit';
import {ChapterCard, Grade, KineticWords, OregonMap, P, Provenance, Question} from '../art/look';
import {Bokeh, CloseUp} from '../art/people';
import {Cuts, loopTau, phrasesIn, wordIn} from '../art/shots';
import {JumpWorld} from '../art/world';

const ID = 'young' as const;
const ph = phrasesIn(ID);
/** word frame relative to a shot starting at phrase `cutAt` (lead 6) */
const R = (w: string, after: number, cutAt: number) => wordIn(ID, w, after) - (ph[cutAt].from - 6);
const TEEN = CAST.fosburyTeen;

/** A failed straddle at Medford (bar knocked). */
const FailStraddle: React.FC<{t: number; bar?: number; k?: number; speed?: number; cx?: number}> = ({t, bar = 160, k = 2.1, speed = 0.5, cx = 20}) => {
  const pl = plan('straddle', bar, {clearance: -14});
  const tau = -0.2 * pl.T + (t * speed) / 30;
  return <JumpShot kind="straddle" bar={bar} tau={tau} frame={t} set="medford" look={TEEN} camFor={() => ({x: cx, y: 130, k})} knock pit="sand" expr="frustrated" extra={{clearance: -14}} mood={{murmur: 0.2}} />;
};

export const S03Young: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0. "Richard Douglas Fosbury was born in Portland, Oregon in 1947."
        {
          at: 0,
          render: (t, dur) => (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 40% 50%, #23302a, #070907 85%)'}}>
              <OregonMap x={260} y={330} s={1.0} from={0} to={dur + 6} pins={[{name: 'PORTLAND', px: 150, py: 80, at: R('portland', 0, 0), accent: true}]} />
              <DateCard date="MARCH 6, 1947" place="RICHARD DOUGLAS FOSBURY · BORN IN PORTLAND" from={R('born', 0, 0) - 4} to={dur + 6} x={1000} y={420} />
            </AbsoluteFill>
          ),
        },
        // 1. "Growing up in Medford… track and field" — the school field, the teen running laps
        {
          at: 1,
          render: (t, dur) => (
            <Grade era="warm">
              <RunShot t={t} frame={t} set="medford" look={TEEN} x0={-1400} speed={520} cam={(x) => ({x: x + 80, y: 140, k: 1.7})} expr="joy" />
              <DateCard date="MEDFORD, OREGON" place="EARLY 1960s" from={8} to={dur + 6} x={120} y={130} />
              <Provenance />
            </Grade>
          ),
        },
        // 2-3. "But there was one problem: he wasn't particularly successful at the high jump."
        {
          at: 2,
          render: (t, dur) => (
            <Grade era="warm">
              <FailStraddle t={t} bar={155} k={2.2} speed={0.55} />
              <Question text="ONE PROBLEM…" from={R('problem', 2, 2)} to={dur + 6} y={120} />
              <Provenance />
            </Grade>
          ),
        },
        // 4. "struggled with the traditional straddle technique" — slow motion fail, close
        {
          at: 4,
          render: (t, dur) => (
            <Grade era="warm">
              <FailStraddle t={t} bar={160} k={3.0} speed={0.32} cx={0} />
              <TechLabel text="THE STRADDLE" sub="THE ACCEPTED WAY" from={R('straddle', 4, 4) - 6} to={dur + 6} />
              <Provenance />
            </Grade>
          ),
        },
        // 5-6. "He tried to follow the instructions… practiced… worked on his approach"
        {
          at: 5,
          render: (t, dur) => {
            const steps = [
              {w: 'instructions', label: 'FOLLOW THE INSTRUCTIONS', a: 5},
              {w: 'practiced', label: 'PRACTISE THE MOVEMENTS', a: 5},
              {w: 'approach', label: 'WORK ON THE APPROACH', a: 6},
            ];
            const pl = plan('straddle', 160, {clearance: -14});
            return (
              <Grade era="warm">
                <JumpWorld set="medford" frame={t} cam={{x: 120 + t * 0.4, y: 140, k: 1.9}} mood={{murmur: 0.1}}>
                  {(w) => (
                    <g>
                      <BarFace h={160} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} />
                      <Athlete pose={jumpPose(pl, loopTau(t, pl.T, 0.5, 0.2 * pl.T, 0.6)).pose} look={TEEN} ox={w.ox} oy={w.oy} s={w.s} expr="frustrated" />
                      <AthleteFront look={CAST.coachHS} pose={{x: 0, rArm: 60 + Math.sin(t / 7) * 12, rElbow: 30, lArm: 10}} view="threeQuarter" ox={w.ox + 380 * w.s} oy={w.oy} s={w.s} expr="determined" blink={t % 80 < 4 ? 1 : 0} />
                    </g>
                  )}
                </JumpWorld>
                <div style={{position: 'absolute', left: 120, top: 130}}>
                  {steps.map((s, i) => {
                    const at = R(s.w, s.a, 5);
                    const p = tween(t, [at - 4, at + 8], [0, 1], easeOut);
                    return (
                      <div key={i} style={{display: 'flex', alignItems: 'center', gap: 18, height: 70, opacity: p, transform: `translateX(${(1 - p) * -30}px)`}}>
                        <div style={{width: 40, height: 40, border: `3px solid ${P.paper}`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: P.gold, fontFamily: FONT.caption, fontWeight: 900, fontSize: 30}}>✓</div>
                        <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 44, color: '#fff', letterSpacing: '0.04em', textShadow: '0 4px 18px rgba(0,0,0,0.8)'}}>{s.label}</div>
                      </div>
                    );
                  })}
                  <div style={{marginTop: 14, fontFamily: FONT.headline, fontWeight: 700, fontSize: 44, color: '#ff8a7a', opacity: tween(t, [R('results', 6, 5), R('results', 6, 5) + 10], [0, 1]), letterSpacing: '0.04em'}}>RESULTS: NOT IMPROVING</div>
                </div>
                <Provenance />
                {void dur}
              </Grade>
            );
          },
        },
        // 7-8. "His coaches encouraged him to use the established techniques… for generations."
        {
          at: 7,
          render: (t, dur) => (
            <Grade era="warm">
              <Bokeh frame={t} colors={['#ffd9a0', '#c9e0b0', '#fff1d6']} bg="radial-gradient(ellipse at 50% 40%, #4a4a30, #12140c 80%)" />
              <CloseUp look={CAST.coachHS} expr="determined" frame={t} x={620} faceY={330} s={8.2} pose={{x: 0, rArm: 40 + Math.sin(t / 8) * 10, rElbow: 60}} push={tween(t, [0, dur], [0, 1])} />
              <CloseUp look={TEEN} expr={t > R('generations', 8, 7) ? 'frustrated' : 'curious'} frame={t + 40} x={1420} faceY={380} s={7.6} view="threeQuarter" push={tween(t, [0, dur], [0, 1])} />
              <KineticWords words={[{text: 'Proven', at: R('methods', 8, 7)}, {text: 'for generations', at: R('generations', 8, 7), accent: true}]} to={dur + 6} y={110} size={64} gap={24} />
              <Provenance />
            </Grade>
          ),
        },
        // 9. "But Fosbury was struggling to make them work." — bar down again, he sits in the sand
        {
          at: 9,
          render: (t, dur) => {
            const p = tween(t, [0, dur], [0, 1]);
            return (
              <Grade era="warm">
                <JumpWorld set="medford" frame={t} cam={{x: 60, y: 110, k: 2.6 + p * 0.3}}>
                  {(w) => (
                    <g>
                      <BarFace h={160} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} drop={1} />
                      <AthleteFront look={TEEN} pose={{x: 0, akimbo: 1, tilt: -6, turn: -0.3, bob: Math.sin(t / 18)}} view="threeQuarter" ox={w.ox + 120 * w.s} oy={w.oy} s={w.s} expr="frustrated" blink={t % 70 < 4 ? 1 : 0} />
                    </g>
                  )}
                </JumpWorld>
                <Provenance />
              </Grade>
            );
          },
        },
        // 10. "And this is where the story becomes interesting."
        {
          at: 10,
          render: (t, dur) => (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2a2418, #050403 80%)'}}>
              <Dust count={40} seed="c2" color="#f3dfb5" opacity={0.3} speed={0.25} />
              <ChapterCard kicker="CHAPTER THREE" title="THE EXPERIMENT" from={4} to={dur + 6} />
            </AbsoluteFill>
          ),
        },
        // 11. "Instead of simply accepting that he wasn't good enough, he began experimenting."
        {
          at: 11,
          render: (t, dur) => (
            <Grade era="warm">
              <Bokeh frame={t} colors={['#ffd9a0', '#ffc27a', '#fff1d6']} bg="radial-gradient(ellipse at 50% 40%, #4a3a28, #120e08 80%)" />
              <CloseUp look={TEEN} expr={t < R('experimenting', 11, 11) ? 'frustrated' : 'curious'} frame={t} x={960} faceY={300} s={9} view="threeQuarter" pose={{x: 0, tilt: t > R('experimenting', 11, 11) ? 6 : 0}} push={tween(t, [0, dur], [0, 1])} />
              <Provenance />
            </Grade>
          ),
        },
        // 12. "He started with the scissors technique, then gradually modified his movements."
        {
          at: 12,
          render: (t, dur) => {
            const pl = plan('scissors', 160);
            return (
              <Grade era="warm">
                <JumpShot kind="scissors" bar={160} tau={loopTau(t, pl.T, 0.5, 0.25 * pl.T, 0.4)} frame={t} set="medford" look={TEEN} camFor={() => ({x: 10, y: 130, k: 2.2})} pit="sand" expr="focused" />
                <TechLabel text="START: THE SCISSORS" sub="THEN, SMALL CHANGES" from={R('scissors', 12, 12) - 4} to={dur + 6} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 13-14. "turning his body… facing the sky" — a morph: scissors → turned → face up
        {
          at: 13,
          render: (t, dur) => {
            const kinds: {k: JumpKind; label: string}[] = [
              {k: 'scissors', label: 'UPRIGHT'},
              {k: 'straddle', label: 'FACE DOWN'},
              {k: 'flop', label: 'FACE UP'},
            ];
            const at = [8, R('turning', 13, 13), R('sky', 14, 13) - 6];
            const sky = tween(t, [at[2], at[2] + 20], [0, 1]);
            return (
              <Grade era="warm">
                <AbsoluteFill style={{background: `linear-gradient(180deg, rgb(${60 + sky * 60},${70 + sky * 90},${80 + sky * 120}), #1c1a12 90%)`}}>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {kinds.map((kd, i) => {
                      const pl = plan(kd.k, 170);
                      const peak = jumpPose(pl, pl.tPeak);
                      const cx = 380 + i * 580;
                      const o = tween(t, [at[i], at[i] + 12], [0, 1]);
                      const pose = {...peak.pose, x: peak.pose.x - peak.com[0]};
                      return (
                        <g key={i} opacity={o}>
                          <circle cx={cx} cy={430} r={210} fill={i === 2 ? 'rgba(242,193,78,0.14)' : 'rgba(255,255,255,0.05)'} />
                          <Athlete pose={pose} look={TEEN} ox={cx} oy={430 + peak.com[1] * 1.7} s={1.7} expr={i === 2 ? 'joy' : 'focused'} />
                          <text x={cx} y={760} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={52} fill={i === 2 ? P.goldHot : '#efe6d2'} letterSpacing={4}>
                            {kd.label}
                          </text>
                          {i < 2 && <text x={cx + 290} y={450} textAnchor="middle" fontFamily="Oswald, sans-serif" fontSize={70} fill="#efe6d2" opacity={tween(t, [at[i + 1] - 6, at[i + 1]], [0, 0.7])}>→</text>}
                        </g>
                      );
                    })}
                  </svg>
                </AbsoluteFill>
                <Provenance text="ILLUSTRATION" />
                {void dur}
              </Grade>
            );
          },
        },
        // 15-17. "His back would approach the bar first, his head would cross…, and his legs would follow."
        {
          at: 15,
          render: (t, dur) => {
            const pl = plan('flop', 175);
            const marks = [
              {w: 'back', after: 15, label: 'BACK FIRST', u: 0.2},
              {w: 'head', after: 16, label: 'HEAD CROSSES', u: 0.45},
              {w: 'legs', after: 17, label: 'LEGS FOLLOW', u: 0.7},
            ];
            // slow motion that reaches each phase as its word is spoken
            const keys = marks.map((m) => [R(m.w, m.after, 15), m.u * pl.T] as const);
            const tau = t <= keys[0][0] ? -0.2 * pl.T + ((keys[0][1] + 0.2 * pl.T) * t) / keys[0][0] : t <= keys[1][0] ? keys[0][1] + ((keys[1][1] - keys[0][1]) * (t - keys[0][0])) / (keys[1][0] - keys[0][0]) : t <= keys[2][0] ? keys[1][1] + ((keys[2][1] - keys[1][1]) * (t - keys[1][0])) / (keys[2][0] - keys[1][0]) : Math.min(pl.T + 0.5, keys[2][1] + ((t - keys[2][0]) * 0.4) / 30);
            const cur = [...marks].reverse().find((m) => t >= R(m.w, m.after, 15) - 4);
            return (
              <Grade era="warm">
                <JumpShot kind="flop" bar={175} tau={tau} frame={t} set="medford" look={TEEN} camFor={(com) => ({x: com[0] * 0.5 + 20, y: Math.max(140, com[1] * 0.75), k: 2.7})} pit="sand" expr="focused" over={{ghosts: marks.filter((m) => t > R(m.w, m.after, 15) + 6).map((m) => m.u)}} />
                {cur && <TechLabel key={cur.label} text={cur.label} from={R(cur.w, cur.after, 15) - 4} to={dur + 6} />}
                <Provenance />
              </Grade>
            );
          },
        },
        // 18-19. "It wasn't a carefully designed scientific breakthrough… felt more natural to him."
        {
          at: 18,
          render: (t, dur) => {
            const pl = plan('flop', 172);
            return (
              <Grade era="warm">
                <JumpShot kind="flop" bar={172} tau={loopTau(t, pl.T, 0.6, 0.3 * pl.T, 0.8)} frame={t} set="medford" look={TEEN} camFor={() => ({x: 100, y: 170, k: 1.6})} pit="sand" expr="joy" />
                <div style={{position: 'absolute', right: 120, top: 140, textAlign: 'right', opacity: tween(t, [R('scientific', 18, 18) - 6, R('scientific', 18, 18) + 6], [0, 1]) * tween(t, [R('experimenting', 19, 18) - 10, R('experimenting', 19, 18)], [1, 0.25])}}>
                  <span style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 60, color: '#efe6d2', position: 'relative'}}>
                    A SCIENTIFIC BREAKTHROUGH
                    <span style={{position: 'absolute', left: -8, right: -8, top: '50%', height: 6, background: P.red, transform: `scaleX(${tween(t, [R('breakthrough', 18, 18) + 8, R('breakthrough', 18, 18) + 18], [0, 1])})`, transformOrigin: 'left'}} />
                  </span>
                </div>
                <KineticWords words={[{text: 'An athlete', at: R('athlete', 19, 18)}, {text: 'experimenting', at: R('experimenting', 19, 18), accent: true}]} to={dur + 6} y={250} size={70} gap={24} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 20-21. "But the result was something nobody expected… improving dramatically" — the bar climbs
        {
          at: 20,
          render: (t, dur) => {
            const bars = [160, 168, 176, 184, 190];
            const seg = dur / bars.length;
            const i = Math.min(bars.length - 1, Math.floor(t / seg));
            const pl = plan('flop', bars[i]);
            const tt = t - i * seg;
            return (
              <Grade era="warm">
                <JumpShot kind="flop" bar={bars[i]} tau={-0.2 * pl.T + (tt * 0.9) / 30} frame={t} set="medford" look={TEEN} camFor={() => ({x: 40, y: 150, k: 2.0})} pit="sand" expr="joy" over={{barLine: 0.7}} mood={{erupt: i / 6}} />
                <div style={{position: 'absolute', right: 120, top: 120, fontFamily: FONT.headline, fontWeight: 700, fontSize: 96, color: P.goldHot, textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>↑</div>
                <Provenance />
              </Grade>
            );
          },
        },
        // 22-24. USATF: 5′3¾″ → 6′3¾″ — a full foot
        {
          at: 22,
          render: (t, dur) => (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%, #2a2216, #070503 85%)'}}>
              <HeightBoard fromIn={63.75} toIn={75.75} at={R('to', 23, 22)} dur={50} label="HIGH SCHOOL BEST" source="SOURCE: USA TRACK & FIELD" diff="+1 FOOT" />
              <div style={{position: 'absolute', left: 140, top: 200, fontFamily: FONT.caption, fontWeight: 800, fontSize: 22, letterSpacing: '0.34em', color: '#c8bfa8', opacity: tween(t, [4, 16], [0, 1])}}>AFTER ADOPTING THE NEW STYLE</div>
            </AbsoluteFill>
          ),
        },
        // 25-26. "And suddenly, the strange movement… was becoming a serious competitive advantage."
        {
          at: 25,
          render: (t, dur) => {
            const pl = plan('flop', 188);
            return (
              <Grade era="warm">
                <JumpShot kind="flop" bar={188} tau={loopTau(t, pl.T, 0.45, 0.3 * pl.T, 0.6)} frame={t} set="medford" look={TEEN} camFor={(com) => ({x: com[0] * 0.5 + 30, y: 160, k: 2.3})} pit="sand" expr="joy" mood={{erupt: 0.6}} rim="#ffe3a8" />
                <KineticWords words={[{text: 'Mistake', at: R('mistake', 26, 25)}, {text: '→', at: R('serious', 26, 25)}, {text: 'Advantage', at: R('advantage', 26, 25), accent: true}]} to={dur + 6} y={120} size={78} gap={30} />
                <Provenance />
              </Grade>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
