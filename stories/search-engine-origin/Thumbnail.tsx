import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, Grade, Grain, Vignette} from '../../src/engine/fx';
import {FONT} from '../../src/engine/theme';
import {LinkGraph, SearchBox, VintageMonitor} from '../../src/library/Web';
import {LOOK, P} from './art/look';

/**
 * 1080x1920 thumbnail: a vintage 1990s monitor with a mysterious, unbranded search box and a glowing caret,
 * a web of links bursting out behind it. No company name, logo, colours arrangement or founders.
 */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 80% 55% at 50% 60%, #1d2a44, ${P.bg} 72%)`}}>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <LinkGraph x={-200} y={700} w={1480} h={1100} seed="thumb-net" n={80} t={40} build={1} rank={1} pulse={1} color={P.blue} hot={P.amber} top={6} />
      <ellipse cx={540} cy={1180} rx={520} ry={400} fill={P.blueHot} opacity={0.18} style={{filter: 'blur(60px)'}} />
      <VintageMonitor x={540} y={1160} s={1.15} id="thumb-mon" keyboard>
        <rect x={0} y={0} width={480} height={360} fill="#0b1220" />
        <rect x={0} y={0} width={480} height={360} fill={P.blueHot} opacity={0.06} />
        <SearchBox x={50} y={180} w={380} h={70} t={0} query="" caret={false} />
        <rect x={110} y={160} width={4} height={40} fill={P.blueHot} style={{filter: `drop-shadow(0 0 10px ${P.blueHot})`}} />
        <text x={240} y={260} textAnchor="middle" fontFamily={FONT.caption} fontWeight={800} fontSize={20} letterSpacing="0.3em" fill={P.dim}>
          ?
        </text>
      </VintageMonitor>
    </svg>
    <Dust count={80} seed="thumb" color={P.amberHot} opacity={0.55} speed={0} />
    <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 132, lineHeight: 1.02, color: '#fff', letterSpacing: '0.02em', textShadow: '0 8px 40px rgba(0,0,0,0.9)'}}>
      THE SEARCH ENGINE
      <br />
      THAT CHANGED
      <br />
      <span style={{color: P.amberHot, textShadow: '0 0 40px rgba(255,170,60,0.75), 0 8px 40px rgba(0,0,0,0.9)'}}>EVERYTHING</span>
    </div>
    <Grade gradient={LOOK.grade} />
    <Vignette strength={0.8} />
    <Grain opacity={0.08} />
  </AbsoluteFill>
);
