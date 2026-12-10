import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, Grade, Grain, LightBeam, Vignette} from '../../src/engine/fx';
import {FONT} from '../../src/engine/theme';
import {LOOK, P} from './art/look';
import {LabWide, STUDY} from './scenes/shared';

/**
 * 1080x1920 thumbnail: an antique laboratory by candlelight, something under a linen cloth with gold light
 * escaping from beneath it, a scientist's silhouette. No battery, no pile, no discs, no name, no equipment.
 */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: P.bg}}>
    <AbsoluteFill style={{transformOrigin: '0 0', transform: 'translate(540px, 1120px) scale(1.35) translate(-560px, -1180px)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <LabWide id="th" t={30} light={0.8} moon={0.7} glow={1} lift={0.35} figure={1} figureX={790} pose={STUDY} />
      </svg>
    </AbsoluteFill>
    <LightBeam x={500} y={-100} angle={2} length={1700} spread={18} color={P.goldHot} opacity={0.35} />
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 40% 18% at 47% 72%, rgba(255,214,140,0.28), rgba(0,0,0,0) 100%)', mixBlendMode: 'screen'}} />
    <Dust count={70} seed="thumb" color={P.goldHot} opacity={0.55} speed={0} />
    <div style={{position: 'absolute', top: 170, left: 50, right: 50, textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 132, lineHeight: 1.02, color: '#fff', letterSpacing: '0.02em', textShadow: '0 8px 40px rgba(0,0,0,0.9)'}}>
      ONE EXPERIMENT
      <br />
      CHANGED
      <br />
      <span style={{color: P.goldHot, textShadow: '0 0 40px rgba(255,190,90,0.75), 0 8px 40px rgba(0,0,0,0.9)'}}>EVERYTHING</span>
    </div>
    <Grade gradient={LOOK.grade} />
    <Vignette strength={0.8} />
    <Grain opacity={0.08} />
  </AbsoluteFill>
);
