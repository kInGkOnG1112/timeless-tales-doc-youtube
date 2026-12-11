/** 2D map Italy → France (Peruggia's mistaken belief vs. the documented history) and a two-sided "debated" card. */
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {P} from './look';

// Simplified outlines in a 1920x1080 frame (north up), not to scale.
const FRANCE = 'M 720 180 L 860 150 L 980 210 L 1060 200 L 1080 300 L 1030 380 L 1050 470 L 1100 560 L 1020 640 L 900 650 L 820 700 L 700 660 L 690 560 L 640 470 L 560 430 L 600 340 L 680 300 Z';
const ITALY = 'M 1080 560 L 1160 520 L 1260 540 L 1300 600 L 1250 640 L 1290 700 L 1360 780 L 1440 830 L 1500 900 L 1470 940 L 1420 900 L 1380 940 L 1330 900 L 1300 840 L 1240 780 L 1180 700 L 1120 650 Z';

export const MapItalyFrance: React.FC<{from: number; to: number; belief: number; fact: number}> = ({from, to, belief, fact}) => {
  const f = useCurrentFrame();
  const o = tween(f, [from, from + 14], [0, 1]) * tween(f, [to - 12, to], [1, 0]);
  if (o <= 0.001) return null;
  const draw = tween(f, [from, from + 36], [0, 1], easeOut);
  const b = tween(f, [belief, belief + 40], [0, 1], easeOut);
  const x = tween(f, [fact, fact + 12], [0, 1], easeOut);
  const fa = tween(f, [fact + 8, fact + 50], [0, 1], easeOut);
  const paris = [840, 260];
  const florence = [1235, 655];
  const amboise = [745, 375];
  return (
    <AbsoluteFill style={{opacity: o, background: 'radial-gradient(circle at 50% 50%, #2a2218, #0b0907 75%)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <defs>
          <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill={P.red} />
          </marker>
          <marker id="arrg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill={P.gold} />
          </marker>
        </defs>
        {[FRANCE, ITALY].map((d, i) => (
          <path key={i} d={d} fill="rgba(239,228,203,0.08)" stroke={P.paper} strokeWidth={3} strokeDasharray={3000} strokeDashoffset={3000 * (1 - draw)} strokeLinejoin="round" />
        ))}
        <text x={850} y={460} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={800} fontSize={46} fill={P.paper} opacity={0.35 * draw} letterSpacing={14}>
          FRANCE
        </text>
        <text x={1330} y={730} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={800} fontSize={40} fill={P.paper} opacity={0.35 * draw} letterSpacing={12}>
          ITALY
        </text>
        {[
          {p: paris, n: 'PARIS'},
          {p: florence, n: 'FLORENCE'},
        ].map(({p, n}) => (
          <g key={n} opacity={draw} transform={`translate(${p[0]} ${p[1]})`}>
            <circle r={8} fill={P.paper} />
            <text x={16} y={8} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={28} fill={P.paper} letterSpacing={2}>
              {n}
            </text>
          </g>
        ))}
        {/* the belief: Napoleon's armies carried it off (red, dashed) */}
        <path
          d={`M ${florence[0]} ${florence[1]} Q 1120 380 ${paris[0] + 14} ${paris[1] + 10}`}
          fill="none"
          stroke={P.red}
          strokeWidth={7}
          strokeDasharray="18 12"
          pathLength={1}
          strokeDashoffset={0}
          style={{strokeDasharray: `${b} 1`}}
          markerEnd={b > 0.98 ? 'url(#arr)' : undefined}
          opacity={1 - x * 0.65}
        />
        {b > 0.3 && (
          <text x={1150} y={380} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={30} fill={P.red} opacity={Math.min(1, (b - 0.3) * 3) * (1 - x * 0.5)} letterSpacing={2}>
            "TAKEN BY NAPOLEON" — HIS BELIEF
          </text>
        )}
        {/* the fact: Leonardo brought it to France himself */}
        {fa > 0 && (
          <path d={`M ${florence[0] - 30} ${florence[1] - 20} Q 900 640 ${amboise[0] + 10} ${amboise[1] + 12}`} fill="none" stroke={P.gold} strokeWidth={6} pathLength={1} style={{strokeDasharray: `${fa} 1`}} markerEnd={fa > 0.98 ? 'url(#arrg)' : undefined} />
        )}
        {fa > 0 && (
          <g opacity={fa} transform={`translate(${amboise[0]} ${amboise[1]})`}>
            <circle r={8} fill={P.gold} />
            <text x={-16} y={-14} textAnchor="end" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={26} fill={P.goldHot} letterSpacing={2}>
              AMBOISE
            </text>
          </g>
        )}
        {/* red "X" over the belief */}
        {x > 0 && (
          <g transform="translate(1110 470)" opacity={x}>
            <line x1={-40 * x} y1={-40 * x} x2={40 * x} y2={40 * x} stroke={P.red} strokeWidth={12} strokeLinecap="round" />
            <line x1={40 * x} y1={-40 * x} x2={-40 * x} y2={40 * x} stroke={P.red} strokeWidth={12} strokeLinecap="round" />
          </g>
        )}
      </svg>
      {fa > 0 && (
        <div style={{position: 'absolute', left: 110, top: 600, width: 560, opacity: fa, transform: `translateY(${(1 - fa) * 30}px)`, background: 'rgba(8,10,16,0.86)', borderLeft: `6px solid ${P.gold}`, padding: '22px 28px'}}>
          <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 19, letterSpacing: '0.34em', color: P.gold}}>THE HISTORICAL RECORD</div>
          <div style={{marginTop: 8, fontFamily: FONT.headline, fontWeight: 700, fontSize: 40, color: '#fff', lineHeight: 1.08}}>LEONARDO BROUGHT IT TO FRANCE HIMSELF</div>
          <div style={{marginTop: 10, fontFamily: FONT.caption, fontWeight: 700, fontSize: 21, color: '#d9d4c8', lineHeight: 1.4}}>
            He settled near Amboise c. 1516–17; the painting entered the French royal collection under François I — centuries before Napoleon.
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Two-sided card: "PATRIOTISM?" vs "JUSTIFICATION?" with a balance that tips back and forth. */
export const TwoSided: React.FC<{from: number; to: number; left: string; right: string; note?: string}> = ({from, to, left, right, note}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 16], [0, 1], easeOut);
  const o = p * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  const tilt = Math.sin((f - from) * 0.06) * 7;
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', top: 150, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 90, transform: `rotate(${tilt * 0.3}deg)`}}>
        <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 84, color: '#fff', textShadow: '0 8px 30px rgba(0,0,0,0.9)', transform: `translateY(${tilt * 2}px)`}}>{left}</div>
        <div style={{fontFamily: FONT.reveal, fontWeight: 800, fontSize: 48, color: P.gold}}>OR</div>
        <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 84, color: '#fff', textShadow: '0 8px 30px rgba(0,0,0,0.9)', transform: `translateY(${-tilt * 2}px)`}}>{right}</div>
      </div>
      {note && <div style={{position: 'absolute', top: 270, left: 0, right: 0, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 800, fontSize: 24, letterSpacing: '0.34em', color: P.gold}}>{note}</div>}
    </AbsoluteFill>
  );
};
