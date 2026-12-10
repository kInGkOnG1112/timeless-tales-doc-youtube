import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {ASSET} from '../timing';
import {clamp, flicker} from '../../../src/engine/fx';

/**
 * Animated 2.5D treatment of the authentic 1943 photograph (public domain, IWM TR 1468).
 * The subject is cut out with a hand-traced mask so it can move on its own plane in front of
 * the background; light sweep, lamp flicker, slow dolly and a colour bloom bring it to life.
 */
const SRC_W = 1617; // coordinate space the mask was traced in (image aspect 1920x2727)
const SRC_H = 2296;
const MASK: [number, number][] = [
  [0, 820], [150, 700], [235, 650], [262, 560], [252, 470], [290, 360], [380, 292], [480, 272], [600, 300], [680, 370],
  [705, 470], [700, 590], [688, 700], [640, 790], [580, 850], [565, 930], [600, 1040], [660, 1180], [820, 1225],
  [980, 1228], [1085, 1262], [1125, 1320], [1100, 1400], [1000, 1430], [930, 1455], [800, 1530], [720, 1600],
  [740, 1690], [820, 1730], [1000, 1830], [1180, 2010], [1290, 2296], [0, 2296],
];
const clip = `polygon(${MASK.map(([x, y]) => `${((x / SRC_W) * 100).toFixed(2)}% ${((y / SRC_H) * 100).toFixed(2)}%`).join(', ')})`;

const IMG_H = 2240;
const IMG_W = IMG_H * (1920 / 2727);
const LEFT = -10;
const TOP = -40;
const FACE: [number, number] = [LEFT + IMG_W * (510 / SRC_W), TOP + IMG_H * (590 / SRC_H)];

export const FlemingPortrait: React.FC<{t: number; dur: number}> = ({t, dur}) => {
  const p = t / dur;
  const zoom = interpolate(t, [0, dur], [1.0, 1.14], clamp);
  const camX = interpolate(t, [0, dur], [16, -16], clamp); // lateral dolly for parallax
  const camY = interpolate(t, [0, dur], [8, -10], clamp);
  const colour = interpolate(t, [0, 40], [0, 1], clamp);
  const sweep = interpolate(t, [4, 46], [-0.4, 1.4], clamp);
  const lamp = flicker(t, 7, 1.2);
  const tf = (depth: number) => `translate(${FACE[0]}px, ${FACE[1]}px) scale(${zoom + depth * 0.03 * p}) translate(${-FACE[0] + camX * depth}px, ${-FACE[1] + camY * depth}px)`;
  const imgStyle: React.CSSProperties = {position: 'absolute', left: LEFT, top: TOP, width: IMG_W, height: IMG_H};
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {/* background plane */}
      <AbsoluteFill style={{transformOrigin: '0 0', transform: tf(0.45)}}>
        <Img
          src={staticFile(ASSET + 'historical-photos/fleming-1943.jpg')}
          style={{...imgStyle, filter: `blur(2.2px) brightness(0.62) sepia(${0.55 - colour * 0.3}) saturate(${0.5 + colour * 0.5})`}}
        />
        {/* lamp glow + flicker over the desk lamp */}
        <div
          style={{
            position: 'absolute',
            left: LEFT + IMG_W * (1310 / SRC_W) - 260,
            top: TOP + IMG_H * (390 / SRC_H) - 260,
            width: 520,
            height: 520,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255,214,150,0.75), rgba(255,170,80,0.18) 45%, rgba(255,170,80,0) 70%)',
            mixBlendMode: 'screen',
            opacity: 0.7 * lamp,
          }}
        />
      </AbsoluteFill>
      {/* subject plane (cut-out) */}
      <AbsoluteFill style={{transformOrigin: '0 0', transform: tf(1)}}>
        <div style={{...imgStyle, clipPath: clip, filter: 'drop-shadow(-18px 0 30px rgba(0,0,0,0.6))'}}>
          <Img
            src={staticFile(ASSET + 'historical-photos/fleming-1943.jpg')}
            style={{width: '100%', height: '100%', filter: `contrast(1.08) brightness(${0.92 + colour * 0.08}) sepia(${0.45 - colour * 0.3}) saturate(${0.6 + colour * 0.45})`}}
          />
          {/* moving light sweep across the subject */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(105deg, rgba(255,230,190,0) ${sweep * 100 - 18}%, rgba(255,232,196,0.42) ${sweep * 100}%, rgba(255,230,190,0) ${sweep * 100 + 18}%)`,
              mixBlendMode: 'screen',
            }}
          />
          {/* warm key from the lamp side */}
          <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(270deg, rgba(255,190,110,0.22), rgba(255,190,110,0) 55%)', mixBlendMode: 'soft-light'}} />
        </div>
      </AbsoluteFill>
      {/* base grade + legibility gradient for typography */}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0) 46%, rgba(0,0,0,0.82) 70%, rgba(0,0,0,0.95) 100%)'}} />
    </AbsoluteFill>
  );
};
