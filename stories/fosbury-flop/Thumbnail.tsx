import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Grain, Vignette} from '../../src/engine/fx';
import {FONT} from '../../src/engine/theme';
import {CAST} from '../../src/library/Athlete';
import {JumpShot, plan} from './art/action';
import {P} from './art/look';

const FLOP = plan('flop', 224);

/**
 * 1920x1080 YouTube thumbnail (render also writes a 1280x720 JPG): low-angle Fosbury frozen at maximum arch over
 * the bar, a packed floodlit 1968 stadium, one big question. The bottom-right corner stays clear (YouTube's duration).
 */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <AbsoluteFill style={{filter: 'saturate(1.15) contrast(1.12)'}}>
      <JumpShot
        kind="flop"
        bar={224}
        tau={0.5 * FLOP.T}
        frame={40}
        set="mexicoNight"
        look={CAST.fosbury}
        camFor={(com) => ({x: com[0] - 10, y: com[1] + 10, k: 3.5, sx: 1380, sy: 560, roll: -5})}
        mood={{erupt: 0.6, flashes: 1, flags: 1}}
        expr="focused"
        rim="#ffe3a8"
        light={1.15}
        dof={1.6}
      />
    </AbsoluteFill>
    {/* warm glow behind the athlete, dark wedge behind the text */}
    <AbsoluteFill style={{background: 'radial-gradient(ellipse 40% 50% at 66% 40%, rgba(255,200,110,0.22), rgba(0,0,0,0) 70%)'}} />
    <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.6) 34%, rgba(0,0,0,0) 56%)'}} />
    <div style={{position: 'absolute', left: 90, top: 170, width: 980}}>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 196, lineHeight: 0.95, color: '#fff', letterSpacing: '0.01em', textShadow: '0 10px 50px rgba(0,0,0,0.9)'}}>
        HE JUMPED
        <br />
        <span style={{color: P.goldHot, textShadow: '0 0 60px rgba(255,190,80,0.55), 0 10px 50px rgba(0,0,0,0.9)'}}>BACKWARDS?!</span>
      </div>
      <div style={{marginTop: 30, display: 'inline-block', padding: '12px 26px', background: P.red, fontFamily: FONT.caption, fontWeight: 900, fontSize: 44, letterSpacing: '0.1em', color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}}>
        OLYMPIC GOLD · 1968
      </div>
    </div>
    <Vignette strength={0.7} />
    <Grain opacity={0.08} />
  </AbsoluteFill>
);
