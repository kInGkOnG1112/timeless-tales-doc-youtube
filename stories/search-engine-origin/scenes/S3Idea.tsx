import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {mixPersonPose, P_LOOK, P_THINK, P_TYPE} from '../../../src/library/Person';
import {BrowserWindow, LinkGraph} from '../../../src/library/Web';
import {Bg, Label, P, Provenance, Title} from '../art/look';
import {CampusArcade, StudentsLab} from '../art/rooms';

const S = SCENES.idea;

/**
 * The PageRank formula as printed in Brin & Page (1998), "The Anatomy of a Large-Scale Hypertextual Web
 * Search Engine", §2.1.1: PR(A) = (1-d) + d (PR(T1)/C(T1) + ... + PR(Tn)/C(Tn)). Written in by `p`.
 */
const Formula: React.FC<{p: number; y: number}> = ({p, y}) => (
  <div
    style={{
      position: 'absolute',
      top: y,
      width: '100%',
      textAlign: 'center',
      fontFamily: FONT.hand,
      fontWeight: 700,
      fontSize: 46,
      lineHeight: 1.25,
      color: '#e8f0ff',
      textShadow: '0 0 18px rgba(140,190,255,0.7)',
      clipPath: `inset(0 ${100 - p * 100}% 0 0)`,
    }}
  >
    PR(A) = (1−d) + d ( PR(T₁)/C(T₁) + … + PR(Tₙ)/C(Tₙ) )
  </div>
);

export const S3Idea: React.FC = () => {
  const B = rel(BEATS.idea, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: a university campus at night, one window still lit */}
      <Shot from={0} to={B.labShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.0, 1.25])} x={tween(t, [0, dur], [540, 640])} y={tween(t, [0, dur], [1050, 980])}>
              <Svg>
                <CampusArcade t={t} id="i-campus" />
              </Svg>
            </Camera>
            <Dust count={30} seed="i1" color={P.amberHot} opacity={0.4} speed={0.2} />
            <Provenance kind="recreation" detail="A UNIVERSITY, 1990s" />
          </AbsoluteFill>
        )}
      </Shot>

      {/* B: inside: two students at their monitors, a graph sketched on the whiteboard */}
      <Shot from={B.labShot} to={B.countShot}>
        {(t, dur) => {
          const think = tween(t, [B.better - B.labShot - 8, B.better - B.labShot + 8], [0, 1]);
          return (
            <AbsoluteFill>
              <Camera zoom={tween(t, [0, dur], [1.05, 1.16])} y={tween(t, [0, dur], [1040, 1000])}>
                <Svg>
                  <StudentsLab t={t} id="i-lab" poses={[mixPersonPose(P_TYPE, P_THINK, think), mixPersonPose(P_TYPE, P_LOOK, think)]} board={tween(t, [0, dur], [0.2, 0.9])} />
                </Svg>
              </Camera>
              <LightBeam x={540} y={-100} angle={0} spread={40} length={1500} color={P.blueHot} opacity={0.12} />
              <Dust count={40} seed="i2" color={P.blueHot} opacity={0.35} speed={0.2} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* C: the usual way: count the words on a page */}
      <Shot from={B.countShot} to={B.linksShot}>
        {(t, dur) => {
          const marks = Math.floor(tween(t, [8, dur - 16], [0, 9]));
          const fail = tween(t, [B.webpage - B.countShot, B.webpage - B.countShot + 10], [0, 1]);
          return (
            <AbsoluteFill>
              <Bg glow={0.6} />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} y={980}>
                <Svg>
                  <BrowserWindow x={110} y={560} w={860} h={760} seed="i-page" tone={0} />
                  {Array.from({length: marks}, (_, i) => (
                    <rect key={i} x={150 + ((i * 173) % 560)} y={700 + ((i * 89) % 520)} width={120} height={26} rx={6} fill={P.amber} opacity={0.45 * (1 - fail * 0.6)} />
                  ))}
                </Svg>
              </Camera>
              <Label x={540} y={430} text={`WORD MATCHES: ${marks}`} color={P.amberHot} size={36} opacity={1 - fail * 0.6} />
              <div style={{position: 'absolute', left: 300, top: 452, width: 480 * fail, height: 5, background: '#ff5a4a', boxShadow: '0 0 12px #ff5a4a'}} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* D: pages appear; links point at one page; it grows in importance; the formula writes itself */}
      <Shot from={B.linksShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const imp = B.importance - B.linksShot;
          const lk = B.links - B.linksShot;
          return (
            <AbsoluteFill>
              <Bg glow={0.7} cy="56%" />
              <Camera zoom={tween(t, [0, dur], [1.12, 1.0], easeOut)} y={980}>
                <Svg>
                  <LinkGraph
                    x={80}
                    y={620}
                    w={920}
                    h={560}
                    seed="i-idea"
                    n={16}
                    t={t}
                    build={tween(t, [0, imp], [0.1, 1])}
                    rank={tween(t, [imp, lk + 20], [0, 1])}
                    pulse={tween(t, [lk - 10, lk + 4], [0, 1])}
                    pageIcons
                    top={1}
                  />
                </Svg>
              </Camera>
              <Formula p={tween(t, [lk + 2, dur - 6], [0, 1])} y={1220} />
              <AbsoluteFill style={{opacity: tween(t, [dur - 6, dur + 6], [0, 0.7]), background: '#000'}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['WHAT IF LINKS', 'COULD MEASURE', 'IMPORTANCE?']} from={B.linksShot + 4} to={S.dur} y={210} size={84} variant="rise" accent={[2]} />
    </AbsoluteFill>
  );
};
