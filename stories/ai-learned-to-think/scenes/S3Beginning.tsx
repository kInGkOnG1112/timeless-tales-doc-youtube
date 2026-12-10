import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {Chalkboard, CRT, Mainframe, PunchCard, RETRO} from '../../../src/library/Computing';
import {P_WRITE, Person, mixPersonPose, P_STAND} from '../../../src/library/Person';
import {P, Tag, Title} from '../art/look';

const S = SCENES.beginning;

/** Simple shapes a 1950s program "recognises": each tile gets a lit frame when matched (`p` 0..1). */
const ShapeTiles: React.FC<{p: number; y: number}> = ({p, y}) => {
  const shapes = ['circle', 'tri', 'square', 'circle', 'tri', 'square'] as const;
  return (
    <g>
      {shapes.map((sh, i) => {
        const x = 200 + (i % 3) * 340;
        const yy = y + Math.floor(i / 3) * 300;
        const lit = p * shapes.length > i;
        const c = lit ? RETRO.phosphor : '#2c4a40';
        return (
          <g key={i} transform={`translate(${x} ${yy})`}>
            <rect x={-120} y={-120} width={240} height={240} rx={16} fill="#06100c" stroke={c} strokeWidth={lit ? 5 : 2} style={lit ? {filter: `drop-shadow(0 0 12px ${RETRO.phosphor})`} : undefined} />
            {sh === 'circle' && <circle r={62} fill="none" stroke={c} strokeWidth={8} />}
            {sh === 'tri' && <path d="M 0 -64 L 64 54 L -64 54 Z" fill="none" stroke={c} strokeWidth={8} />}
            {sh === 'square' && <rect x={-56} y={-56} width={112} height={112} fill="none" stroke={c} strokeWidth={8} />}
          </g>
        );
      })}
    </g>
  );
};

export const S3Beginning: React.FC = () => {
  const B = rel(BEATS.beginning, S.from);
  return (
    <AbsoluteFill style={{background: '#04060b'}}>
      {/* A: the 1950s machine room */}
      <Shot from={0} to={B.board}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #1c2540, #04060b 72%)'}} />
            <Camera zoom={tween(t, [0, dur], [1.08, 1.0], easeOut)} x={tween(t, [0, dur], [480, 600])} y={1100}>
              <Svg>
                <Mainframe x={540} y={1500} s={0.95} t={t} seed="b-mf" />
                <rect x={-200} y={1500} width={1480} height={500} fill="#070a12" />
                <rect x={-200} y={1500} width={1480} height={4} fill={P.amberLamp} opacity={0.25} />
              </Svg>
            </Camera>
            <LightBeam x={300} y={-100} angle={-6} length={1900} spread={22} color="#bcd8ff" opacity={0.16} />
            <Dust count={60} seed="b1" color={P.amberLamp} opacity={0.5} speed={0.3} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['1950s']} from={B.y1950s - 2} to={B.board - 6} y={260} size={230} variant="impact" accent={[0]} tracking={0.04} uppercase={false} />

      {/* B: an anonymous researcher writes a search tree on the board */}
      <Shot from={B.board} to={B.solve}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #1c2433, #05070b 75%)'}} />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.06])} y={960}>
              <Svg>
                <Chalkboard x={110} y={520} w={860} h={640} draw={tween(t, [4, dur], [0.1, 0.85])} />
                <Person x={250} y={1760} s={0.95} pose={mixPersonPose(P_STAND, P_WRITE, 0.75 + 0.25 * Math.sin(t / 6))} outfit="researcher" id="b-r" rim={P.amberLamp} />
              </Svg>
            </Camera>
            <LightBeam x={540} y={-100} angle={0} length={1500} spread={34} color={P.amberLamp} opacity={0.16} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['A NEW', 'SCIENTIFIC DREAM.']} from={B.imitate - 6} to={B.solve - 4} y={200} size={88} variant="rise" accent={[1]} />
      <Tag text="DARTMOUTH COLLEGE · SUMMER 1956" from={B.intelligence - 10} to={B.solve - 4} y={1200} />

      {/* C: close on the board — the search path to the goal lights up */}
      <Shot from={B.solve} to={B.recognize}>
        {(t) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: '#05070b'}} />
            <Camera zoom={1.32} x={560} y={880}>
              <Svg>
                <Chalkboard x={110} y={520} w={860} h={640} draw={1} path={tween(t, [B.problems - B.solve - 14, B.problems - B.solve + 30], [0, 1])} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* D: recognising patterns and learning on a terminal; punch cards fly past */}
      <Shot from={B.recognize} to={S.dur + 8}>
        {(t, dur) => {
          const match = tween(t, [B.patterns - B.recognize - 6, B.learn - B.recognize], [0, 1]);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #0d1a16, #030504 72%)'}} />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.08])} y={960}>
                <Svg>
                  <ShapeTiles p={match} y={640} />
                  <CRT x={540} y={1240} s={0.62} lines={['MATCH  ✓  ✓  ✓', 'LEARNING …']} p={tween(t, [B.learn - B.recognize - 8, dur], [0.4, 1])} t={t} size={60} />
                  {[0, 1, 2, 3].map((i) => (
                    <PunchCard key={i} x={-200 + ((t * 14 + i * 380) % 1500)} y={430 + i * 30} s={0.5} rot={-8 + i * 5} seed={`b-pc${i}`} opacity={0.6} />
                  ))}
                </Svg>
              </Camera>
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
