import React from 'react';
import {AbsoluteFill, random, useCurrentFrame} from 'remotion';
import {easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {AthleteFront, CAST, centerOfMass, massPoints, OUTFITS, type Expression, type Look, type Pose, type Pt} from '../../../src/library/Athlete';
import {P} from './look';
import type {WorldMap} from './world';

/* ------------------------------------------------------------------ characters derived from the cast */

/** Fosbury in later life (engineer): grey hair, open-collar shirt. Same face and build as the athlete. */
export const FOSBURY_LATER: Look = {
  ...CAST.fosbury,
  hair: '#9c968e',
  brows: '#7d766c',
  build: 1.02,
  outfit: {top: '#5d7894', topTrim: '#e8e2d2', sleeves: 'long', bottom: '#4a4740', legs: 'pants', socks: '#2a2a2a', shoe: '#2a1d14', shoeTrim: '#2a1d14'},
};
/** Reynaldo Brown (trials) — USA kit. */
export const BROWN: Look = {skin: '#6e4630', skinShade: '#52321f', hair: '#120d0b', hairStyle: 'crop', build: 0.97, outfit: OUTFITS.usa68};
/** Fosbury in the Olympic warm-up suit (podium). */
export const FOSBURY_PODIUM: Look = {...CAST.fosbury, outfit: {...OUTFITS.usa68, top: '#1c2b5a', topTrim: '#f1efe8', sleeves: 'long', bottom: '#1c2b5a', legs: 'pants', chest: 'USA', chestColor: '#f1efe8', bib: false}};
export const CARUTHERS_PODIUM: Look = {...CAST.caruthers, outfit: FOSBURY_PODIUM.outfit};
export const GAVRILOV_PODIUM: Look = {...CAST.gavrilov, outfit: {...OUTFITS.ussr, sleeves: 'long', legs: 'pants', bottom: '#b8262b', bib: false}};

/* ------------------------------------------------------------------ text cards */

/** Date / place stamp, typewriter reveal. */
export const DateCard: React.FC<{date: string; place?: string; from: number; to: number; y?: number; x?: number; align?: 'left' | 'center'}> = ({date, place, from, to, y = 140, x = 120, align = 'left'}) => {
  const f = useCurrentFrame();
  const o = tween(f, [from, from + 10], [0, 1]) * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  const n = Math.floor(tween(f, [from, from + date.length * 1.6], [0, date.length], (x) => x));
  return (
    <div style={{position: 'absolute', top: y, ...(align === 'left' ? {left: x} : {left: 0, right: 0, textAlign: 'center'}), opacity: o}}>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 74, color: '#fff', letterSpacing: '0.08em', textShadow: '0 6px 30px rgba(0,0,0,0.85)'}}>
        {date.slice(0, n)}
        <span style={{opacity: f % 16 < 8 ? 1 : 0, color: P.gold}}>▌</span>
      </div>
      {place && <div style={{marginTop: 8, fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, letterSpacing: '0.4em', color: P.gold, opacity: tween(f, [from + 14, from + 26], [0, 1])}}>{place}</div>}
    </div>
  );
};

/** Big slammed title (nickname, statements). */
export const Slam: React.FC<{text: string; at: number; to: number; y?: number; size?: number; color?: string; sub?: string}> = ({text, at, to, y = 400, size = 150, color = '#fff', sub}) => {
  const f = useCurrentFrame();
  const p = tween(f, [at, at + 7], [0, 1], easeOut);
  const o = tween(f, [at - 1, at], [0, 1]) * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  const shake = f - at < 10 && f >= at ? Math.sin(f * 3.1) * (10 - (f - at)) * 0.8 : 0;
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 0, textAlign: 'center', opacity: o, transform: `translate(${shake}px, ${shake * 0.6}px) scale(${1.8 - 0.8 * p})`}}>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: size, color, letterSpacing: '0.04em', lineHeight: 1, textShadow: '0 0 50px rgba(255,190,80,0.45), 0 10px 40px rgba(0,0,0,0.9)'}}>{text}</div>
      {sub && <div style={{marginTop: 16, fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, letterSpacing: '0.4em', color: P.gold, opacity: tween(f, [at + 10, at + 22], [0, 1])}}>{sub}</div>}
    </div>
  );
};

/** Small info card (fact boxes: "MEANWHILE…"). */
export const InfoCard: React.FC<{kicker: string; title: string; body?: string; from: number; to: number; x?: number; y?: number; w?: number; accent?: string; note?: string}> = ({kicker, title, body, from, to, x = 120, y = 200, w = 640, accent = P.gold, note}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 16], [0, 1], easeOut);
  const o = tween(f, [to - 10, to], [1, 0]);
  if (f < from || o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p * o, transform: `translateY(${(1 - p) * 30}px)`, background: 'rgba(8,10,16,0.84)', borderLeft: `6px solid ${accent}`, padding: '26px 32px', boxShadow: '0 20px 60px rgba(0,0,0,0.5)'}}>
      <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 20, letterSpacing: '0.34em', color: accent}}>{kicker}</div>
      <div style={{marginTop: 10, fontFamily: FONT.headline, fontWeight: 700, fontSize: 50, color: '#fff', letterSpacing: '0.03em', lineHeight: 1.05}}>{title}</div>
      {body && <div style={{marginTop: 12, fontFamily: FONT.caption, fontWeight: 700, fontSize: 25, color: '#d9d4c8', lineHeight: 1.4}}>{body}</div>}
      {note && <div style={{marginTop: 14, fontFamily: FONT.caption, fontWeight: 700, fontSize: 15, letterSpacing: '0.2em', color: '#9a958a'}}>{note}</div>}
    </div>
  );
};

/** Corner label naming the technique on screen. */
export const TechLabel: React.FC<{text: string; sub?: string; from: number; to: number; color?: string; x?: number; y?: number}> = ({text, sub, from, to, color = P.gold, x = 120, y = 150}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 14], [0, 1], easeOut);
  const o = tween(f, [to - 8, to], [1, 0]);
  if (f < from || o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      <div style={{width: 90 * p, height: 4, background: color}} />
      <div style={{marginTop: 12, fontFamily: FONT.headline, fontWeight: 700, fontSize: 64, color: '#fff', letterSpacing: `${0.06 + (1 - p) * 0.3}em`, opacity: p, textShadow: '0 6px 26px rgba(0,0,0,0.85)'}}>{text}</div>
      {sub && <div style={{marginTop: 4, fontFamily: FONT.caption, fontWeight: 800, fontSize: 22, letterSpacing: '0.3em', color, opacity: p}}>{sub}</div>}
    </div>
  );
};

/* ------------------------------------------------------------------ numbers and boards */

const fmtFtIn = (inches: number) => {
  const ft = Math.floor(inches / 12);
  const rem = inches - ft * 12;
  const whole = Math.floor(rem + 1e-6);
  const frac = rem - whole;
  const q = Math.round(frac * 4);
  const fr = q === 0 ? '' : q === 1 ? '¼' : q === 2 ? '½' : q === 3 ? '¾' : '';
  return `${ft}′ ${whole}${fr}″`;
};

/**
 * Personal-best height board: a vertical measuring post with a marker rising between two values (inches),
 * plus a big counter. Used for 5′3¾″ → 6′3¾″ and for 7 ft.
 */
export const HeightBoard: React.FC<{fromIn: number; toIn: number; at: number; dur?: number; x?: number; y?: number; h?: number; label?: string; source?: string; diff?: string}> = ({fromIn, toIn, at, dur = 60, x = 1240, y = 900, h = 640, label, source, diff}) => {
  const f = useCurrentFrame();
  const p = tween(f, [at, at + dur], [0, 1], easeOut);
  const v = fromIn + (toIn - fromIn) * p;
  const min = Math.floor((fromIn - 6) / 6) * 6;
  const max = toIn + 6;
  const px = h / (max - min);
  const yOf = (inch: number) => y - (inch - min) * px;
  const ticks = Array.from({length: max - min + 1}, (_, i) => min + i);
  const appear = tween(f, [0, 16], [0, 1]);
  return (
    <AbsoluteFill style={{opacity: appear}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <rect x={x - 30} y={yOf(max)} width={60} height={y - yOf(max)} fill="#efe6d2" rx={4} />
        {ticks.map((t) => (
          <g key={t}>
            <line x1={x - 30} x2={x - 30 + (t % 12 === 0 ? 40 : t % 6 === 0 ? 28 : 14)} y1={yOf(t)} y2={yOf(t)} stroke="#1b1712" strokeWidth={t % 12 === 0 ? 4 : 2} />
            {t % 6 === 0 && (
              <text x={x - 48} y={yOf(t) + 9} textAnchor="end" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={26} fill="#efe6d2" opacity={0.75}>
                {fmtFtIn(t)}
              </text>
            )}
          </g>
        ))}
        {/* start mark */}
        <line x1={x - 60} x2={x + 60} y1={yOf(fromIn)} y2={yOf(fromIn)} stroke="#9a958a" strokeWidth={3} strokeDasharray="8 6" />
        {/* rising marker */}
        <g transform={`translate(0 ${yOf(v)})`}>
          <line x1={x - 80} x2={x + 90} y1={0} y2={0} stroke={P.gold} strokeWidth={6} style={{filter: `drop-shadow(0 0 10px ${P.gold})`}} />
          <path d={`M ${x + 90} 0 l 22 -14 l 0 28 z`} fill={P.gold} />
        </g>
        {/* bracket for the improvement */}
        {p > 0.98 && diff && (
          <g opacity={tween(f, [at + dur, at + dur + 12], [0, 1])}>
            <path d={`M ${x + 140} ${yOf(fromIn)} l 20 0 l 0 ${yOf(toIn) - yOf(fromIn)} l -20 0`} fill="none" stroke={P.goldHot} strokeWidth={4} />
            <text x={x + 180} y={(yOf(fromIn) + yOf(toIn)) / 2 + 14} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={44} fill={P.goldHot}>
              {diff}
            </text>
          </g>
        )}
      </svg>
      <div style={{position: 'absolute', left: 140, top: 330}}>
        {label && <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 24, letterSpacing: '0.36em', color: P.gold}}>{label}</div>}
        <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 190, color: '#fff', lineHeight: 1.05, textShadow: '0 10px 40px rgba(0,0,0,0.8)'}}>{fmtFtIn(v)}</div>
        {source && <div style={{marginTop: 6, fontFamily: FONT.caption, fontWeight: 700, fontSize: 18, letterSpacing: '0.24em', color: '#aaa496'}}>{source}</div>}
      </div>
    </AbsoluteFill>
  );
};

/** Competition progression board: heights across, athletes down; marks O / X / – appear at frames. */
export const ProgressionBoard: React.FC<{
  heights: string[];
  rows: {name: string; nat: string; marks: {text: string; at: number}[]; out?: number; accent?: boolean}[];
  from: number;
  to: number;
  x?: number;
  y?: number;
  highlight?: number;
}> = ({heights, rows, from, to, x = 300, y = 250, highlight = -1}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 16], [0, 1], easeOut);
  const o = tween(f, [to - 10, to], [1, 0]);
  if (f < from || o <= 0) return null;
  const cw = 230;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: p * o, transform: `translateY(${(1 - p) * 30}px) scale(1.32)`, transformOrigin: 'top left', background: 'rgba(6,8,14,0.88)', border: '1px solid rgba(255,255,255,0.14)', padding: '26px 34px'}}>
      <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 22, letterSpacing: '0.34em', color: P.gold, marginBottom: 14}}>MEN'S HIGH JUMP · FINAL · MEXICO CITY 1968</div>
      <div style={{display: 'flex', height: 54, alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.2)'}}>
        <div style={{width: 420}} />
        {heights.map((h, i) => (
          <div key={h} style={{width: cw, textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 38, color: i === highlight ? P.goldHot : '#e9e3d6', background: i === highlight ? 'rgba(242,193,78,0.12)' : undefined}}>
            {h}
          </div>
        ))}
      </div>
      {rows.map((r) => {
        const dim = r.out !== undefined && f >= r.out ? 0.4 : 1;
        return (
          <div key={r.name} style={{display: 'flex', height: 78, alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.07)', opacity: dim}}>
            <div style={{width: 420, display: 'flex', alignItems: 'baseline', gap: 14}}>
              <span style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 42, color: r.accent ? P.goldHot : '#fff', letterSpacing: '0.03em'}}>{r.name}</span>
              <span style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 20, letterSpacing: '0.2em', color: '#a9a497'}}>{r.nat}</span>
            </div>
            {heights.map((_, i) => {
              const m = r.marks[i];
              if (!m) return <div key={i} style={{width: cw}} />;
              const q = tween(f, [m.at, m.at + 8], [0, 1], easeOut);
              const good = m.text.endsWith('O');
              return (
                <div key={i} style={{width: cw, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 900, fontSize: 40, letterSpacing: '0.2em', color: good ? '#7fe08a' : '#ff6b5e', opacity: q, transform: `scale(${1.6 - 0.6 * q})`}}>
                  {m.text}
                </div>
              );
            })}
            {r.out !== undefined && f >= r.out && <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 18, letterSpacing: '0.24em', color: '#ff6b5e'}}>OUT</div>}
          </div>
        );
      })}
      <div style={{marginTop: 12, fontFamily: FONT.caption, fontWeight: 700, fontSize: 15, letterSpacing: '0.2em', color: '#8a867c'}}>O = CLEARED · X = FAILED ATTEMPT</div>
    </div>
  );
};

/** A grid of dots, `lit` of them highlighted (e.g. 28 of 40 finalists). */
export const DotGrid: React.FC<{n: number; lit: number; at: number; cols?: number; x: number; y: number; r?: number; gap?: number; color?: string}> = ({n, lit, at, cols = 10, x, y, r = 26, gap = 74, color = P.gold}) => {
  const f = useCurrentFrame();
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      {Array.from({length: n}, (_, i) => {
        const cx = x + (i % cols) * gap;
        const cy = y + Math.floor(i / cols) * gap;
        const on = i < lit ? tween(f, [at + i * 1.6, at + i * 1.6 + 8], [0, 1], easeOut) : 0;
        const appear = tween(f, [at - 30 + i * 0.4, at - 20 + i * 0.4], [0, 1]);
        return (
          <g key={i} opacity={appear}>
            <circle cx={cx} cy={cy} r={r} fill="#2a2d36" />
            <circle cx={cx} cy={cy} r={r * on} fill={color} style={{filter: on > 0.5 ? `drop-shadow(0 0 8px ${color})` : undefined}} />
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ podium and medal */

export const Medal: React.FC<{x: number; y: number; r?: number; kind?: 'gold' | 'silver' | 'bronze'; spin?: number; glow?: number; ribbon?: boolean}> = ({x, y, r = 120, kind = 'gold', spin = 0, glow = 1, ribbon = true}) => {
  const c = kind === 'gold' ? ['#ffe9a3', '#e2b23c', '#9a6d14'] : kind === 'silver' ? ['#f4f6f8', '#b9c0c8', '#6e7782'] : ['#f2c29a', '#b8743f', '#6e3e1a'];
  const sx = Math.cos(spin);
  return (
    <g>
      {ribbon && (
        <g>
          <path d={`M ${x - r * 0.5} ${y - r * 3.2} L ${x - r * 0.15} ${y - r * 0.9} L ${x + r * 0.15} ${y - r * 0.9} L ${x - r * 0.1} ${y - r * 3.2} Z`} fill="#b3262c" />
          <path d={`M ${x + r * 0.5} ${y - r * 3.2} L ${x + r * 0.15} ${y - r * 0.9} L ${x - r * 0.15} ${y - r * 0.9} L ${x + r * 0.1} ${y - r * 3.2} Z`} fill="#1c6b47" />
        </g>
      )}
      <circle cx={x} cy={y} r={r * 1.7} fill={c[1]} opacity={0.18 * glow} style={{filter: 'blur(30px)'}} />
      <g transform={`translate(${x} ${y}) scale(${Math.max(0.08, Math.abs(sx))} 1)`}>
        <circle r={r} fill={c[2]} />
        <circle r={r * 0.94} fill={c[1]} />
        <circle r={r * 0.78} fill="none" stroke={c[0]} strokeWidth={r * 0.04} opacity={0.8} />
        {sx > 0 ? (
          <g fill="none" stroke={c[2]} strokeWidth={r * 0.05} strokeLinecap="round">
            {/* stylised laurel + rings motif (generic, no logo) */}
            <path d={`M ${-r * 0.5} ${r * 0.3} Q ${-r * 0.6} ${-r * 0.2} ${-r * 0.2} ${-r * 0.55}`} />
            <path d={`M ${r * 0.5} ${r * 0.3} Q ${r * 0.6} ${-r * 0.2} ${r * 0.2} ${-r * 0.55}`} />
            <text x={0} y={r * 0.16} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={800} fontSize={r * 0.42} fill={c[2]} stroke="none">
              1968
            </text>
          </g>
        ) : (
          <text x={0} y={r * 0.14} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={800} fontSize={r * 0.3} fill={c[2]}>
            MÉXICO
          </text>
        )}
        <ellipse cx={-r * 0.35} cy={-r * 0.4} rx={r * 0.35} ry={r * 0.15} fill="#fff" opacity={0.25} transform="rotate(-30)" />
      </g>
    </g>
  );
};

/** Three-step podium with athletes (front view) standing on it. */
export const Podium: React.FC<{frame: number; x?: number; y?: number; s?: number; looks: [Look, Look, Look]; exprs?: [Expression, Expression, Expression]; cheer?: number; medals?: number}> = ({frame, x = 960, y = 1000, s = 2.4, looks, exprs = ['joy', 'confident', 'confident'], cheer = 0, medals = 1}) => {
  const steps = [
    {dx: 0, h: 100, n: '1', look: looks[0], expr: exprs[0], m: 'gold' as const},
    {dx: -170, h: 70, n: '2', look: looks[1], expr: exprs[1], m: 'silver' as const},
    {dx: 170, h: 50, n: '3', look: looks[2], expr: exprs[2], m: 'bronze' as const},
  ];
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', overflow: 'visible'}}>
      {steps.map((st, i) => {
        const bx = x + st.dx * s;
        const top = y - st.h * s;
        return (
          <g key={i}>
            <rect x={bx - 82 * s} y={top} width={164 * s} height={st.h * s} fill={i === 0 ? '#f1efe8' : '#dcd6c8'} stroke="#8a857a" strokeWidth={2} />
            <text x={bx} y={top + st.h * s * 0.6} textAnchor="middle" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={36 * s} fill="#1c2b5a">
              {st.n}
            </text>
            <AthleteFront look={st.look} pose={{x: 0, cheer: i === 0 ? cheer : cheer * 0.2, bob: Math.sin(frame / 25 + i) * 0.4}} view="front" ox={bx} oy={top} s={s} expr={st.expr} blink={(frame + i * 31) % 100 < 4 ? 1 : 0} shadow={0} />
            {medals > 0 && (
              <g opacity={medals}>
                <Medal x={bx} y={top - 128 * s} r={6.5 * s} kind={st.m} ribbon={false} glow={0.4} />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

/* ------------------------------------------------------------------ science overlays */

/**
 * The body's mass split into segment points that drift together into one glowing centre of mass.
 * merge 0..1 (0 = points at their segments, 1 = all at the COM).
 */
export const MassMerge: React.FC<{pose: Pose; w: WorldMap; merge: number; frame: number; labels?: number}> = ({pose, w, merge, frame, labels = 0}) => {
  const pts = massPoints(pose);
  const com = centerOfMass(pose);
  const M = (q: Pt): Pt => [w.ox + q[0] * w.s, w.oy - q[1] * w.s];
  const c = M(com);
  const total = pts.reduce((a, [, m]) => a + m, 0);
  return (
    <g>
      {pts.map(([q, m], i) => {
        const a = M(q);
        const k = Math.min(1, Math.max(0, merge * 1.25 - (i % 5) * 0.05));
        const e = 1 - Math.pow(1 - k, 3);
        const px = a[0] + (c[0] - a[0]) * e;
        const py = a[1] + (c[1] - a[1]) * e;
        const r = (5 + 40 * Math.sqrt(m / total)) * (w.s / 3);
        return (
          <g key={i} opacity={1 - e * 0.85}>
            <line x1={a[0]} y1={a[1]} x2={px} y2={py} stroke={P.sci} strokeWidth={1.5} opacity={0.35} />
            <circle cx={px} cy={py} r={r} fill={P.sci} opacity={0.55} style={{filter: `drop-shadow(0 0 6px ${P.sci})`}} />
          </g>
        );
      })}
      <circle cx={c[0]} cy={c[1]} r={(16 + Math.sin(frame / 5) * 2) * Math.min(1.6, w.s / 3) * merge} fill={P.com} style={{filter: `drop-shadow(0 0 14px ${P.com})`}} />
      {labels > 0 && (
        <g opacity={labels}>
          <line x1={c[0] + 26} y1={c[1] - 10} x2={c[0] + 160} y2={c[1] - 90} stroke={P.com} strokeWidth={2} />
          <text x={c[0] + 170} y={c[1] - 96} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={28} fill="#ffd2c0" letterSpacing={3}>
            CENTRE OF MASS
          </text>
        </g>
      )}
    </g>
  );
};

/** An arrow (screen px) with a label; grows with p. */
export const Arrow: React.FC<{a: Pt; b: Pt; p?: number; color?: string; width?: number; label?: string; labelAt?: Pt; size?: number}> = ({a, b, p = 1, color = P.sciHot, width = 6, label, labelAt, size = 24}) => {
  if (p <= 0) return null;
  const e: Pt = [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p];
  const ang = Math.atan2(e[1] - a[1], e[0] - a[0]);
  const hl = 18 + width * 2;
  const h1: Pt = [e[0] - hl * Math.cos(ang - 0.45), e[1] - hl * Math.sin(ang - 0.45)];
  const h2: Pt = [e[0] - hl * Math.cos(ang + 0.45), e[1] - hl * Math.sin(ang + 0.45)];
  return (
    <g style={{filter: `drop-shadow(0 0 8px ${color})`}}>
      <line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={color} strokeWidth={width} strokeLinecap="round" />
      <path d={`M ${e[0]} ${e[1]} L ${h1[0]} ${h1[1]} L ${h2[0]} ${h2[1]} Z`} fill={color} />
      {label && p > 0.8 && (
        <text x={(labelAt ?? e)[0]} y={(labelAt ?? e)[1]} fontFamily="Inter, sans-serif" fontWeight={800} fontSize={size} fill={color} letterSpacing={2.5} opacity={(p - 0.8) * 5}>
          {label}
        </text>
      )}
    </g>
  );
};

/** Two framed panels side by side (split screen) with labels. */
export const Split: React.FC<{left: React.ReactNode; right: React.ReactNode; lLabel?: string; rLabel?: string; lColor?: string; rColor?: string; p?: number}> = ({left, right, lLabel, rLabel, lColor = '#9fb0c4', rColor = P.gold, p = 1}) => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 0, top: 0, width: 958, height: 1080, overflow: 'hidden', transform: `translateX(${(1 - p) * -200}px)`, opacity: p}}>
      <div style={{position: 'absolute', left: -481, top: 0, width: 1920, height: 1080}}>{left}</div>
    </div>
    <div style={{position: 'absolute', left: 962, top: 0, width: 958, height: 1080, overflow: 'hidden', transform: `translateX(${(1 - p) * 200}px)`, opacity: p}}>
      <div style={{position: 'absolute', left: -481, top: 0, width: 1920, height: 1080}}>{right}</div>
    </div>
    <div style={{position: 'absolute', left: 958, top: 0, width: 4, height: 1080, background: '#05070c'}} />
    {lLabel && <div style={{position: 'absolute', left: 70, top: 120, fontFamily: FONT.headline, fontWeight: 700, fontSize: 56, color: lColor, letterSpacing: '0.06em', textShadow: '0 4px 20px rgba(0,0,0,0.9)', opacity: p}}>{lLabel}</div>}
    {rLabel && <div style={{position: 'absolute', left: 1032, top: 120, fontFamily: FONT.headline, fontWeight: 700, fontSize: 56, color: rColor, letterSpacing: '0.06em', textShadow: '0 4px 20px rgba(0,0,0,0.9)', opacity: p}}>{rLabel}</div>}
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ maps */

/** Stylised western North America: Oregon and Mexico City with a travel arc. p 0..1 arc progress. */
export const TravelMap: React.FC<{p: number; frame: number; appear?: number}> = ({p, frame, appear = 1}) => {
  // hand-simplified coastline (Pacific coast from Washington to Central Mexico) in a 1920x1080 frame
  const coast = 'M 520 40 L 540 120 L 520 230 L 500 330 L 520 420 L 560 520 L 610 600 L 660 660 L 700 700 L 760 760 L 820 800 L 900 860 L 980 900 L 1060 960 L 1160 1000 L 1260 1040 L 1400 1080';
  const gulf = 'M 1900 560 L 1780 600 L 1680 660 L 1620 740 L 1560 820 L 1520 900 L 1530 980 L 1600 1040 L 1660 1080';
  const a: Pt = [610, 200];
  const b: Pt = [1290, 760];
  const ctl: Pt = [1200, 260];
  const bez = (t: number): Pt => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * ctl[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * ctl[1] + t * t * b[1]];
  const n = 50;
  const pts = Array.from({length: n + 1}, (_, i) => bez((i / n) * p));
  const tip = bez(p);
  const tip2 = bez(Math.min(1, p + 0.01));
  const ang = (Math.atan2(tip2[1] - tip[1], tip2[0] - tip[0]) * 180) / Math.PI;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 60% 50%, #1b2a3a, #070b12 85%)', opacity: appear}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={`${coast} L 1920 1080 L 1920 0 L 520 0 Z`} fill="#2a3b2e" opacity={0.55} />
        <path d={`${gulf} L 1920 1080 Z`} fill="#0d1622" />
        <path d={coast} fill="none" stroke="#c8b98a" strokeWidth={3} opacity={0.7} />
        <path d={gulf} fill="none" stroke="#c8b98a" strokeWidth={3} opacity={0.5} />
        {/* faint graticule */}
        {Array.from({length: 9}, (_, i) => (
          <line key={i} x1={0} x2={1920} y1={60 + i * 120} y2={60 + i * 120} stroke="#c8b98a" strokeOpacity={0.06} />
        ))}
        <text x={720} y={150} fontFamily="Cinzel, serif" fontWeight={800} fontSize={34} fill="#efe6d2" opacity={0.5} letterSpacing={10}>OREGON</text>
        <text x={980} y={520} fontFamily="Cinzel, serif" fontWeight={800} fontSize={44} fill="#efe6d2" opacity={0.25} letterSpacing={18}>UNITED STATES</text>
        <text x={760} y={860} fontFamily="Cinzel, serif" fontWeight={800} fontSize={40} fill="#efe6d2" opacity={0.25} letterSpacing={18}>MEXICO</text>
        <path d={`M ${pts.map((q) => q.join(' ')).join(' L ')}`} fill="none" stroke={P.gold} strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-frame * 1.5} />
        <circle cx={a[0]} cy={a[1]} r={10} fill={P.paper} />
        <text x={a[0] - 20} y={a[1] - 22} textAnchor="end" fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={32} fill={P.paper}>CORVALLIS</text>
        <g opacity={p > 0.97 ? 1 : 0.4}>
          <circle cx={b[0]} cy={b[1]} r={12 + (p > 0.97 ? Math.sin(frame / 5) * 4 : 0)} fill={P.gold} />
          <circle cx={b[0]} cy={b[1]} r={34} fill="none" stroke={P.gold} strokeWidth={2} opacity={0.6} />
          <text x={b[0] + 26} y={b[1] + 12} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={44} fill={P.goldHot}>MEXICO CITY</text>
        </g>
        {/* the plane */}
        <g transform={`translate(${tip[0]} ${tip[1]}) rotate(${ang})`}>
          <path d="M 26 0 L -10 -6 L -22 -26 L -30 -26 L -22 -4 L -34 -3 L -40 -12 L -46 -12 L -42 0 L -46 12 L -40 12 L -34 3 L -22 4 L -30 26 L -22 26 L -10 6 Z" fill="#fff" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Top-down Olympic stadium (aerial establishing shot): oval track, infield, packed stands, city around. */
export const AerialStadium: React.FC<{frame: number; zoom: number; rot?: number; dusk?: number}> = ({frame, zoom, rot = 0, dusk = 1}) => (
  <AbsoluteFill style={{background: '#1b1a22', overflow: 'hidden'}}>
    <AbsoluteFill style={{transform: `scale(${zoom}) rotate(${rot}deg)`, transformOrigin: '50% 50%'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}} viewBox="0 0 1920 1080">
        {/* city blocks */}
        {Array.from({length: 260}, (_, i) => {
          const x = random(`cb${i}`) * 3200 - 640;
          const y = random(`cy${i}`) * 2000 - 460;
          const dx = x - 960;
          const dy = y - 540;
          if ((dx * dx) / (620 * 620) + (dy * dy) / (420 * 420) < 1) return null;
          const lit = random(`cl${i}`) < 0.35 * dusk;
          return <rect key={i} x={x} y={y} width={40 + random(`cw${i}`) * 90} height={30 + random(`ch${i}`) * 70} fill={lit ? '#5a4a3a' : '#2c2a32'} stroke="#3a3842" strokeWidth={2} />;
        })}
        {/* stands ring */}
        <ellipse cx={960} cy={540} rx={600} ry={400} fill="#3a3340" />
        {Array.from({length: 1400}, (_, i) => {
          const a = random(`sa${i}`) * Math.PI * 2;
          const rr = 0.72 + random(`sr${i}`) * 0.26;
          const col = ['#e9e2d0', '#8a3a30', '#2f4f8a', '#c9a24a', '#3f6d4f', '#d9783a', '#f1efe8'][i % 7];
          const flash = random(`sf${i}-${Math.floor(frame / 3)}`) < 0.004 * dusk;
          return <circle key={i} cx={960 + Math.cos(a) * 600 * rr} cy={540 + Math.sin(a) * 400 * rr} r={flash ? 7 : 4} fill={flash ? '#fff' : col} opacity={flash ? 1 : 0.85} />;
        })}
        {/* track and infield */}
        <ellipse cx={960} cy={540} rx={430} ry={260} fill="#a8452f" />
        {Array.from({length: 6}, (_, i) => (
          <ellipse key={i} cx={960} cy={540} rx={430 - i * 12} ry={260 - i * 12} fill="none" stroke="#e6d6c6" strokeOpacity={0.35} strokeWidth={1.5} />
        ))}
        <ellipse cx={960} cy={540} rx={356} ry={186} fill="#3f7a3a" />
        <rect x={680} y={470} width={560} height={140} fill="#47873f" opacity={0.6} />
        {/* high jump fan at one end */}
        <path d="M 1220 480 L 1310 420 L 1310 560 Z" fill="#a8452f" />
        <rect x={1250} y={470} width={36} height={60} fill="#2f5aa0" />
        {/* floodlight towers */}
        {[[420, 190], [1500, 190], [420, 890], [1500, 890]].map(([x, y], i) => (
          <g key={i}>
            <rect x={x - 14} y={y - 14} width={28} height={28} fill="#d9d4c8" />
            <circle cx={x} cy={y} r={120} fill="#fff2cf" opacity={0.06 * dusk} style={{filter: 'blur(20px)'}} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
    <AbsoluteFill style={{background: `linear-gradient(180deg, rgba(255,140,60,${0.12 * dusk}), rgba(30,20,60,${0.25 * dusk}))`}} />
  </AbsoluteFill>
);

/* ------------------------------------------------------------------ the fish gag */

/** A cartoon fish flopping on the floorboards of a rowing boat (the nickname's metaphor). */
export const FishInBoat: React.FC<{frame: number; x?: number; y?: number; s?: number}> = ({frame, x = 960, y = 640, s = 1}) => {
  const hop = Math.abs(Math.sin(frame / 5.5));
  const arc = Math.sin(frame / 5.5) * 30;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute'}}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {/* water */}
        <path d={`M -900 120 Q -700 ${100 + Math.sin(frame / 12) * 10} -500 120 T -100 120 T 300 120 T 700 120 T 1100 120 L 1100 500 L -900 500 Z`} fill="#24506e" />
        {/* boat hull */}
        <path d="M -420 -20 L 420 -20 Q 380 130 250 150 L -250 150 Q -380 130 -420 -20 Z" fill="#8a5a34" stroke="#3a2414" strokeWidth={8} />
        <path d="M -400 10 L 400 10" stroke="#6e4426" strokeWidth={6} />
        <path d="M -380 50 L 380 50" stroke="#6e4426" strokeWidth={5} opacity={0.7} />
        <rect x={-420} y={-34} width={840} height={20} fill="#a8703f" stroke="#3a2414" strokeWidth={6} rx={6} />
        {/* the fish */}
        <g transform={`translate(0 ${-40 - hop * 120}) rotate(${arc})`}>
          <path d="M -90 0 Q -40 -48 40 -30 Q 80 -20 96 0 Q 80 20 40 30 Q -40 48 -90 0 Z" fill="#9ab8c8" stroke="#2a3a44" strokeWidth={6} />
          <path d="M -86 0 L -140 -40 L -126 0 L -140 40 Z" fill="#7a98a8" stroke="#2a3a44" strokeWidth={6} />
          <circle cx={58} cy={-8} r={9} fill="#fff" stroke="#2a3a44" strokeWidth={3} />
          <circle cx={60} cy={-8} r={4} fill="#1b1712" />
          <path d="M 84 10 Q 74 14 70 8" fill="none" stroke="#2a3a44" strokeWidth={4} />
          <path d="M -20 -36 Q 0 -60 20 -36" fill="#7a98a8" stroke="#2a3a44" strokeWidth={4} />
        </g>
        {/* splash droplets */}
        {hop < 0.15 &&
          Array.from({length: 6}, (_, i) => <circle key={i} cx={-60 + i * 24} cy={-30 - random(`d${i}${Math.floor(frame / 6)}`) * 40} r={5} fill="#cfe8f6" opacity={0.8} />)}
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ pits */

/** Landing-area comparison card art: old sand/sawdust pit vs foam mattress (world-space-free, screen px). */
export const PitIcon: React.FC<{kind: 'sand' | 'foam'; x: number; y: number; w?: number}> = ({kind, x, y, w = 520}) =>
  kind === 'sand' ? (
    <g>
      <rect x={x - w / 2} y={y - 40} width={w} height={60} fill="#c9a96e" rx={6} />
      {Array.from({length: 60}, (_, i) => <circle key={i} cx={x - w / 2 + random(`sp${i}`) * w} cy={y - 34 + random(`sq${i}`) * 50} r={2 + random(`sr${i}`) * 3} fill={i % 3 ? '#a8864c' : '#7a5f30'} />)}
      <rect x={x - w / 2 - 10} y={y + 20} width={w + 20} height={14} fill="#6e5530" />
    </g>
  ) : (
    <g>
      <rect x={x - w / 2} y={y - 150} width={w} height={170} fill="#2f5aa0" rx={18} />
      <rect x={x - w / 2} y={y - 150} width={w} height={34} fill="#3f6cb8" rx={16} />
      {Array.from({length: 4}, (_, i) => <line key={i} x1={x - w / 2 + (i + 1) * (w / 5)} x2={x - w / 2 + (i + 1) * (w / 5)} y1={y - 116} y2={y + 20} stroke="#24467e" strokeWidth={4} />)}
    </g>
  );
