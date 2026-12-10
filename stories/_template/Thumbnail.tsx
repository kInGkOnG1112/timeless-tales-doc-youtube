import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, Grade, Grain, Vignette} from '../../src/engine/fx';
import {C, FONT} from '../../src/engine/theme';

/**
 * 1920x1080 YouTube thumbnail (render also writes a 1280x720 JPG). Big title on the left half, key art on the
 * right; keep the bottom-right corner clear (YouTube draws the duration there). Never reveal the twist.
 */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse 70% 80% at 68% 50%, #2a2016, ${C.black} 75%)`}}>
    <Dust count={90} seed="thumb" color={C.amberHot} opacity={0.6} speed={0} />
    <div style={{position: 'absolute', top: 260, left: 120, width: 1000, fontFamily: FONT.headline, fontWeight: 700, fontSize: 170, lineHeight: 0.98, color: '#fff', textShadow: '0 8px 40px rgba(0,0,0,0.8)'}}>
      TODO
      <br />
      <span style={{color: C.amber}}>TITLE</span>
    </div>
    <Grade />
    <Vignette strength={0.8} />
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
