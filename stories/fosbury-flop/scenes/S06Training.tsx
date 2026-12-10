import React from 'react';
import {AbsoluteFill} from 'remotion';
import {easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {AthleteFront, CAST, type Look} from '../../../src/library/Athlete';
import {JumpShot, plan} from '../art/action';
import {BROWN, InfoCard, Slam, TravelMap} from '../art/kit';
import {Clipping, Grade, KineticWords, LowerThird, P, Provenance, Question} from '../art/look';
import {Bokeh, CloseUp} from '../art/people';
import {Cuts, loopTau, phrasesIn, wordIn} from '../art/shots';
import {JumpWorld} from '../art/world';

const ID = 'training' as const;
const ph = phrasesIn(ID);
const R = (w: string, after: number, cutAt: number) => wordIn(ID, w, after) - (ph[cutAt].from - 6);
const OSU = CAST.fosburyOSU;
/** a generic trials kit for Caruthers / Brown (club singlets, not national team) */
const TRIALS = (base: Look): Look => ({...base, outfit: {...base.outfit, chest: undefined, bib: true}});

export const S06Training: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0. "his strange technique started attracting attention"
        {
          at: 0,
          render: (t, dur) => {
            const pl = plan('flop', 195);
            return (
              <Grade era="warm">
                <JumpShot kind="flop" bar={195} tau={loopTau(t, pl.T, 0.5, 0.3 * pl.T, 0.8)} frame={t} set="medford" look={CAST.fosburyTeen} camFor={() => ({x: 220, y: 200, k: 1.5})} pit="foam" mood={{erupt: 0.4, flashes: 0.4}} light={0.6} />
                <AbsoluteFill style={{background: 'rgba(0,0,0,0.35)'}} />
                <Clipping masthead="LOCAL SPORTS" date="1960s" headline="BACKWARDS OVER THE BAR" deck="A Medford jumper's odd style turns heads" x={1100} y={250} rot={-3} w={620} from={R('attention', 0, 0) - 30} to={dur + 6} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 1-2. Oregon State University
        {
          at: 1,
          render: (t, dur) => {
            const pl = plan('flop', 205);
            return (
              <Grade era="olympic">
                <JumpShot
                  kind="flop"
                  bar={205}
                  tau={loopTau(t, pl.T, 0.55, 0.3 * pl.T, 0.8)}
                  frame={t}
                  set="gym"
                  look={OSU}
                  camFor={() => ({x: 120 + t * 0.3, y: 180, k: 1.75})}
                  mood={{murmur: 0.3}}
                  front={(w) => <AthleteFront look={CAST.coachCollege} pose={{x: 0, akimbo: 0.6, turn: -0.3, bob: Math.sin(t / 20) * 0.5}} view="threeQuarter" ox={w.ox + 560 * w.s} oy={w.oy} s={w.s} expr="curious" blink={t % 90 < 4 ? 1 : 0} />}
                />
                <LowerThird name="OREGON STATE UNIVERSITY" sub="CORVALLIS · LATE 1960s" from={R('oregon', 1, 1) - 6} to={dur + 6} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 3. "During the 1968 indoor season, he cleared seven feet for the first time."
        {
          at: 3,
          render: (t, dur) => {
            const pl = plan('flop', 213);
            const sevenAt = R('seven', 3, 3);
            const tau = -0.25 * pl.T + (Math.max(0, t - (sevenAt - 50)) * 0.6) / 30;
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={213} tau={Math.min(pl.T + 0.8, tau)} frame={t} set="gym" look={OSU} camFor={(com) => ({x: com[0] * 0.5 + 30, y: 170, k: 2.3})} over={{barLine: 0.7}} mood={{erupt: tween(t, [sevenAt + 10, sevenAt + 30], [0, 0.8]), flashes: 0.3}} expr="focused" />
                <Slam text="7 FEET" at={sevenAt} to={dur + 6} y={430} size={150} color={P.goldHot} sub="1968 INDOOR SEASON · FIRST TIME" />
                <Provenance />
              </Grade>
            );
          },
        },
        // 4. "He won major collegiate competitions…"
        {
          at: 4,
          render: (t, dur) => {
            const pl = plan('flop', 210);
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={210} tau={loopTau(t, pl.T, 0.7, 0.3 * pl.T, 0.5)} frame={t} set="gym" look={OSU} camFor={() => ({x: 160, y: 190, k: 1.6})} mood={{erupt: 0.7, flashes: 0.5}} expr="joy" />
                <InfoCard kicker="1968" title="NCAA CHAMPION" body="Indoor and outdoor collegiate titles" from={R('collegiate', 4, 4) - 6} to={dur + 6} x={1160} y={170} w={600} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 5-6. "But reaching the Olympics wasn't guaranteed… extremely competitive." — the Trials
        {
          at: 5,
          render: (t, dur) => (
            <Grade era="film">
              <JumpWorld set="medford" frame={t} cam={{x: 300 - t * 0.5, y: 150, k: 1.9}} mood={{murmur: 0.6}}>
                {(w) => (
                  <g>
                    {[
                      {lk: TRIALS(CAST.caruthers), x: 0, e: 'focused' as const},
                      {lk: TRIALS(BROWN), x: 110, e: 'determined' as const},
                      {lk: OSU, x: 220, e: 'focused' as const},
                      {lk: CAST.rival, x: 330, e: 'neutral' as const},
                      {lk: {...CAST.gavrilov, outfit: CAST.rival.outfit}, x: 440, e: 'neutral' as const},
                    ].map((a, i) => (
                      <AthleteFront key={i} look={a.lk} pose={{x: 0, bob: Math.sin(t / 18 + i) * 0.6, akimbo: i % 2 ? 1 : 0, turn: Math.sin(t / 40 + i) * 0.3}} view="threeQuarter" ox={w.ox + a.x * w.s} oy={w.oy} s={w.s} expr={a.e} blink={(t + i * 20) % 90 < 4 ? 1 : 0} />
                    ))}
                  </g>
                )}
              </JumpWorld>
              <LowerThird name="U.S. OLYMPIC TRIALS" sub="ECHO SUMMIT, CALIFORNIA · 1968" from={R('trials', 6, 5) - 6} to={dur + 6} />
              <Provenance />
            </Grade>
          ),
        },
        // 7-8. "Fosbury finished third at the United States trials, behind… Ed Caruthers and Reynaldo Brown."
        {
          at: 7,
          render: (t, dur) => {
            const slots = [
              {lk: TRIALS(CAST.caruthers), name: 'ED CARUTHERS', at: R('caruthers', 8, 7), hi: false},
              {lk: TRIALS(BROWN), name: 'REYNALDO BROWN', at: R('reynaldo', 8, 7), hi: false},
              {lk: OSU, name: 'DICK FOSBURY', at: R('third', 7, 7), hi: true},
            ];
            return (
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a2f3a, #07080c 85%)'}}>
                <div style={{position: 'absolute', top: 110, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 24, letterSpacing: '0.42em', color: P.gold, opacity: tween(t, [4, 16], [0, 1])}}>U.S. OLYMPIC TEAM · MEN'S HIGH JUMP · 1968</div>
                <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
                  {slots.map((s, i) => {
                    const x = 480 + i * 480;
                    const p = tween(t, [s.at - 4, s.at + 10], [0, 1], easeOut);
                    return (
                      <g key={i} opacity={p} transform={`translate(0 ${(1 - p) * 40})`}>
                        {s.hi && <ellipse cx={x} cy={740} rx={210} ry={40} fill={P.gold} opacity={0.18} />}
                        <AthleteFront look={s.lk} pose={{x: 0, bob: Math.sin(t / 20 + i) * 0.4, cheer: 0}} view="front" ox={x} oy={740} s={2.6} expr={s.hi ? 'confident' : 'neutral'} blink={(t + i * 25) % 90 < 4 ? 1 : 0} />
                        <text x={x} y={810} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={44} fill={s.hi ? P.goldHot : '#e9e3d6'} letterSpacing={2}>
                          {s.name}
                        </text>
                        {s.hi && (
                          <text x={x} y={852} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={26} fill={P.gold} letterSpacing={6}>
                            3RD AT THE TRIALS
                          </text>
                        )}
                      </g>
                    );
                  })}
                </svg>
                <Provenance text="ILLUSTRATION" />
                {void dur}
              </AbsoluteFill>
            );
          },
        },
        // 9-11. "He had earned his place, but he wasn't the obvious favorite… still looked like a gamble."
        {
          at: 9,
          render: (t, dur) => (
            <Grade era="film">
              <Bokeh frame={t} colors={['#ffd38a', '#9fc4ff', '#fff1d6']} />
              <CloseUp look={OSU} expr={t < R('gamble', 11, 9) ? 'determined' : 'focused'} frame={t} x={1520} faceY={320} s={9} push={tween(t, [0, dur], [0, 1])} />
              <KineticWords words={[{text: 'Earned his place', at: R('earned', 9, 9)}]} to={R('favorite', 9, 9) - 2} y={300} size={70} />
              <KineticWords words={[{text: 'Not the favourite', at: R('favorite', 9, 9) - 4, accent: true}]} to={R('gamble', 11, 9) - 6} y={300} size={70} />
              <Question text="A GAMBLE?" from={R('gamble', 11, 9) - 4} to={dur + 6} y={300} size={80} />
              <Provenance />
            </Grade>
          ),
        },
        // 12-14. "The next stop was Mexico City, the 1968 Olympic Games…"
        {
          at: 12,
          render: (t, dur) => {
            const p = tween(t, [10, R('games', 12, 12) + 30], [0, 1]);
            const fade = tween(t, [R('stage', 13, 12), R('stage', 13, 12) + 20], [0, 1]);
            return (
              <AbsoluteFill>
                <TravelMap p={p} frame={t} appear={1} />
                <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #3a2a1c, #070505 85%)', opacity: fade}}>
                  <Slam text="MEXICO CITY 1968" at={R('stage', 13, 12) + 6} to={dur + 6} y={380} size={150} color={P.goldHot} sub="THE BIGGEST TEST OF HIS LIFE" />
                </AbsoluteFill>
              </AbsoluteFill>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
