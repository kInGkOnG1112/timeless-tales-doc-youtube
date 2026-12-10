import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Camera, Dust, Grade, Grain, Layer, LightBeam, Vignette} from '../../src/engine/fx';
import {BENCH_Y, LabBench, LabShelves, LabWall, PendantLamp} from './art/Lab';
import {HOLD_DISH, Scientist} from '../../src/library/Scientist';
import {PetriDish} from './art/PetriDish';
import {C, FONT} from '../../src/engine/theme';

/** Cover image: the silhouetted scientist raising the glowing dish to the lamp. Name is not revealed. */
export const Thumbnail: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <Camera zoom={1.55} x={520} y={1010}>
      <Layer depth={0} blur={6}>
        <LabWall lamp={0.8} win={0.5} />
        <LabShelves lamp={0.7} />
      </Layer>
      <Layer depth={0} blur={3}>
        <LabBench lamp={0.9} microscope stack />
        <PendantLamp x={640} y={560} />
      </Layer>
      <LightBeam x={640} y={630} angle={0} spread={46} length={700} opacity={0.35} blur={30} />
      <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
        <Scientist
          x={330}
          y={1712}
          s={0.98}
          pose={HOLD_DISH}
          id="thsci"
          rimWidth={8}
          prop={
            <g transform="translate(40 -6)">
              <PetriDish r={62} tilt={0.55} growth={1} halo={0.6} glow={1} id="thdish" seed="hookdish" />
            </g>
          }
        />
      </svg>
      <AbsoluteFill style={{background: 'radial-gradient(circle 280px at 640px 640px, rgba(255,214,150,0.4), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
      <Dust count={70} seed="th" />
    </Camera>
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 34%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.9) 100%)'}} />
    <div style={{position: 'absolute', top: 150, left: 70, right: 70, textAlign: 'center'}}>
      <div style={{fontFamily: FONT.caption, fontWeight: 700, fontSize: 32, letterSpacing: '0.45em', color: 'rgba(255,225,190,0.85)'}}>1928</div>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 150, lineHeight: 1, color: '#f6efe4', textShadow: '0 6px 30px rgba(0,0,0,0.9)', marginTop: 24}}>
        THE ACCIDENT
      </div>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 112, lineHeight: 1.05, color: C.amberHot, textShadow: '0 0 40px rgba(255,170,80,0.6), 0 6px 30px rgba(0,0,0,0.9)'}}>
        THAT SAVED
        <br />
        MILLIONS
      </div>
    </div>
    <div style={{position: 'absolute', bottom: 300, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.reveal, fontWeight: 600, fontSize: 46, color: '#f4ead8', letterSpacing: '0.12em'}}>
      WHO NOTICED IT?
    </div>
    <Grade />
    <Vignette strength={0.6} />
    <Grain opacity={0.1} />
  </AbsoluteFill>
);
