import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {Athlete, AthleteFront, CAST} from '../../../src/library/Athlete';
import {jumpPose} from '../../../src/library/HighJump';
import {JumpShot, plan, RunShot} from '../art/action';
import {FOSBURY_LATER, InfoCard} from '../art/kit';
import {Grade, KineticWords, P, Provenance, SpeedTag} from '../art/look';
import {Bokeh, CloseUp, CrowdRow} from '../art/people';
import {Cuts, loopTau, phrasesIn, wordIn} from '../art/shots';

const ID = 'ending' as const;
const ph = phrasesIn(ID);
const Wd = (w: string, after: number, end = false) => wordIn(ID, w, after, end);
const R = (w: string, after: number, cutAt: number) => Wd(w, after) - (ph[cutAt].from - 6);
const TEEN = CAST.fosburyTeen;
const FLOP = plan('flop', 224);
/** the end message appears once "…starts copying it." has been said */
const END_AT = Wd('copying', 11, true) + 14;

export const S10Ending: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0. "Dick Fosbury continued competing after his Olympic victory."
        {
          at: 0,
          render: (t, dur) => {
            const pl = plan('flop', 215);
            return (
              <Grade era="film">
                <JumpShot kind="flop" bar={215} tau={loopTau(t, pl.T, 0.5, 0.3 * pl.T, 0.7)} frame={t} set="gym" look={CAST.fosburyOSU} camFor={() => ({x: 140, y: 180, k: 1.7})} mood={{erupt: 0.3, flashes: 0.3}} />
                <Provenance />
                {void dur}
              </Grade>
            );
          },
        },
        // 1. "He won another NCAA title in 1969 and remained connected to athletics"
        {
          at: 1,
          render: (t, dur) => (
            <Grade era="film">
              <Bokeh frame={t} colors={['#ffb27a', '#fff1d6', '#d8692b']} bg="radial-gradient(ellipse at 50% 40%, #3a2a1c, #0c0806 85%)" />
              <CloseUp look={CAST.fosburyOSU} expr="joy" frame={t} x={1400} faceY={320} s={9} pose={{x: 0, cheer: 0}} push={tween(t, [0, dur], [0, 1])} />
              <InfoCard kicker="1969" title="NCAA CHAMPION AGAIN" body="Oregon State · and a lifelong connection to athletics" from={R('ncaa', 1, 1) - 6} to={dur + 6} x={140} y={300} w={640} />
              <Provenance />
            </Grade>
          ),
        },
        // 2. "He later became an engineer and continued sharing his knowledge with younger generations."
        {
          at: 2,
          render: (t, dur) => {
            const share = R('sharing', 2, 2);
            return (
              <Grade era="warm">
                <AbsoluteFill style={{background: 'linear-gradient(#3a4652, #1a1f26)'}}>
                  <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                    {/* drafting table with a blueprint */}
                    <g transform="translate(1040 560) skewX(-18)">
                      <rect x={0} y={0} width={720} height={340} fill="#1d4f8a" stroke="#c9d8ea" strokeWidth={4} />
                      {Array.from({length: 18}, (_, i) => (
                        <line key={'g' + i} x1={i * 40} x2={i * 40} y1={0} y2={340} stroke="#c9d8ea" strokeOpacity={0.18} />
                      ))}
                      {Array.from({length: 9}, (_, i) => (
                        <line key={'h' + i} y1={i * 40} y2={i * 40} x1={0} x2={720} stroke="#c9d8ea" strokeOpacity={0.18} />
                      ))}
                      <path d={`M 60 280 L 220 120 L 380 280 L 540 120 L 680 280`} fill="none" stroke="#eaf2fb" strokeWidth={4} strokeDasharray={900} strokeDashoffset={900 * (1 - tween(t, [6, 60], [0, 1]))} />
                      <line x1={40} x2={700} y1={280} y2={280} stroke="#eaf2fb" strokeWidth={4} />
                      <text x={60} y={50} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={22} fill="#eaf2fb" letterSpacing={4}>
                        BRIDGE · ELEVATION
                      </text>
                    </g>
                    <rect x={1000} y={900} width={800} height={30} fill="#5a4030" />
                    <AthleteFront look={FOSBURY_LATER} pose={{x: 0, rArm: 40 + Math.sin(t / 12) * 6, rElbow: 70, turn: 0.5}} view="threeQuarter" ox={760} oy={1120} s={4.2} expr={t > share ? 'joy' : 'focused'} blink={t % 90 < 4 ? 1 : 0} />
                    <g opacity={tween(t, [share - 6, share + 12], [0, 1])}>
                      <AthleteFront look={{...CAST.modernA, outfit: {...CAST.modernA.outfit, bib: false}}} pose={{x: 0, turn: -0.5}} view="threeQuarter" ox={260} oy={1180} s={3.6} expr="curious" />
                    </g>
                  </svg>
                </AbsoluteFill>
                <InfoCard kicker="LATER LIFE" title="ENGINEER" body="Sharing what he knew with younger generations" from={R('engineer', 2, 2) - 6} to={dur + 6} x={1080} y={150} w={620} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 3. "In March 2023, Fosbury passed away at the age of 76,"
        {
          at: 3,
          render: (t, dur) => {
            const p = tween(t, [8, 40], [0, 1], easeOut);
            return (
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #1a1712, #030302 80%)'}}>
                <Dust count={40} seed="e3" color="#f3dfb5" opacity={0.22} speed={0.12} />
                <div style={{position: 'absolute', top: 330, left: 0, right: 0, textAlign: 'center', opacity: p}}>
                  <div style={{width: 380 * p, height: 1, margin: '0 auto', background: `linear-gradient(90deg, transparent, ${P.gold}, transparent)`}} />
                  <div style={{marginTop: 34, fontFamily: FONT.reveal, fontWeight: 800, fontSize: 110, color: '#f3ead9', letterSpacing: '0.08em'}}>DICK FOSBURY</div>
                  <div style={{marginTop: 18, fontFamily: FONT.serif, fontWeight: 600, fontSize: 56, color: '#c9bfa8', letterSpacing: '0.2em'}}>1947 — 2023</div>
                  <div style={{marginTop: 34, width: 380 * p, height: 1, margin: '34px auto 0', background: `linear-gradient(90deg, transparent, ${P.gold}, transparent)`}} />
                </div>
                {void dur}
              </AbsoluteFill>
            );
          },
        },
        // 4. "but his contribution… is still visible every time an athlete approaches a high jump bar."
        {
          at: 4,
          render: (t, dur) => (
            <Grade era="modern">
              <RunShot t={t} frame={t} set="modern" look={CAST.modernD} x0={-2400} speed={600} slow={0.6} cam={(x) => ({x: x + 60, y: 130, k: 2.2, roll: -1})} mood={{hush: 0.6, flashes: 0.3}} expr="focused" bar={235} barAt={0} />
              <Provenance text="FICTIONAL ATHLETE" />
              {void dur}
            </Grade>
          ),
        },
        // 5. "innovation doesn't always begin with someone who knows exactly what they're doing."
        {
          at: 5,
          render: (t, dur) => (
            <Grade era="warm">
              <Bokeh frame={t} colors={['#ffd9a0', '#c9e0b0', '#fff1d6']} bg="radial-gradient(ellipse at 50% 40%, #4a4a30, #12140c 80%)" />
              <CloseUp look={TEEN} expr="curious" frame={t} x={960} faceY={300} s={9.5} view="threeQuarter" push={tween(t, [0, dur], [0, 1])} />
              <Provenance />
            </Grade>
          ),
        },
        // 6. "someone who simply can't make the existing method work,"
        {
          at: 6,
          render: (t) => {
            const pl = plan('straddle', 160, {clearance: -14});
            return (
              <Grade era="sepia">
                <JumpShot kind="straddle" bar={160} tau={-0.2 * pl.T + (t * 0.5) / 30} frame={t} set="medford" look={TEEN} camFor={() => ({x: 20, y: 130, k: 2.2})} knock pit="sand" expr="frustrated" extra={{clearance: -14}} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 7. "someone who experiments," — the shapes he tried
        {
          at: 7,
          lead: 4,
          render: (t) => (
            <Grade era="warm">
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #3a3020, #0c0a06 85%)'}}>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  {(['scissors', 'straddle', 'flop'] as const).map((k, i) => {
                    const pl = plan(k, 170);
                    const pk = jumpPose(pl, pl.tPeak);
                    const o = tween(t, [i * 8, i * 8 + 10], [0, 1]);
                    return (
                      <g key={k} opacity={o}>
                        <Athlete pose={{...pk.pose, x: pk.pose.x - pk.com[0]}} look={TEEN} ox={480 + i * 480} oy={480 + pk.com[1] * 1.6} s={1.6} ghost={i < 2 ? '#d8c8a0' : undefined} ghostOpacity={0.45} expr="focused" />
                      </g>
                    );
                  })}
                </svg>
              </AbsoluteFill>
              <Provenance text="ILLUSTRATION" />
            </Grade>
          ),
        },
        // 8. "someone who refuses to believe that the current way is the only way,"
        {
          at: 8,
          render: (t, dur) => (
            <Grade era="warm">
              <Bokeh frame={t} colors={['#ffd9a0', '#ffc27a', '#fff1d6']} bg="radial-gradient(ellipse at 50% 40%, #4a3a28, #120e08 80%)" />
              <CloseUp look={TEEN} expr="determined" frame={t} x={1480} faceY={300} s={9} view="threeQuarter" push={tween(t, [0, dur], [0, 1])} />
              <div style={{position: 'absolute', left: 150, top: 380, fontFamily: FONT.headline, fontWeight: 700, fontSize: 84, color: '#fff', lineHeight: 1.15, textShadow: '0 6px 30px rgba(0,0,0,0.85)'}}>
                <div style={{opacity: tween(t, [R('current', 8, 8) - 4, R('current', 8, 8) + 6], [0, 1])}}>THE CURRENT WAY</div>
                <div style={{color: P.goldHot, opacity: tween(t, [R('only', 8, 8) - 4, R('only', 8, 8) + 6], [0, 1])}}>≠ THE ONLY WAY</div>
              </div>
              <Provenance />
            </Grade>
          ),
        },
        // 9. "and someone willing to look ridiculous while trying something different."
        {
          at: 9,
          render: (t, dur) => {
            const pl = plan('flop', 185);
            return (
              <Grade era="warm">
                <JumpShot kind="flop" bar={185} tau={loopTau(t, pl.T, 0.5, 0.3 * pl.T, 0.6)} frame={t} set="medford" look={TEEN} camFor={() => ({x: 80, y: 220, k: 1.6})} pit="sand" mood={{murmur: 1}} expr="joy" />
                <AbsoluteFill style={{transform: 'translateY(160px)'}}>
                  <CrowdRow frame={t} n={6} seed="e9" y={1560} s={4.6} expr={(i) => (['surprised', 'frustrated', 'curious', 'surprised', 'frustrated', 'curious'] as const)[i]} pose={(i, fr) => ({x: 0, turn: Math.sin(fr / 20 + i) * 0.6, tilt: Math.sin(fr / 26 + i) * 8})} />
                </AbsoluteFill>
                <Provenance />
                {void dur}
              </Grade>
            );
          },
        },
        // 10-11. "the next great idea doesn't always look like a breakthrough… looks like a mistake until the entire world starts copying it."
        {
          at: 10,
          render: (t, dur) => {
            const s0 = ph[10].from - 6;
            const freeze = Wd('mistake', 11) - s0;
            const tau = -0.25 * FLOP.T + Math.min(t, freeze) * ((0.73 * FLOP.T) / Math.max(1, freeze));
            const copyAt = Wd('copying', 11) - s0;
            const copies = Math.floor(tween(t, [Wd('entire', 11) - s0, copyAt + 20], [0, 14], (x) => x));
            const pk = jumpPose(FLOP, 0.48 * FLOP.T);
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={224} tau={tau} frame={Math.min(t, freeze)} set="mexicoNight" look={CAST.fosbury} camFor={(com) => ({x: com[0] * 0.6 + 10, y: Math.max(160, com[1] * 0.8), k: 2.6 + t * 0.002})} mood={{hush: 0.8}} rim="#ffe3a8" />
                {t >= freeze && <SpeedTag text="FREEZE" opacity={0.8} />}
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  {Array.from({length: copies}, (_, i) => {
                    const ang = (i / 14) * Math.PI * 2;
                    const rr = 380 + (i % 3) * 90;
                    const x = 960 + Math.cos(ang) * rr * 1.5;
                    const y = 540 + Math.sin(ang) * rr * 0.75;
                    return <Athlete key={i} pose={{...pk.pose, x: pk.pose.x - pk.com[0]}} look={[CAST.modernA, CAST.modernB, CAST.modernC, CAST.modernD][i % 4]} ox={x} oy={y + pk.com[1] * 1.05} s={1.05} ghost="#ffd35c" ghostOpacity={0.55} />;
                  })}
                </svg>
                <Provenance />
                {void dur}
              </Grade>
            );
          },
        },
        // 11b. The end message
        {
          at: {frame: END_AT},
          render: (t, dur) => {
            const p = tween(t, [4, 34], [0, 1], easeOut);
            return (
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #16120c, #020202 80%)'}}>
                <AbsoluteFill style={{opacity: 0.18 * p}}>
                  <JumpShot kind="flop" bar={224} tau={0.48 * FLOP.T} frame={0} set="black" look={CAST.fosbury} camFor={(com) => ({x: com[0], y: com[1] - 10, k: 3.4 + t * 0.003})} />
                </AbsoluteFill>
                <div style={{position: 'absolute', top: 300, left: 220, right: 220, textAlign: 'center', opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
                  <div style={{fontFamily: FONT.reveal, fontWeight: 800, fontSize: 64, lineHeight: 1.35, color: '#f6efe2', letterSpacing: '0.04em', textShadow: '0 8px 40px rgba(0,0,0,0.9)'}}>
                    THE GREATEST INNOVATIONS SOMETIMES BEGIN WITH THE{' '}
                    <span style={{color: P.goldHot, textShadow: '0 0 40px rgba(255,190,80,0.5)'}}>COURAGE TO DO THINGS DIFFERENTLY.</span>
                  </div>
                </div>
                <div style={{position: 'absolute', top: 700, left: 0, right: 0, textAlign: 'center', opacity: tween(t, [ph[12].from - END_AT, ph[12].from - END_AT + 20], [0, 1])}}>
                  <div style={{width: 300, height: 1, margin: '0 auto 26px', background: `linear-gradient(90deg, transparent, ${P.gold}, transparent)`}} />
                  <div style={{fontFamily: FONT.reveal, fontWeight: 800, fontSize: 44, color: '#d9cfb8', letterSpacing: '0.3em'}}>TIMELESS TALES</div>
                  <div style={{marginTop: 12, fontFamily: FONT.caption, fontWeight: 800, fontSize: 18, letterSpacing: '0.34em', color: P.gold}}>EXTRAORDINARY PEOPLE · UNEXPECTED IDEAS · MOMENTS THAT CHANGED THE WORLD</div>
                </div>
                {void dur}
              </AbsoluteFill>
            );
          },
        },
        // 13-14. "If you enjoyed this story, subscribe, because the next one might completely change the way you see history." — end screen
        {
          at: 13,
          render: (t, dur) => {
            const sub = R('subscribe', 13, 13);
            const press = tween(t, [sub + 14, sub + 18, sub + 24], [1, 0.92, 1]);
            const done = t > sub + 18;
            return (
              <AbsoluteFill style={{background: 'linear-gradient(120deg, #120e0a, #050505 60%)'}}>
                <AbsoluteFill style={{opacity: 0.25}}>
                  <JumpShot kind="flop" bar={224} tau={0.48 * FLOP.T} frame={0} set="black" look={CAST.fosbury} camFor={(com) => ({x: com[0] + 180, y: com[1] - 10, k: 2.4})} rim="#ffe3a8" />
                </AbsoluteFill>
                <div style={{position: 'absolute', left: 150, top: 300, width: 700}}>
                  <div style={{fontFamily: FONT.reveal, fontWeight: 800, fontSize: 70, color: '#f6efe2', letterSpacing: '0.05em', opacity: tween(t, [2, 18], [0, 1])}}>TIMELESS TALES</div>
                  <div style={{marginTop: 16, fontFamily: FONT.caption, fontWeight: 700, fontSize: 28, color: '#c9bfa8', lineHeight: 1.45, opacity: tween(t, [8, 24], [0, 1])}}>The next story might change the way you see history.</div>
                  <div
                    style={{
                      marginTop: 46,
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 16,
                      padding: '22px 46px',
                      borderRadius: 60,
                      background: done ? '#2a2a2a' : '#d62d2d',
                      color: '#fff',
                      fontFamily: FONT.caption,
                      fontWeight: 900,
                      fontSize: 34,
                      letterSpacing: '0.12em',
                      transform: `scale(${press * tween(t, [sub - 6, sub + 6], [0.8, 1], easeOut)})`,
                      opacity: tween(t, [sub - 6, sub + 4], [0, 1]),
                      boxShadow: done ? 'none' : '0 0 40px rgba(214,45,45,0.5)',
                    }}
                  >
                    {done ? '✓ SUBSCRIBED' : 'SUBSCRIBE'}
                  </div>
                </div>
                {/* right side left clear for YouTube end-screen elements */}
                <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.35) 60%)'}} />
                {void dur}
              </AbsoluteFill>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
