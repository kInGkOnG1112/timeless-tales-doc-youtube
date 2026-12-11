import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Grain, Vignette} from '../../src/engine/fx';
import {FONT} from '../../src/engine/theme';
import {Stage3D, LightShaft} from '../../src/library/three/core';
import {CAST3D, Person3D, overPose, CLUTCH, STAND} from '../../src/library/three/Person3D';
import {MonaLisa, MonaPanel} from '../../src/library/three/Painting3D';
import {MONA_SPOT, SalonCarre} from '../../src/library/three/env/Louvre';
import {Lantern} from '../../src/library/three/props';
import {P} from './art/look';

/**
 * 1920x1080 YouTube thumbnail: the empty gilt frame on the red damask wall, the man in the white smock clutching the
 * panel, rim-lit; the title huge on the left. Bottom-right corner kept clear for YouTube's duration badge.
 */
export const Thumbnail: React.FC = () => {
  const per: [number, number, number] = [0.3, 0, -6.2];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{filter: 'saturate(1.12) contrast(1.12)'}}>
        <Stage3D cam={{pos: [-1.05, 1.42, -3.7], look: [-0.35, 1.32, -7.2], fov: 34}} bg="#0a0605" exposure={1.5}>
          <SalonCarre mode="night" hooks rails={false} />
          <MonaLisa position={MONA_SPOT} panel={false} glass={false} />
          {/* warm key from camera-left, cold rim from behind-right */}
          <pointLight position={[-0.9, 1.9, -4.6]} intensity={5} distance={5} color="#ffc27a" />
          <pointLight position={[1.6, 2.2, -7.0]} intensity={9} distance={4} color="#8fb4ff" />
          <spotLight position={[0.2, 3.4, -5.6]} intensity={30} distance={6} angle={0.5} penumbra={0.7} color="#ffd9a0" />
          <LightShaft from={[0.2, 3.6, -5.8]} to={[0.5, 0, -6.4]} r0={0.25} r1={1.1} color="#ffd9a0" opacity={0.09} />
          <Person3D
            look={CAST3D.peruggia}
            pose={overPose(overPose(STAND, CLUTCH), {head: [0.04, -0.55, 0.05], chest: [0.05, -0.15, 0], lSh: [-0.5, 0.12, 0.02], lEl: [-1.35, 0, 0], rSh: [-0.5, -0.12, -0.02], rEl: [-1.35, 0, 0]})}
            position={per}
            rotY={-0.35}
            expr={{brow: -0.55, gazeX: -1, mouth: 0.05}}
            attach={{chest: <MonaPanel position={[0.04, -0.16, 0.3]} rotation={[0.06, 0.3, 0]} scale={0.85} />}}
          />
          {/* police lanterns in the doorway, far behind */}
          <Lantern position={[3.2, 1.0, -5.0]} on={1} />
          <Lantern position={[3.6, 1.05, -4.2]} on={0.8} />
        </Stage3D>
      </AbsoluteFill>
      {/* darken the left for the title */}
      <AbsoluteFill style={{background: 'linear-gradient(90deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.65) 34%, rgba(0,0,0,0) 58%)'}} />
      <div style={{position: 'absolute', left: 90, top: 120, width: 1000}}>
        <div style={{display: 'inline-block', padding: '8px 22px', background: P.red, fontFamily: FONT.headline, fontWeight: 700, fontSize: 62, color: '#fff', letterSpacing: '0.08em', transform: 'rotate(-3deg)', boxShadow: '0 10px 30px rgba(0,0,0,0.6)'}}>1911</div>
        <div style={{marginTop: 26, fontFamily: FONT.headline, fontWeight: 700, fontSize: 168, lineHeight: 0.92, color: '#fff', letterSpacing: '0.01em', textShadow: '0 10px 40px rgba(0,0,0,0.9)'}}>
          HE STOLE
          <br />
          THE <span style={{color: P.goldHot}}>MONA</span>
          <br />
          <span style={{color: P.goldHot}}>LISA!</span>
        </div>
      </div>
      {/* arrow from the title to the empty frame */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <path d="M 760 250 Q 900 150 1030 230" fill="none" stroke={P.goldHot} strokeWidth={10} strokeLinecap="round" />
        <path d="M 1000 200 L 1036 234 L 990 246" fill="none" stroke={P.goldHot} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <Vignette strength={0.7} />
      <Grain opacity={0.07} />
    </AbsoluteFill>
  );
};
