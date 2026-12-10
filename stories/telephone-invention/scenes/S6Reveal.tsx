import React from 'react';
import {AbsoluteFill, staticFile} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Dust, Flash, LightBeam, tween, easeOut} from '../../../src/engine/fx';
import {Headline, Kicker} from '../../../src/engine/Headline';
import {ArchivalPlate, Portrait25D} from '../../../src/library/Archival';
import {ASSET} from '../timing';

const photo = (f: string) => staticFile(ASSET + 'historical-photos/' + f);
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {C, FONT} from '../../../src/engine/theme';

const S = SCENES.reveal;

/** Gold network lines radiating from a point: the "revolution in communication". */
const Network: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => (
  <g style={{mixBlendMode: 'screen'}}>
    {Array.from({length: 18}).map((_, i) => {
      const a = (i / 18) * Math.PI * 2 + 0.2;
      const r = p * (700 + (i % 3) * 180);
      return <line key={i} x1={x} y1={y} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} stroke={C.goldHot} strokeWidth={3} opacity={0.6 * (1 - p * 0.4)} />;
    })}
    {[0.35, 0.65, 1].map((k, i) => (
      <circle key={i} cx={x} cy={y} r={p * 900 * k} fill="none" stroke={C.gold} strokeWidth={4} opacity={(1 - p) * 0.8} />
    ))}
  </g>
);

export const S6Reveal: React.FC = () => {
  const B = rel(BEATS.reveal, S.from);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: from darkness into gold — the inventor */}
      <Shot from={0} to={B.phone} fadeIn={0} fadeOut={10}>
        {(t) => {
          const glow = tween(t, [B.rise, B.name], [0, 1]);
          const show = tween(t, [B.name - 4, B.name + 6], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <AbsoluteFill style={{background: `radial-gradient(circle at 50% 32%, rgba(232,185,96,${0.45 * glow}), rgba(0,0,0,0) 45%)`}} />
              <AbsoluteFill style={{opacity: show}}>
                <Portrait25D t={Math.max(0, t - B.name + 4)} dur={B.phone - B.name + 20} src={photo('bell-1876.jpg')} srcW={1240} srcH={1550} face={[600, 470]} />
              </AbsoluteFill>
              <LightBeam x={540} y={-200} angle={0} length={1500} spread={30} color={C.goldHot} opacity={0.3 * glow} />
              <Dust count={60} seed="s6d" color={C.goldHot} opacity={0.6 * glow} speed={0.4} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* B: the invention — an 1876 Bell liquid transmitter (archival illustration) */}
      <Shot from={B.phone} to={B.year}>
        {(t, dur) => (
          <ArchivalPlate
            src={photo('liquid-transmitter-1876.png')}
            w={540}
            h={826}
            y={720}
            t={t}
            dur={dur}
            focus={[0.5, 0.72]}
            zoomFrom={1.0}
            zoomTo={1.18}
            caption="Bell liquid transmitter, 1876 · archival illustration, public domain"
          />
        )}
      </Shot>

      {/* C: 1876 — Bell's own drawing; the revolution radiates out */}
      <Shot from={B.year} to={S.dur + 8}>
        {(t, dur) => {
          const rev = B.revolution - B.year;
          const net = tween(t, [rev - 4, rev + 40], [0, 1], easeOut);
          return (
            <AbsoluteFill>
              <ArchivalPlate
                src={photo('bell-drawing-1876-03-08.jpg')}
                w={720}
                h={726}
                y={960}
                t={t}
                dur={dur}
                focus={[0.45, 0.4]}
                zoomFrom={1.0}
                zoomTo={1.12}
                caption="Bell's notebook drawing, 8 March 1876 · public domain"
              />
              <Svg>
                <Network x={540} y={960} p={net} />
              </Svg>
            </AbsoluteFill>
          );
        }}
      </Shot>

      <Flash at={B.name} dur={18} color="#ffe3a3" peak={0.9} />
      <Flash at={B.y1876} dur={14} color="#ffe3a3" peak={0.5} />
      <Headline lines={['ALEXANDER', 'GRAHAM BELL']} from={B.name} to={B.phone - 4} y={1060} size={104} font={FONT.reveal} weight={800} accent={[1]} tracking={0.06} stagger={18} />
      <Headline lines={['THE TELEPHONE']} from={B.telephone - 2} to={B.year - 4} y={1200} size={118} accent={[0]} />
      <Headline lines={['1876']} from={B.y1876 - 1} to={S.dur - 2} y={120} size={230} font={FONT.reveal} weight={800} accent={[0]} tracking={0.08} />
      <Kicker text="First U.S. telephone patent · No. 174,465" from={B.y1876 + 14} to={S.dur - 2} y={410} />
    </AbsoluteFill>
  );
};
