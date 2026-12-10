import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, clamp, Dust, Flash, LightBeam, tween} from '../../../src/engine/fx';
import {Headline, Kicker} from '../../../src/engine/Headline';
import {FlemingPortrait} from '../art/FlemingPortrait';
import {PetriDish} from '../art/PetriDish';
import {Molecule} from '../art/Molecule';
import {C, FONT} from '../../../src/engine/theme';
import {Shot} from './shared';

/** Black → light flash reveals Alexander Fleming → second impact: PENICILLIN, the dish and its molecule. */
export const S6Revelation: React.FC = () => {
  const fr = useCurrentFrame();
  const S = SCENES.revelation;
  const B = {
    flash: BEATS.revelation.flash - S.from,
    q: BEATS.revelation.discoveryQ - S.from,
    pen: BEATS.revelation.penicillin - S.from,
    brk: BEATS.revelation.breakthrough - S.from,
  };
  const streak = interpolate(fr, [B.flash - 20, B.flash], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* anamorphic streak building in the dark before the flash */}
      {fr < B.flash + 2 && (
        <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(0,0,0,0) ${50 - streak * 3}%, rgba(255,220,170,${streak}) 50%, rgba(0,0,0,0) ${50 + streak * 3}%)`, opacity: streak, transform: `scaleX(${0.1 + streak * 0.9})`}} />
      )}

      {/* the portrait */}
      <Shot from={B.flash} to={B.pen - 4} fadeIn={0} fadeOut={10}>
        {(t, dur) => {
          const out = interpolate(fr, [B.q, B.pen - 4], [1, 0.35], clamp);
          return (
            <AbsoluteFill style={{opacity: out, transform: `scale(${1 + interpolate(fr, [B.q, B.pen], [0, 0.08], clamp)})`}}>
              <FlemingPortrait t={t} dur={dur + 30} />
              <Dust count={50} seed="s6p" opacity={0.7} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Kicker text="The scientist" from={B.flash + 6} to={B.pen - 10} y={1000} />
      <Headline lines={['ALEXANDER', 'FLEMING']} from={B.flash + 3} to={B.pen - 10} y={1050} size={128} font={FONT.reveal} weight={800} accent={[1]} stagger={6} tracking={0.06} />

      {/* the discovery */}
      <Shot from={B.pen - 2} to={S.dur} fadeIn={4} fadeOut={0}>
        {(t, dur) => {
          const toMol = interpolate(fr, [B.brk - 4, B.brk + 24], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
          return (
            <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 48%, #2b1606 0%, #0a0502 60%, #000 100%)'}}>
              {Array.from({length: 10}).map((_, i) => (
                <LightBeam key={i} x={540} y={900} angle={180 + (i - 4.5) * 20 + t * 0.15} spread={5 + (i % 3) * 3} length={1500} opacity={0.18} blur={16} color={C.amberHot} />
              ))}
              <Camera zoom={tween(t, [0, dur], [1.1, 1.0]) * (1 - toMol * 0.35)} y={tween(t, [0, dur], [880, 940])}>
                <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible', filter: `blur(${toMol * 6}px)`, opacity: 1 - toMol * 0.55}}>
                  <g transform="translate(540 930)">
                    <PetriDish r={300} tilt={0.92} growth={1} halo={0.75} lysis={0.6} glow={1} frame={t} id="s6dish" seed="s3dish" colonies={150} />
                  </g>
                </svg>
              </Camera>
              <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible', opacity: toMol}}>
                <Molecule x={590} y={870} s={1.15} draw={interpolate(fr, [B.brk, B.brk + 50], [0, 1], clamp)} highlightRing={interpolate(fr, [B.brk + 50, B.brk + 64], [0, 1], clamp)} />
              </svg>
              <AbsoluteFill style={{background: 'radial-gradient(circle 420px at 540px 920px, rgba(255,214,150,0.35), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
              <Dust count={90} seed="s6d" opacity={0.9} />
              {/* credit to the team that turned it into medicine */}
              <div
                style={{
                  position: 'absolute',
                  left: 110,
                  right: 110,
                  top: 1215,
                  textAlign: 'center',
                  fontFamily: FONT.serif,
                  fontWeight: 600,
                  fontSize: 38,
                  lineHeight: 1.3,
                  color: 'rgba(255,233,200,0.92)',
                  textShadow: '0 2px 12px rgba(0,0,0,0.9)',
                  opacity: interpolate(fr, [B.brk + 30, B.brk + 50], [0, 1], clamp),
                  transform: `translateY(${interpolate(fr, [B.brk + 30, B.brk + 50], [16, 0], clamp)}px)`,
                }}
              >
                Discovered 1928 · Developed into a life-saving medicine in the 1940s by Howard Florey, Ernst Chain and their Oxford team
              </div>
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Flash at={B.flash} peak={1} dur={20} color="#fff6e6" />
      <Flash at={B.pen} peak={0.85} dur={16} color="#ffe1b0" />
      <Kicker text="The discovery" from={B.pen + 8} to={S.dur} y={190} />
      <Headline lines={['PENICILLIN']} from={B.pen + 1} to={S.dur} y={270} size={124} font={FONT.reveal} weight={800} accent={[0]} tracking={0.04} />
    </AbsoluteFill>
  );
};
