import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {CodeTyping} from '../../../src/library/Digital';
import {ForumWindow, NetworkGraph, OldMonitor, PixelDissolve} from '../../../src/library/Finance';
import {P_LOOK} from '../../../src/library/Person';
import {Bg, P, Title} from '../art/look';
import {Workstation} from '../art/rooms';

const S = SCENES.disappearance;
const NOTES = ['// project notes', 'release 0.1', 'fix: peer sync', 'todo: verify blocks', 'next: ...'];

export const S5Disappearance: React.FC = () => {
  const B = rel(BEATS.disappearance, S.from);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {/* A: the creator, alone at an old computer */}
      <Shot from={0} to={B.msgShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.8} cx="74%" cy="50%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.15])} x={700} y={1000}>
              <Svg>
                <Workstation t={t} id="d-ws" screens={1} />
              </Svg>
            </Camera>
            <Dust count={30} seed="d1" color={P.amber} opacity={0.4} speed={0.2} />
          </AbsoluteFill>
        )}
      </Shot>

      {/* B: messages online — windows open one after another (senders redacted) */}
      <Shot from={B.msgShot} to={B.projShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.7} tone="blue" cy="50%" />
            <Camera zoom={tween(t, [0, dur], [1.04, 1.0])} y={960}>
              <Svg>
                {[0, 1, 2].map((i) => {
                  const o = tween(t, [i * 14, i * 14 + 8], [0, 1], easeOut);
                  return <ForumWindow key={i} x={110 + i * 70} y={500 + i * 250 + (1 - o) * 40} w={720} lines={4} p={tween(t, [i * 14 + 4, i * 14 + 30], [0, 1])} seed={`d-fw${i}`} opacity={o} title={['MESSAGE', 'REPLY', 'MESSAGE'][i]} />;
                })}
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* C: contributing to the early project — notes on the monitor */}
      <Shot from={B.projShot} to={B.stopShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.9} cy="50%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.1])} y={960}>
              <Svg>
                <OldMonitor x={540} y={900} s={1.6} id="d-mon" tower={false}>
                  <CodeTyping x={-190} y={-110} lines={NOTES} p={tween(t, [2, dur], [0.1, 1])} t={t} size={24} />
                </OldMonitor>
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* D: and then they stopped — the username dissolves */}
      <Shot from={B.stopShot} to={B.roomShot}>
        {(t, dur) => {
          const d = tween(t, [B.stopped - B.stopShot - 2, B.stopped - B.stopShot + 34], [0, 1]);
          return (
            <AbsoluteFill>
              <Bg glow={tween(t, [0, dur], [0.9, 0.4])} cy="45%" />
              <Camera zoom={tween(t, [0, dur], [1.0, 1.06])} y={900}>
                <Svg>
                  <ForumWindow x={110} y={620} w={860} lines={6} p={1} seed="d-last" title="LAST MESSAGE" senderFade={0} opacity={tween(t, [0, 6, dur - 10, dur], [0, 1, 1, 0.55])} />
                  <PixelDissolve x={220} y={686} w={190} h={28} p={d} seed="d-px" cell={7} />
                </Svg>
              </Camera>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['THE CREATOR', 'VANISHED.']} from={B.stopped} to={B.roomShot - 4} y={240} size={100} variant="rise" accent={[1]} />

      {/* E: the figure fades; the network keeps growing; an empty chair */}
      <Shot from={B.roomShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => (
          <AbsoluteFill style={{opacity: tween(t, [dur - 8, dur + 6], [1, 0])}}>
            <Bg glow={0.6} cx="74%" cy="50%" />
            <Svg>
              <NetworkGraph x={60} y={380} w={960} h={620} t={t} seed="d-net" cols={7} rows={4} build={tween(t, [0, dur], [0.35, 1.1])} packets={16} nodeSize={14} color="#2a5a96" />
            </Svg>
            <Camera zoom={tween(t, [0, dur], [1.0, 0.92])} x={640} y={1060}>
              <Svg>
                <Workstation t={t} id="d-ws2" screens={1} pose={P_LOOK} personOpacity={tween(t, [6, B.never - B.roomShot + 10], [1, 0])} glow={tween(t, [0, dur], [1, 0.6])} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['THE IDENTITY', 'REMAINED UNKNOWN.']} from={B.identity - 2} to={S.dur + 4} y={200} size={92} variant="rise" accent={[1]} />
    </AbsoluteFill>
  );
};
