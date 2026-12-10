import React from 'react';
import {AbsoluteFill, interpolate, random, staticFile, useCurrentFrame} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {SHARED} from '../../../src/engine/timing';
import {Camera, clamp, Dust, LightBeam, tween} from '../../../src/engine/fx';
import {Headline} from '../../../src/engine/Headline';
import {Engraving} from '../art/Engraving';
import {Flask} from '../../../src/library/Glassware';
import {PetriDish} from '../art/PetriDish';
import {C, FONT} from '../../../src/engine/theme';
import {Shot} from './shared';

const NOTES = [
  {lines: ['mould broth filtrate', 'inhibits staphylococci'], x: 300, y: 560, rot: -7, from: -1},
  {lines: ['still active diluted', '1 : 800 !'], x: 760, y: 980, rot: 6, from: 1},
  {lines: ['unstable -', 'hard to purify', 'how to make more?'], x: 360, y: 1400, rot: -3, from: -1},
];

/** Accelerating montage: illustrations → notes → light from darkness → years of development → the dish. */
export const S5Suspense: React.FC = () => {
  const fr = useCurrentFrame();
  const S = SCENES.suspense;
  const B = {
    notes: BEATS.suspense.notes - S.from,
    light: BEATS.suspense.light - S.from,
    hl: BEATS.suspense.hl - S.from,
    develop: BEATS.suspense.develop - S.from,
    dish: BEATS.suspense.dish - S.from,
    pause: BEATS.suspense.pause - S.from,
  };
  const warm = interpolate(fr, [0, B.dish], [0, 1], clamp);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* a — scientific illustration plate */}
      <Shot from={0} to={B.notes} fadeIn={0} fadeOut={6}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.15, 1.38])} x={tween(t, [0, dur], [480, 600])} y={tween(t, [0, dur], [700, 900])} rotate={-2}>
              <Engraving draw={tween(t, [0, dur * 0.8], [0.1, 1])} />
            </Camera>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(0,0,0,0) 30%, rgba(0,0,0,0.85) 100%)'}} />
          </AbsoluteFill>
        )}
      </Shot>

      {/* b — research notes collage */}
      <Shot from={B.notes} to={B.light} fadeOut={6}>
        {(t, dur) => (
          <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 50%, #2a1a0d, #080503)'}}>
            <Camera zoom={tween(t, [0, dur], [1.0, 1.12])} rotate={tween(t, [0, dur], [1, -1])}>
              {NOTES.map((n, i) => {
                const p = interpolate(t, [i * 7, i * 7 + 14], [0, 1], {...clamp, easing: (x) => 1 - Math.pow(1 - x, 3)});
                return (
                  <div
                    key={i}
                    style={{
                      position: 'absolute',
                      left: n.x - 330,
                      top: n.y - 210,
                      width: 660,
                      height: 420,
                      transform: `translateX(${(1 - p) * n.from * 900}px) rotate(${n.rot}deg)`,
                      backgroundImage: `url(${staticFile(SHARED + 'overlays/paper.png')})`,
                      backgroundSize: 'cover',
                      boxShadow: '0 30px 60px rgba(0,0,0,0.7)',
                      padding: '50px 54px',
                      fontFamily: FONT.hand,
                      fontWeight: 600,
                      fontSize: 62,
                      lineHeight: 1.25,
                      color: C.inkBlue,
                    }}
                  >
                    {n.lines.map((l, k) => (
                      <div key={k} style={{opacity: interpolate(t, [i * 7 + 10 + k * 5, i * 7 + 16 + k * 5], [0, 1], clamp)}}>
                        {l}
                      </div>
                    ))}
                  </div>
                );
              })}
            </Camera>
            <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 60% at 50% 50%, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)'}} />
          </AbsoluteFill>
        )}
      </Shot>

      {/* c — darkness to warm light: research gathering momentum */}
      <Shot from={B.light} to={B.develop} fadeOut={6}>
        {(t, dur) => {
          const glow = tween(t, [0, dur], [0.15, 1]);
          return (
            <AbsoluteFill style={{background: '#030201'}}>
              {Array.from({length: 9}).map((_, i) => (
                <LightBeam key={i} x={540} y={1000} angle={180 + (i - 4) * 22 + Math.sin(t / 30 + i) * 3} spread={6 + (i % 3) * 3} length={1400} opacity={0.22 * glow} blur={18} color={C.amberHot} />
              ))}
              <AbsoluteFill style={{background: `radial-gradient(circle ${200 + glow * 380}px at 540px 1000px, rgba(255,214,150,${0.75 * glow}), rgba(255,150,60,${0.25 * glow}) 45%, rgba(0,0,0,0) 75%)`, mixBlendMode: 'screen'}} />
              {/* converging particles */}
              <svg width={1080} height={1920} style={{position: 'absolute', mixBlendMode: 'screen'}}>
                {Array.from({length: 90}).map((_, i) => {
                  const a = random(`c5a${i}`) * Math.PI * 2;
                  const d0 = 500 + random(`c5d${i}`) * 700;
                  const d = d0 * (1 - ((t * (0.004 + random(`c5s${i}`) * 0.006)) % 1));
                  return <circle key={i} cx={540 + Math.cos(a) * d} cy={1000 + Math.sin(a) * d * 1.2} r={1.5 + random(`c5r${i}`) * 4} fill={C.amberHot} opacity={0.3 + 0.6 * (1 - d / 1200)} />;
                })}
              </svg>
              {/* faded bacteria silhouettes dissolving in the light */}
              <svg width={1080} height={1920} style={{position: 'absolute', filter: 'blur(3px)'}}>
                {Array.from({length: 14}).map((_, i) => {
                  const x = 120 + random(`c5bx${i}`) * 840;
                  const y = 300 + random(`c5by${i}`) * 1400;
                  const dist = Math.hypot(x - 540, y - 1000);
                  const o = Math.max(0, 0.5 - glow * (1.4 - dist / 900));
                  return <circle key={i} cx={x} cy={y} r={30} fill="none" stroke="#c78f3a" strokeWidth={3} opacity={o} />;
                })}
              </svg>
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* d — years of further work: rows of culture vessels, a year counter ticks */}
      <Shot from={B.develop} to={B.dish} fadeOut={8}>
        {(t, dur) => {
          const year = Math.round(tween(t, [4, dur - 6], [1929, 1942]));
          return (
            <AbsoluteFill style={{background: 'linear-gradient(180deg, #100904, #2a1708 55%, #0b0603)'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.3])} y={tween(t, [0, dur], [960, 1000])}>
                <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
                  {[0, 1, 2, 3].map((row) => {
                    const s = [0.45, 0.6, 0.8, 1.1][row];
                    const y = [760, 980, 1250, 1620][row];
                    return (
                      <g key={row} opacity={0.55 + row * 0.15} style={{filter: row === 3 ? 'blur(4px)' : row === 0 ? 'blur(2px)' : undefined}}>
                        <rect x={-300} y={y} width={1700} height={14 * s} fill="#5a3a1c" />
                        {Array.from({length: Math.round(14 / s)}).map((_, i) => (
                          <Flask key={i} x={-120 + i * 150 * s + (row % 2) * 60} y={y} s={s * 0.9} liquid="#d39a3e" level={0.3 + random(`d5${row}${i}`) * 0.2} id={`d5f${row}-${i}`} lit={0.8} />
                        ))}
                      </g>
                    );
                  })}
                </svg>
              </Camera>
              <LightBeam x={820} y={-100} angle={14} spread={20} length={2300} opacity={0.4} blur={30} />
              <Dust count={70} seed="s5d" opacity={0.8} />
              <div style={{position: 'absolute', right: 90, top: 1300, fontFamily: FONT.reveal, fontWeight: 600, fontSize: 120, color: 'rgba(255,220,170,0.85)', letterSpacing: '0.08em', textShadow: '0 0 40px rgba(255,170,80,0.5)'}}>
                {year}
              </div>
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* e — slow zoom toward the dish; light drains to a dramatic pause */}
      <Shot from={B.dish} to={S.dur} fadeOut={0}>
        {(t, dur) => {
          const dim = interpolate(fr, [B.pause - 10, B.pause + 10], [1, 0], clamp);
          return (
            <AbsoluteFill style={{background: '#000'}}>
              <Camera zoom={tween(t, [0, dur], [1.0, 1.9])} y={950}>
                <AbsoluteFill style={{opacity: dim}}>
                  <AbsoluteFill style={{background: 'radial-gradient(ellipse 520px 380px at 540px 960px, rgba(255,190,110,0.35), rgba(0,0,0,0) 70%)'}} />
                  <svg width={1080} height={1920} style={{position: 'absolute', overflow: 'visible'}}>
                    <g transform="translate(540 960)">
                      <PetriDish r={250} tilt={0.5} growth={1} halo={0.6} glow={1} frame={t} id="s5dish" seed="hookdish" />
                    </g>
                  </svg>
                </AbsoluteFill>
              </Camera>
              <Dust count={40} seed="s5e" opacity={0.7 * dim} />
            </AbsoluteFill>
          );
        }}
      </Shot>

      {/* overall warm build */}
      <AbsoluteFill style={{background: 'rgba(255,150,60,1)', opacity: warm * 0.08, mixBlendMode: 'soft-light'}} />
      <Headline lines={['A DISCOVERY THAT', 'WOULD CHANGE', 'MEDICINE FOREVER.']} from={B.hl} to={B.develop - 4} y={210} size={104} accent={[2]} stagger={5} />
    </AbsoluteFill>
  );
};
