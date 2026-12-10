import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, Grade, Grain, LightBeam, Vignette} from '../../src/engine/fx';
import {FONT} from '../../src/engine/theme';
import {Flask} from '../../src/library/Glassware';
import {Vapor} from '../../src/library/Vapor';
import {LOOK, P} from './art/look';
import {TheaterWide} from './scenes/shared';

/**
 * 1080x1920 thumbnail: a dark 1840s operating theatre, a patient on the table, and a spot-lit, unlabelled
 * glass vessel giving off a faint vapour. No name of the substance, no person, no date.
 */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: P.bg}}>
    <AbsoluteFill style={{transformOrigin: '0 0', transform: 'translate(540px, 960px) scale(1.25) translate(-540px, -1080px)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <TheaterWide id="th" t={40} day={0.35} tone="blue" lean={0.8} back={0.5} />
      </svg>
    </AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 50% 30% at 50% 70%, rgba(0,0,0,0), rgba(0,0,0,0.65) 100%)'}} />
    <LightBeam x={540} y={-100} angle={0} length={1600} spread={20} color={P.goldHot} opacity={0.5} />
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <ellipse cx={540} cy={1420} rx={260} ry={60} fill={P.goldHot} opacity={0.35} style={{filter: 'blur(30px)'}} />
      <rect x={380} y={1420} width={320} height={26} rx={6} fill="#3a2414" />
      <rect x={400} y={1446} width={18} height={300} fill="#24160c" />
      <rect x={662} y={1446} width={18} height={300} fill="#24160c" />
      <path d="M 380 1420 L 700 1420" stroke="#ffe3a3" strokeWidth={3} opacity={0.7} />
      <Flask x={540} y={1420} s={2.0} liquid="rgba(230,240,245,0.55)" level={0.3} id="th-flask" lit={1} />
      <Vapor x={540} y={1110} t={60} amount={1} rise={480} spread={90} size={46} count={26} color="#f2f6f8" opacity={0.85} seed="th-v" blur={12} />
      <circle cx={540} cy={1250} r={240} fill={P.goldHot} opacity={0.14} style={{filter: 'blur(60px)'}} />
    </svg>
    <Dust count={70} seed="thumb" color={P.goldHot} opacity={0.55} speed={0} />
    <div style={{position: 'absolute', top: 170, left: 60, right: 60, textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 128, lineHeight: 1.02, color: '#fff', letterSpacing: '0.02em', textShadow: '0 8px 40px rgba(0,0,0,0.9)'}}>
      BEFORE THIS,
      <br />
      SURGERY WAS
      <br />
      <span style={{color: P.goldHot, textShadow: '0 0 40px rgba(255,190,90,0.75), 0 8px 40px rgba(0,0,0,0.9)'}}>TERRIFYING</span>
    </div>
    <Grade gradient={LOOK.grade} />
    <Vignette strength={0.8} />
    <Grain opacity={0.08} />
  </AbsoluteFill>
);
