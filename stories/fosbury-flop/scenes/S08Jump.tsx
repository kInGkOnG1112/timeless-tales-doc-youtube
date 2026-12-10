import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {AthleteFront, CAST} from '../../../src/library/Athlete';
import {BarFace} from '../../../src/library/HighJump';
import {PALETTES, Scoreboard, Stands} from '../../../src/library/Stadium';
import {JumpShot, plan, RunShot} from '../art/action';
import {CARUTHERS_PODIUM, FOSBURY_PODIUM, GAVRILOV_PODIUM, Medal, Podium, Slam, Split, TechLabel} from '../art/kit';
import {FlashFrame, Grade, KineticWords, Letterbox, P, Provenance, ResultsBoard, SpeedTag} from '../art/look';
import {Bokeh, CloseUp} from '../art/people';
import {Cuts, phrasesIn, wordIn} from '../art/shots';
import {JumpWorld} from '../art/world';

const ID = 'jump' as const;
const ph = phrasesIn(ID);
const Wd = (w: string, after: number) => wordIn(ID, w, after);
const R = (w: string, after: number, cutAt: number) => Wd(w, after) - (ph[cutAt].from - 6);
const FOS = CAST.fosbury;
const FLOP = plan('flop', 224);

/** The hero jump, anchored to the narration: each body phase arrives on its word (scene-relative frames). */
const ANCHORS: [number, number][] = [
  [ph[5].from - 6, -0.25 * FLOP.T],
  [Wd('launched', 5), 0],
  [Wd('shoulders', 6), 0.36 * FLOP.T],
  [Wd('arched', 7), 0.46 * FLOP.T],
  [Wd('hips', 8), 0.56 * FLOP.T],
  [Wd('legs', 9), 0.68 * FLOP.T],
  [Wd('landed', 10), FLOP.T + 0.05],
  [ph[11].from + 30, FLOP.T + 0.9],
];
const heroTau = (sceneFrame: number) => {
  if (sceneFrame <= ANCHORS[0][0]) return ANCHORS[0][1];
  for (let i = 0; i + 1 < ANCHORS.length; i++) {
    const [f0, v0] = ANCHORS[i];
    const [f1, v1] = ANCHORS[i + 1];
    if (sceneFrame <= f1) return v0 + ((v1 - v0) * (sceneFrame - f0)) / Math.max(1, f1 - f0);
  }
  const [fl, vl] = ANCHORS[ANCHORS.length - 1];
  return vl + (sceneFrame - fl) / 30;
};
/** scene frame of a shot-local frame for a shot starting at phrase `cutAt` */
const SF = (t: number, cutAt: number) => t + ph[cutAt].from - 6;

const Hero: React.FC<{t: number; cutAt: number; cam: (com: [number, number]) => {x: number; y: number; k: number; sy?: number; roll?: number}; mood?: object; tag?: string; rim?: string; orbit?: number}> = ({t, cutAt, cam, mood, tag, rim = '#9fd0ff', orbit}) => (
  <Grade era="olympic">
    <JumpShot kind="flop" bar={224} tau={heroTau(SF(t, cutAt))} frame={t} set="mexicoNight" look={FOS} camFor={cam} mood={{hush: 1, ...mood}} expr="focused" rim={rim} orbit={orbit} dof={1.4} />
    {tag && <SpeedTag text={tag} opacity={0.8} />}
    <Letterbox amount={1} />
  </Grade>
);

export const S08Jump: React.FC = () => (
  <AbsoluteFill>
    <Cuts
      id={ID}
      cuts={[
        // 0. "For a split second, everything seemed to slow down." — his eyes
        {
          at: 0,
          render: (t, dur) => (
            <Grade era="olympic">
              <Bokeh frame={t * 0.2} colors={['#fff2cf', '#9fc4ff', '#ffd38a']} drift={0.05} />
              <CloseUp look={FOS} expr="focused" frame={t} x={960} faceY={250} s={13} view="front" push={tween(t, [0, dur], [0, 1])} blink={false} />
              <Letterbox amount={tween(t, [0, 20], [0, 1])} />
              <SpeedTag text="SLOW MOTION" opacity={tween(t, [20, 30], [0, 0.8])} />
            </Grade>
          ),
        },
        // 1-2. "The athlete who had once struggled… standing beneath a height that could make him an Olympic champion"
        {
          at: 1,
          render: (t, dur) => {
            const ghost = tween(t, [10, 40], [0, 0.45]) * tween(t, [R('standing', 2, 1) - 20, R('standing', 2, 1) + 10], [1, 0]);
            return (
              <Grade era="olympic">
                <JumpWorld set="mexicoNight" frame={t} cam={{x: 120, y: 150, k: 2.4 + t * 0.0015, sy: 620}} mood={{hush: 1}} dof={1.4}>
                  {(w) => (
                    <g>
                      <BarFace h={224} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} glow={0.7} />
                      <g opacity={ghost} style={{filter: 'sepia(1) saturate(0.6)'}}>
                        <AthleteFront look={CAST.fosburyTeen} pose={{x: 0, akimbo: 1, tilt: -6}} view="threeQuarter" ox={w.ox + 240 * w.s} oy={w.oy} s={w.s * 0.93} expr="frustrated" />
                      </g>
                      <g opacity={1 - ghost * 1.6}>
                        <AthleteFront look={FOS} pose={{x: 0, bob: Math.sin(t / 26) * 0.6, turn: -0.5}} view="threeQuarter" ox={w.ox + 330 * w.s} oy={w.oy} s={w.s} expr="focused" blink={t % 100 < 4 ? 1 : 0} />
                      </g>
                    </g>
                  )}
                </JumpWorld>
                <Letterbox amount={1} />
                <Provenance />
                {void dur}
              </Grade>
            );
          },
        },
        // 3. "He ran."
        {
          at: 3,
          lead: 3,
          render: (t) => (
            <Grade era="olympic">
              <RunShot t={t} frame={t} set="mexicoNight" look={FOS} x0={-1500} speed={640} slow={0.5} cam={(x) => ({x: x + 50, y: 115, k: 2.8, roll: -1})} mood={{hush: 1}} expr="focused" />
              <SpeedTag text="SLOW MOTION" opacity={0.8} />
              <Letterbox amount={1} />
            </Grade>
          ),
        },
        // 4. "He curved toward the bar." — top of the curve, leaning in
        {
          at: 4,
          lead: 3,
          render: (t) => (
            <Grade era="olympic">
              <RunShot t={t} frame={t} set="mexicoNight" look={FOS} x0={-900} speed={640} slow={0.45} lean={-12} cam={(x) => ({x: x + 120, y: 130, k: 2.4, roll: -5})} mood={{hush: 1}} expr="focused" bar={224} barAt={0} />
              <Letterbox amount={1} />
            </Grade>
          ),
        },
        // 5. "His final steps brought him into position, and he launched."
        {at: 5, lead: 3, render: (t) => <Hero t={t} cutAt={5} cam={(com) => ({x: com[0] * 0.5 + 10, y: 150, k: 2.4})} tag="SLOW MOTION" />},
        // 6. "His shoulders crossed first."
        {at: 6, lead: 3, render: (t) => <Hero t={t} cutAt={6} cam={(com) => ({x: com[0] - 20, y: com[1] - 10, k: 3.8})} />},
        // 7. "His back arched over the bar." — low angle, rim light
        {at: 7, lead: 3, render: (t) => <Hero t={t} cutAt={7} cam={(com) => ({x: com[0] + 10, y: com[1] - 40, k: 3.0, roll: 4})} rim="#ffe3a8" orbit={-t * 2} />},
        // 8. "His hips followed."
        {at: 8, lead: 3, render: (t) => <Hero t={t} cutAt={8} cam={(com) => ({x: com[0] + 30, y: com[1] - 20, k: 4.2})} />},
        // 9. "Then his legs rose into the air, clearing the bar one after another,"
        {at: 9, lead: 3, render: (t) => <Hero t={t} cutAt={9} cam={(com) => ({x: com[0] * 0.6 + 40, y: 170, k: 2.6})} />},
        // 10. "and finally, he landed on his back."
        {at: 10, lead: 3, render: (t) => <Hero t={t} cutAt={10} cam={() => ({x: 150, y: 110, k: 2.7})} />},
        // 11. "The bar remained in place." — the bar, silence
        {
          at: 11,
          render: (t) => (
            <Grade era="olympic">
              <JumpWorld set="mexicoNight" frame={t} cam={{x: 0, y: 215 - t * 0.05, k: 3.6 + t * 0.004}} mood={{hush: 1}} dof={1.8}>
                {(w) => <BarFace h={224} x0={-200} x1={200} ox={w.ox} oy={w.oy} s={w.s} wobble={Math.sin(t * 0.9) * Math.exp(-t / 14) * 2.5} glow={0.5} />}
              </JumpWorld>
              <Letterbox amount={tween(t, [20, 40], [1, 0])} />
            </Grade>
          ),
        },
        // 12. "He had done it." — the stadium erupts
        {
          at: 12,
          lead: 2,
          fade: 0,
          render: (t) => (
            <Grade era="olympic">
              <JumpShot kind="flop" bar={224} tau={FLOP.T + 1.2 + t / 30} frame={t} set="mexicoNight" look={FOS} camFor={() => ({x: 120, y: 220, k: 1.5})} mood={{erupt: tween(t, [0, 12], [0, 1]), flags: 1, flashes: 1}} expr="joy" />
              <FlashFrame at={2} dur={12} peak={0.55} />
            </Grade>
          ),
        },
        // 13. "2 meters and 24 centimeters, a new Olympic record."
        {
          at: 13,
          render: (t, dur) => (
            <Grade era="olympic">
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1a1626, #050408 85%)'}}>
                <AbsoluteFill style={{opacity: 0.6}}>
                  <Stands frame={t} pal={PALETTES.mexicoNight} y0={1180} y1={600} rows={10} mood={{erupt: 1, flashes: 1, flags: 1}} seed="j13" scale={1.3} />
                </AbsoluteFill>
                <svg width={1920} height={1080} style={{position: 'absolute'}}>
                  <Scoreboard x={560} y={110} w={800} lines={['HIGH JUMP · MEN', 'FOSBURY   USA', '2.24  OR']} on={tween(t, [4, 16], [0, 1])} s={1} accent={[2]} />
                </svg>
                <Slam text="OLYMPIC RECORD" at={R('olympic', 13, 13)} to={dur + 6} y={640} size={110} color={P.goldHot} sub="2.24 m · 7 FT 4¼ IN" />
              </AbsoluteFill>
            </Grade>
          ),
        },
        // 14. "Dick Fosbury had won Olympic gold."
        {
          at: 14,
          render: (t, dur) => (
            <Grade era="olympic">
              <Bokeh frame={t} colors={['#ffd38a', '#ffe9a3', '#fff1d6']} />
              <svg width={1920} height={1080} style={{position: 'absolute'}}>
                <Medal x={960} y={560} r={170} spin={tween(t, [0, dur], [-1.2, 0.15], easeOut)} glow={tween(t, [0, 30], [0, 1])} />
              </svg>
              <Dust count={50} seed="j14" color="#ffe9a3" opacity={0.5} speed={0.3} />
              <Provenance text="ILLUSTRATION" />
            </Grade>
          ),
        },
        // 15-16. "Ed Caruthers finished second with 2.22… Valentin Gavrilov third with 2.20."
        {
          at: 15,
          render: (t, dur) => (
            <Grade era="olympic">
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 35% 40%, #26222e, #07060a 85%)'}} />
              <Podium frame={t} x={560} y={960} s={2.3} looks={[FOSBURY_PODIUM, CARUTHERS_PODIUM, GAVRILOV_PODIUM]} cheer={tween(t, [10, 30], [0, 0.8])} />
              <ResultsBoard
                title="FINAL RESULT · MEXICO CITY 1968"
                from={0}
                to={dur + 6}
                x={1080}
                y={250}
                widths={[70, 380, 110, 150]}
                rows={[
                  {cells: ['1', 'DICK FOSBURY', 'USA', '2.24 OR'], at: 8, accent: true},
                  {cells: ['2', 'ED CARUTHERS', 'USA', '2.22'], at: R('caruthers', 15, 15)},
                  {cells: ['3', 'VALENTIN GAVRILOV', 'URS', '2.20'], at: R('gavrilov', 16, 15)},
                ]}
              />
              <Provenance />
            </Grade>
          ),
        },
        // 17-18. "the young American who had once struggled… had just become an Olympic champion"
        {
          at: 17,
          render: (t, dur) => {
            const pl = plan('straddle', 160, {clearance: -14});
            return (
              <AbsoluteFill style={{background: '#000'}}>
                <Split
                  p={tween(t, [0, 16], [0, 1], easeOut)}
                  left={
                    <Grade era="sepia">
                      <JumpShot kind="straddle" bar={160} tau={-0.2 * pl.T + ((t % 100) * 0.5) / 30} frame={t} set="medford" look={CAST.fosburyTeen} camFor={() => ({x: 20, y: 140, k: 2.0})} knock pit="sand" expr="frustrated" extra={{clearance: -14}} />
                    </Grade>
                  }
                  right={
                    <Grade era="olympic">
                      <JumpWorld set="mexicoNight" frame={t} cam={{x: 0, y: 160, k: 2.2}} mood={{erupt: 1, flags: 1, flashes: 0.6}}>
                        {(w) => <AthleteFront look={FOS} pose={{x: 0, cheer: 1, bob: Math.abs(Math.sin(t / 8)) * 3}} view="front" ox={w.ox} oy={w.oy} s={w.s} expr="joy" />}
                      </JumpWorld>
                    </Grade>
                  }
                  lLabel="STRUGGLING"
                  rLabel="OLYMPIC CHAMPION"
                />
                <Provenance />
                {void dur}
              </AbsoluteFill>
            );
          },
        },
        // 19-20. "a different way of thinking could outperform an entire tradition"
        {
          at: 19,
          render: (t, dur) => (
            <Grade era="olympic">
              <JumpShot kind="flop" bar={224} tau={0.48 * FLOP.T} frame={0} set="mexicoNight" look={FOS} camFor={(com) => ({x: com[0], y: com[1] - 20, k: 2.6 + t * 0.002})} mood={{erupt: 0.4}} over={{ghosts: [0.1, 0.22, 0.34, 0.6, 0.72, 0.84]}} rim="#ffe3a8" light={0.7} />
              <AbsoluteFill style={{background: 'rgba(0,0,0,0.4)'}} />
              <KineticWords words={[{text: 'A different way of thinking', at: R('different', 20, 19), accent: true}]} to={dur + 6} y={250} size={84} />
              <KineticWords words={[{text: 'vs', at: R('outperform', 20, 19)}, {text: 'an entire tradition', at: R('tradition', 20, 19)}]} to={dur + 6} y={380} size={62} gap={22} />
            </Grade>
          ),
        },
        // 21-22. "Fosbury attempted an even higher height… he couldn't clear it, and he didn't need to."
        {
          at: 21,
          render: (t, dur) => {
            const pl = plan('flop', 229, {clearance: -8});
            return (
              <Grade era="olympic">
                <JumpShot kind="flop" bar={229} tau={-0.25 * pl.T + (t * 0.55) / 30} frame={t} set="mexicoNight" look={FOS} camFor={(com) => ({x: com[0] * 0.5 + 30, y: 170, k: 2.3})} knock extra={{clearance: -8}} mood={{murmur: 0.6}} expr="focused" />
                <TechLabel text="2.29 m" sub="NEXT HEIGHT · MISSED" from={10} to={dur + 6} />
                <div style={{position: 'absolute', right: 120, top: 170, fontFamily: FONT.caption, fontWeight: 800, fontSize: 24, letterSpacing: '0.3em', color: P.goldHot, opacity: tween(t, [R('need', 22, 21) - 4, R('need', 22, 21) + 8], [0, 1])}}>GOLD ALREADY SECURED</div>
                <Provenance />
              </Grade>
            );
          },
        },
        // 23-24. "The moment had already become history. He had changed the high jump." — the frame becomes a print
        {
          at: 23,
          render: (t, dur) => {
            const p = tween(t, [0, 40], [0, 1], easeOut);
            const sep = tween(t, [20, 60], [0, 1]);
            return (
              <AbsoluteFill style={{background: '#0c0a08'}}>
                <div style={{position: 'absolute', left: 960 - 760 * (1 - 0.15 * p), top: 540 - 430 * (1 - 0.15 * p), width: 1520 * (1 - 0.15 * p), height: 860 * (1 - 0.15 * p), padding: 18 * p, background: '#efe6d2', transform: `rotate(${-2 * p}deg)`, boxShadow: '0 30px 80px rgba(0,0,0,0.7)'}}>
                  <div style={{position: 'relative', width: '100%', height: '100%', overflow: 'hidden', filter: `sepia(${sep * 0.8}) contrast(1.1)`}}>
                    <div style={{position: 'absolute', left: '50%', top: '50%', width: 1920, height: 1080, transform: 'translate(-50%, -50%) scale(0.8)'}}>
                      <JumpShot kind="flop" bar={224} tau={0.5 * FLOP.T} frame={0} set="mexicoNight" look={FOS} camFor={(com) => ({x: com[0], y: com[1] - 20, k: 2.4})} mood={{flashes: 0}} rim="#ffe3a8" />
                    </div>
                  </div>
                </div>
                <div style={{position: 'absolute', bottom: 150, right: 200, fontFamily: FONT.hand, fontSize: 54, color: '#efe6d2', opacity: tween(t, [40, 60], [0, 1]), transform: 'rotate(-3deg)'}}>Mexico City · 20 Oct 1968</div>
                <Provenance text="ANIMATED RECREATION · NOT A PHOTOGRAPH" />
                {void dur}
              </AbsoluteFill>
            );
          },
        },
      ]}
    />
  </AbsoluteFill>
);
