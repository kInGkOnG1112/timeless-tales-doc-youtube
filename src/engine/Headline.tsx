import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {C, FONT} from './theme';
import {clamp, noise1} from './fx';
import {usePortrait} from './canvas';

type Variant = 'impact' | 'rise' | 'serif';

/**
 * Cinematic storytelling headline (separate from narration captions).
 * impact: slams in with blur/scale/letter-spacing collapse; rise: masked line rise; serif: elegant fade.
 */
export const Headline: React.FC<{
  lines: string[];
  from: number;
  to: number;
  y?: number;
  size?: number;
  variant?: Variant;
  accent?: number[]; // indexes of lines tinted amber
  align?: 'center' | 'left';
  color?: string;
  font?: string;
  weight?: number;
  stagger?: number;
  tracking?: number;
  /** accent line colour + glow (default warm amber) and the plain lines' glow */
  accentColor?: string;
  accentGlow?: string;
  glow?: string;
  /** set false to keep the text's own case (e.g. "1950s") */
  uppercase?: boolean;
}> = ({lines, from, to, y, size, variant = 'impact', accent = [], align = 'center', color = '#f6efe4', font, weight = 700, stagger = 5, tracking = 0.03, accentColor = C.amberHot, accentGlow = '0 0 28px rgba(255,170,80,0.65), 0 0 80px rgba(255,140,40,0.35)', glow = '0 0 30px rgba(255,220,180,0.18)', uppercase = true}) => {
  const frame = useCurrentFrame();
  const portrait = usePortrait();
  // defaults: 16:9 titles sit in the upper third; portrait (doc-reels) stories keep their original placement
  y ??= portrait ? 560 : 170;
  size ??= portrait ? 120 : 112;
  const pad = portrait ? 80 : 200;
  if (frame < from - 2 || frame > to + 14) return null;
  const exit = interpolate(frame, [to, to + 12], [1, 0], {...clamp, easing: Easing.in(Easing.quad)});
  const exitBlur = interpolate(frame, [to, to + 12], [0, 10], clamp);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          top: y,
          left: pad,
          right: pad,
          display: 'flex',
          flexDirection: 'column',
          alignItems: align === 'center' ? 'center' : 'flex-start',
          gap: size * 0.08,
          opacity: exit,
          filter: exitBlur > 0.1 ? `blur(${exitBlur}px)` : undefined,
          transform: `translateY(${(1 - exit) * -30}px)`,
        }}
      >
        {lines.map((line, i) => {
          const s = from + i * stagger;
          const local = frame - s;
          let style: React.CSSProperties = {};
          if (variant === 'impact') {
            const p = interpolate(local, [0, 9], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
            const settle = interpolate(local, [9, 70], [1, 1.04], clamp);
            const shake = local >= 0 && local < 10 ? noise1(local * 3, i) * (10 - local) * 0.9 : 0;
            style = {
              opacity: p,
              transform: `translate(${shake}px, 0) scale(${(1.45 - 0.45 * p) * settle})`,
              filter: `blur(${(1 - p) * 16}px)`,
              letterSpacing: `${tracking + (1 - p) * 0.3}em`,
            };
          } else if (variant === 'rise') {
            const p = interpolate(local, [0, 16], [0, 1], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
            style = {transform: `translateY(${(1 - p) * 110}%)`, opacity: Math.min(1, p * 1.6), letterSpacing: `${tracking}em`};
          } else {
            const p = interpolate(local, [0, 22], [0, 1], {...clamp, easing: Easing.out(Easing.quad)});
            style = {opacity: p, filter: `blur(${(1 - p) * 8}px)`, letterSpacing: `${tracking + (1 - p) * 0.1}em`, transform: `translateY(${(1 - p) * 14}px)`};
          }
          const isAccent = accent.includes(i);
          return (
            <div key={i} style={{overflow: variant === 'rise' ? 'hidden' : 'visible', padding: variant === 'rise' ? '0 10px 6px' : 0}}>
              <div
                style={{
                  fontFamily: font ?? FONT.headline,
                  fontWeight: weight,
                  fontSize: size,
                  lineHeight: 1.02,
                  textTransform: uppercase ? 'uppercase' : 'none',
                  textAlign: align,
                  color: isAccent ? accentColor : color,
                  textShadow: isAccent ? `${accentGlow}, 0 6px 24px rgba(0,0,0,0.85)` : `${glow}, 0 6px 26px rgba(0,0,0,0.9)`,
                  whiteSpace: 'pre-wrap',
                  ...style,
                }}
              >
                {line}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Thin animated rule + small kicker label, used under headlines. */
export const Kicker: React.FC<{text: string; from: number; to: number; y: number; color?: string; textColor?: string}> = ({text, from, to, y, color = C.amber, textColor = 'rgba(255,225,190,0.85)'}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [from, from + 18], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const o = p * interpolate(frame, [to, to + 10], [1, 0], clamp);
  if (o <= 0) return null;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div style={{position: 'absolute', top: y, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o}}>
        <div style={{width: 220 * p, height: 2, background: `linear-gradient(90deg, transparent, ${color}, transparent)`}} />
        <div style={{marginTop: 18, fontFamily: FONT.caption, fontWeight: 700, fontSize: 26, letterSpacing: '0.42em', color: textColor, textTransform: 'uppercase'}}>
          {text}
        </div>
      </div>
    </AbsoluteFill>
  );
};
