import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, clamp, Dust, flicker, Layer, LightBeam, tween} from '../../../src/engine/fx';
import {Headline} from '../../../src/engine/Headline';
import {BENCH_Y, LabBench, LabShelves, LabWall, PendantLamp} from '../art/Lab';
import {Scientist, walkPose, mixPose, STAND} from '../../../src/library/Scientist';
import {Notebook} from '../art/Notebook';
import {DishStack, PetriDish} from '../art/PetriDish';
import {ForegroundBokeh, Shot} from './shared';

/** A silhouetted scientist enters the 1928 lab; notebook close-up; the contaminated dish. */
export const S2Mystery: React.FC = () => {
  const fr = useCurrentFrame();
  const S = SCENES.mystery;
  const B = {
    door: BEATS.mystery.door - S.from,
    walk: BEATS.mystery.walk - S.from,
    year: BEATS.mystery.year - S.from,
    notebook: BEATS.mystery.notebook - S.from,
    dishes: BEATS.mystery.dishes - S.from,
    contaminated: BEATS.mystery.contaminated - S.from,
  };
  const lamp = flicker(fr, 11, 0.8);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* Shot A — wide, tracking the silhouetted scientist */}
      <Shot from={0} to={B.notebook} fadeIn={0}>
        {(t) => {
          const walkT = Math.max(0, t - B.walk);
          const walkDur = B.notebook - B.walk;
          const px = tween(t, [B.walk, B.notebook], [-260, 640]);
          const amt = interpolate(walkT, [0, 8, walkDur - 14, walkDur], [0, 1, 1, 0.3], clamp);
          const pose = mixPose(STAND, walkPose(walkT * 0.21, 1), amt);
          const panX = tween(t, [0, B.notebook], [-110, 150]);
          const door = interpolate(t, [B.door, B.door + 26], [0, 1], clamp);
          return (
            <Camera zoom={tween(t, [0, B.notebook], [1.18, 1.3])} x={540} y={1080}>
              <Layer depth={0.3} panX={panX} blur={2.5}>
                <LabWall lamp={0.75 * lamp} win={0.8} />
              </Layer>
              <Layer depth={0.42} panX={panX} blur={1.6}>
                <LabShelves lamp={0.7} />
              </Layer>
              <Layer depth={0.3} panX={panX}>
                <LightBeam x={-120} y={150} angle={-32} spread={22} length={2000} color="#9cc3d6" opacity={0.28} blur={30} />
              </Layer>
              {/* opened door light spilling from the left */}
              <Layer depth={0.5} panX={panX}>
                <AbsoluteFill style={{background: `linear-gradient(90deg, rgba(255,190,120,${0.4 * door}) 0px, rgba(255,190,120,0) 520px)`, mixBlendMode: 'screen'}} />
              </Layer>
              <Layer depth={0.7} panX={panX}>
                <LabBench lamp={0.85 * lamp} frame={t} />
                <PendantLamp x={600} y={560} on={lamp} />
              </Layer>
              <Layer depth={0.7} panX={panX}>
                <LightBeam x={600} y={630} angle={0} spread={46} length={700} opacity={0.32 * lamp} blur={30} />
              </Layer>
              <Layer depth={0.85} panX={panX}>
                <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
                  <ellipse cx={px + 10} cy={1712} rx={170} ry={26} fill="#000" opacity={0.6} />
                  <Scientist x={px} y={1712} s={0.98} pose={pose} id="s2sci" rimWidth={8} />
                </svg>
              </Layer>
              <ForegroundBokeh panX={panX} side="right" opacity={0.85} />
              <Dust count={60} seed="s2a" opacity={0.7} />
            </Camera>
          );
        }}
      </Shot>

      {/* Shot B — notebook close-up, handwriting appears */}
      <Shot from={B.notebook} to={B.dishes}>
        {(t, dur) => (
          <AbsoluteFill style={{background: '#0a0705'}}>
            <Camera zoom={tween(t, [0, dur + 8], [1.45, 1.62])} x={tween(t, [0, dur + 8], [430, 640])} y={tween(t, [0, dur + 8], [930, 1010])} rotate={-3}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse 700px 600px at 540px 960px, #4a2e17 0%, #140c06 60%, #050302 100%)'}} />
              <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
                <Notebook
                  x={540}
                  y={650}
                  s={1.0}
                  rot={-4}
                  id="nb2"
                  progress={tween(t, [4, dur - 4], [0.05, 1])}
                  left={[{text: 'Sept. 3rd, 1928', size: 52}, {text: 'Back from holiday.'}, {text: 'Staph. plates left'}, {text: 'on the bench -'}]}
                  right={[{text: 'one plate'}, {text: 'contaminated'}, {text: 'by a mould??', dx: 6}]}
                />
                {/* fountain pen */}
                <g transform={`translate(${tween(t, [0, dur], [700, 860])} ${tween(t, [0, dur], [880, 820])}) rotate(-38)`}>
                  <rect x={-12} y={-260} width={24} height={250} rx={10} fill="#141414" />
                  <rect x={-12} y={-260} width={8} height={250} fill="#555" opacity={0.4} />
                  <path d="M -10 -10 L 10 -10 L 0 30 Z" fill="#c8a24f" />
                </g>
              </svg>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse 520px 420px at 560px 900px, rgba(255,200,130,0.22), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
            </Camera>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse 80% 60% at 50% 48%, rgba(0,0,0,0) 45%, rgba(0,0,0,0.85) 100%)'}} />
          </AbsoluteFill>
        )}
      </Shot>

      {/* Shot C — the contaminated dish among the stack */}
      <Shot from={B.dishes} to={S.dur} fadeOut={0}>
        {(t, dur) => {
          const pulse = interpolate(fr, [B.contaminated - 4, B.contaminated + 6, B.contaminated + 40], [0, 1, 0.55], clamp);
          return (
            <AbsoluteFill style={{background: '#030202'}}>
              <Camera zoom={tween(t, [0, dur], [2.0, 2.45])} x={tween(t, [0, dur], [520, 560])} y={BENCH_Y - 110}>
                <Layer depth={0} blur={10}>
                  <LabWall lamp={0.6} win={0.3} />
                  <LabShelves lamp={0.5} />
                </Layer>
                <LabBench lamp={0.9 * lamp} frame={t} stack={false} microscope={false} />
                <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
                  <g transform={`translate(360 ${BENCH_Y - 54})`}>
                    <DishStack r={80} count={4} id="s2stack" />
                  </g>
                  {/* the opened plate */}
                  <g transform={`translate(610 ${BENCH_Y - 64})`}>
                    <PetriDish r={120} tilt={0.42} growth={0.8} halo={0.35} glow={0.4} frame={t} id="s2hero" seed="hookdish" />
                    {pulse > 0 && (
                      <g transform="scale(1 0.42)">
                        <circle cx={-36} cy={-31} r={60 + pulse * 10} fill="none" stroke="#ffc65c" strokeWidth={3} strokeDasharray="8 7" opacity={pulse} />
                        <circle cx={-36} cy={-31} r={80 + pulse * 30} fill="none" stroke="#ffc65c" strokeWidth={1.5} opacity={pulse * 0.5} />
                      </g>
                    )}
                  </g>
                  {/* lid set aside */}
                  <g transform={`translate(830 ${BENCH_Y - 40})`}>
                    <ellipse rx={128} ry={50} fill="rgba(220,240,250,0.07)" stroke="rgba(235,250,255,0.45)" strokeWidth={3} />
                    <path d="M -90 -10 Q -20 -40 60 -30" stroke="#fff" strokeOpacity={0.4} strokeWidth={4} fill="none" />
                  </g>
                </svg>
                <AbsoluteFill style={{background: `radial-gradient(ellipse 420px 240px at 600px ${BENCH_Y - 70}px, rgba(255,205,140,0.35), rgba(0,0,0,0) 70%)`, mixBlendMode: 'screen'}} />
              </Camera>
              <Dust count={40} seed="s2c" opacity={0.6} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* year title spans shots A→B */}
      <Headline lines={['1928.']} from={B.year} to={B.notebook + 18} y={250} size={230} variant="impact" font={undefined} tracking={0.06} />
      <Headline lines={['AN UNUSUAL', 'DISCOVERY.']} from={B.year + 12} to={B.notebook + 18} y={500} size={96} variant="rise" accent={[1]} />
    </AbsoluteFill>
  );
};
