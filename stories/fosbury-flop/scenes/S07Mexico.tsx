import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, easeOut, tween} from '../../../src/engine/fx';
import {AthleteFront, CAST} from '../../../src/library/Athlete';
import {BarFace} from '../../../src/library/HighJump';
import {Flag, PALETTES, Sky, Stands} from '../../../src/library/Stadium';
import {JumpShot, plan, RunShot} from '../art/action';
import {AerialStadium, DateCard, ProgressionBoard, Slam} from '../art/kit';
import {Grade, Letterbox, LowerThird, P, Provenance, Ruler, SpeedTag} from '../art/look';
import {Bokeh, CloseUp, CrowdRow} from '../art/people';
import {Cuts, loopTau, phrasesIn, wordIn} from '../art/shots';
import {ForegroundHeads, JumpWorld} from '../art/world';

const ID = 'mexico' as const;
const ph = phrasesIn(ID);
const R = (w: string, after: number, cutAt: number) => wordIn(ID, w, after) - (ph[cutAt].from - 6);
/** scene-relative frame of a word (for marks on boards that span several shots) */
const S = (w: string, after: number) => wordIn(ID, w, after);
const FOS = CAST.fosbury;

const HEIGHTS = ['2.20', '2.22', '2.24'];
/** marks known at scene frame `f` (boards are rebuilt per shot from scene-relative times) */
const boardRows = (shotStart: number) => {
  const m = (text: string, w: string, after: number) => ({text, at: S(w, after) - shotStart});
  return [
    {name: 'FOSBURY', nat: 'USA', accent: true, marks: [m('O', 'cleared', 11), m('O', 'first', 14)]},
    {name: 'CARUTHERS', nat: 'USA', marks: [m('O', 'caruthers', 12), m('O', 'managed', 15)]},
    {name: 'GAVRILOV', nat: 'URS', marks: [m('O', 'gavrilov', 12), m('XXX', 'unable', 16)], out: S('unable', 16) - shotStart + 20},
  ];
};

export const S07Mexico: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0. "October 1968, Mexico City." — aerial of the Olympic stadium
        {
          at: 0,
          render: (t, dur) => (
            <Grade era="olympic">
              <AerialStadium frame={t} zoom={tween(t, [0, dur], [0.9, 1.35])} rot={tween(t, [0, dur], [-4, 2])} />
              <DateCard date="OCTOBER 1968" place="MEXICO CITY · GAMES OF THE XIX OLYMPIAD" from={8} to={dur + 6} x={120} y={130} />
              <Provenance text="ILLUSTRATION" />
            </Grade>
          ),
        },
        // 1-2. "athletes from around the world… one of the most memorable competitions"
        {
          at: 1,
          render: (t, dur) => (
            <Grade era="olympic">
              <AbsoluteFill>
                <Sky pal={PALETTES.mexicoDusk} sun={{x: 1500, y: 300, r: 50}} />
                <AbsoluteFill style={{transform: `translateX(${-t * 0.8}px) scale(1.15)`}}>
                  <Stands frame={t} pal={PALETTES.mexicoDusk} y0={1100} y1={330} rows={15} mood={{flags: 1, flashes: 0.3, erupt: 0.2}} seed="m1" scale={1.3} />
                </AbsoluteFill>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  {(['usa', 'ussr', 'mexico', 'plain', 'plain', 'plain', 'plain'] as const).map((k, i) => (
                    <Flag key={i} x={140 + i * 260 - ((t * 1.6) % 260)} y={140} s={1.4} t={t + i * 8} kind={k} color={['#1f6b3a', '#c9a227', '#2457d6', '#e8e2d2'][i % 4]} pole={200} />
                  ))}
                </svg>
              </AbsoluteFill>
              <LowerThird name="THE MEN'S HIGH JUMP" sub="FINAL · 20 OCTOBER 1968" from={R('high', 2, 1) - 6} to={dur + 6} />
              <Provenance text="ILLUSTRATION" />
            </Grade>
          ),
        },
        // 3. "The stadium was alive."
        {
          at: 3,
          render: (t) => (
            <Grade era="olympic">
              <JumpWorld set="mexico" frame={t} cam={{x: 600 - t * 3, y: 300, k: 1.1}} mood={{erupt: 0.5, flags: 1, flashes: 0.7}}>
                {(w) => <BarFace h={220} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} />}
              </JumpWorld>
            </Grade>
          ),
        },
        // 4. "The athletes were preparing."
        {
          at: 4,
          render: (t) => (
            <Grade era="olympic">
              <JumpWorld set="mexico" frame={t} cam={{x: 200 + t * 0.6, y: 150, k: 2.2}} mood={{murmur: 0.6}}>
                {(w) => (
                  <g>
                    <AthleteFront look={CAST.gavrilov} pose={{x: 0, lArm: 150, rArm: 150, lElbow: 60, rElbow: 60, bob: Math.sin(t / 8) * 1.5}} view="threeQuarter" ox={w.ox + 80 * w.s} oy={w.oy} s={w.s} expr="focused" />
                    <AthleteFront look={CAST.caruthers} pose={{x: 0, lStep: Math.max(0, Math.sin(t / 6)), rStep: Math.max(0, -Math.sin(t / 6)), lArm: 20, rArm: 20, lElbow: 70, rElbow: 70}} view="front" ox={w.ox + 230 * w.s} oy={w.oy} s={w.s} expr="determined" />
                    <AthleteFront look={FOS} pose={{x: 0, akimbo: 1, turn: 0.3, bob: Math.sin(t / 22) * 0.5}} view="threeQuarter" ox={w.ox + 380 * w.s} oy={w.oy} s={w.s} expr="focused" blink={t % 80 < 4 ? 1 : 0} />
                  </g>
                )}
              </JumpWorld>
              <Provenance />
            </Grade>
          ),
        },
        // 5. "The bar was being raised higher and higher" — an official lifts the bar
        {
          at: 5,
          render: (t, dur) => {
            const h = tween(t, [10, dur - 10], [214, 222], easeOut);
            return (
              <Grade era="olympic">
                <JumpWorld set="mexico" frame={t} cam={{x: -170, y: 200, k: 2.4}} mood={{murmur: 0.5}}>
                  {(w) => (
                    <g>
                      <BarFace h={h} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} />
                      <AthleteFront look={CAST.official} pose={{x: 0, rArm: 150, rElbow: 30, lArm: 140, lElbow: 40}} view="threeQuarter" ox={w.ox - 240 * w.s} oy={w.oy} s={w.s} expr="focused" />
                    </g>
                  )}
                </JumpWorld>
                <Ruler x={1500} y0={1050} min={200} max={230} step={2} px={(2.4 * 230) / 30 / 1.1} label={(v) => (v / 100).toFixed(2)} opacity={0.8} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 6. "a 21-year-old American whose jumping style still looked completely different"
        {
          at: 6,
          render: (t, dur) => (
            <Grade era="olympic">
              <Bokeh frame={t} colors={['#ffd38a', '#ff9f5a', '#fff1d6']} />
              <CloseUp look={FOS} expr="focused" frame={t} x={1300} faceY={320} s={9} push={tween(t, [0, dur], [0, 1])} />
              <LowerThird name="DICK FOSBURY" sub="UNITED STATES · AGE 21" from={R('american', 6, 6) - 10} to={dur + 6} y={700} />
              <Provenance />
            </Grade>
          ),
        },
        // 7-8. "strong competition from Soviet jumper Valentin Gavrilov and fellow American Ed Caruthers"
        {
          at: 7,
          render: (t, dur) => {
            const g = R('valentin', 8, 7);
            const c = R('ed', 8, 7);
            const showC = t >= c - 6;
            return (
              <Grade era="olympic">
                <Bokeh frame={t} colors={showC ? ['#9fc4ff', '#fff1d6', '#ffd38a'] : ['#ff8a7a', '#fff1d6', '#ffd38a']} seed={showC ? 'bc' : 'bg'} />
                {!showC ? (
                  <>
                    <CloseUp look={CAST.gavrilov} expr="determined" frame={t} x={1280} faceY={320} s={9} push={tween(t, [0, c], [0, 1])} />
                    <LowerThird name="VALENTIN GAVRILOV" sub="SOVIET UNION" from={g - 6} to={c} color="#e0524a" y={700} />
                  </>
                ) : (
                  <>
                    <CloseUp look={CAST.caruthers} expr="confident" frame={t} x={640} faceY={320} s={9} push={tween(t, [c, dur], [0, 1])} />
                    <LowerThird name="ED CARUTHERS" sub="UNITED STATES" from={c - 4} to={dur + 6} align="right" x={120} y={700} />
                  </>
                )}
                <Provenance />
              </Grade>
            );
          },
        },
        // 9-10. "Every clearance mattered. Every failed attempt could change the standings."
        {
          at: 9,
          render: (t, dur) => {
            const knock = t >= R('failed', 10, 9) - 30;
            const pl = plan('straddle', 220, knock ? {clearance: -12} : {});
            const t0 = knock ? R('failed', 10, 9) - 30 : 0;
            const tau = -0.2 * pl.T + ((t - t0) * 0.55) / 30;
            return (
              <Grade era="olympic">
                <JumpShot kind="straddle" bar={220} tau={tau} frame={t} set="mexico" look={knock ? CAST.gavrilov : CAST.caruthers} camFor={() => ({x: 10, y: 160, k: 2.2})} knock={knock} extra={knock ? {clearance: -12} : {}} mood={{murmur: 0.6, flashes: 0.3}} expr="focused" />
                <Provenance />
                {void dur}
              </Grade>
            );
          },
        },
        // 11. "At 2.20 meters, Fosbury cleared the height."
        {
          at: 11,
          render: (t) => {
            const pl = plan('flop', 220);
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={220} tau={-0.25 * pl.T + (t * 0.7) / 30} frame={t} set="mexico" look={FOS} camFor={(com) => ({x: com[0] * 0.5 + 20, y: 170, k: 2.2})} mood={{erupt: tween(t, [50, 70], [0, 0.6]), flashes: 0.5}} board={['HIGH JUMP · MEN', 'FOSBURY  USA', '2.20']} />
                <Provenance />
              </Grade>
            );
          },
        },
        // 12. "So did Caruthers and Gavrilov." — the board
        {
          at: 12,
          render: (t, dur) => (
            <Grade era="olympic">
              <JumpWorld set="mexico" frame={t} cam={{x: 0, y: 260, k: 1.2}} mood={{murmur: 0.5}} dof={1.4}>
                {() => null}
              </JumpWorld>
              <AbsoluteFill style={{background: 'rgba(0,0,0,0.45)'}} />
              <ProgressionBoard heights={HEIGHTS} rows={boardRows(ph[12].from - 6)} from={0} to={dur + 6} x={190} y={170} highlight={0} />
            </Grade>
          ),
        },
        // 13-14. "Then came 2.22 meters. Fosbury cleared it on his first attempt."
        {
          at: 13,
          render: (t, dur) => {
            const pl = plan('flop', 222);
            const go = R('cleared', 14, 13) - 40;
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={222} tau={Math.min(pl.T + 0.8, -0.25 * pl.T + (Math.max(0, t - go) * 0.6) / 30)} frame={t} set="mexico" look={FOS} camFor={(com) => ({x: com[0] * 0.5 + 20, y: 175, k: 2.3})} mood={{erupt: tween(t, [go + 60, go + 80], [0, 0.6]), flashes: 0.5}} board={['HIGH JUMP · MEN', 'FOSBURY  USA', '2.22  O']} />
                <Slam text="2.22 m" at={R('2.22', 13, 13)} to={go + 10} y={190} size={170} color={P.goldHot} sub="FIRST ATTEMPT" />
                <Provenance />
                {void dur}
              </Grade>
            );
          },
        },
        // 15-16. "Caruthers managed it as well, while Gavrilov was unable to continue at that height."
        {
          at: 15,
          render: (t, dur) => (
            <Grade era="olympic">
              <JumpWorld set="mexico" frame={t} cam={{x: 0, y: 260, k: 1.2}} mood={{murmur: 0.5}} dof={1.4}>
                {() => null}
              </JumpWorld>
              <AbsoluteFill style={{background: 'rgba(0,0,0,0.45)'}} />
              <ProgressionBoard heights={HEIGHTS} rows={boardRows(ph[15].from - 6)} from={0} to={dur + 6} x={190} y={170} highlight={1} />
            </Grade>
          ),
        },
        // 17-18. "the bar was now set at 2.24 meters, 7 feet 4 1/4 inches"
        {
          at: 17,
          render: (t, dur) => {
            const h = tween(t, [R('bar', 17, 17), R('bar', 17, 17) + 40], [222, 224], easeOut);
            return (
              <Grade era="olympic">
                <JumpWorld set="mexicoNight" frame={t} cam={{x: 0, y: 224 - t * 0.04, k: 3.4 + t * 0.002}} mood={{hush: 0.6, flashes: 0.2}}>
                  {(w) => <BarFace h={h} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} glow={0.8} />}
                </JumpWorld>
                <Slam text="2.24 m" at={R('2.24', 17, 17)} to={dur + 6} y={640} size={180} color={P.goldHot} sub="7 FT 4¼ IN" />
                <Dust count={30} seed="m17" color="#fff2cf" opacity={0.3} speed={0.2} />
              </Grade>
            );
          },
        },
        // 19. "Fosbury approached the bar." — back view, the bar far away (callback to the opening)
        {
          at: 19,
          render: (t, dur) => (
            <Grade era="olympic">
              <JumpWorld set="mexicoNight" frame={t} cam={{x: 0, y: 120, k: 0.95 + t * 0.002, sy: 560}} mood={{hush: 0.8, flashes: 0.1}} light={0.85}>
                {(w) => <BarFace h={224} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} glow={0.6} />}
              </JumpWorld>
              <svg width={1920} height={1080} style={{position: 'absolute'}}>
                <AthleteFront look={FOS} pose={{x: 0, bob: Math.sin(t / 14) * 1.2, lStep: Math.max(0, Math.sin(t / 7)) * 0.4, rStep: Math.max(0, -Math.sin(t / 7)) * 0.4}} view="back" ox={500} oy={1560} s={4.6} shadow={0} />
              </svg>
              <Letterbox amount={0.8} />
              {void dur}
            </Grade>
          ),
        },
        // 20. "The crowd watched."
        {
          at: 20,
          render: (t) => (
            <Grade era="olympic">
              <AbsoluteFill style={{background: 'linear-gradient(#1a1626, #07060a)'}} />
              <CrowdRow frame={t} n={6} seed="m20" y={1480} s={5} expr={(i) => (['surprised', 'focused', 'curious', 'focused', 'surprised', 'focused'] as const)[i]} pose={(i, fr) => ({x: 0, turn: Math.sin(fr / 60 + i) * 0.15})} />
              <Letterbox amount={0.8} />
            </Grade>
          ),
        },
        // 21-22. "He accelerated. His final steps became faster."
        {
          at: 21,
          render: (t) => (
            <Grade era="olympic">
              <RunShot t={t} frame={t} set="mexicoNight" look={FOS} x0={-1900} speed={560 + t * 6} cam={(x) => ({x: x + 60, y: 120, k: 2.6, roll: -1.5})} mood={{hush: 0.8}} expr="focused" />
              <ForegroundHeads frame={t} count={4} seed="m21" y={1120} blur={16} dark={0.9} />
              <Letterbox amount={0.8} />
            </Grade>
          ),
        },
        // 23. "He planted his foot, and then he turned his back." — cut to black on "back"
        {
          at: 23,
          render: (t, dur) => {
            const pl = plan('flop', 224);
            const turned = R('turned', 23, 23);
            const tau = tween(t, [0, turned + 10], [-0.25 * pl.T, 0.12 * pl.T], (x) => x);
            const black = tween(t, [R('back', 23, 23) + 6, R('back', 23, 23) + 14], [0, 1]);
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={224} tau={tau} frame={t} set="mexicoNight" look={FOS} camFor={(com) => ({x: com[0] + 20, y: 150, k: 2.9})} mood={{hush: 1}} expr="focused" rim="#9fd0ff" />
                <SpeedTag text="SLOW MOTION" opacity={0.8} />
                <Letterbox amount={0.8} />
                <AbsoluteFill style={{background: '#000', opacity: black}} />
                {void dur}
              </Grade>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
