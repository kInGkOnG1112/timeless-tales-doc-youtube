/**
 * Tear-off wall calendar counting the months the painting spent hidden (September 1911 → December 1913),
 * with a running counter. Frames are scene-relative.
 */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {P} from './look';

const MONTHS = ['JANVIER', 'FÉVRIER', 'MARS', 'AVRIL', 'MAI', 'JUIN', 'JUILLET', 'AOÛT', 'SEPTEMBRE', 'OCTOBRE', 'NOVEMBRE', 'DÉCEMBRE'];

/** Months flip from `start` (month index, year) for `count` months between frames `flipFrom` and `flipTo`. */
export const MonthCalendar: React.FC<{
  from: number;
  to: number;
  flipFrom: number;
  flipTo: number;
  startMonth?: number;
  startYear?: number;
  count?: number;
  x?: number;
  y?: number;
  label?: string;
}> = ({from, to, flipFrom, flipTo, startMonth = 8, startYear = 1911, count = 28, x = 1380, y = 400, label = 'MONTHS IN HIDING'}) => {
  const f = useCurrentFrame();
  const o = tween(f, [from, from + 12], [0, 1], easeOut) * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  // ease the flipping: slow, faster in the middle, slow at the end
  const pos = tween(f, [flipFrom, flipTo], [0, count - 1]);
  const i = Math.floor(pos);
  const frac = pos - i;
  const at = (k: number) => {
    const m = startMonth + k;
    return {name: MONTHS[m % 12], year: startYear + Math.floor(m / 12)};
  };
  const cur = at(i);
  const nxt = at(Math.min(count - 1, i + 1));
  const W = 380;
  const H = 440;
  const sheet = (c: {name: string; year: number}, style: React.CSSProperties = {}) => (
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #f4ecd8, #e4d6b6)', boxShadow: '0 10px 30px rgba(0,0,0,0.35)', ...style}}>
      <div style={{height: 92, background: P.red, color: '#f6ead0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.reveal, fontWeight: 800, fontSize: 52, letterSpacing: '0.08em'}}>{c.year}</div>
      <div style={{marginTop: 50, textAlign: 'center', fontFamily: FONT.serif, fontWeight: 700, fontSize: 58, color: P.ink, letterSpacing: '0.04em'}}>{c.name}</div>
      <div style={{margin: '24px 40px 0', display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8}}>
        {Array.from({length: 28}, (_, d) => (
          <div key={d} style={{height: 14, background: 'rgba(26,20,14,0.22)'}} />
        ))}
      </div>
    </div>
  );
  const n = Math.min(count, i + 1);
  return (
    <div style={{position: 'absolute', left: x - W / 2, top: y - H / 2, width: W, opacity: o}}>
      <div style={{position: 'relative', width: W, height: H, perspective: 1400}}>
        {/* rings */}
        {sheet(nxt)}
        {sheet(cur, {transformOrigin: '50% 0%', backfaceVisibility: 'hidden', transform: `rotateX(${frac > 0.55 ? (frac - 0.55) * 2.2 * 180 : 0}deg)`, opacity: frac > 0.95 ? 0 : 1})}
        {[0.25, 0.5, 0.75].map((r) => (
          <div key={r} style={{position: 'absolute', top: -14, left: W * r - 8, width: 16, height: 30, borderRadius: 8, background: '#2a2622', boxShadow: '0 2px 4px rgba(0,0,0,0.5)'}} />
        ))}
      </div>
      <div style={{marginTop: 26, marginLeft: -120, marginRight: -120, whiteSpace: 'nowrap', textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 72, color: '#fff', textShadow: '0 6px 24px rgba(0,0,0,0.9)'}}>
        {n} <span style={{fontSize: 30, letterSpacing: '0.16em', color: P.gold}}>{label}</span>
      </div>
    </div>
  );
};
