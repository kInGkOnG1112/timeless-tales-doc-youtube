/**
 * Simplified map of western Europe (not to scale) for the 1911–1913 search: parchment, graticule, coastlines,
 * cities, search pins dropping in, and an optional Paris → Florence route. Frames are scene-relative.
 * Rendered inside a box (x, y, w, h) so it can fill half of a split screen.
 */
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {P} from './look';

// viewBox 1000 x 800: x = (lon + 10) * 25, y = (58 - lat) * 36
const pt = (lon: number, lat: number) => [(lon + 10) * 25, (58 - lat) * 36] as const;
const path = (pts: [number, number][]) => 'M ' + pts.map(([lo, la]) => pt(lo, la).map((v) => v.toFixed(0)).join(' ')).join(' L ') + ' Z';

const LAND = [
  path([[-9, 43.5], [-1.5, 43.4], [-1.2, 46], [-4.5, 48.5], [-1.6, 48.7], [1.5, 50.2], [2.5, 51.1], [4.5, 52.5], [5, 53.4], [8.5, 53.6], [8.6, 55.5], [8, 57], [10.5, 57.7], [10.5, 56], [12.5, 55.6], [11, 54], [14, 54], [18, 54.6], [21, 55], [30, 58.5], [31, 58.5], [31, 46], [28.7, 44], [28, 41.5], [26, 40.8], [23, 40.3], [22.5, 37], [21, 37.5], [20, 39.7], [19.4, 41.8], [17.5, 43], [15.2, 44.5], [13.7, 45.6], [12.3, 45.3], [12.5, 44], [13.6, 43.5], [16, 41.7], [18.5, 40.2], [16.5, 39], [16, 38], [15.6, 40], [14, 40.8], [12, 41.9], [10.5, 43], [10, 44], [8.5, 44.3], [7, 43.6], [4.5, 43.4], [3.1, 42.4], [3.3, 41.9], [0.8, 41], [0, 39.5], [-0.5, 38.3], [-2, 36.7], [-5.6, 36], [-7, 37.2], [-8.9, 37], [-9.5, 38.8], [-8.8, 42]]),
  path([[11.5, 58.6], [12.5, 56.2], [14, 55.4], [16, 56.2], [16.8, 58.6]]),
  path([[-5.7, 50], [1.4, 51.2], [1.7, 52.7], [0.2, 53.5], [-0.4, 54.5], [-1.6, 55.6], [-2, 57.7], [-3.5, 58.6], [-5, 58.6], [-6, 56.8], [-4.8, 55], [-3, 54], [-3, 53.3], [-4.7, 52.8], [-5.2, 51.7], [-3, 51.5]]),
  path([[-6, 52], [-6, 54], [-7.5, 55.3], [-10, 54.2], [-10.2, 51.6], [-8, 51.6]]),
  path([[12.4, 38], [15.6, 38.3], [15.1, 36.7], [12.4, 37.8]]),
  path([[8.4, 41.2], [9.6, 41.2], [9.7, 39], [8.4, 39]]),
];

export const CITY = {
  paris: pt(2.35, 48.85),
  london: pt(-0.13, 51.5),
  berlin: pt(13.4, 52.5),
  vienna: pt(16.4, 48.2),
  rome: pt(12.5, 41.9),
  florence: pt(11.25, 43.77),
  brussels: pt(4.35, 50.85),
  madrid: pt(-3.7, 40.4),
  amsterdam: pt(4.9, 52.37),
  geneva: pt(6.1, 46.2),
  milan: pt(9.19, 45.46),
  turin: pt(7.68, 45.07),
};
export type City = keyof typeof CITY;
const LABEL: Record<City, string> = {
  paris: 'PARIS',
  london: 'LONDON',
  berlin: 'BERLIN',
  vienna: 'VIENNA',
  rome: 'ROME',
  florence: 'FLORENCE',
  brussels: 'BRUSSELS',
  madrid: 'MADRID',
  amsterdam: 'AMSTERDAM',
  geneva: 'GENEVA',
  milan: 'MILAN',
  turin: 'TURIN',
};

export const EuropeMap: React.FC<{
  from: number;
  to: number;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  title?: string;
  sub?: string;
  cities?: City[];
  pins?: {city: City; at: number}[];
  route?: {a: City; b: City; at: number; len?: number};
  zoom?: number;
}> = ({from, to, x = 0, y = 0, w = 1920, h = 1080, title, sub, cities = ['paris', 'london', 'berlin', 'vienna', 'rome', 'florence', 'madrid', 'brussels'], pins = [], route, zoom = 0}) => {
  const f = useCurrentFrame();
  const o = tween(f, [from, from + 12], [0, 1]) * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  const draw = tween(f, [from, from + 30], [0, 1], easeOut);
  const z = 1 + zoom * tween(f, [from, to], [0, 1]);
  const rk = route ? tween(f, [route.at, route.at + (route.len ?? 60)], [0, 1], easeOut) : 0;
  const ra = route ? CITY[route.a] : [0, 0];
  const rb = route ? CITY[route.b] : [0, 0];
  const rc = [(ra[0] + rb[0]) / 2 + 60, (ra[1] + rb[1]) / 2 - 40];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: o, overflow: 'hidden', background: 'radial-gradient(circle at 45% 45%, #e9dcbc, #c8b48a 70%, #8a7550)'}}>
      <svg width={w} height={h} viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice" style={{position: 'absolute', inset: 0, transform: `scale(${z})`}}>
        <defs>
          <filter id="inkbleed">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={3} />
            <feDisplacementMap in="SourceGraphic" scale={2.5} />
          </filter>
        </defs>
        <rect width={1000} height={800} fill="#b9c6c0" opacity={0.35} />
        {Array.from({length: 9}, (_, i) => (
          <line key={'v' + i} x1={i * 125} y1={0} x2={i * 125} y2={800} stroke="#6a5a3a" strokeWidth={0.8} opacity={0.35} />
        ))}
        {Array.from({length: 7}, (_, i) => (
          <line key={'h' + i} x1={0} y1={i * 126 + 30} x2={1000} y2={i * 126 + 30} stroke="#6a5a3a" strokeWidth={0.8} opacity={0.35} />
        ))}
        <g filter="url(#inkbleed)">
          {LAND.map((d, i) => (
            <path key={i} d={d} fill="#e4d4ae" stroke="#4a3a24" strokeWidth={2.2} strokeLinejoin="round" strokeDasharray={4000} strokeDashoffset={4000 * (1 - draw)} />
          ))}
        </g>
        {cities.map((c) => (
          <g key={c} opacity={draw}>
            <circle cx={CITY[c][0]} cy={CITY[c][1]} r={5} fill={P.ink} />
            <text x={CITY[c][0] + 9} y={CITY[c][1] - 8} fontFamily={FONT.serif} fontWeight={700} fontSize={22} fill={P.ink} letterSpacing={2}>
              {LABEL[c]}
            </text>
          </g>
        ))}
        {route && rk > 0 && (
          <>
            <path d={`M ${ra[0]} ${ra[1]} Q ${rc[0]} ${rc[1]} ${rb[0]} ${rb[1]}`} fill="none" stroke={P.red} strokeWidth={5} pathLength={1000} style={{strokeDasharray: `${rk * 1000} 1000`}} />
            <circle cx={rb[0]} cy={rb[1]} r={10 * rk} fill="none" stroke={P.red} strokeWidth={4} />
          </>
        )}
        {pins.map((p, i) => {
          const k = tween(f, [p.at, p.at + 8], [0, 1], easeOut);
          if (k <= 0) return null;
          const [cx, cy] = CITY[p.city];
          const ring = tween(f, [p.at + 4, p.at + 34], [0, 1]);
          return (
            <g key={i}>
              <circle cx={cx} cy={cy} r={8 + ring * 40} fill="none" stroke={P.red} strokeWidth={3} opacity={1 - ring} />
              <g transform={`translate(${cx} ${cy - (1 - k) * 60})`}>
                <line x1={0} y1={0} x2={0} y2={-26} stroke="#333" strokeWidth={3} />
                <circle cx={0} cy={-30} r={10} fill={P.red} stroke="#5a1410" strokeWidth={2} />
              </g>
            </g>
          );
        })}
      </svg>
      {title && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 34, textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 46, letterSpacing: '0.12em', color: P.ink, opacity: draw}}>
          {title}
          {sub && <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 16, letterSpacing: '0.24em', opacity: 0.6, marginTop: 4}}>{sub}</div>}
        </div>
      )}
      <div style={{position: 'absolute', right: 18, bottom: 14, fontFamily: FONT.caption, fontWeight: 700, fontSize: 12, letterSpacing: '0.2em', color: P.ink, opacity: 0.5}}>SIMPLIFIED MAP · NOT TO SCALE</div>
    </div>
  );
};
