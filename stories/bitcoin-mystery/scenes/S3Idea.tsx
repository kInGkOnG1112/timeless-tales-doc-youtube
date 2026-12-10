import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {BankFacade, CryptoGlyphs, DocPage, NetworkGraph, ValueFlow} from '../../../src/library/Finance';
import {P_PHONE, P_STAND, Person, mixPersonPose} from '../../../src/library/Person';
import {Bg, P, Title} from '../art/look';

const S = SCENES.idea;
const GIVE = mixPersonPose(P_STAND, P_PHONE, 0.6);

export const S3Idea: React.FC = () => {
  const B = rel(BEATS.idea, S.from);
  return (
    <AbsoluteFill style={{background: P.bg}}>
      {/* A: a proposal — a document opens (title withheld) */}
      <Shot from={0} to={B.transferShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={1} cy="52%" />
            <Camera zoom={tween(t, [0, dur], [1.0, 1.08])} y={980}>
              <Svg>
                <CryptoGlyphs t={t} seed="i-gl" count={26} opacity={0.4} />
                <DocPage x={540} y={1000} w={640} h={760} open={tween(t, [B.proposed - 8, B.proposed + 14], [0, 1], easeOut)} seed="i-doc" diagram={tween(t, [B.people - 10, B.people + 10], [0, 1])} />
              </Svg>
            </Camera>
            <Dust count={30} seed="i1" color={P.goldHot} opacity={0.4} speed={0.3} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['A NEW', 'DIGITAL SYSTEM.']} from={B.proposed} to={B.transferShot - 4} y={200} size={96} variant="rise" accent={[1]} />

      {/* B: value moves person to person — the bank in the middle cracks and fades away */}
      <Shot from={B.transferShot} to={B.netShot}>
        {(t, dur) => {
          const bankIn = tween(t, [B.without - B.transferShot - 4, B.without - B.transferShot + 8], [0, 1]);
          const bankOut = tween(t, [B.bank - B.transferShot + 6, B.bank - B.transferShot + 24], [1, 0]);
          return (
            <AbsoluteFill>
              <Bg glow={0.9} cy="50%" />
              <Camera zoom={tween(t, [0, dur], [1.08, 1.0])} y={1000}>
                <Svg>
                  <BankFacade x={540} y={1290} s={0.55} opacity={bankIn * bankOut} crack={tween(t, [B.bank - B.transferShot - 4, B.bank - B.transferShot + 10], [0, 1])} />
                  <ValueFlow a={[330, 1150]} b={[750, 1150]} t={t} seed="i-v" lift={360} opacity={tween(t, [B.transfer - B.transferShot - 6, B.transfer - B.transferShot + 8], [0, 1])} />
                  <Person x={210} y={1240} s={0.78} pose={GIVE} outfit="modern" id="i-a" rim={P.amber} />
                  <Person x={870} y={1240} s={0.78} pose={GIVE} outfit="modern" id="i-b" rim={P.blue} flip />
                </Svg>
              </Camera>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['NO CENTRAL BANK.']} from={B.bank - 2} to={B.netShot - 4} y={260} size={100} variant="impact" accent={[0]} tracking={0.04} />

      {/* C: no single controller — a peer network lights up */}
      <Shot from={B.netShot} to={S.dur + 8}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.8} tone="blue" cy="55%" />
            <Camera zoom={tween(t, [0, dur], [1.2, 1.0], easeOut)} y={980}>
              <Svg>
                <NetworkGraph x={70} y={500} w={940} h={960} t={t} seed="i-net" build={tween(t, [0, dur * 0.7], [0.1, 1])} packets={24} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['NO SINGLE', 'CONTROLLER.']} from={B.controlling - 6} to={S.dur + 4} y={200} size={100} variant="rise" accent={[1]} />
    </AbsoluteFill>
  );
};
