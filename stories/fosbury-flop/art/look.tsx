import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {clamp, easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import type {ReelLook} from '../../../src/engine/ReelShell';

/** Story palette: Olympic gold accent, cool science blue, warm film. */
export const P = {
  gold: '#f2c14e',
  goldHot: '#ffe08a',
  red: '#d24b3e',
  navy: '#1c2b5a',
  sci: '#4fd1ff',
  sciHot: '#b8f1ff',
  com: '#ff6b3d',
  paper: '#efe6d2',
  ink: '#1b1712',
  orange: '#d8692b',
};

export const LOOK: ReelLook = {
  highlight: '#ffd35c',
  highlightDim: 'rgba(255,211,92,0.4)',
  highlightGlow: 'rgba(255,180,60,0.7)',
  grade: 'linear-gradient(180deg, rgba(40,30,60,0.10) 0%, rgba(0,0,0,0) 40%, rgba(60,30,10,0.10) 100%)',
};

/** Per-era colour treatment for a whole shot (CSS filter on the shot container). */
export type Era = 'film' | 'sepia' | 'warm' | 'olympic' | 'science' | 'modern' | 'none';
export const ERA_FILTER: Record<Era, string | undefined> = {
  film: 'saturate(0.82) contrast(1.06) sepia(0.12)',
  sepia: 'sepia(0.75) saturate(0.7) contrast(1.08) brightness(0.96)',
  warm: 'saturate(0.9) sepia(0.18) contrast(1.04)',
  olympic: 'saturate(1.05) contrast(1.12)',
  science: undefined,
  modern: 'saturate(1.12) contrast(1.05)',
  none: undefined,
};
export const Grade: React.FC<{era: Era; children: React.ReactNode}> = ({era, children}) => <AbsoluteFill style={{filter: ERA_FILTER[era]}}>{children}</AbsoluteFill>;

/** Small honest label: reenactments are never presented as archival footage. */
export const Provenance: React.FC<{text?: string; opacity?: number}> = ({text = 'ANIMATED RECREATION', opacity = 1}) => (
  <div style={{position: 'absolute', left: 56, top: 48, opacity: 0.75 * opacity, fontFamily: FONT.caption, fontWeight: 700, fontSize: 17, letterSpacing: '0.3em', color: '#f3ead9', padding: '7px 14px', border: '1px solid rgba(243,234,217,0.35)', background: 'rgba(0,0,0,0.25)'}}>
    {text}
  </div>
);

/** Chapter card: thin rules, small kicker, big title. */
export const ChapterCard: React.FC<{kicker: string; title: string; from: number; to: number; color?: string}> = ({kicker, title, from, to, color = P.gold}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 24], [0, 1], easeOut);
  const o = p * tween(f, [to - 12, to], [1, 0]);
  if (o <= 0.001) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: o}}>
      <div style={{width: 520 * p, height: 2, background: `linear-gradient(90deg, transparent, ${color}, transparent)`}} />
      <div style={{marginTop: 26, fontFamily: FONT.caption, fontWeight: 700, fontSize: 24, letterSpacing: '0.5em', color}}>{kicker}</div>
      <div style={{marginTop: 14, fontFamily: FONT.reveal, fontWeight: 800, fontSize: 92, letterSpacing: `${0.04 + (1 - p) * 0.2}em`, color: '#f6efe2', textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>{title}</div>
      <div style={{marginTop: 26, width: 520 * p, height: 2, background: `linear-gradient(90deg, transparent, ${color}, transparent)`}} />
    </AbsoluteFill>
  );
};

/** Open-loop question card ("Why would anyone jump backward?"). */
export const Question: React.FC<{text: string; from: number; to: number; y?: number; size?: number}> = ({text, from, to, y = 140, size = 64}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 16], [0, 1], easeOut);
  const o = p * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 0, textAlign: 'center', opacity: o, transform: `translateY(${(1 - p) * 20}px)`}}>
      <span style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: size, color: '#fff', letterSpacing: '0.03em', textShadow: '0 6px 30px rgba(0,0,0,0.9)', padding: '6px 26px', borderLeft: `6px solid ${P.gold}`}}>{text}</span>
    </div>
  );
};

/** Lower third: name + descriptor, with a colour stripe. */
export const LowerThird: React.FC<{name: string; sub: string; from: number; to: number; color?: string; x?: number; y?: number; align?: 'left' | 'right'}> = ({name, sub, from, to, color = P.gold, x = 120, y = 760, align = 'left'}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 18], [0, 1], easeOut);
  const o = tween(f, [to - 10, to], [1, 0]);
  if (f < from || o <= 0) return null;
  const side: React.CSSProperties = align === 'left' ? {left: x} : {right: x};
  return (
    <div style={{position: 'absolute', top: y, ...side, opacity: o, textAlign: align}}>
      <div style={{display: 'flex', flexDirection: align === 'left' ? 'row' : 'row-reverse', alignItems: 'stretch', gap: 18}}>
        <div style={{width: 8, background: color, transform: `scaleY(${p})`, transformOrigin: 'top'}} />
        <div style={{overflow: 'hidden'}}>
          <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 58, color: '#fff', letterSpacing: '0.04em', transform: `translateY(${(1 - p) * 100}%)`, textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>{name}</div>
          <div style={{fontFamily: FONT.caption, fontWeight: 700, fontSize: 22, color, letterSpacing: '0.28em', marginTop: 4, opacity: tween(f, [from + 8, from + 24], [0, 1])}}>{sub}</div>
        </div>
      </div>
    </div>
  );
};

/** Words that land one by one at given frames (kinetic typography). */
export const KineticWords: React.FC<{words: {text: string; at: number; accent?: boolean}[]; to: number; y?: number; size?: number; gap?: number; stack?: boolean}> = ({words, to, y = 400, size = 110, gap = 34, stack = false}) => {
  const f = useCurrentFrame();
  const out = tween(f, [to - 10, to], [1, 0]);
  if (f < words[0].at - 2 || out <= 0) return null;
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 0, display: 'flex', flexDirection: stack ? 'column' : 'row', justifyContent: 'center', alignItems: 'center', gap, opacity: out}}>
      {words.map((w, i) => {
        const p = interpolate(f, [w.at, w.at + 8], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        return (
          <div
            key={i}
            style={{
              fontFamily: FONT.headline,
              fontWeight: 700,
              fontSize: size,
              textTransform: 'uppercase',
              color: w.accent ? P.goldHot : '#f6efe4',
              opacity: p,
              transform: `scale(${1.35 - 0.35 * p})`,
              filter: `blur(${(1 - p) * 10}px)`,
              letterSpacing: '0.03em',
              textShadow: w.accent ? '0 0 30px rgba(255,190,80,0.6), 0 6px 26px rgba(0,0,0,0.85)' : '0 6px 26px rgba(0,0,0,0.85)',
            }}
          >
            {w.text}
          </div>
        );
      })}
    </div>
  );
};

/** Animated number (counts between values). */
export const Counter: React.FC<{from: number; to: number; at: number; dur?: number; format: (v: number) => string; style?: React.CSSProperties}> = ({from, to, at, dur = 30, format, style}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [at, at + dur], [from, to], {...clamp, easing: Easing.out(Easing.cubic)});
  return <span style={style}>{format(v)}</span>;
};

/** Vertical measuring ruler (screen space) with labelled ticks. y0: screen y of `min`, pxPerUnit. */
export const Ruler: React.FC<{x: number; y0: number; min: number; max: number; step: number; px: number; label: (v: number) => string; color?: string; opacity?: number}> = ({x, y0, min, max, step, px, label, color = '#f3ead9', opacity = 1}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', opacity}}>
    <line x1={x} x2={x} y1={y0} y2={y0 - (max - min) * px} stroke={color} strokeWidth={2} opacity={0.7} />
    {Array.from({length: Math.floor((max - min) / step) + 1}, (_, i) => {
      const v = min + i * step;
      const y = y0 - (v - min) * px;
      return (
        <g key={i}>
          <line x1={x} x2={x + (i % 2 ? 14 : 26)} y1={y} y2={y} stroke={color} strokeWidth={2} opacity={0.8} />
          {i % 2 === 0 && (
            <text x={x + 36} y={y + 8} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={22} fill={color} opacity={0.85}>
              {label(v)}
            </text>
          )}
        </g>
      );
    })}
  </svg>
);

/** Competition results board: rows reveal one by one at `at[i]`. */
export const ResultsBoard: React.FC<{title: string; rows: {cells: string[]; at: number; accent?: boolean; dim?: boolean}[]; from: number; to: number; x?: number; y?: number; widths?: number[]}> = ({title, rows, from, to, x = 1060, y = 260, widths = [90, 380, 130, 160]}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 18], [0, 1], easeOut);
  const o = tween(f, [to - 12, to], [1, 0]);
  if (f < from || o <= 0) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o * p, transform: `translateX(${(1 - p) * 40}px)`, background: 'rgba(8,10,16,0.82)', border: '1px solid rgba(255,255,255,0.12)', padding: '26px 30px', backdropFilter: 'blur(6px)'}}>
      <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 22, letterSpacing: '0.32em', color: P.gold, marginBottom: 16}}>{title}</div>
      {rows.map((r, i) => {
        const q = tween(f, [r.at, r.at + 12], [0, 1], easeOut);
        return (
          <div key={i} style={{display: 'flex', alignItems: 'center', height: 62, opacity: q * (r.dim ? 0.45 : 1), transform: `translateY(${(1 - q) * 14}px)`, borderTop: i ? '1px solid rgba(255,255,255,0.08)' : undefined}}>
            {r.cells.map((c, k) => (
              <div key={k} style={{width: widths[k], fontFamily: k === 1 ? FONT.headline : FONT.caption, fontWeight: 700, fontSize: k === 1 ? 36 : 28, color: r.accent ? P.goldHot : '#f1ebdf', letterSpacing: k === 1 ? '0.04em' : '0.06em', textAlign: k >= 2 ? 'right' : 'left'}}>
                {c}
              </div>
            ))}
          </div>
        );
      })}
    </div>
  );
};

/** A 1960s newspaper clipping (styled as an illustration, not a reproduction of a real page). */
export const Clipping: React.FC<{masthead: string; date: string; headline: string; deck?: string; x: number; y: number; rot?: number; w?: number; from: number; to: number}> = ({masthead, date, headline, deck, x, y, rot = -3, w = 620, from, to}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 16], [0, 1], easeOut);
  const o = tween(f, [to - 10, to], [1, 0]);
  if (f < from || o <= 0) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        opacity: o,
        transform: `rotate(${rot}deg) scale(${1.2 - 0.2 * p}) translateY(${(1 - p) * -40}px)`,
        background: 'linear-gradient(160deg, #efe6cf, #e1d4b4)',
        boxShadow: '0 20px 50px rgba(0,0,0,0.6)',
        padding: '22px 28px 26px',
        color: P.ink,
        clipPath: 'polygon(0 1%, 4% 0, 12% 1.2%, 30% 0.2%, 55% 1.4%, 78% 0.4%, 100% 1.2%, 99.4% 40%, 100% 99%, 70% 99.6%, 40% 98.8%, 12% 100%, 0 99%, 0.6% 55%)',
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', borderBottom: `3px double ${P.ink}`, paddingBottom: 6, fontFamily: FONT.serif, fontWeight: 700, fontSize: 20, letterSpacing: '0.12em'}}>
        <span>{masthead}</span>
        <span>{date}</span>
      </div>
      <div style={{marginTop: 12, fontFamily: FONT.serif, fontWeight: 700, fontSize: 54, lineHeight: 1.02}}>{headline}</div>
      {deck && <div style={{marginTop: 10, fontFamily: FONT.serifItalic, fontSize: 26, lineHeight: 1.2}}>{deck}</div>}
      <div style={{marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10}}>
        {Array.from({length: 18}, (_, i) => (
          <div key={i} style={{height: 6, background: 'rgba(27,23,18,0.25)', width: `${70 + ((i * 37) % 30)}%`}} />
        ))}
      </div>
      <div style={{marginTop: 12, fontFamily: FONT.caption, fontSize: 12, letterSpacing: '0.2em', opacity: 0.55}}>ILLUSTRATION</div>
    </div>
  );
};

/** Stylised Oregon outline (simplified) with labelled city pins revealed at given frames. */
export const OregonMap: React.FC<{x: number; y: number; s?: number; pins: {name: string; px: number; py: number; at: number; accent?: boolean}[]; from: number; to: number}> = ({x, y, s = 1, pins, from, to}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 30], [0, 1], easeOut);
  const o = tween(f, [to - 12, to], [1, 0]);
  if (f < from || o <= 0) return null;
  // simplified outline in a 600 x 420 box (north up)
  const d = 'M 40 40 L 70 20 L 120 30 L 150 50 L 300 46 L 420 40 L 560 36 L 520 110 L 560 160 L 556 400 L 40 400 L 22 330 L 30 240 L 18 160 L 34 100 Z';
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', opacity: o}}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <path d={d} fill="rgba(240,226,190,0.08)" stroke={P.paper} strokeWidth={3} strokeDasharray={2400} strokeDashoffset={2400 * (1 - p)} />
        <text x={300} y={230} textAnchor="middle" fontFamily="Cinzel, serif" fontWeight={800} fontSize={44} fill={P.paper} opacity={0.35 * p} letterSpacing={14}>
          OREGON
        </text>
        {pins.map((pin) => {
          const q = tween(f, [pin.at, pin.at + 12], [0, 1], easeOut);
          return (
            <g key={pin.name} opacity={q} transform={`translate(${pin.px} ${pin.py})`}>
              <circle r={10 + (1 - q) * 30} fill="none" stroke={pin.accent ? P.gold : P.paper} strokeWidth={2} opacity={1 - q * 0.6} />
              <circle r={7} fill={pin.accent ? P.gold : P.paper} />
              <text x={16} y={8} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={30} fill={pin.accent ? P.goldHot : P.paper} letterSpacing={2}>
                {pin.name}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

/** Letterbox bars for the climactic sequences (amount 0..1). */
export const Letterbox: React.FC<{amount: number}> = ({amount}) =>
  amount <= 0 ? null : (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 110 * amount, background: '#000'}} />
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 110 * amount, background: '#000'}} />
    </AbsoluteFill>
  );

/** "SLOW MOTION" style corner indicator (for slow-mo / freeze frames). */
export const SpeedTag: React.FC<{text: string; opacity: number}> = ({text, opacity}) =>
  opacity <= 0 ? null : (
    <div style={{position: 'absolute', right: 60, top: 50, opacity, fontFamily: FONT.caption, fontWeight: 800, fontSize: 20, letterSpacing: '0.34em', color: '#fff', display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 12, height: 12, borderRadius: 6, background: P.red}} />
      {text}
    </div>
  );

/** Simple white flash. */
export const FlashFrame: React.FC<{at: number; dur?: number; color?: string; peak?: number}> = ({at, dur = 10, color = '#fff', peak = 0.9}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 2, at + dur], [0, peak, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} /> : null;
};
