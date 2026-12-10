import React from 'react';
import {AbsoluteFill, random} from 'remotion';
import {Desk, P_TYPE, Person, Seat, type PersonPose} from '../../../src/library/Person';
import {OldMonitor} from '../../../src/library/Finance';
import {P} from './look';

/** Greeked amber text lines scrolling on a monitor (screen coords, 440×300 centred). Never readable content. */
export const ScreenLines: React.FC<{t: number; seed: string; color?: string; speed?: number}> = ({t, seed, color = P.amber, speed = 1}) => (
  <g>
    {Array.from({length: 12}, (_, i) => {
      const y = -140 + ((i * 28 - t * speed * 0.8) % 336 + 336) % 336;
      return <rect key={i} x={-196} y={y} width={120 + random(`${seed}-${i}`) * 250} height={10} rx={5} fill={i % 4 === 0 ? P.blue : color} opacity={0.55} />;
    })}
  </g>
);

/**
 * The anonymous creator's desk at night: a seated rim-lit silhouette facing right, one or three monitors.
 * personOpacity lets the figure vanish (the chair stays). Canvas px; frame with a Camera.
 */
export const Workstation: React.FC<{t: number; id: string; screens?: 1 | 3; glow?: number; personOpacity?: number; pose?: PersonPose; screen?: (i: number) => React.ReactNode}> = ({
  t,
  id,
  screens = 3,
  glow = 1,
  personOpacity = 1,
  pose = P_TYPE,
  screen,
}) => {
  const mons: [number, number, number][] =
    screens === 3
      ? [
          [690, 1046, 0.6],
          [1010, 1046, 0.6],
          [850, 736, 0.56],
        ]
      : [[800, 992, 0.8]];
  return (
    <g>
      <ellipse cx={850} cy={940} rx={520} ry={420} fill={P.amber} opacity={0.12 * glow} style={{filter: 'blur(60px)'}} />
      {screens === 3 && <rect x={842} y={800} width={16} height={410} fill="#0b0b0d" />}
      <Desk x0={440} x1={1240} y={1210} color="#0a0806" rim="#4a3516" />
      {mons.map(([x, y, s], i) => (
        <OldMonitor key={i} x={x} y={y} s={s} glow={glow} tower={screens === 1} id={`${id}-m${i}`} screen={glow > 0.05 ? '#120d06' : '#050404'}>
          <g opacity={glow}>{screen ? screen(i) : <ScreenLines t={t} seed={`${id}-s${i}`} />}</g>
        </OldMonitor>
      ))}
      <Seat x={300} y={1300} s={0.85} color="#070605" rim="#3a2a12" />
      <g opacity={personOpacity}>
        <Person x={300} y={1300} s={0.85} pose={pose} outfit="modern" id={`${id}-p`} rim={P.amber} />
      </g>
    </g>
  );
};

/** Horizontal glitch slices + RGB split, intensity 0..1. */
export const Glitch: React.FC<{k: number; t: number; children: React.ReactNode}> = ({k, t, children}) => {
  if (k <= 0.01) return <>{children}</>;
  const slices = 9;
  return (
    <AbsoluteFill>
      {Array.from({length: slices}, (_, i) => {
        const off = (random(`gl-${i}-${Math.floor(t / 2)}`) - 0.5) * 160 * k;
        const top = (i / slices) * 100;
        return (
          <AbsoluteFill key={i} style={{clipPath: `inset(${top}% 0 ${100 - top - 100 / slices}% 0)`, transform: `translateX(${off}px)`}}>
            {children}
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{background: `rgba(255,170,60,${0.2 * k})`, mixBlendMode: 'screen', transform: `translateX(${12 * k}px)`}} />
      <AbsoluteFill style={{background: `rgba(61,165,255,${0.18 * k})`, mixBlendMode: 'screen', transform: `translateX(${-12 * k}px)`}} />
    </AbsoluteFill>
  );
};
