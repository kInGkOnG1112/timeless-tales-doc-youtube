import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {Smartphone} from '../../../src/library/Phones';
import {CRT, Mainframe, PaperStack, RETRO} from '../../../src/library/Computing';
import {P_THINK, Person} from '../../../src/library/Person';
import {Bg, P, Title} from '../art/look';

const S = SCENES.mystery;

/** Chat bubbles inside the smartphone screen, dissolving as time rewinds (`fade` 1 → 0). */
const Bubbles: React.FC<{fade: number}> = ({fade}) => (
  <g opacity={fade}>
    {[0, 1, 2, 3, 4].map((i) => {
      const mine = i % 2 === 0;
      const w = [220, 260, 180, 240, 200][i];
      return <rect key={i} x={mine ? 150 - w : -150} y={-300 + i * 120 + (1 - fade) * (i - 2) * 40} width={w} height={70} rx={30} fill={mine ? P.blue : '#233458'} opacity={0.9} />;
    })}
  </g>
);

export const S2Mystery: React.FC = () => {
  const B = rel(BEATS.mystery, S.from);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {/* A: rewind — today's chat on a phone dissolves while the years roll back */}
      <Shot from={0} to={B.lab}>
        {(t, dur) => {
          const back = tween(t, [B.before - 4, dur - 6], [0, 1]);
          const year = Math.round(2024 - back * (2024 - 1950));
          return (
            <AbsoluteFill>
              <Bg glow={1 - back * 0.6} />
              <Svg>
                <g opacity={1 - back * 0.85} transform={`translate(0 ${back * 60})`}>
                  <Smartphone x={540} y={1060} s={0.78 - back * 0.12} screen={1 - back * 0.7}>
                    <Bubbles fade={1 - back} />
                  </Smartphone>
                </g>
              </Svg>
              <Dust count={70} seed="m1" color={P.blueHot} opacity={0.7 * back} speed={-2.5 * back} />
              <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 120, letterSpacing: '0.08em', color: P.white, opacity: tween(t, [B.before - 8, B.before + 6], [0, 0.9]), textShadow: '0 0 40px rgba(92,200,255,0.6)'}}>
                {year}
              </div>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['BEFORE', 'CHATBOTS…']} from={B.before} to={B.lab - 6} y={230} size={120} variant="rise" accent={[1]} />

      {/* B: a vintage research room — anonymous researcher, notes, machines */}
      <Shot from={B.lab} to={B.crt}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #1a2238, #05070c 70%)'}} />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.12])} x={560} y={1050}>
              <Svg>
                <Mainframe x={540} y={1430} s={0.78} t={t} activity={0.7} seed="m-mf" />
                <rect x={0} y={1430} width={1080} height={500} fill="#070a12" />
                {/* desk with handwritten notes */}
                <rect x={120} y={1300} width={600} height={26} fill="#2a1d12" />
                <PaperStack x={300} y={1300} s={0.6} count={8} seed="m-ps" />
                {[0, 1, 2].map((i) => (
                  <g key={i} transform={`translate(${470 + i * 40} ${1290}) rotate(${-6 + i * 5})`}>
                    <rect x={-60} y={-8} width={120} height={8} fill={RETRO.paper} />
                  </g>
                ))}
                <Person x={250} y={1640} s={0.72} pose={P_THINK} outfit="researcher" id="m-r" rim={P.amberLamp} rimWidth={6} />
              </Svg>
            </Camera>
            <LightBeam x={760} y={-100} angle={8} length={1800} spread={26} color={P.amberLamp} opacity={0.22} />
            <Dust count={50} seed="m2" color={P.amberLamp} opacity={0.5} speed={0.3} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['THERE WAS ONE', 'BIG QUESTION.']} from={B.impossible - 4} to={B.crt - 4} y={220} size={104} variant="rise" accent={[1]} />

      {/* C: slow push into a terminal: CAN MACHINES THINK? */}
      <Shot from={B.crt} to={S.dur + 8}>
        {(t, dur) => {
          const p = tween(t, [B.typeA - B.crt, B.typeB - B.crt], [0, 1]);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, #0f1a18, #030504 70%)'}} />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.22], easeOut)} y={900}>
                <Svg>
                  <CRT x={540} y={900} s={1.3} lines={['CAN MACHINES', 'THINK?']} p={p} t={t} size={68} glow={tween(t, [0, 12], [0.3, 1])} />
                </Svg>
              </Camera>
              <Dust count={30} seed="m3" color={RETRO.phosphor} opacity={0.3} speed={0.2} />
            </AbsoluteFill>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
