/**
 * Overlay + prop kit for scenes 8-10 (Florence, the return, the legacy). Scene-relative frames throughout.
 * Text here is our summary/illustration, never a quotation.
 */
import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {clamp, easeOut, tween} from '../../../src/engine/fx';
import {FONT} from '../../../src/engine/theme';
import {Box, Cyl, mat, type V3} from '../../../src/library/three/core';
import {MONA_IMG} from '../../../src/library/three/Painting3D';
import {P, PHOTO} from './look';

/* ---------------------------------------------------------------- 3D props */

/** Hand magnifying glass (lens faces +z). */
export const Magnifier: React.FC<{position?: V3; rotation?: V3}> = ({position, rotation}) => (
  <group position={position} rotation={rotation}>
    <mesh material={mat('#b08a46', 0.3, 0.9)}>
      <torusGeometry args={[0.045, 0.006, 8, 24]} />
    </mesh>
    <mesh material={mat('#dfeef0', 0.05, 0.2)}>
      <circleGeometry args={[0.045, 24]} />
    </mesh>
    <Cyl r={0.008} h={0.1} position={[0, -0.095, 0]} m={mat('#2a1a10', 0.6)} />
  </group>
);

/** A folded letter sheet held in the hand. */
export const LetterSheet: React.FC<{position?: V3; rotation?: V3}> = ({position, rotation}) => (
  <group position={position} rotation={rotation}>
    <Box s={[0.16, 0.22, 0.003]} m={mat('#ece2c8', 0.9)} cast={false} />
    {Array.from({length: 7}, (_, i) => (
      <Box key={i} s={[0.11 - (i % 3) * 0.015, 0.006, 0.001]} position={[-0.005, 0.07 - i * 0.022, 0.002]} m={mat('#3a2e24', 0.9)} cast={false} />
    ))}
  </group>
);

/* ---------------------------------------------------------------- 2D cards */

const useIn = (from: number, to: number, len = 16) => {
  const f = useCurrentFrame();
  const p = tween(f, [from, from + len], [0, 1], easeOut);
  const o = tween(f, [from - 1, from], [0, 1]) * tween(f, [to - 10, to], [1, 0]);
  return {f, p, o};
};

/** The 1913 letter shown as a summary (not a transcription): aged paper, handwritten-style lines, the signature. */
export const LetterCard: React.FC<{from: number; to: number; lines: {text: string; at: number}[]; sign?: string; signAt?: number; x?: number; y?: number}> = ({from, to, lines, sign, signAt = 0, x = 1270, y = 120}) => {
  const {f, p, o} = useIn(from, to);
  if (o <= 0.001) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 560, opacity: o, transform: `rotate(${2 - p * 1}deg) translateY(${(1 - p) * 40}px)`, background: 'linear-gradient(160deg, #efe4c6, #d9c79d)', boxShadow: '0 24px 60px rgba(0,0,0,0.65)', padding: '30px 36px 34px', color: P.ink}}>
      <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 15, letterSpacing: '0.3em', opacity: 0.6}}>THE LETTER · IN SUMMARY</div>
      <div style={{marginTop: 6, height: 2, background: 'rgba(26,20,14,0.35)'}} />
      {lines.map((l, i) => {
        const k = tween(f, [l.at, l.at + 14], [0, 1], easeOut);
        return (
          <div key={i} style={{marginTop: 18, fontFamily: FONT.hand, fontSize: 44, lineHeight: 1.05, opacity: k, transform: `translateX(${(1 - k) * 18}px)`}}>
            {l.text}
          </div>
        );
      })}
      {sign && (
        <div style={{marginTop: 26, textAlign: 'right', fontFamily: FONT.hand, fontSize: 60, color: '#5a1a12', opacity: tween(f, [signAt, signAt + 16], [0, 1])}}>
          <span style={{fontFamily: FONT.caption, fontSize: 14, fontWeight: 800, letterSpacing: '0.24em', color: P.ink, opacity: 0.55, marginRight: 14}}>SIGNED</span>
          {sign}
        </div>
      )}
    </div>
  );
};

/** Fact card: kicker + title + lines (each line can come in on its own frame). */
export const InfoCard: React.FC<{from: number; to: number; kicker?: string; title: string; lines?: {text: string; at: number}[]; x?: number; y?: number; w?: number; align?: 'left' | 'right'}> = ({
  from,
  to,
  kicker,
  title,
  lines = [],
  x = 120,
  y = 150,
  w = 640,
  align = 'left',
}) => {
  const {f, p, o} = useIn(from, to);
  if (o <= 0.001) return null;
  const side: React.CSSProperties = align === 'left' ? {left: x} : {right: x};
  return (
    <div style={{position: 'absolute', top: y, ...side, width: w, opacity: o, transform: `translateX(${(1 - p) * (align === 'left' ? -40 : 40)}px)`, background: 'rgba(10,8,6,0.72)', borderLeft: `6px solid ${P.gold}`, padding: '24px 30px 26px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
      {kicker && <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 18, letterSpacing: '0.34em', color: P.gold}}>{kicker}</div>}
      <div style={{marginTop: kicker ? 8 : 0, fontFamily: FONT.headline, fontWeight: 700, fontSize: 52, lineHeight: 1.02, color: '#fff', letterSpacing: '0.02em'}}>{title}</div>
      {lines.map((l, i) => {
        const k = tween(f, [l.at, l.at + 12], [0, 1], easeOut);
        return (
          <div key={i} style={{marginTop: 12, fontFamily: FONT.caption, fontWeight: 600, fontSize: 26, lineHeight: 1.25, color: '#efe6d4', opacity: k, transform: `translateY(${(1 - k) * 10}px)`}}>
            {l.text}
          </div>
        );
      })}
    </div>
  );
};

/* ---------------------------------------------------------------- Italian tour map */

const ITALY =
  'M 760 140 L 860 120 L 980 150 L 1060 140 L 1120 200 L 1060 250 L 1020 300 L 1050 360 L 1110 430 L 1180 500 L 1240 560 L 1300 600 L 1380 650 L 1430 700 L 1470 760 L 1420 790 L 1380 760 L 1360 820 L 1310 880 L 1270 860 L 1280 800 L 1230 740 L 1150 680 L 1080 620 L 1010 560 L 960 480 L 920 400 L 860 340 L 800 300 L 740 260 L 720 200 Z';

/** Florence → Rome → Milan → Paris: the painting's farewell tour, December 1913. */
export const TourMap: React.FC<{from: number; to: number; stops: {name: string; xy: [number, number]; at: number; note?: string}[]}> = ({from, to, stops}) => {
  const {f, o} = useIn(from, to, 14);
  if (o <= 0.001) return null;
  const draw = tween(f, [from, from + 30], [0, 1], easeOut);
  return (
    <AbsoluteFill style={{opacity: o, background: 'radial-gradient(circle at 50% 45%, #2a2218, #0b0907 75%)'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <path d={ITALY} fill="rgba(239,228,203,0.07)" stroke={P.paper} strokeWidth={3} strokeDasharray={4000} strokeDashoffset={4000 * (1 - draw)} strokeLinejoin="round" />
        {stops.map((s, i) => {
          if (i === 0) return null;
          const a = stops[i - 1].xy;
          const b = s.xy;
          const k = tween(f, [s.at - 18, s.at], [0, 1], easeOut);
          const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
          const mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * 0.18;
          const my = (a[1] + b[1]) / 2 - (b[0] - a[0]) * 0.18;
          return <path key={i} d={`M ${a[0]} ${a[1]} Q ${mx} ${my} ${b[0]} ${b[1]}`} fill="none" stroke={P.gold} strokeWidth={5} strokeDasharray={len * 1.3} strokeDashoffset={len * 1.3 * (1 - k)} strokeLinecap="round" />;
        })}
        {stops.map((s, i) => {
          const k = tween(f, [s.at, s.at + 10], [0, 1], easeOut);
          return (
            <g key={'d' + i} opacity={k}>
              <circle cx={s.xy[0]} cy={s.xy[1]} r={12 + (1 - k) * 20} fill={P.gold} />
              <text x={s.xy[0] + (s.xy[0] < 700 ? -24 : 26)} y={s.xy[1] + 12} textAnchor={s.xy[0] < 700 ? 'end' : 'start'} fontFamily="Oswald, sans-serif" fontWeight={700} fontSize={46} fill="#fff">
                {s.name}
              </text>
              {s.note && (
                <text x={s.xy[0] + (s.xy[0] < 700 ? -24 : 26)} y={s.xy[1] + 44} textAnchor={s.xy[0] < 700 ? 'end' : 'start'} fontFamily="Inter, sans-serif" fontWeight={700} fontSize={20} letterSpacing={4} fill={P.gold}>
                  {s.note}
                </text>
              )}
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 120, top: 120, fontFamily: FONT.caption, fontWeight: 800, fontSize: 22, letterSpacing: '0.4em', color: P.gold}}>DECEMBER 1913 – JANUARY 1914</div>
      <div style={{position: 'absolute', left: 120, top: 160, fontFamily: FONT.headline, fontWeight: 700, fontSize: 72, color: '#fff'}}>THE JOURNEY HOME</div>
      <div style={{position: 'absolute', left: 120, top: 760, fontFamily: FONT.caption, fontWeight: 600, fontSize: 18, letterSpacing: '0.2em', color: P.paper, opacity: 0.5}}>SIMPLIFIED MAP · NOT TO SCALE</div>
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- timeline */

/** Horizontal timeline: points appear one by one. */
export const TimelineBar: React.FC<{from: number; to: number; points: {label: string; sub: string; at: number; x: number; hot?: boolean}[]; y?: number}> = ({from, to, points, y = 640}) => {
  const {f, o} = useIn(from, to);
  if (o <= 0.001) return null;
  const line = tween(f, [from, from + 40], [0, 1], easeOut);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 160, top: y, width: 1600 * line, height: 4, background: `linear-gradient(90deg, ${P.gold}, ${P.goldHot})`, boxShadow: '0 0 20px rgba(255,200,100,0.6)'}} />
      {points.map((pt, i) => {
        const k = tween(f, [pt.at, pt.at + 14], [0, 1], easeOut);
        return (
          <div key={i} style={{position: 'absolute', left: pt.x - 200, top: y - 130, width: 400, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * 20}px)`}}>
            <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: pt.hot ? 76 : 62, color: pt.hot ? P.goldHot : '#fff', textShadow: '0 6px 24px rgba(0,0,0,0.9)'}}>{pt.label}</div>
            <div style={{margin: '14px auto 0', width: 22, height: 22, borderRadius: 11, background: pt.hot ? P.goldHot : '#fff', boxShadow: pt.hot ? '0 0 26px rgba(255,210,120,0.9)' : 'none'}} />
            <div style={{marginTop: 18, fontFamily: FONT.caption, fontWeight: 700, fontSize: 22, letterSpacing: '0.16em', color: '#efe6d4', textShadow: '0 4px 14px rgba(0,0,0,0.9)'}}>{pt.sub}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------------------------------------------------------- reproductions montage */

export type ReproKind = 'poster' | 'book' | 'ad' | 'souvenir' | 'meme';

/** One reproduction of the painting: the public-domain image dressed as a poster, a book cover, an ad, a souvenir mug, a meme. */
const Repro: React.FC<{kind: ReproKind; label: string}> = ({kind, label}) => {
  const img = <Img src={staticFile(MONA_IMG)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 30%'}} />;
  if (kind === 'poster')
    return (
      <div style={{width: 360, height: 520, background: '#111', padding: 16, boxShadow: '0 20px 50px rgba(0,0,0,0.6)'}}>
        <div style={{height: 400}}>{img}</div>
        <div style={{marginTop: 14, fontFamily: FONT.reveal, fontWeight: 800, fontSize: 34, color: '#f3ead9', textAlign: 'center', letterSpacing: '0.1em'}}>{label}</div>
      </div>
    );
  if (kind === 'book')
    return (
      <div style={{width: 340, height: 480, background: '#6a1416', padding: '28px 26px', boxShadow: '12px 20px 50px rgba(0,0,0,0.6)', borderLeft: '14px solid #4a0c0e'}}>
        <div style={{fontFamily: FONT.reveal, fontWeight: 800, fontSize: 34, color: P.goldHot, textAlign: 'center', lineHeight: 1.1}}>{label}</div>
        <div style={{margin: '22px auto 0', width: 220, height: 300, border: `4px solid ${P.gold}`}}>{img}</div>
      </div>
    );
  if (kind === 'ad')
    return (
      <div style={{width: 420, height: 460, background: '#f2e8d0', padding: 18, boxShadow: '0 20px 50px rgba(0,0,0,0.6)', display: 'flex', gap: 16}}>
        <div style={{width: 200, height: '100%'}}>{img}</div>
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
          <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 54, color: P.red, lineHeight: 0.95}}>{label}</div>
          <div style={{marginTop: 14, height: 6, background: 'rgba(0,0,0,0.25)'}} />
          <div style={{marginTop: 8, height: 6, width: '70%', background: 'rgba(0,0,0,0.25)'}} />
        </div>
      </div>
    );
  if (kind === 'souvenir')
    return (
      <div style={{position: 'relative', width: 380, height: 360}}>
        <div style={{position: 'absolute', left: 20, top: 20, width: 280, height: 320, borderRadius: '18px 18px 40px 40px', background: 'linear-gradient(90deg, #d8d4cc, #fff 40%, #cfcac0)', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', overflow: 'hidden', padding: '40px 60px'}}>
          <div style={{width: '100%', height: 200, borderRadius: 8, overflow: 'hidden'}}>{img}</div>
          <div style={{marginTop: 10, fontFamily: FONT.caption, fontWeight: 800, fontSize: 18, letterSpacing: '0.2em', color: '#333', textAlign: 'center'}}>{label}</div>
        </div>
        <div style={{position: 'absolute', left: 280, top: 90, width: 90, height: 150, borderRadius: '0 60px 60px 0', border: '22px solid #e8e4dc', borderLeft: 'none'}} />
      </div>
    );
  return (
    <div style={{width: 420, height: 480, background: '#000', boxShadow: '0 20px 50px rgba(0,0,0,0.6)', position: 'relative', overflow: 'hidden'}}>
      {img}
      {['top', 'bottom'].map((s) => (
        <div key={s} style={{position: 'absolute', left: 0, right: 0, [s]: 14, textAlign: 'center', fontFamily: 'Impact, Oswald, sans-serif', fontWeight: 700, fontSize: 46, color: '#fff', WebkitTextStroke: '2px #000', letterSpacing: '0.02em'}}>
          {s === 'top' ? label : '…'}
        </div>
      ))}
    </div>
  );
};

/** Reproductions pile up across the frame, one per spoken word. */
export const ReproMontage: React.FC<{from: number; to: number; items: {kind: ReproKind; label: string; at: number; x: number; y: number; rot: number}[]}> = ({from, to, items}) => {
  const f = useCurrentFrame();
  const o = tween(f, [to - 12, to], [1, 0]);
  if (f < from - 1 || o <= 0.001) return null;
  return (
    <AbsoluteFill style={{opacity: o}}>
      {items.map((it, i) => {
        const k = tween(f, [it.at, it.at + 10], [0, 1], easeOut);
        if (k <= 0) return null;
        const drift = interpolate(f, [it.at, to], [0, 1], clamp);
        return (
          <div key={i} style={{position: 'absolute', left: it.x, top: it.y, opacity: Math.min(1, k * 1.5), transform: `translate(-50%, -50%) rotate(${it.rot + (1 - k) * 12}deg) scale(${1.5 - 0.5 * k + drift * 0.04})`}}>
            <Repro kind={it.kind} label={it.label} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/** Split screen: archival photo (left) vs. a 3D shot (right) with labels. */
export const SplitLabel: React.FC<{from: number; to: number; left: string; right: string; leftSub?: string; rightSub?: string; rightAt?: number}> = ({from, to, left, right, leftSub, rightSub, rightAt}) => {
  const {f, o} = useIn(from, to);
  if (o <= 0.001) return null;
  const ra = rightAt ?? from + 20;
  const k2 = tween(f, [ra, ra + 14], [0, 1], easeOut);
  const lab = (t: string, s: string | undefined, x: number, k: number) => (
    <div style={{position: 'absolute', left: x, top: 90, width: 900, textAlign: 'center', opacity: k}}>
      <div style={{fontFamily: FONT.headline, fontWeight: 700, fontSize: 80, color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,0.9)'}}>{t}</div>
      {s && <div style={{fontFamily: FONT.caption, fontWeight: 800, fontSize: 22, letterSpacing: '0.3em', color: P.gold, textShadow: '0 4px 14px rgba(0,0,0,0.9)'}}>{s}</div>}
    </div>
  );
  return (
    <AbsoluteFill style={{opacity: o}}>
      {lab(left, leftSub, 30, 1)}
      {lab(right, rightSub, 990, k2)}
      <div style={{position: 'absolute', left: 958, top: 0, bottom: 0, width: 4, background: P.gold, boxShadow: '0 0 20px rgba(255,200,100,0.6)'}} />
    </AbsoluteFill>
  );
};

/** Full-bleed archival still (for split screens): cover-fit photo with a slow push and a sepia treatment. */
export const PhotoPlate: React.FC<{file: string; from: number; to: number; x?: number; w?: number; objectPosition?: string}> = ({file, from, to, x = 0, w = 1920, objectPosition}) => {
  const {f, o} = useIn(from, to, 12);
  if (o <= 0.001) return null;
  const z = 1.04 + 0.06 * interpolate(f, [from, to], [0, 1], clamp);
  return (
    <div style={{position: 'absolute', left: x, top: 0, width: w, height: 1080, overflow: 'hidden', opacity: o}}>
      <Img src={staticFile(PHOTO + file)} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition, transform: `scale(${z})`, filter: 'sepia(0.45) contrast(1.08) brightness(0.9)'}} />
    </div>
  );
};
