import React from 'react';
import {AbsoluteFill, random} from 'remotion';

/** Horizontal glitch slices + RGB split, intensity 0..1 (the "rewind in time" effect). */
export const Glitch: React.FC<{k: number; t: number; children: React.ReactNode}> = ({k, t, children}) => {
  if (k <= 0.01) return <AbsoluteFill>{children}</AbsoluteFill>;
  const slices = 9;
  return (
    <AbsoluteFill>
      {Array.from({length: slices}, (_, i) => {
        const off = (random(`seo-gl-${i}-${Math.floor(t / 2)}`) - 0.5) * 160 * k;
        const top = (i / slices) * 100;
        return (
          <AbsoluteFill key={i} style={{clipPath: `inset(${top}% 0 ${100 - top - 100 / slices}% 0)`, transform: `translateX(${off}px)`}}>
            {children}
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{background: `rgba(255,179,92,${0.16 * k})`, mixBlendMode: 'screen', transform: `translateX(${12 * k}px)`}} />
      <AbsoluteFill style={{background: `rgba(91,143,214,${0.22 * k})`, mixBlendMode: 'screen', transform: `translateX(${-12 * k}px)`}} />
    </AbsoluteFill>
  );
};
