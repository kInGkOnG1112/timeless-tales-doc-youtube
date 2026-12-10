import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, Grain, Vignette} from '../../src/engine/fx';
import {Svg} from '../../src/engine/Shot';
import {FONT} from '../../src/engine/theme';
import {HeadNet} from '../../src/library/Digital';
import {P_STAND, Person, mixPersonPose, P_LOOK} from '../../src/library/Person';
import {P} from './art/look';

/**
 * Thumbnail: an anonymous silhouette faces a glowing neural network shaped like a human head, in blue and
 * violet light. No name, no logo, no product: the answer stays hidden. Centre-weighted for 1:1 / 4:5 crops.
 */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 62% 52%, rgba(70,120,255,0.55), rgba(139,108,255,0.25) 32%, ${P.navy} 55%, ${P.bg} 80%)`}}>
    <Svg>
      <HeadNet cx={650} cy={980} s={1.75} t={40} seed="thumb-head" count={190} build={1} />
      <Person x={250} y={1560} s={1.05} pose={mixPersonPose(P_STAND, P_LOOK, 0.3)} outfit="modern" id="thumb-p" rim={P.blueHot} rimWidth={9} />
    </Svg>
    <Dust count={70} seed="thumb" color={P.blueHot} opacity={0.6} speed={0} />
    <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center'}}>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 112, lineHeight: 1, color: P.white, letterSpacing: '0.03em', textShadow: '0 8px 40px rgba(0,0,0,0.9)'}}>WHEN MACHINES</div>
      <div
        style={{
          fontFamily: FONT.headline,
          fontWeight: 700,
          fontSize: 172,
          lineHeight: 1.02,
          color: P.blueHot,
          letterSpacing: '0.03em',
          textShadow: '0 0 40px rgba(92,200,255,0.75), 0 0 120px rgba(139,108,255,0.5), 0 8px 30px rgba(0,0,0,0.9)',
        }}
      >
        LEARNED
      </div>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 112, lineHeight: 1, color: P.white, letterSpacing: '0.03em', textShadow: '0 8px 40px rgba(0,0,0,0.9)'}}>TO THINK</div>
    </div>
    <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'soft-light', background: 'linear-gradient(180deg, rgba(40,60,160,0.35), rgba(120,90,255,0.14) 55%, rgba(10,30,90,0.4))'}} />
    <Vignette strength={0.6} />
    <Grain opacity={0.08} />
  </AbsoluteFill>
);
