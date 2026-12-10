import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, clamp, Dust, Flash, tween, easeIn} from '../../../src/engine/fx';
import {Headline} from '../../../src/engine/Headline';
import {PetriDish} from '../art/PetriDish';
import {BacteriaField} from '../art/BacteriaField';
import {FONT} from '../../../src/engine/theme';
import {Shot} from './shared';

/** Macro focus-pull into the dish, then a zoom-through into a scientific visualization of the clear zone. */
export const S3Discovery: React.FC = () => {
  const fr = useCurrentFrame();
  const S = SCENES.discovery;
  const B = {
    mold: BEATS.discovery.mold - S.from,
    zoom: BEATS.discovery.zoomThrough - S.from,
    bact: BEATS.discovery.bacteriaWord - S.from,
    gone: BEATS.discovery.disappearing - S.from,
  };
  const ZT = 16; // zoom-through length

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* Macro top-down dish */}
      <Shot from={0} to={B.zoom + ZT} fadeIn={0} fadeOut={4} blur={false}>
        {(t) => {
          const focus = interpolate(t, [0, 26], [16, 0], {...clamp});
          const zt = interpolate(t, [B.zoom, B.zoom + ZT], [0, 1], {...clamp, easing: easeIn});
          const growth = tween(t, [0, B.mold, B.zoom], [0.5, 0.75, 1]);
          const halo = tween(t, [B.mold, B.zoom + ZT], [0.15, 0.6]);
          const ring = interpolate(t, [B.mold - 2, B.mold + 12], [0, 1], clamp);
          // mold sits at (-0.3r, -0.26r) of the dish
          const r = 430;
          const cx = 540;
          const cy = 930;
          const mx = cx - r * 0.3;
          const my = cy - r * 0.26;
          return (
            <Camera zoom={tween(t, [0, B.zoom], [0.92, 1.12]) * (1 + zt * 7)} x={540 + (mx - 540) * Math.min(1, zt * 2 + 0.15 * (t / B.zoom))} y={930 + (my - 930) * Math.min(1, zt * 2 + 0.15 * (t / B.zoom))}>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse 620px 620px at 540px 930px, #3b2512 0%, #120a05 70%, #050302 100%)'}} />
              <AbsoluteFill style={{filter: `blur(${focus + zt * 6}px)`}}>
                <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
                  <g transform={`translate(${cx} ${cy})`}>
                    <PetriDish r={r} tilt={1} growth={growth} halo={halo} lysis={halo * 0.6} glow={0.6} frame={t} id="s3dish" seed="s3dish" colonies={170} />
                  </g>
                  {ring > 0 && (
                    <g opacity={ring * (1 - zt)} transform={`rotate(${t * 0.5} ${mx} ${my})`}>
                      <circle cx={mx} cy={my} r={r * 0.24 + (1 - ring) * 60} fill="none" stroke="#ffc65c" strokeWidth={4} strokeDasharray="14 10" />
                      <circle cx={mx} cy={my} r={r * 0.24 + 22 + (1 - ring) * 80} fill="none" stroke="#ffc65c" strokeOpacity={0.4} strokeWidth={2} />
                    </g>
                  )}
                  {ring > 0 && (
                    <g opacity={ring * (1 - zt)} fontFamily={FONT.caption} fontWeight={700}>
                      <line x1={mx + 90} y1={my - 90} x2={mx + 250} y2={my - 250} stroke="#ffc65c" strokeWidth={2.5} />
                      <text x={mx + 258} y={my - 258} fill="#ffe2a8" fontSize={30} letterSpacing="0.22em">UNKNOWN MOLD</text>
                    </g>
                  )}
                </svg>
              </AbsoluteFill>
              <AbsoluteFill style={{background: 'radial-gradient(ellipse 560px 420px at 470px 760px, rgba(255,214,150,0.25), rgba(0,0,0,0) 70%)', mixBlendMode: 'screen'}} />
            </Camera>
          );
        }}
      </Shot>

      {/* Microscopic visualization */}
      <Shot from={B.zoom + ZT - 6} to={S.dur} fadeIn={10} fadeOut={0} blur>
        {(t, dur) => {
          const goneT = B.gone - (B.zoom + ZT - 6);
          const zone = interpolate(t, [0, Math.max(1, goneT), Math.max(2, goneT + 30), Math.max(3, goneT + 31, dur + 10)], [60, 330, 760, 1250], clamp);
          return (
            <Camera zoom={tween(t, [0, dur], [1.2, 1.0])} x={tween(t, [0, dur], [360, 540])} y={tween(t, [0, dur], [1180, 980])}>
              <BacteriaField frame={t} growth={tween(t, [0, 60], [0.35, 1])} zone={zone} id="s3bf" hud={interpolate(t, [18, 34], [0, 1], clamp)} />
              <Dust count={40} seed="s3m" color="#bfffe6" opacity={0.5} speed={0.6} />
            </Camera>
          );
        }}
      </Shot>
      <Flash at={B.zoom + ZT - 4} peak={0.5} dur={10} color="#e8fff4" />
      <Headline lines={['SOMETHING WAS', 'STOPPING', 'THE BACTERIA.']} from={B.bact - 8} to={S.dur} y={190} size={118} accent={[1]} stagger={5} />
    </AbsoluteFill>
  );
};
