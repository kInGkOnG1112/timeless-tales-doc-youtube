import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, Grade, Grain, Vignette} from '../../src/engine/fx';
import {FONT} from '../../src/engine/theme';
import {Coin, CryptoGlyphs, OldMonitor} from '../../src/library/Finance';
import {Desk, P_LOOK, Person, Seat} from '../../src/library/Person';
import {LOOK, P} from './art/look';
import {ScreenLines} from './art/rooms';

/** 1080x1920 thumbnail: a faceless silhouette before a screen, a huge gold coin (no symbol, no name of the creator). */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 55% at 60% 55%, #3a2408, ${P.bg} 72%)`}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <CryptoGlyphs t={0} seed="thumb-gl" count={30} opacity={0.4} />
      <Coin x={640} y={980} r={380} id="thumb-coin" glow={1.4} />
      <Desk x0={300} x1={1240} y={1480} color="#070504" rim="#5a3f14" />
      <OldMonitor x={760} y={1262} s={0.8} id="thumb-mon" tower={false}>
        <ScreenLines t={30} seed="thumb-s" />
      </OldMonitor>
      <Seat x={200} y={1570} s={0.95} color="#050403" rim="#3a2a12" />
      <Person x={200} y={1570} s={0.95} pose={P_LOOK} outfit="modern" id="thumb-p" rim={P.amber} rimWidth={9} />
    </svg>
    <Dust count={70} seed="thumb" color={P.goldHot} opacity={0.6} speed={0} />
    <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 150, lineHeight: 1.0, color: '#fff', letterSpacing: '0.02em', textShadow: '0 8px 40px rgba(0,0,0,0.9)'}}>
      WHO CREATED
      <br />
      <span style={{color: P.goldHot, textShadow: '0 0 40px rgba(255,170,60,0.75), 0 8px 40px rgba(0,0,0,0.9)'}}>BITCOIN?</span>
    </div>
    <Grade gradient={LOOK.grade} />
    <Vignette strength={0.8} />
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
