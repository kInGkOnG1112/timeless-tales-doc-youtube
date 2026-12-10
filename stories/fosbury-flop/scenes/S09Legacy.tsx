import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {Athlete, AthleteFront, CAST, type Look} from '../../../src/library/Athlete';
import {BarEndOn, BarFace, jumpPose} from '../../../src/library/HighJump';
import {ApproachDiagram, JumpShot, plan} from '../art/action';
import {DotGrid, InfoCard, Slam} from '../art/kit';
import {ChapterCard, Counter, Grade, KineticWords, P, Provenance, SpeedTag} from '../art/look';
import {Cuts, loopTau, phrasesIn, wordIn} from '../art/shots';
import {JumpWorld} from '../art/world';

const ID = 'legacy' as const;
const ph = phrasesIn(ID);
const R = (w: string, after: number, cutAt: number) => wordIn(ID, w, after) - (ph[cutAt].from - 6);
const MODERN: Look[] = [CAST.modernA, CAST.modernB, CAST.modernC, CAST.modernD];
/** 1970s jumpers (no real people): reuse the period kits in new colours */
const SEVENTIES: Look[] = [
  {...CAST.rival, outfit: {...CAST.rival.outfit, top: '#c9452f', topTrim: '#f1efe8'}},
  {...CAST.gavrilov, outfit: {...CAST.rival.outfit, top: '#2f5aa0', topTrim: '#f1efe8'}},
  {...CAST.caruthers, outfit: {...CAST.rival.outfit, top: '#e0b13a', topTrim: '#1b1712'}},
];
const FLP = plan('flop', 215);
const STR = plan('straddle', 215);

export const S09Legacy: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0-1. "the real impact… wasn't limited to one Olympic competition. It was what happened afterward."
        {
          at: 0,
          render: (t, dur) => (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #1f2a33, #05070a 85%)'}}>
              <Dust count={40} seed="l0" color="#cfe8ff" opacity={0.25} speed={0.2} />
              <ChapterCard kicker="CHAPTER FIVE" title="THE LEGACY" from={4} to={R('afterward', 1, 0) - 20} />
              <div style={{position: 'absolute', top: 360, left: 0, right: 0, textAlign: 'center', opacity: tween(t, [R('afterward', 1, 0) - 20, R('afterward', 1, 0)], [0, 1])}}>
                <Counter from={1968} to={1972} at={R('afterward', 1, 0)} dur={70} format={(v) => String(Math.floor(v))} style={{fontFamily: FONT.reveal, fontWeight: 800, fontSize: 260, color: '#f6efe2', letterSpacing: '0.06em', textShadow: '0 10px 50px rgba(0,0,0,0.8)'}} />
              </div>
              {void dur}
            </AbsoluteFill>
          ),
        },
        // 2. "Coaches studied the technique." — a chalkboard breakdown
        {
          at: 2,
          render: (t, dur) => {
            const pk = jumpPose(FLP, 0.5 * FLP.T);
            return (
              <Grade era="warm">
                <AbsoluteFill style={{background: '#2b2219'}}>
                  <svg width={1920} height={1080} style={{position: 'absolute'}}>
                    <rect x={260} y={110} width={1400} height={700} fill="#24382e" stroke="#6b4a2c" strokeWidth={22} />
                    <g opacity={0.85}>
                      <g transform="translate(1260 470) scale(0.55)" opacity={tween(t, [4, 24], [0, 1])}>
                        <ApproachDiagram p={tween(t, [4, 60], [0, 1])} x={0} y={0} s={1} labels={0} />
                      </g>
                      <g opacity={tween(t, [20, 40], [0, 1])}>
                        <Athlete pose={{...pk.pose, x: pk.pose.x - pk.com[0]}} look={CAST.fosbury} ox={640} oy={480 + pk.com[1] * 1.3} s={1.3} ghost="#e9efe6" ghostOpacity={0.75} />
                        <line x1={420} x2={860} y1={480 + (pk.com[1] - 215) * 1.3} y2={480 + (pk.com[1] - 215) * 1.3} stroke="#f2e9c6" strokeWidth={4} strokeDasharray="12 10" />
                      </g>
                      <text x={330} y={190} fontFamily="Caveat, cursive" fontSize={58} fill="#efeede">the “Flop” — why it works</text>
                    </g>
                    <AthleteFront look={CAST.coachCollege} pose={{x: 0, rArm: 110 + Math.sin(t / 9) * 8, rElbow: 20, turn: -0.4}} view="threeQuarter" ox={1700} oy={1080} s={3.4} expr="curious" blink={t % 90 < 4 ? 1 : 0} />
                  </svg>
                </AbsoluteFill>
                <Provenance text="ILLUSTRATION" />
                {void dur}
              </Grade>
            );
          },
        },
        // 3. "Athletes experimented with it." — three jumpers try the flop
        {
          at: 3,
          render: (t, dur) => (
            <Grade era="film">
              <AbsoluteFill style={{background: '#16120e'}}>
                {SEVENTIES.map((lk, i) => (
                  <div key={i} style={{position: 'absolute', left: i * 640 + 4, top: 0, width: 632, height: 1080, overflow: 'hidden'}}>
                    <div style={{position: 'absolute', left: -644, top: 0, width: 1920, height: 1080}}>
                      <JumpShot kind="flop" bar={200} tau={loopTau(t + i * 17, plan('flop', 200).T, 0.6, 0.25 * plan('flop', 200).T, 0.4)} frame={t} set="gym" look={lk} camFor={() => ({x: 120, y: 170, k: 1.9})} expr="focused" />
                    </div>
                  </div>
                ))}
              </AbsoluteFill>
              <Provenance text="ILLUSTRATION" />
              {void dur}
            </Grade>
          ),
        },
        // 4-5. "More competitors began realizing… The technique that once looked ridiculous was becoming the new standard."
        {
          at: 4,
          render: (t, dur) => {
            const n = 10;
            const sp = jumpPose(STR, STR.tPeak);
            const fp = jumpPose(FLP, FLP.tPeak);
            const flipStart = 20;
            const flipEnd = R('standard', 5, 4) + 10;
            return (
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #1f2430, #06070a 85%)'}}>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  {Array.from({length: n}, (_, i) => {
                    const cx = 160 + (i % 5) * 400;
                    const cy = 420 + Math.floor(i / 5) * 330;
                    const at = flipStart + ((flipEnd - flipStart) * ((i * 7) % n)) / n;
                    const flipped = t >= at;
                    const pk = flipped ? fp : sp;
                    const pop = tween(t, [at, at + 8], [1.15, 1], easeOut);
                    return (
                      <g key={i} transform={`translate(${cx} ${cy}) scale(${flipped ? pop : 1}) translate(${-cx} ${-cy})`}>
                        <line x1={cx - 140} x2={cx + 140} y1={cy} y2={cy} stroke={flipped ? P.gold : '#6f7684'} strokeWidth={4} />
                        <Athlete pose={{...pk.pose, x: pk.pose.x - pk.com[0]}} look={MODERN[i % 4]} ox={cx} oy={cy + 215 * 0.9} s={0.9} ghost={flipped ? undefined : '#8a93a6'} ghostOpacity={0.5} expr="focused" />
                        <text x={cx} y={cy + 120} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={800} fontSize={18} letterSpacing={4} fill={flipped ? P.goldHot : '#8a93a6'}>
                          {flipped ? 'FLOP' : 'STRADDLE'}
                        </text>
                      </g>
                    );
                  })}
                </svg>
                <KineticWords words={[{text: 'Ridiculous', at: R('ridiculous', 5, 4)}, {text: '→', at: R('becoming', 5, 4)}, {text: 'The new standard', at: R('standard', 5, 4), accent: true}]} to={dur + 6} y={110} size={70} gap={26} />
                <Provenance text="ILLUSTRATION" />
              </AbsoluteFill>
            );
          },
        },
        // 6-7. "By the 1972 Munich Olympics, the majority of the men's high jump field was already using the Fosbury Flop."
        {
          at: 6,
          render: (t, dur) => (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 30% 50%, #22283a, #06070a 85%)'}}>
              <div style={{position: 'absolute', left: 140, top: 250}}>
                <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 24, letterSpacing: '0.4em', color: P.gold, opacity: tween(t, [R('1972', 6, 6) - 4, R('1972', 6, 6) + 8], [0, 1])}}>1972 · MUNICH OLYMPICS</div>
                <div style={{marginTop: 10, fontFamily: FONT.headline, fontWeight: 700, fontSize: 150, color: '#fff', lineHeight: 1, opacity: tween(t, [R('majority', 7, 6), R('majority', 7, 6) + 10], [0, 1])}}>
                  <Counter from={0} to={28} at={R('majority', 7, 6)} dur={60} format={(v) => String(Math.round(v))} />
                  <span style={{color: '#8a93a6', fontSize: 90}}> / 40</span>
                </div>
                <div style={{marginTop: 14, fontFamily: FONT.headline, fontWeight: 700, fontSize: 44, color: P.goldHot, opacity: tween(t, [R('flop', 7, 6), R('flop', 7, 6) + 10], [0, 1])}}>MEN'S HIGH JUMPERS USING THE FLOP</div>
              </div>
              <DotGrid n={40} lit={28} at={R('majority', 7, 6)} cols={8} x={1080} y={300} r={24} gap={84} />
              {void dur}
            </AbsoluteFill>
          ),
        },
        // 8-10. "Think about how remarkable that is… the dominant method… within just a few years."
        {
          at: 8,
          render: (t, dur) => {
            const marks = [
              {y: '1963', txt: 'A TEENAGER IN MEDFORD STARTS EXPERIMENTING', at: 10},
              {y: '1968', txt: 'OLYMPIC GOLD · MEXICO CITY', at: R('odd', 9, 8)},
              {y: '1972', txt: 'THE MAJORITY OF THE FIELD IN MUNICH', at: R('dominant', 10, 8)},
            ];
            const line = tween(t, [6, R('years', 10, 8)], [0, 1], easeOut);
            return (
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #1f2430, #06070a 85%)'}}>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <line x1={240} x2={240 + 1440 * line} y1={520} y2={520} stroke={P.gold} strokeWidth={4} />
                  {marks.map((m, i) => {
                    const x = 240 + i * 720;
                    const p = tween(t, [m.at, m.at + 12], [0, 1], easeOut);
                    return (
                      <g key={m.y} opacity={p}>
                        <circle cx={x} cy={520} r={16 + (1 - p) * 20} fill={P.gold} />
                        <text x={x} y={460} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={800} fontSize={72} fill="#f6efe2">{m.y}</text>
                        <foreignObject x={x - 220} y={560} width={440} height={140}>
                          <div style={{textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 24, letterSpacing: '0.12em', color: '#cfd5df', lineHeight: 1.35}}>{m.txt}</div>
                        </foreignObject>
                      </g>
                    );
                  })}
                </svg>
                <KineticWords words={[{text: 'Within just a few years', at: R('few', 10, 8), accent: true}]} to={dur + 6} y={170} size={74} />
              </AbsoluteFill>
            );
          },
        },
        // 11-13. "Today… athletes sprint along a curved path, launch backward, arch over the bar, and land on their shoulders."
        {
          at: 11,
          render: (t, dur) => {
            const pl = plan('flop', 235);
            return (
              <Grade era="modern">
                <JumpShot kind="flop" bar={235} tau={loopTau(t, pl.T, 0.5, 0.3 * pl.T, 0.6)} frame={t} set="modern" look={CAST.modernA} camFor={(com) => ({x: com[0] * 0.5 + 40, y: 180, k: 2.2})} mood={{murmur: 0.6, flashes: 0.4, flags: 0.4}} expr="focused" />
                <div style={{position: 'absolute', left: 120, top: 140, fontFamily: FONT.caption, fontWeight: 800, fontSize: 24, letterSpacing: '0.4em', color: '#e9ff6a', opacity: tween(t, [4, 16], [0, 1])}}>TODAY</div>
                <SpeedTag text="SLOW MOTION" opacity={0.7} />
                <Provenance text="ANIMATED ILLUSTRATION · FICTIONAL ATHLETES" />
                {void dur}
              </Grade>
            );
          },
        },
        // 14. "That movement is the legacy of Dick Fosbury." — four modern athletes at maximum arch
        {
          at: 14,
          render: (t, dur) => {
            const pk = jumpPose(plan('flop', 230), 0.5 * plan('flop', 230).T);
            return (
              <Grade era="modern">
                <AbsoluteFill style={{background: '#05070c'}}>
                  {MODERN.map((lk, i) => (
                    <div key={i} style={{position: 'absolute', left: (i % 2) * 962, top: Math.floor(i / 2) * 542, width: 958, height: 538, overflow: 'hidden', opacity: tween(t, [i * 6, i * 6 + 10], [0, 1])}}>
                      <div style={{position: 'absolute', left: -481, top: -271, width: 1920, height: 1080, transform: 'scale(0.5)'}}>
                        <JumpShot kind="flop" bar={230} tau={0.5 * plan('flop', 230).T + Math.sin(t / 30 + i) * 0.01} frame={t + i * 20} set="modern" look={lk} camFor={() => ({x: pk.com[0], y: pk.com[1] - 30, k: 3.2 + t * 0.002})} mood={{flashes: 0.6}} rim={['#9fd0ff', '#ffe3a8', '#ffb0d0', '#b8ffd8'][i]} />
                      </div>
                    </div>
                  ))}
                  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0.55), rgba(0,0,0,0) 45%)'}} />
                  <Slam text="THE LEGACY" at={R('legacy', 14, 14)} to={dur + 6} y={430} size={120} color={P.goldHot} sub="OF DICK FOSBURY" />
                </AbsoluteFill>
                <Provenance text="FICTIONAL ATHLETES" />
              </Grade>
            );
          },
        },
        // 15-17. "The technique has continued evolving…" — plus the Debbie Brill note
        {
          at: 15,
          render: (t, dur) => {
            const pl = plan('flop', 240);
            return (
              <Grade era="modern">
                <JumpShot kind="flop" bar={240} tau={loopTau(t, pl.T, 0.45, 0.3 * pl.T, 0.6)} frame={t} set="modern" look={CAST.modernC} camFor={(com) => ({x: com[0] * 0.4 + 120, y: 200, k: 1.8})} mood={{erupt: 0.3, flashes: 0.5}} over={{trail: 0.6, com: 0.8}} />
                <InfoCard kicker="MEANWHILE, IN CANADA" title="DEBBIE BRILL" body="Developed a similar backward technique on her own in the 1960s — the “Brill Bend”." from={20} to={dur + 6} x={1120} y={170} w={660} accent="#ff6b5e" />
                <Provenance text="FICTIONAL ATHLETE" />
              </Grade>
            );
          },
        },
        // 18-19. "But the fundamental idea remains. The Flop changed the sport forever."
        {
          at: 18,
          render: (t, dur) => {
            const pl = plan('flop', 224);
            const mix = tween(t, [10, 60], [0, 1]);
            const tau = 0.5 * pl.T;
            return (
              <AbsoluteFill style={{background: '#030406'}}>
                <AbsoluteFill style={{opacity: 1 - mix, filter: 'sepia(0.8)'}}>
                  <JumpShot kind="flop" bar={224} tau={tau} frame={0} set="mexicoNight" look={CAST.fosbury} camFor={(com) => ({x: com[0], y: com[1] - 20, k: 2.8})} />
                </AbsoluteFill>
                <AbsoluteFill style={{opacity: mix}}>
                  <Grade era="modern">
                    <JumpShot kind="flop" bar={224} tau={tau} frame={t} set="modern" look={CAST.modernB} camFor={(com) => ({x: com[0], y: com[1] - 20, k: 2.8 + t * 0.002})} mood={{erupt: 0.5, flashes: 0.6}} rim="#ffe3a8" />
                  </Grade>
                </AbsoluteFill>
                <div style={{position: 'absolute', left: 120, top: 140, fontFamily: FONT.headline, fontWeight: 700, fontSize: 60, color: '#efe6d2', opacity: 1 - mix}}>1968</div>
                <div style={{position: 'absolute', right: 120, top: 140, fontFamily: FONT.headline, fontWeight: 700, fontSize: 60, color: '#e9ff6a', opacity: mix}}>TODAY</div>
                <Slam text="FOREVER" at={R('forever', 19, 18)} to={dur + 6} y={720} size={140} color={P.goldHot} />
                {void BarEndOn}
                {void BarFace}
                {void JumpWorld}
              </AbsoluteFill>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
