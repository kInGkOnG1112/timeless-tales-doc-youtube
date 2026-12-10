import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, Flash, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {FONT} from '../../../src/engine/theme';
import {Caret} from '../../../src/library/Digital';
import {LinkGraph} from '../../../src/library/Web';
import {T} from '../timing';
import {Bg, P, Provenance, Tag, Title} from '../art/look';
import {ArchivalImage, FounderPhoto, PhotoCredit} from '../art/rooms';

const S = SCENES.reveal;
const photo = (f: string) => staticFile(T.ASSET + 'historical-photos/' + f);

/** Small caption under an archival image. */
const Plate: React.FC<{y: number; text: string; opacity?: number}> = ({y, text, opacity = 1}) => (
  <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', opacity, fontFamily: FONT.caption, fontWeight: 700, fontSize: 24, letterSpacing: '0.22em', color: 'rgba(230,236,248,0.75)'}}>{text}</div>
);

export const S6Reveal: React.FC = () => {
  const B = rel(BEATS.reveal, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: darkness, a caret… then the name, in its 1998 logo */}
      <Shot from={0} to={B.foundersShot} fadeIn={0}>
        {(t, dur) => {
          const g = B.google - 0;
          const wipe = tween(t, [g - 2, g + 12], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 46%, rgba(80,120,200,${0.35 * wipe}), #05070b 55%, #000 85%)`}} />
              <Svg>
                <g opacity={1 - wipe}>
                  <Caret x={530} y={900} h={56} t={t} color={P.blueHot} />
                </g>
                <g opacity={tween(t, [g + 4, dur], [0, 0.5])}>
                  <LinkGraph x={-100} y={1100} w={1280} h={500} seed="v-glow" n={40} t={t} build={tween(t, [g, dur], [0.2, 1])} rank={1} pulse={1} color={P.quad[0]} hot={P.quad[2]} />
                </g>
              </Svg>
              <AbsoluteFill style={{transform: `scale(${tween(t, [g, dur], [0.94, 1.04])})`}}>
                <div style={{position: 'absolute', left: 60, top: 640, width: 960, height: 360, borderRadius: 24, background: '#ffffff', opacity: wipe, boxShadow: `0 40px 90px rgba(0,0,0,0.8), 0 0 ${140 * wipe}px rgba(140,180,255,0.35)`}} />
                <div style={{position: 'absolute', left: 105, top: 694, width: 870, height: 243, clipPath: `inset(0 ${100 - wipe * 100}% 0 0)`}}>
                  <Img src={photo('google-logo-1998.png')} style={{width: 870, height: 243}} />
                </div>
              </AbsoluteFill>
              <Dust count={50} seed="v1" color="#ffffff" opacity={0.35 * wipe} speed={0.4} />
              <Provenance kind="archival" detail="LOGO, 1998" opacity={wipe} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Flash at={B.google} dur={14} color="#eaf2ff" peak={0.7} />
      <Tag text="STANFORD PROJECT · INCORPORATED 1998" from={B.google + 10} to={B.foundersShot} y={1010} />

      {/* B: the founders, an archival 2003 photograph (credited) */}
      <Shot from={B.foundersShot} to={B.backrubShot}>
        {(t, dur) => {
          const l = B.larry - B.foundersShot;
          const s = B.sergey - B.foundersShot;
          return (
            <AbsoluteFill>
              <FounderPhoto
                t={t}
                dur={dur}
                focus={tween(t, [0, l + 2, l + 14, s - 6, s + 8, dur - 16, dur], [0.5, 0.5, 0, 0, 1, 1, 0.5])}
                zoom={tween(t, [0, l + 2, l + 14, s - 6, s + 8, dur - 16, dur], [0.62, 0.62, 0.92, 0.92, 0.92, 0.92, 0.66])}
              />
              <PhotoCredit y={1330} />
              <Provenance kind="archival" detail="PHOTO, 2003" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['LARRY PAGE', '& SERGEY BRIN']} from={B.larry - 4} to={B.backrubShot - 2} y={190} size={92} variant="impact" accent={[1]} />

      {/* C: the original name: BackRub → Google */}
      <Shot from={B.backrubShot} to={B.interfaceShot}>
        {(t, dur) => {
          const br = B.backrub - B.backrubShot;
          const turn = tween(t, [br + 8, br + 22], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <Bg glow={0.7} cy="50%" />
              <Camera zoom={tween(t, [0, dur], [1.04, 1.0])} y={960}>
                <AbsoluteFill>
                  <ArchivalImage file="backrub-logo.png" x={540} y={720} w={720} h={162} opacity={tween(t, [0, 10], [0, 1])} />
                  <Plate y={860} text="BACKRUB · 1996–1997" opacity={tween(t, [4, 14], [0, 1])} />
                  <div style={{position: 'absolute', top: 920, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 90, color: P.amberHot, opacity: turn, transform: `translateY(${(1 - turn) * -20}px) rotate(90deg)`}}>→</div>
                  <ArchivalImage file="google-logo-1997.png" x={540} y={1150} w={720} h={80} opacity={turn} />
                  <Plate y={1235} text="GOOGLE · FROM 1997" opacity={turn} />
                </AbsoluteFill>
              </Camera>
              <Provenance kind="archival" detail="LOGOS" />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Title lines={['BACKRUB → GOOGLE']} from={B.backrub - 2} to={B.interfaceShot - 2} y={330} size={92} variant="rise" accent={[0]} />

      {/* D: the 1998 page (archival) transforms into the search page people know today */}
      <Shot from={B.interfaceShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const tr = B.transform - B.interfaceShot;
          const m = tween(t, [tr + 6, tr + 26], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <Bg glow={0.8} cy="45%" />
              <AbsoluteFill style={{opacity: 1 - m, transform: `scale(${1 - 0.06 * m})`}}>
                <ArchivalImage file="google-homepage-1998.png" x={540} y={820} w={940} h={462} pad={14} />
                <Plate y={1090} text="THE GOOGLE HOMEPAGE · 1998 · ARCHIVAL" />
              </AbsoluteFill>
              <AbsoluteFill style={{opacity: m, transform: `scale(${0.94 + 0.06 * m})`}}>
                <div style={{position: 'absolute', left: 60, top: 560, width: 960, height: 520, borderRadius: 28, background: '#ffffff', boxShadow: '0 40px 90px rgba(0,0,0,0.8), 0 0 140px rgba(120,170,255,0.3)'}} />
                <Img src={photo('google-logo-2015.png')} style={{position: 'absolute', left: 280, top: 640, width: 520, height: 176}} />
                <Svg>
                  <rect x={160} y={880} width={760} height={92} rx={46} fill="#fff" stroke="#dfe1e5" strokeWidth={3} />
                  <g transform="translate(212 926)" stroke="#9aa0a6" strokeWidth={6} fill="none" strokeLinecap="round">
                    <circle cx={-4} cy={-4} r={14} />
                    <line x1={7} y1={7} x2={18} y2={18} />
                  </g>
                  {Math.floor(t / 8) % 2 === 0 && <rect x={262} y={904} width={3} height={44} fill="#202124" />}
                </Svg>
                <Plate y={1110} text="TODAY · ARTISTIC RECREATION (LOGO: ARCHIVAL)" />
              </AbsoluteFill>
              <Provenance kind={m < 0.5 ? 'archival' : 'recreation'} detail={m < 0.5 ? 'HOMEPAGE, 1998' : 'TODAY'} />
              <AbsoluteFill style={{opacity: tween(t, [dur - 8, dur + 6], [0, 0.6]), background: '#000'}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Tag text="1998 → TODAY" from={B.interfaceShot + 6} to={S.dur} y={420} />
    </AbsoluteFill>
  );
};
