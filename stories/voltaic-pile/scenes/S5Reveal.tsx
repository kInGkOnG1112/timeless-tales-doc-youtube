import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, Flash, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {ArchivalPlate} from '../../../src/library/Archival';
import {FlowStream, VoltaicPile} from '../../../src/library/Energy';
import {T} from '../timing';
import {P, Plate, Provenance, Tag, Title} from '../art/look';

const S = SCENES.reveal;
const photo = (f: string) => staticFile(T.ASSET + 'historical-photos/' + f);

/** The reconstruction's placement (base centre) in the reveal. */
const PILE = {x: 640, y: 1330, s: 1.3};

/** A gold orbit around the pile: an ellipse at mid-stack height. */
const orbitRing = (ph: number): [number, number][] =>
  Array.from({length: 73}, (_, i) => {
    const a = (i / 72) * Math.PI * 2 + ph;
    return [PILE.x + Math.cos(a) * 290, PILE.y - 360 + Math.sin(a) * 60];
  });

export const S5Reveal: React.FC = () => {
  const B = rel(BEATS.reveal, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: out of a dark beat: the scientist himself (Bonatti engraving, 1837) */}
      <Shot from={8} to={B.pileShot} fadeIn={12}>
        {(t, dur) => (
          <AbsoluteFill>
            <ArchivalPlate src={photo('volta-bonatti-1837.jpg')} w={740} h={820} t={t} dur={dur} y={870} focus={[0.52, 0.4]} zoomFrom={1.02} zoomTo={1.16} />
            <LightBeam x={540} y={-100} angle={0} length={1500} spread={28} color={P.goldHot} opacity={0.22} />
            <Dust count={40} seed="r1" color={P.goldHot} opacity={0.4} speed={0.25} />
            <Plate y={1395} text="Gaetano Bonatti, engraving · Iconografia italiana, 1837 · public domain" opacity={tween(t, [8, 18], [0, 1])} />
            <Provenance kind="archival" detail="ENGRAVING, 1837" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['ALESSANDRO', 'VOLTA']} from={B.alessandro - 4} to={B.pileShot - 2} y={190} size={92} variant="serif" accent={[1]} font={FONT.reveal} weight={800} />
      <Tag text="ITALIAN PHYSICIST · 1745–1827" from={B.volta + 6} to={B.pileShot - 2} y={1330} />

      {/* B: 1800: the voltaic pile (a pile on display at the Tempio Voltiano, Como) */}
      <Shot from={B.pileShot} to={B.modelShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <ArchivalPlate src={photo('pile-tempio-voltiano.jpg')} w={700} h={820} t={t} dur={dur} y={880} focus={[0.44, 0.52]} zoomFrom={1.02} zoomTo={1.14} />
            <Dust count={40} seed="r2" color={P.goldHot} opacity={0.35} speed={0.25} />
            <Plate y={1390} text="On display at the Tempio Voltiano, Como · Photo: GuidoB, 2005 · CC BY-SA 3.0 · via Wikimedia Commons" opacity={tween(t, [6, 16], [0, 1])} />
            <Provenance kind="museum" detail="TEMPIO VOLTIANO" />
          </AbsoluteFill>
        )}
      </Shot>
      <Flash at={B.y1800} dur={12} color="#fff1cf" peak={0.4} />
      <Title lines={['1800']} from={B.y1800 - 2} to={B.voltaic - 6} y={170} size={180} variant="impact" accent={[0]} font={FONT.reveal} weight={800} tracking={0.08} />
      <Title lines={['THE VOLTAIC PILE']} from={B.voltaic - 4} to={B.modelShot - 2} y={200} size={84} variant="impact" accent={[0]} font={FONT.reveal} weight={800} />
      <Tag text="1800" from={B.voltaic + 6} to={B.modelShot - 2} y={330} />

      {/* C: the reconstruction, orbiting: zinc, copper and brine-soaked cloth, repeated */}
      <Shot from={B.modelShot} to={B.flowShot}>
        {(t, dur) => {
          const ring = tween(t, [10, 50], [0, 1], easeOut);
          return (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 55% 50%, #2a2016, #070605 70%)'}}>
              <Camera zoom={tween(t, [0, dur], [1.05, 1.0])} x={600} y={960}>
                <Svg>
                  <VoltaicPile x={PILE.x} y={PILE.y} s={PILE.s} t={t} orbit={tween(t, [0, dur], [-0.6, 0.9], (v) => v)} labels={tween(t, [14, 60], [0, 1], (v) => v)} glow={0.6} id="r-pile" />
                  <FlowStream paths={[orbitRing(0)]} t={t} k={ring} seed="r-orb" count={26} speed={0.012} size={5} opacity={0.9} />
                </Svg>
              </Camera>
              <LightBeam x={PILE.x} y={-100} angle={0} length={1500} spread={22} color={P.goldHot} opacity={0.25} />
              <Dust count={50} seed="r3" color={P.goldHot} opacity={0.45} speed={0.3} />
              <Provenance kind="recreation" detail="RECONSTRUCTION" />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* D: a continuous flow of current: the circuit closes and keeps running */}
      <Shot from={B.flowShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const flow = tween(t, [B.flow - B.flowShot - 16, B.flow - B.flowShot + 10], [0, 1], easeOut);
          return (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%, #2a2016, #070605 70%)'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.12])} x={tween(t, [0, dur], [620, 680])} y={1000}>
                <Svg>
                  <VoltaicPile x={PILE.x} y={PILE.y} s={PILE.s} t={t + 200} orbit={tween(t, [0, dur], [0.9, 1.3], (v) => v)} flow={flow} glow={0.6 + 0.4 * flow} id="r-pile2" />
                  <FlowStream paths={[orbitRing(1)]} t={t + 200} seed="r-orb" count={26} speed={0.012} size={5} opacity={0.6} />
                </Svg>
              </Camera>
              <Dust count={60} seed="r4" color={P.goldHot} opacity={0.5} speed={0.35} />
              <Provenance kind="recreation" detail="RECONSTRUCTION" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['THE FIRST TRUE', 'ELECTRIC BATTERY']} from={B.first - 4} to={S.dur - 2} y={190} size={88} variant="serif" accent={[1]} font={FONT.reveal} weight={800} />
    </AbsoluteFill>
  );
};
