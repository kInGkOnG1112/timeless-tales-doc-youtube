/**
 * 2D overlay kit for the Mona Lisa documentary: palette, honest labels, date stamps, titles,
 * newspaper headlines and archival photo cards. All frame-driven (useCurrentFrame), scene-relative frames.
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {clamp, easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import type {ReelLook} from '../../../src/engine/ReelShell';

export const P = {
  gold: '#e8b85a',
  goldHot: '#ffd98a',
  red: '#b8352a',
  blue: '#7fa6d6',
  night: '#0b1424',
  paper: '#efe4cb',
  ink: '#1a140e',
  green: '#7fb26a',
};

export const LOOK: ReelLook = {
  highlight: '#ffcf6a',
  highlightDim: 'rgba(255,207,106,0.4)',
  highlightGlow: 'rgba(255,170,60,0.65)',
  grade: 'linear-gradient(180deg, rgba(30,24,40,0.10) 0%, rgba(0,0,0,0) 45%, rgba(70,40,10,0.12) 100%)',
};

export const PHOTO = 'stories/mona-lisa-theft/historical-photos/';

/** Per-era treatment of a shot. */
export type Era = 'film' | 'night' | 'sepia' | 'warm' | 'modern' | 'none';
export const ERA_FILTER: Record<Era, string | undefined> = {
  film: 'saturate(0.85) contrast(1.06) sepia(0.14)',
  night: 'saturate(0.8) contrast(1.08) brightness(0.95)',
  sepia: 'sepia(0.7) saturate(0.7) contrast(1.08)',
  warm: 'saturate(0.92) sepia(0.2) contrast(1.04)',
  modern: 'saturate(1.08) contrast(1.04)',
  none: undefined,
};
export const Grade: React.FC<{era: Era; children: React.ReactNode}> = ({era, children}) => <AbsoluteFill style={{filter: ERA_FILTER[era]}}>{children}</AbsoluteFill>;

/** Honest label: every staged moment is a reconstruction, never archival footage. */
export const Provenance: React.FC<{text?: string; opacity?: number}> = ({text = 'DRAMATIZED RECONSTRUCTION', opacity = 1}) =>
  opacity <= 0 ? null : (
    <div style={{position: 'absolute', left: 56, top: 48, opacity: 0.72 * opacity, fontFamily: FONT.caption, fontWeight: 700, fontSize: 16, letterSpacing: '0.3em', color: '#f3ead9', padding: '7px 14px', border: '1px solid rgba(243,234,217,0.35)', background: 'rgba(0,0,0,0.28)'}}>
      {text}
    </div>
  );

/** Date / place stamp, typewriter reveal. */
export const DateCard: React.FC<{date: string; place?: string; from: number; to: number; y?: number; x?: number; align?: 'left' | 'center'; size?: number}> = ({
  date,
  place,
  from,
  to,
  y = 140,
  x = 120,
  align = 'left',
  size = 74,
}) => {
  const f = useCurrentFrame();
  const o = tween(f, [from, from + 10], [0, 1]) * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  const n = Math.floor(tween(f, [from, from + date.length * 1.6], [0, date.length], (q) => q));
  return (
    <div style={{position: 'absolute', top: y, ...(align === 'left' ? {left: x} : {left: 0, right: 0, textAlign: 'center'}), opacity: o}}>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: size, color: '#fff', letterSpacing: '0.08em', textShadow: '0 6px 30px rgba(0,0,0,0.85)'}}>
        {date.slice(0, n)}
        <span style={{opacity: f % 16 < 8 ? 1 : 0, color: P.gold}}>▌</span>
      </div>
      {place && <div style={{marginTop: 8, fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, letterSpacing: '0.4em', color: P.gold, opacity: tween(f, [from + 14, from + 26], [0, 1])}}>{place}</div>}
    </div>
  );
};

/** Big slammed statement. */
export const Slam: React.FC<{text: string; at: number; to: number; y?: number; size?: number; color?: string; sub?: string; font?: string}> = ({text, at, to, y = 400, size = 150, color = '#fff', sub, font}) => {
  const f = useCurrentFrame();
  const p = tween(f, [at, at + 7], [0, 1], easeOut);
  const o = tween(f, [at - 1, at], [0, 1]) * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  const shake = f - at < 10 && f >= at ? Math.sin(f * 3.1) * (10 - (f - at)) * 0.8 : 0;
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 0, textAlign: 'center', opacity: o, transform: `translate(${shake}px, ${shake * 0.6}px) scale(${1.8 - 0.8 * p})`}}>
      <div style={{fontFamily: font ?? FONT.headline, fontWeight: 700, fontSize: size, color, letterSpacing: '0.04em', lineHeight: 1, textShadow: '0 0 50px rgba(255,190,80,0.4), 0 10px 40px rgba(0,0,0,0.9)'}}>{text}</div>
      {sub && <div style={{marginTop: 16, fontFamily: FONT.caption, fontWeight: 800, fontSize: 26, letterSpacing: '0.4em', color: P.gold, opacity: tween(f, [at + 10, at + 22], [0, 1])}}>{sub}</div>}
    </div>
  );
};

/** Name + descriptor lower third. */
export const LowerThird: React.FC<{name: string; sub: string; from: number; to: number; color?: string; x?: number; y?: number; align?: 'left' | 'right'}> = ({
  name,
  sub,
  from,
  to,
  color = P.gold,
  x = 120,
  y = 700,
  align = 'left',
}) => {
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
          <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 56, color: '#fff', letterSpacing: '0.04em', transform: `translateY(${(1 - p) * 100}%)`, textShadow: '0 4px 20px rgba(0,0,0,0.8)'}}>{name}</div>
          <div style={{fontFamily: FONT.caption, fontWeight: 700, fontSize: 21, color, letterSpacing: '0.26em', marginTop: 4, opacity: tween(f, [from + 8, from + 24], [0, 1])}}>{sub}</div>
        </div>
      </div>
    </div>
  );
};

/** Film title card: gold rules, kicker, big serif title. */
export const TitleCard: React.FC<{kicker?: string; title: string; sub?: string; from: number; to: number; y?: number; size?: number}> = ({kicker, title, sub, from, to, y, size = 96}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 28], [0, 1], easeOut);
  const o = p * tween(f, [to - 14, to], [1, 0]);
  if (o <= 0.001) return null;
  return (
    <AbsoluteFill style={{alignItems: 'center', justifyContent: y === undefined ? 'center' : 'flex-start', paddingTop: y, opacity: o}}>
      <div style={{width: 640 * p, height: 2, background: `linear-gradient(90deg, transparent, ${P.gold}, transparent)`}} />
      {kicker && <div style={{marginTop: 24, fontFamily: FONT.caption, fontWeight: 700, fontSize: 24, letterSpacing: '0.5em', color: P.gold}}>{kicker}</div>}
      <div
        style={{
          marginTop: 14,
          maxWidth: 1600,
          textAlign: 'center',
          fontFamily: FONT.reveal,
          fontWeight: 800,
          fontSize: size,
          lineHeight: 1.08,
          letterSpacing: `${0.03 + (1 - p) * 0.15}em`,
          color: '#f6efe2',
          textShadow: '0 6px 30px rgba(0,0,0,0.85)',
        }}
      >
        {title}
      </div>
      {sub && <div style={{marginTop: 16, fontFamily: FONT.serifItalic, fontSize: 40, color: '#e9dcc2', opacity: tween(f, [from + 16, from + 34], [0, 1])}}>{sub}</div>}
      <div style={{marginTop: 24, width: 640 * p, height: 2, background: `linear-gradient(90deg, transparent, ${P.gold}, transparent)`}} />
    </AbsoluteFill>
  );
};

/** A newspaper front page that drops in, spinning to a stop (classic headline montage). Text is our illustration, not a quotation. */
export const Paper: React.FC<{
  masthead: string;
  date: string;
  headline: string;
  deck?: string;
  at: number;
  to: number;
  x?: number;
  y?: number;
  rot?: number;
  w?: number;
  spin?: boolean;
  lang?: 'fr' | 'en' | 'it';
}> = ({masthead, date, headline, deck, at, to, x = 960, y = 470, rot = -4, w = 760, spin = true}) => {
  const f = useCurrentFrame();
  const p = tween(f, [at, at + 16], [0, 1], easeOut);
  const o = tween(f, [at - 1, at], [0, 1]) * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  const turn = spin ? (1 - p) * 540 : 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - w / 2,
        top: y - w * 0.62,
        width: w,
        opacity: o,
        transform: `rotate(${rot + turn}deg) scale(${0.2 + 0.8 * p})`,
        background: 'linear-gradient(160deg, #f1e7cf, #dfd0ad)',
        boxShadow: '0 24px 60px rgba(0,0,0,0.65)',
        padding: '22px 30px 26px',
        color: P.ink,
      }}
    >
      <div style={{textAlign: 'center', fontFamily: FONT.reveal, fontWeight: 800, fontSize: 64, letterSpacing: '0.06em', lineHeight: 1}}>{masthead}</div>
      <div style={{display: 'flex', justifyContent: 'space-between', borderTop: `2px solid ${P.ink}`, borderBottom: `3px double ${P.ink}`, marginTop: 8, padding: '4px 0', fontFamily: FONT.serif, fontWeight: 700, fontSize: 17, letterSpacing: '0.12em'}}>
        <span>{date}</span>
        <span>PARIS</span>
      </div>
      <div style={{marginTop: 12, textAlign: 'center', fontFamily: FONT.serif, fontWeight: 700, fontSize: 60, lineHeight: 1.0, textTransform: 'uppercase'}}>{headline}</div>
      {deck && <div style={{marginTop: 10, textAlign: 'center', fontFamily: FONT.serifItalic, fontSize: 27, lineHeight: 1.2}}>{deck}</div>}
      <div style={{marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 9}}>
        {Array.from({length: 28}, (_, i) => (
          <div key={i} style={{height: 6, background: 'rgba(27,23,18,0.28)', width: `${68 + ((i * 37) % 32)}%`}} />
        ))}
      </div>
      <div style={{marginTop: 12, fontFamily: FONT.caption, fontSize: 11, letterSpacing: '0.24em', opacity: 0.5}}>ILLUSTRATIVE FRONT PAGE</div>
    </div>
  );
};

/** Archival photograph (public domain) with a caption and credit line; slow push-in. */
export const Archival: React.FC<{
  file: string;
  caption: string;
  credit?: string;
  from: number;
  to: number;
  x?: number;
  y?: number;
  w?: number;
  rot?: number;
  zoom?: number;
  fit?: 'contain' | 'cover';
  h?: number;
  objectPosition?: string;
}> = ({file, caption, credit = 'Public domain · Wikimedia Commons', from, to, x = 960, y = 500, w = 760, rot = 0, zoom = 0.06, fit = 'cover', h, objectPosition}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 18], [0, 1], easeOut);
  const o = p * tween(f, [to - 12, to], [1, 0]);
  if (o <= 0.001) return null;
  const z = 1 + zoom * interpolate(f, [from, to], [0, 1], clamp);
  const hh = h ?? w * 1.1;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - hh / 2, width: w, opacity: o, transform: `rotate(${rot}deg) translateY(${(1 - p) * 30}px)`}}>
      <div style={{background: '#ece3cf', padding: 14, paddingBottom: 54, boxShadow: '0 26px 70px rgba(0,0,0,0.7)'}}>
        <div style={{width: '100%', height: hh, overflow: 'hidden', background: '#111'}}>
          <Img src={staticFile(PHOTO + file)} style={{width: '100%', height: '100%', objectFit: fit, objectPosition, transform: `scale(${z})`, filter: 'sepia(0.25) contrast(1.05)'}} />
        </div>
        <div style={{position: 'absolute', left: 18, right: 18, bottom: 10, fontFamily: FONT.serif, fontWeight: 700, fontSize: 21, color: P.ink, lineHeight: 1.1}}>
          {caption}
          <div style={{fontFamily: FONT.caption, fontWeight: 700, fontSize: 11, letterSpacing: '0.18em', opacity: 0.6, marginTop: 3}}>{credit.toUpperCase()}</div>
        </div>
      </div>
    </div>
  );
};

/** Corner "ARCHIVAL PHOTO" label, the counterpart to Provenance. */
export const ArchiveTag: React.FC<{opacity?: number}> = ({opacity = 1}) => <Provenance text="ARCHIVAL PHOTOGRAPH" opacity={opacity} />;

/** Letterbox bars (amount 0..1). */
export const Letterbox: React.FC<{amount: number}> = ({amount}) =>
  amount <= 0 ? null : (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 120 * amount, background: '#000'}} />
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 120 * amount, background: '#000'}} />
    </AbsoluteFill>
  );

/** Flash frame. */
export const FlashFrame: React.FC<{at: number; dur?: number; color?: string; peak?: number}> = ({at, dur = 10, color = '#fff', peak = 0.9}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 2, at + dur], [0, peak, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} /> : null;
};

/** Freeze-frame treatment: a white flash, desaturation and a red "FREEZE" corner tag while `on`. */
export const FreezeTag: React.FC<{text?: string; opacity: number}> = ({text = 'FREEZE', opacity}) =>
  opacity <= 0 ? null : (
    <div style={{position: 'absolute', right: 60, top: 50, opacity, fontFamily: FONT.caption, fontWeight: 800, fontSize: 20, letterSpacing: '0.34em', color: '#fff', display: 'flex', alignItems: 'center', gap: 12}}>
      <div style={{width: 12, height: 12, borderRadius: 6, background: P.red}} />
      {text}
    </div>
  );

/** Black fade in/out over a shot (cinematic dips). */
export const Dip: React.FC<{at: number; len?: number}> = ({at, len = 16}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at - len, at, at + len], [0, 1, 0], clamp);
  return o > 0 ? <AbsoluteFill style={{background: '#000', opacity: o}} /> : null;
};

/** A statement that lands, then gets struck through in red ("NO ARMED GUARDS"). */
export const Nope: React.FC<{text: string; at: number; to: number; strikeAt?: number; y?: number; size?: number}> = ({text, at, to, strikeAt, y = 380, size = 120}) => {
  const f = useCurrentFrame();
  const p = tween(f, [at, at + 6], [0, 1], easeOut);
  const o = tween(f, [at - 1, at], [0, 1]) * tween(f, [to - 6, to], [1, 0]);
  if (o <= 0.001) return null;
  const s = tween(f, [strikeAt ?? at + 10, (strikeAt ?? at + 10) + 7], [0, 1], easeOut);
  return (
    <div style={{position: 'absolute', top: y, left: 0, right: 0, textAlign: 'center', opacity: o, transform: `scale(${1.25 - 0.25 * p})`}}>
      <span style={{position: 'relative', display: 'inline-block', fontFamily: FONT.headline, fontWeight: 700, fontSize: size, color: '#fff', letterSpacing: '0.05em', lineHeight: 1, textShadow: '0 10px 40px rgba(0,0,0,0.9)'}}>
        {text}
        <span style={{position: 'absolute', left: -14, top: '52%', height: size * 0.09, width: `calc(${s * 100}% + 28px)`, background: P.red, boxShadow: '0 0 20px rgba(184,53,42,0.6)', transform: 'rotate(-2deg)'}} />
      </span>
    </div>
  );
};

/** Clock face with spinning hands and an hours counter (time passing). */
export const HoursClock: React.FC<{from: number; to: number; hours: number; label: string; sub?: string; x?: number; y?: number}> = ({from, to, hours, label, sub, x = 1440, y = 300}) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + 14], [0, 1], easeOut);
  const o = p * tween(f, [to - 10, to], [1, 0]);
  if (o <= 0.001) return null;
  const h = tween(f, [from + 6, to - 16], [0, hours]);
  const minA = h * 360;
  const hrA = h * 30;
  return (
    <div style={{position: 'absolute', left: x - 180, top: y - 180, width: 360, opacity: o, transform: `scale(${0.85 + 0.15 * p})`, textAlign: 'center'}}>
      <svg width={360} height={300} viewBox="-150 -150 300 300">
        <circle r={128} fill="rgba(10,8,6,0.78)" stroke={P.gold} strokeWidth={5} />
        {Array.from({length: 12}, (_, i) => (
          <line key={i} x1={0} y1={-112} x2={0} y2={i % 3 ? -102 : -94} stroke="#efe4cb" strokeWidth={i % 3 ? 3 : 6} transform={`rotate(${i * 30})`} />
        ))}
        <line x1={0} y1={10} x2={0} y2={-62} stroke="#efe4cb" strokeWidth={9} strokeLinecap="round" transform={`rotate(${hrA})`} />
        <line x1={0} y1={14} x2={0} y2={-98} stroke={P.gold} strokeWidth={5} strokeLinecap="round" transform={`rotate(${minA})`} />
        <circle r={8} fill={P.gold} />
      </svg>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 64, color: '#fff', letterSpacing: '0.04em', textShadow: '0 6px 24px rgba(0,0,0,0.9)'}}>
        {Math.floor(h)} {label}
      </div>
      {sub && <div style={{marginTop: 6, fontFamily: FONT.caption, fontWeight: 800, fontSize: 19, letterSpacing: '0.24em', color: P.gold}}>{sub}</div>}
    </div>
  );
};
