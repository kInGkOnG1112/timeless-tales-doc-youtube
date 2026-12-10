import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {mixPose, STAND} from '../../../src/library/Figure';
import {Flask} from '../../../src/library/Glassware';
import {Candle, NotebookPage} from '../../../src/library/Props';
import {AmberAndPaper} from '../art/lab';
import {P, Provenance, Title} from '../art/look';
import {COVER, LabWide, STUDY} from './shared';

const S = SCENES.mystery;
/** Generic questions in a dramatised notebook (not a quotation from any historical source). */
const NOTES = ['What draws them?', 'Why only for', 'a moment?', 'What is it?'];

/** Pencil sketch for the notebook: a rod and the scraps rising toward it. */
const AmberSketch: React.FC<{k: number}> = ({k}) => (
  <g fill="none" stroke="#3a3020" strokeWidth={3} strokeLinecap="round">
    <path d="M -40 -180 L 10 40" strokeDasharray={`${k * 240} 260`} />
    <path d="M -10 -180 L 38 36" strokeDasharray={`${k * 240} 260`} />
    {[[-60, 110], [60, 120], [-10, 150], [90, 70], [-100, 60]].map(([x, y], i) => (
      <path key={i} d={`M ${x - 12} ${y} l 24 -6 l -4 14 z`} opacity={Math.max(0, Math.min(1, k * 5 - i))} />
    ))}
    <path d="M -60 100 Q -30 70 10 50 M 60 108 Q 40 80 24 54" strokeDasharray="6 8" opacity={k} />
  </g>
);

export const S2Mystery: React.FC = () => {
  const B = rel(BEATS.mystery, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: the late 1700s: a laboratory at night, someone working by candlelight */}
      <Shot from={0} to={B.amberShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.0, 1.08])} y={tween(t, [0, dur], [1000, 1060])}>
              <Svg>
                <LabWide id="m-a" t={t} light={0.9} figure={1} pose={mixPose(STAND, STUDY, tween(t, [0, dur], [0.2, 1]))} />
              </Svg>
            </Camera>
            <LightBeam x={300} y={300} angle={-24} length={1300} spread={16} color={P.blueHot} opacity={0.14} />
            <Dust count={50} seed="m1" color={P.candle} opacity={0.45} speed={0.25} />
            <Provenance kind="recreation" detail="LABORATORY, 1790s" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['THE LATE 1700s.']} from={B.y200 - 4} to={B.amberShot - 2} y={210} size={108} variant="serif" uppercase={false} font={FONT.reveal} tracking={0.06} />

      {/* B: strange forces: rubbed amber lifts scraps of paper off the table */}
      <Shot from={B.amberShot} to={B.glassShot}>
        {(t, dur) => {
          const lift = tween(t, [B.strange - B.amberShot - 4, dur], [0, 1], easeOut);
          return (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #2a1c10, #0a0705 70%)'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.15])} x={540} y={tween(t, [0, dur], [1000, 960])}>
                <Svg>
                  <rect x={-200} y={1150} width={1480} height={900} fill="#2a1a0e" />
                  <rect x={-200} y={1150} width={1480} height={6} fill={P.candle} opacity={0.3} />
                  <AmberAndPaper x={540} y={1150} s={1.5} t={t} lift={lift} />
                </Svg>
              </Camera>
              <Dust count={40} seed="m2" color={P.candle} opacity={0.4} speed={0.2} />
              <Provenance kind="recreation" detail="AMBER & PAPER" />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* C: observed, barely understood: notes and sketches beside the glassware */}
      <Shot from={B.glassShot} to={B.studyShot}>
        {(t, dur) => (
          <AbsoluteFill style={{background: '#0a0705'}}>
            <Camera zoom={tween(t, [0, dur], [1.0, 1.12])} x={tween(t, [0, dur], [500, 560])} y={tween(t, [0, dur], [900, 960])}>
              <Svg>
                <rect x={-200} y={-200} width={1480} height={2400} fill="#1e140c" />
                <NotebookPage x={470} y={960} s={0.95} write={tween(t, [2, dur - 8], [0, 1], (v) => v)} lines={NOTES} font={FONT.hand} sketch={tween(t, [dur * 0.3, dur], [0, 1])} drawing={<AmberSketch k={tween(t, [dur * 0.3, dur], [0, 1])} />} id="m-nb" />
                <Flask x={920} y={1240} s={1.6} id="m-fl" liquid="rgba(200,190,150,0.45)" level={0.35} lit={0.8} />
                <Candle x={930} y={620} s={1.2} t={t} seed={4} />
              </Svg>
            </Camera>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 80% 28%, rgba(255,199,122,0.14), rgba(0,0,0,0) 40%), radial-gradient(ellipse at 50% 55%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.7) 85%)'}} />
            <Provenance kind="recreation" detail="NOTEBOOK" />
          </AbsoluteFill>
        )}
      </Shot>

      {/* D: one experiment: the silhouette studies the covered object */}
      <Shot from={B.studyShot} to={S.dur + 8}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.25, 1.45])} x={tween(t, [0, dur], [620, 580])} y={1180}>
              <Svg>
                <LabWide id="m-d" t={t} light={0.75} moon={0.6} figure={1} figureX={760} pose={STUDY} />
              </Svg>
            </Camera>
            <LightBeam x={COVER.x} y={-100} angle={0} length={1600} spread={16} color={P.candle} opacity={0.2} />
            <Dust count={40} seed="m4" color={P.candle} opacity={0.4} speed={0.2} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['A MYSTERY SCIENCE', "COULDN'T IGNORE."]} from={B.challenge - 4} to={S.dur - 2} y={210} size={88} variant="serif" accent={[1]} />
    </AbsoluteFill>
  );
};
