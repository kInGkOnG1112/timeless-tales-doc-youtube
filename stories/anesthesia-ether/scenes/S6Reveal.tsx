import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Dust, easeOut, Flash, LightBeam, tween} from '../../../src/engine/fx';
import {rel, Shot} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {ArchivalPlate, Portrait25D} from '../../../src/library/Archival';
import {T} from '../timing';
import {P, Plate, Provenance, Tag, Title} from '../art/look';

const S = SCENES.reveal;
const photo = (f: string) => staticFile(T.ASSET + 'historical-photos/' + f);

/** Morton portrait (617x993 source) shown at 1.4x; face centre in display px. */
const MORTON = {w: 864, h: 1390, face: [476, 364] as [number, number]};
/** The inhaler photograph (1920x2615) at 0.73x, positioned on the glass globe and valve. */
const INH = {w: 1400, h: 1907, left: -136, top: 477};

export const S6Reveal: React.FC = () => {
  const B = rel(BEATS.reveal, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: out of the dark, the painting of that day: the operating theatre at Massachusetts General Hospital */}
      <Shot from={0} to={B.etherShot} fadeIn={12}>
        {(t, dur) => (
          <AbsoluteFill>
            <ArchivalPlate src={photo('hinckley-first-operation.jpg')} w={980} h={796} t={t} dur={dur} y={900} focus={[0.4, 0.6]} zoomFrom={1.0} zoomTo={1.3} />
            <LightBeam x={540} y={-100} angle={0} length={1500} spread={30} color={P.goldHot} opacity={0.22} />
            <Dust count={40} seed="r1" color={P.goldHot} opacity={0.4} speed={0.25} />
            <Plate y={1330} text="Robert C. Hinckley · The First Operation Under Ether · painted 1882–93" />
            <Provenance kind="archival" detail="PAINTING, 1882–93" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['MASSACHUSETTS', 'GENERAL HOSPITAL']} from={B.massachusetts - 4} to={B.etherShot - 2} y={180} size={84} variant="rise" accent={[1]} />
      <Tag text="BOSTON · OCTOBER 16, 1846" from={B.massachusetts + 8} to={B.etherShot - 2} y={390} />

      {/* B: the substance was ether: the real 1846 inhaler (museum photograph) and the name */}
      <Shot from={B.etherShot} to={B.domeShot} fadeIn={0}>
        {(t, dur) => {
          const e = B.ether - B.etherShot;
          const z = tween(t, [0, dur], [1.0, 1.1]);
          const glow = tween(t, [e - 2, e + 20], [0, 1], easeOut);
          return (
            <AbsoluteFill style={{background: '#050403'}}>
              <AbsoluteFill style={{transformOrigin: '540px 900px', transform: `scale(${z})`, opacity: tween(t, [0, 10], [0, 1])}}>
                <Img src={photo('morton-inhaler-1846.jpg')} style={{position: 'absolute', left: INH.left, top: INH.top, width: INH.w, height: INH.h, filter: `brightness(${0.75 + 0.2 * glow}) contrast(1.1) saturate(0.85)`}} />
              </AbsoluteFill>
              <AbsoluteFill style={{background: 'linear-gradient(180deg, #050403 0%, rgba(5,4,3,0.85) 22%, rgba(5,4,3,0) 36%, rgba(5,4,3,0) 62%, rgba(5,4,3,0.9) 78%, #050403 100%)'}} />
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 47%, rgba(255,227,163,${0.18 * glow}), rgba(0,0,0,0) 45%)`, mixBlendMode: 'screen'}} />
              <Dust count={50} seed="r2" color={P.goldHot} opacity={0.5 * glow} speed={0.3} />
              <Plate y={1320} text="Ether inhaler, c. 1846 · National Museum of American History · photo: Daderot (CC0)" />
              <Provenance kind="archival" detail="INHALER, c. 1846" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Flash at={B.ether} dur={14} color="#fff1cf" peak={0.65} />
      <Title lines={['ETHER']} from={B.ether - 1} to={B.domeShot - 2} y={200} size={230} variant="impact" accent={[0]} font={FONT.reveal} weight={800} tracking={0.1} />
      <Tag text="INHALED · ANESTHESIA" from={B.ether + 10} to={B.domeShot - 2} y={460} />

      {/* C: the Ether Dome: the operating theatre itself, in a daguerreotype re-enactment from 1847 */}
      <Shot from={B.domeShot} to={B.mortonShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <ArchivalPlate src={photo('ether-dome-daguerreotype-1847.jpg')} w={980} h={788} t={t} dur={dur} y={900} focus={[0.57, 0.55]} zoomFrom={1.05} zoomTo={1.3} />
            <Dust count={40} seed="r3" color={P.goldHot} opacity={0.35} speed={0.25} />
            <Plate y={1330} text="Southworth & Hawes · re-enactment in the MGH operating theatre · 1847" />
            <Provenance kind="archival" detail="DAGUERREOTYPE, 1847" />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['THE ETHER DOME']} from={B.dome - 4} to={B.mortonShot - 2} y={220} size={104} variant="impact" accent={[0]} />

      {/* D: the man who gave the ether: William T. G. Morton (photograph), golden light */}
      <Shot from={B.mortonShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          return (
            <AbsoluteFill>
              <Portrait25D t={t} dur={dur + 30} src={photo('morton-1862.jpg')} srcW={MORTON.w} srcH={MORTON.h} face={MORTON.face} top={40} />
              <LightBeam x={560} y={-200} angle={0} length={1500} spread={28} color={P.goldHot} opacity={0.3} />
              <Dust count={60} seed="r4" color={P.goldHot} opacity={0.55} speed={0.35} />
              <Plate y={1330} text="Photo: Silsbee, Case & Co., Boston · dated 1862 · public domain" opacity={tween(t, [6, 16], [0, 1])} />
              <Provenance kind="archival" detail="PHOTO, 1862" />
              <AbsoluteFill style={{background: '#000', opacity: tween(t, [dur - 6, dur + 6], [0, 0.5])}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['WILLIAM T. G.', 'MORTON']} from={B.mortonShot + 2} to={S.dur} y={930} size={96} variant="serif" accent={[1]} font={FONT.reveal} weight={800} />
      <Tag text="DENTIST · GAVE THE ETHER" from={B.mortonShot + 14} to={B.anesthesia - 4} y={1225} />
      {/* the second line arrives on "anesthesia" */}
      <Tag text="ETHER ANESTHESIA · 1846" from={B.anesthesia + 6} to={S.dur} y={1225} />
    </AbsoluteFill>
  );
};
