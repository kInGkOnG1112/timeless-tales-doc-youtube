import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {Athlete, AthleteFront, CAST, type Look} from '../../../src/library/Athlete';
import {BarFace, jumpPose} from '../../../src/library/HighJump';
import {JumpShot, plan, speedRamp} from '../art/action';
import {TechLabel} from '../art/kit';
import {ChapterCard, Grade, KineticWords, OregonMap, P, Provenance} from '../art/look';
import {Cuts, loopTau, phrasesIn, wordIn} from '../art/shots';
import {JumpWorld} from '../art/world';

const ID = 'history' as const;
const ph = phrasesIn(ID);
const W = (w: string, after: number) => wordIn(ID, w, after);
/** frame of word `w` relative to the start of the shot that starts at phrase `cutAt` (lead 6) */
const R = (w: string, after: number, cutAt: number) => W(w, after) - (ph[cutAt].from - 6);

const OLD: Look = {...CAST.rival, outfit: {...CAST.rival.outfit, top: '#e7dfcc', topTrim: '#4a3a2a', bottom: '#2b241c'}};
const OLD2: Look = {...CAST.gavrilov, outfit: {...CAST.rival.outfit, top: '#3a3024', topTrim: '#e7dfcc', bottom: '#e7dfcc'}};

/** Old film frame: gate weave, scratches, flicker. */
const FilmGate: React.FC<{t: number; children: React.ReactNode}> = ({t, children}) => {
  const weave = Math.sin(t * 1.7) * 1.5;
  const flick = 0.92 + ((t * 7919) % 13) / 160;
  return (
    <AbsoluteFill style={{transform: `translate(${weave * 0.4}px, ${weave}px)`, filter: `brightness(${flick})`}}>
      {children}
      <svg width={1920} height={1080} style={{position: 'absolute', opacity: 0.35}}>
        {[0, 1, 2].map((i) => {
          const x = ((t * (37 + i * 53) + i * 611) % 1920) | 0;
          return (t + i * 5) % 9 < 4 ? <line key={i} x1={x} x2={x + 3} y1={0} y2={1080} stroke="#fff" strokeWidth={1.5} /> : null;
        })}
      </svg>
      <AbsoluteFill style={{boxShadow: 'inset 0 0 220px 60px rgba(0,0,0,0.85)'}} />
    </AbsoluteFill>
  );
};

export const S02History: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0. "To understand what Dick Fosbury changed" — chapter card over drifting dust
        {
          at: 0,
          render: (t, dur) => (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2a2118, #070504 80%)'}}>
              <Dust count={50} seed="c1" color="#f3dfb5" opacity={0.3} speed={0.2} />
              <ChapterCard kicker="CHAPTER ONE" title="THE CORRECT WAY" from={4} to={dur + 6} />
            </AbsoluteFill>
          ),
        },
        // 1. "go back to a time when high jumping looked very different" — an old stadium on film
        {
          at: 1,
          render: (t, dur) => (
            <Grade era="sepia">
              <FilmGate t={t}>
                <JumpWorld set="sepia" frame={t} cam={{x: -300 + t * 1.2, y: 260 - t * 0.2, k: 1.1 + t * 0.0012}} mood={{murmur: 0.3}}>
                  {(w) => <BarFace h={170} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} bands={['#e9dcc2', '#5a4632']} />}
                </JumpWorld>
              </FilmGate>
              <Provenance text="ILLUSTRATION" />
              {void dur}
            </Grade>
          ),
        },
        // 2-3. "For decades, athletes had been finding creative ways…" — a strip of eras
        {
          at: 2,
          render: (t, dur) => {
            const eras = [
              {y: '1900s', kind: 'scissors' as const, bar: 160, look: OLD},
              {y: '1920s', kind: 'scissors' as const, bar: 175, look: OLD2},
              {y: '1940s', kind: 'straddle' as const, bar: 190, look: CAST.rival},
            ];
            return (
              <Grade era="sepia">
                <FilmGate t={t}>
                  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #5a4a36, #15100b 85%)'}}>
                    <svg width={1920} height={1080} style={{position: 'absolute'}}>
                      {eras.map((e, i) => {
                        const pl = plan(e.kind, e.bar);
                        const start = 10 + i * 26;
                        const tau = loopTau(t, pl.T, 0.5, 0.25 * pl.T, 0.6, start);
                        const cx = 350 + i * 610;
                        const o = tween(t, [start, start + 10], [0, 1]);
                        return (
                          <g key={i} opacity={o}>
                            <BarFace h={e.bar} x0={-150} x1={150} ox={cx} oy={860} s={1.35} bands={['#e9dcc2', '#5a4632']} />
                            <Athlete pose={jumpPose(pl, tau).pose} look={e.look} ox={cx} oy={860} s={1.35} expr="focused" />
                            <rect x={cx - 280} y={860} width={560} height={6} fill="#2a2016" />
                            <text x={cx} y={260} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={800} fontSize={54} fill="#efe2c4" letterSpacing={8}>
                              {e.y}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </AbsoluteFill>
                </FilmGate>
                <Provenance text="ILLUSTRATION" />
                {void dur}
              </Grade>
            );
          },
        },
        // 4-6. The scissors: one leg after the other
        {
          at: 4,
          render: (t, dur) => {
            const pl = plan('scissors', 165);
            const tc = t < R('lifted', 5, 4) - 10 ? loopTau(t, pl.T, 0.7, 0.25 * pl.T, 0.4) : loopTau(t - (R('lifted', 5, 4) - 10), pl.T, 0.3, 0.25 * pl.T, 0.4);
            return (
              <Grade era="sepia">
                <FilmGate t={t}>
                  <JumpShot kind="scissors" bar={165} tau={tc} frame={t} set="sepia" look={OLD} camFor={() => ({x: 10, y: 130, k: 2.3 + t * 0.0012})} mood={{murmur: 0.2}} pit="sand" over={{trail: tween(t, [R('lifted', 5, 4), R('lifted', 5, 4) + 20], [0, 0.8])}} />
                </FilmGate>
                <TechLabel text="THE SCISSORS" sub="ONE LEG, THEN THE OTHER" from={R('scissors', 4, 4) - 4} to={dur + 6} />
                <Provenance text="ILLUSTRATION" />
              </Grade>
            );
          },
        },
        // 6b. "almost like stepping over an invisible fence" — the same move beside a fence, side by side
        {
          at: 6,
          render: (t, dur) => {
            const pl = plan('scissors', 150);
            const tau = loopTau(t, pl.T, 0.45, 0.25 * pl.T, 0.3);
            const fence = tween(t, [8, 26], [0, 1], easeOut);
            return (
              <Grade era="sepia">
                <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #6d5b42, #18120c 85%)'}}>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {/* the invisible fence: pickets drawn in a dashed outline */}
                    <g opacity={fence}>
                      {Array.from({length: 7}, (_, i) => (
                        <path key={i} d={`M ${760 + i * 70} 860 L ${760 + i * 70} ${860 - 150 * 2.6} l 20 -26 l 20 26 L ${780 + i * 70} 860`} fill="none" stroke="#f1e4c6" strokeWidth={3} strokeDasharray="10 8" opacity={0.6} />
                      ))}
                      <line x1={720} x2={1260} y1={860 - 130 * 2.6} y2={860 - 130 * 2.6} stroke="#f1e4c6" strokeWidth={3} strokeDasharray="10 8" opacity={0.6} />
                    </g>
                    <Athlete pose={jumpPose(pl, tau).pose} look={OLD} ox={1000} oy={860} s={2.6} expr="focused" />
                    <rect x={0} y={860} width={1920} height={220} fill="#2a2016" />
                  </svg>
                  <KineticWords words={[{text: 'Stepping over', at: R('stepping', 6, 6)}, {text: 'an invisible fence', at: R('invisible', 6, 6), accent: true}]} to={dur + 6} y={120} size={64} gap={24} />
                </AbsoluteFill>
                <Provenance text="ILLUSTRATION" />
              </Grade>
            );
          },
        },
        // 7-8. "Another technique… the straddle or belly roll"
        {
          at: 7,
          render: (t, dur) => {
            const pl = plan('straddle', 195);
            return (
              <Grade era="sepia">
                <FilmGate t={t}>
                  <JumpShot kind="straddle" bar={195} tau={t < R('straddle', 8, 7) - 14 ? loopTau(t, pl.T, 0.55, 0.2 * pl.T, 0.5) : loopTau(t - R('straddle', 8, 7) + 14, pl.T, 0.3, 0.2 * pl.T, 0.5)} frame={t} set="sepia" look={CAST.rival} camFor={(com) => ({x: com[0] * 0.4, y: 150, k: 2.1 + t * 0.001})} mood={{murmur: 0.4, erupt: tween(t, [R('straddle', 8, 7) + 30, R('straddle', 8, 7) + 50], [0, 0.4])}} pit="sand" expr="focused" />
                </FilmGate>
                <TechLabel text="THE STRADDLE" sub={'“THE BELLY ROLL”'} from={R('straddle', 8, 7) - 4} to={dur + 6} />
                <Provenance text="ILLUSTRATION" />
              </Grade>
            );
          },
        },
        // 9-10. "Instead of jumping upright… rotated their bodies forward, passing their stomachs over the bar"
        {
          at: 9,
          render: (t, dur) => {
            const pl = plan('straddle', 195);
            const tc = loopTau(t, pl.T, 0.3, 0.15 * pl.T, 0.3);
            const belly = tween(t, [R('stomachs', 10, 9) - 6, R('stomachs', 10, 9) + 8], [0, 1]);
            return (
              <Grade era="sepia">
                <JumpShot
                  kind="straddle"
                  bar={195}
                  tau={tc}
                  frame={t}
                  set="sepia"
                  look={CAST.rival}
                  camFor={(com) => ({x: com[0] * 0.6, y: Math.max(150, com[1] * 0.8), k: 3.1})}
                  mood={{hush: 0.6}}
                  pit="sand"
                  over={{ghosts: [0.15, 0.3, 0.45, 0.6, 0.75], barLine: belly * 0.6}}
                  expr="focused"
                />
                <TechLabel text="FACE DOWN" sub="STOMACH OVER THE BAR" from={R('stomachs', 10, 9) - 6} to={dur + 6} />
                <Provenance text="ILLUSTRATION" />
              </Grade>
            );
          },
        },
        // 11-12. "It was effective, it was respected… expected to master" — a coach drills a line of jumpers
        {
          at: 11,
          render: (t, dur) => {
            const pl = plan('straddle', 185);
            return (
              <Grade era="sepia">
                <JumpWorld set="sepia" frame={t} cam={{x: 200 - t * 0.8, y: 170, k: 1.5}} mood={{murmur: 0.2}}>
                  {(w) => (
                    <g>
                      <BarFace h={185} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} bands={['#e9dcc2', '#5a4632']} />
                      <Athlete pose={jumpPose(pl, -0.2 * pl.T + ((t * 0.5) / 30) % (pl.T + 0.6)).pose} look={CAST.rival} ox={w.ox} oy={w.oy} s={w.s} expr="focused" />
                      {[OLD, OLD2, CAST.gavrilov, OLD].map((lk, i) => (
                        <AthleteFront key={i} look={lk} pose={{x: 0, bob: Math.sin(t / 20 + i) * 0.5, akimbo: i % 2 ? 0.8 : 0}} view="threeQuarter" ox={w.ox + (420 + i * 90) * w.s} oy={w.oy} s={w.s * 0.95} expr="focused" />
                      ))}
                      <AthleteFront look={CAST.coachHS} pose={{x: 0, rArm: 70 + Math.sin(t / 8) * 10, rElbow: 20, akimbo: 0}} view="threeQuarter" ox={w.ox + 300 * w.s} oy={w.oy} s={w.s} expr="determined" />
                    </g>
                  )}
                </JumpWorld>
                <KineticWords words={[{text: 'Effective', at: R('effective', 11, 11)}, {text: 'Respected', at: R('respected', 11, 11)}, {text: 'Expected', at: R('expected', 12, 11), accent: true}]} to={dur + 6} y={110} size={70} gap={40} />
                <Provenance text="ILLUSTRATION" />
              </Grade>
            );
          },
        },
        // 13-14. "the message was simple: learn the technique, practice it, perfect it."
        {
          at: 13,
          render: (t, dur) => (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2b2218, #060403 80%)'}}>
              <div style={{position: 'absolute', top: 230, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, letterSpacing: '0.5em', color: P.gold, opacity: tween(t, [6, 20], [0, 1])}}>
                THE MESSAGE WAS SIMPLE
              </div>
              <KineticWords words={[{text: 'Learn it.', at: R('learn', 14, 13)}, {text: 'Practice it.', at: R('practice', 14, 13)}, {text: 'Perfect it.', at: R('perfect', 14, 13), accent: true}]} to={dur + 6} y={380} size={120} gap={10} stack />
              <Dust count={30} seed="lpp" color="#f3dfb5" opacity={0.25} speed={0.2} />
            </AbsoluteFill>
          ),
        },
        // 15. "There was no reason to do anything differently" — a grid of identical straddles
        {
          at: 15,
          render: (t, dur) => {
            const pl = plan('straddle', 185);
            const pose = jumpPose(pl, loopTau(t, pl.T, 0.5, 0.2 * pl.T, 0.3)).pose;
            return (
              <Grade era="sepia">
                <AbsoluteFill style={{background: '#1c160f', transform: `scale(${1.08 - t * 0.0006})`}}>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    {Array.from({length: 12}, (_, i) => {
                      const cx = 240 + (i % 4) * 480;
                      const cy = 360 + Math.floor(i / 4) * 330;
                      return (
                        <g key={i} opacity={0.9}>
                          <rect x={cx - 220} y={cy - 300} width={440} height={310} fill="#2e2418" stroke="#5a4632" strokeWidth={2} />
                          <BarFace h={185} x0={-150} x1={150} ox={cx} oy={cy} s={1.0} bands={['#e9dcc2', '#5a4632']} />
                          <Athlete pose={pose} look={[CAST.rival, OLD, OLD2, CAST.gavrilov][i % 4]} ox={cx} oy={cy} s={1.0} expr="focused" />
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
        // 16. "At least, that's what everybody thought… somewhere in Oregon" — map
        {
          at: 16,
          render: (t, dur) => (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #1e2a24, #060807 85%)'}}>
              <OregonMap x={660} y={300} s={1.05} from={0} to={dur + 6} pins={[{name: 'PORTLAND', px: 150, py: 80, at: R('oregon', 16, 16) - 4}, {name: 'MEDFORD', px: 150, py: 360, at: R('oregon', 16, 16) + 10, accent: true}]} />
              {void t}
            </AbsoluteFill>
          ),
        },
        // 17. "a teenager was about to discover that the traditional approach wasn't working for him"
        {
          at: 17,
          render: (t, dur) => {
            const p = tween(t, [0, dur], [0, 1]);
            return (
              <Grade era="warm">
                <JumpWorld set="medford" frame={t} cam={{x: 200 - p * 120, y: 140, k: 2.0 + p * 0.3}} mood={{murmur: 0.2}}>
                  {(w) => (
                    <g>
                      <BarFace h={168} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} />
                      <AthleteFront look={CAST.fosburyTeen} pose={{x: 0, bob: Math.sin(t / 22) * 0.6, akimbo: 1, turn: -0.4}} view="threeQuarter" ox={w.ox + 330 * w.s} oy={w.oy} s={w.s} expr={t > dur * 0.5 ? 'frustrated' : 'curious'} blink={t % 90 < 4 ? 1 : 0} />
                    </g>
                  )}
                </JumpWorld>
                <Provenance />
              </Grade>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
