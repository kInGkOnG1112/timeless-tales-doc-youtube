import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, flicker, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {CRT, DecadeTimeline, Mainframe, PaperStack, PunchCard} from '../../../src/library/Computing';
import {NeuralNet} from '../../../src/library/Digital';
import {P_THINK, Person} from '../../../src/library/Person';
import {P, Tag, Title} from '../art/look';

const S = SCENES.struggle;
const DIM = '#6f86b8';

export const S4Struggle: React.FC = () => {
  const B = rel(BEATS.struggle, S.from);
  return (
    <AbsoluteFill style={{background: '#020308'}}>
      {/* A: the machines labour and stall */}
      <Shot from={0} to={B.limitedShot}>
        {(t, dur) => {
          const stall = tween(t, [B.easy - 20, B.easy + 10], [0, 0.85]);
          const fl = flicker(t, 3, stall);
          return (
            <AbsoluteFill style={{opacity: 0.55 + 0.45 * fl}}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #121a2c, #020308 70%)'}} />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.05])} y={1100}>
                <Svg>
                  <Mainframe x={540} y={1500} s={0.95} t={t} stall={stall} activity={1 - stall * 0.6} seed="s-mf" />
                  <rect x={-200} y={1500} width={1480} height={500} fill="#05070c" />
                </Svg>
              </Camera>
              <AbsoluteFill style={{background: `rgba(0,0,0,${0.35 * stall})`}} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* B: limited computing power, scarce data — a progress bar that barely moves */}
      <Shot from={B.limitedShot} to={B.promisesShot}>
        {(t, dur) => {
          const pct = Math.min(4, Math.floor(t / 22));
          const bar = '█'.repeat(1 + Math.floor(pct / 2)) + '░'.repeat(9 - Math.floor(pct / 2));
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #0c1512, #020302 70%)'}} />
              <Camera zoom={tween(t, [0, dur], [1.02, 1.1])} y={1000}>
                <Svg>
                  <CRT x={540} y={1000} s={1.05} lines={['COMPUTING…', `${bar} ${pct}%`, t > B.scarce - B.limitedShot ? 'DATA: 12 RECORDS' : '']} p={1} t={t} size={50} glow={0.8} />
                  {[0, 1].map((i) => (
                    <PunchCard key={i} x={300 + i * 480} y={-100 + ((t * 4 + i * 260) % 600)} s={0.45} rot={10 - i * 20} seed={`s-pc${i}`} opacity={0.5} />
                  ))}
                </Svg>
              </Camera>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['LIMITED', 'COMPUTING POWER.']} from={B.limited - 4} to={B.promisesShot - 4} y={220} size={100} variant="rise" accent={[0]} />

      {/* C: early networks flicker out while unanswered papers pile up */}
      <Shot from={B.promisesShot} to={B.decadesShot}>
        {(t, dur) => {
          const fail = tween(t, [0, dur], [0.9, 0.05]);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #10162a, #020308 72%)'}} />
              <Camera zoom={tween(t, [0, dur], [1.08, 1.0])} y={980}>
                <Svg>
                  <g opacity={0.35 + 0.65 * flicker(t, 7, 1 - fail)}>
                    <NeuralNet x={190} y={620} w={700} h={480} layers={[3, 4, 2]} t={t} seed="s-nn" activity={fail} color={DIM} accent="#ff8a8a" nodeR={14} />
                  </g>
                  <PaperStack x={280} y={1330} s={0.75} count={18} rise={tween(t, [0, dur], [0.2, 1])} seed="s-ps1" />
                  <PaperStack x={780} y={1330} s={0.7} count={14} rise={tween(t, [10, dur], [0, 1])} seed="s-ps2" />
                </Svg>
              </Camera>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['UNREALISTIC', 'EXPECTATIONS.']} from={B.promises - 4} to={B.decadesShot - 4} y={220} size={100} variant="rise" accent={[1]} />

      {/* D: decades pass on a timeline — progress slows but never stops */}
      <Shot from={B.decadesShot} to={S.dur + 8}>
        {(t, dur) => (
          <AbsoluteFill>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 60%, #0e1426, #020308 72%)'}} />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.06])} y={1050}>
              <Svg>
                <g opacity={0.35}>
                  <Mainframe x={540} y={1560} s={0.7} t={t} activity={0.15} stall={0.9} seed="s-mf2" />
                </g>
                <Person x={820} y={1600} s={0.6} pose={P_THINK} outfit="researcher" id="s-r" rim={DIM} rimWidth={5} opacity={0.8} />
                <DecadeTimeline x={110} y={760} w={860} p={tween(t, [B.decades - B.decadesShot, B.setbacks - B.decadesShot + 30], [0.02, 0.84])} t={t} color={P.blue} />
              </Svg>
            </Camera>
            <Dust count={40} seed="s4" color={DIM} opacity={0.4} speed={0.2} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['DECADES OF', 'CHALLENGES.']} from={B.decades - 4} to={S.dur} y={220} size={104} variant="rise" accent={[1]} />
      <Tag text="RESEARCH NEVER STOPPED" from={B.setbacks} to={S.dur} y={960} />
    </AbsoluteFill>
  );
};
