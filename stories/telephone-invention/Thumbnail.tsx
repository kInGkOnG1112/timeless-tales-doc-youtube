import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Dust, Grade, Grain, Vignette} from '../../src/engine/fx';
import {GlowWire, SoundRings} from '../../src/engine/signal';
import {Figure, SPEAK} from '../../src/library/Figure';
import {Device} from '../../src/library/Workshop';
import {RoomPanel, Svg} from '../../src/engine/Shot';
import {C, FONT} from '../../src/engine/theme';

/**
 * Thumbnail: a glowing wire joins two dark rooms — an anonymous silhouette on one side, a mysterious
 * device on the other. No inventor, no recognisable telephone. Centre-weighted for 1:1 / 4:5 crops.
 */
export const Thumbnail: React.FC = () => {
  const wire: [number, number][] = Array.from({length: 41}, (_, i) => {
    const u = i / 40;
    return [330 + u * 420, 1020 + Math.sin(u * Math.PI) * 120 + Math.sin(u * 30) * 18 * Math.sin(u * Math.PI)];
  });
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 55%, #1a1410, #000 70%)'}}>
      <Svg>
        <RoomPanel x={290} y={1020} w={460} h={640} id="tA" tone="warm" light={1}>
          <Figure who="inventor" x={-40} y={300} s={0.58} pose={SPEAK} id="tfA" rim={C.tungsten} rimWidth={9} />
          <SoundRings x={110} y={-70} t={40} count={4} period={9} max={130} />
        </RoomPanel>
        <RoomPanel x={790} y={1020} w={460} h={640} id="tB" tone="cool" light={1}>
          <Device x={10} y={230} s={0.62} vib={0.8} frame={3} glow={0.9} id="tdev" />
        </RoomPanel>
        <GlowWire pts={wire} glow={1} pulse={0.5} id="tw" width={6} pulseSize={1.6} />
      </Svg>
      <Dust count={60} seed="thumb" color={C.goldHot} opacity={0.6} speed={0} />
      <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center'}}>
        <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 138, lineHeight: 0.95, color: '#f6efe4', letterSpacing: '0.02em', textShadow: '0 8px 40px rgba(0,0,0,0.9)'}}>THE IMPOSSIBLE</div>
        <div
          style={{
            fontFamily: FONT.headline,
            fontWeight: 700,
            fontSize: 260,
            lineHeight: 1,
            color: C.amberHot,
            letterSpacing: '0.06em',
            textShadow: '0 0 40px rgba(255,170,80,0.7), 0 0 120px rgba(255,140,40,0.4), 0 8px 30px rgba(0,0,0,0.9)',
          }}
        >
          VOICE
        </div>
      </div>
      <div style={{position: 'absolute', bottom: 260, width: '100%', textAlign: 'center', fontFamily: FONT.reveal, fontWeight: 600, fontSize: 52, letterSpacing: '0.18em', color: 'rgba(255,230,190,0.85)'}}>
        WHO MADE IT POSSIBLE?
      </div>
      <Grade />
      <Vignette strength={0.6} />
      <Grain opacity={0.1} />
    </AbsoluteFill>
  );
};
