import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {SCENES} from '../beats';
import {f, TIMELINE} from '../timing';
import {Camera, clamp, Dust, tween} from '../../../src/engine/fx';
import {Engraving} from '../art/Engraving';
import {C, FONT} from '../../../src/engine/theme';

/** Close-up on a scientific illustration, fade to dark, the closing line typeset word by word. */
export const S7Closing: React.FC = () => {
  const fr = useCurrentFrame();
  const S = SCENES.closing;
  const words = TIMELINE.words.filter((w) => w.scene === 6);
  const plate = interpolate(fr, [0, 10, 40, 70], [0, 1, 1, 0.12], clamp);
  const fadeOut = interpolate(fr, [S.dur - 34, S.dur - 4], [1, 0], clamp);
  const lines = [words.slice(0, 3), words.slice(3, 6), words.slice(6)];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <AbsoluteFill style={{opacity: plate}}>
        <Camera zoom={tween(fr, [0, S.dur], [1.6, 1.9])} x={560} y={tween(fr, [0, S.dur], [980, 900])} rotate={-2}>
          <Engraving variant="mould" draw={1} />
        </Camera>
        <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(0,0,0,0) 20%, rgba(0,0,0,0.9) 100%)'}} />
      </AbsoluteFill>
      <AbsoluteFill style={{opacity: fadeOut}}>
        <Dust count={50} seed="s7" opacity={0.6} speed={0.5} />
        <div style={{position: 'absolute', top: 640, left: 80, right: 80, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
          {lines.map((ln, li) => (
            <div key={li} style={{display: 'flex', gap: 22, flexWrap: 'wrap', justifyContent: 'center'}}>
              {ln.map((w, i) => {
                const st = f(w.start) - S.from;
                const p = interpolate(fr, [st - 3, st + 12], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
                const key = /overlook/i.test(w.text);
                return (
                  <span
                    key={i}
                    style={{
                      fontFamily: FONT.reveal,
                      fontWeight: key ? 800 : 600,
                      fontSize: key ? 104 : 74,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      color: key ? C.amberHot : '#f4ead8',
                      opacity: p,
                      filter: `blur(${(1 - p) * 8}px)`,
                      transform: `translateY(${(1 - p) * 20}px)`,
                      textShadow: key ? '0 0 30px rgba(255,170,80,0.6), 0 4px 20px rgba(0,0,0,0.9)' : '0 4px 20px rgba(0,0,0,0.9)',
                    }}
                  >
                    {w.text}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </AbsoluteFill>
      <AbsoluteFill style={{background: '#000', opacity: interpolate(fr, [S.dur - 30, S.dur - 2], [0, 1], clamp)}} />
    </AbsoluteFill>
  );
};
