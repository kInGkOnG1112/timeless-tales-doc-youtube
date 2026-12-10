import React, {useMemo} from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import type {EngineTiming, TimelineWord} from './timing';
import {C, FONT} from './theme';
import {clamp} from './fx';

type Word = TimelineWord;
type Chunk = {words: Word[]; from: number; to: number; scene: number};

// 16:9 frame: one line of up to ~6 words across the lower third
const MAX_WORDS = 6;
const MAX_CHARS = 34;

/** Split each narration phrase into short readable chunks timed by word timestamps. */
const buildChunks = ({TIMELINE, f}: EngineTiming): Chunk[] => {
  const chunks: Chunk[] = [];
  TIMELINE.phrases.forEach((_, pi) => {
    const ws = TIMELINE.words.filter((w) => w.phrase === pi);
    let cur: Word[] = [];
    const flush = () => {
      if (cur.length) chunks.push({words: cur, from: 0, to: 0, scene: cur[0].scene});
      cur = [];
    };
    ws.forEach((w, i) => {
      const len = cur.map((x) => x.text).join(' ').length + w.text.length;
      if (cur.length >= MAX_WORDS || (cur.length > 0 && len > MAX_CHARS)) flush();
      cur.push(w);
      // break after commas/ellipsis to keep natural phrasing
      if (/[,…]$|\.\.\.$/.test(w.text) && i < ws.length - 1) flush();
    });
    flush();
  });
  chunks.forEach((c) => (c.from = f(c.words[0].start) - 3));
  chunks.forEach((c, i) => {
    const lastEnd = f(c.words[c.words.length - 1].end) + 10;
    const next = chunks[i + 1];
    c.to = next ? Math.min(lastEnd, next.from) : lastEnd;
    if (next && next.from - lastEnd < 8) c.to = next.from; // avoid flicker on tiny gaps
  });
  return chunks;
};

/** Caption highlight styling; defaults are the warm amber of the first stories. */
export type CaptionLook = {highlight?: string; highlightDim?: string; highlightGlow?: string};

/** Word-by-word narration captions in the lower safe zone of the 1920x1080 frame (clear of YouTube's player bar). */
export const Captions: React.FC<{timing: EngineTiming; hiddenScenes?: number[]; hiddenPhrases?: number[]; bottom?: number; look?: CaptionLook}> = ({timing, hiddenScenes = [], hiddenPhrases = [], bottom = 96, look = {}}) => {
  const hlColor = look.highlight ?? C.highlight;
  const hlDim = look.highlightDim ?? 'rgba(255,198,92,0.38)';
  const hlGlow = look.highlightGlow ?? 'rgba(255,170,60,0.75)';
  const {f} = timing;
  const frame = useCurrentFrame();
  const chunks = useMemo(() => buildChunks(timing), [timing]);
  const chunk = chunks.find((c) => frame >= c.from && frame < c.to);
  if (!chunk || hiddenScenes.includes(chunk.scene) || hiddenPhrases.includes(chunk.words[0].phrase)) return null;
  const inP = interpolate(frame, [chunk.from, chunk.from + 6], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const outP = interpolate(frame, [chunk.to - 5, chunk.to], [1, 0], clamp);
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <div
        style={{
          position: 'absolute',
          left: 240,
          right: 240,
          bottom,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'baseline',
          columnGap: 22,
          rowGap: 4,
          opacity: inP * outP,
          transform: `translateY(${(1 - inP) * 18}px)`,
        }}
      >
        {chunk.words.map((w, i) => {
          const ws = f(w.start);
          const spoken = frame >= ws - 1;
          const pop = interpolate(frame, [ws - 1, ws + 3, ws + 9], [0.92, 1.06, 1], {...clamp, easing: Easing.out(Easing.quad)});
          const hl = w.hl;
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                fontFamily: FONT.caption,
                fontWeight: 900,
                fontSize: 58,
                lineHeight: 1.12,
                letterSpacing: '-0.01em',
                textTransform: 'uppercase',
                color: hl ? (spoken ? hlColor : hlDim) : spoken ? '#ffffff' : 'rgba(255,255,255,0.36)',
                transform: `scale(${spoken ? pop : 0.96})`,
                WebkitTextStroke: '2px rgba(0,0,0,0.55)',
                paintOrder: 'stroke fill',
                textShadow: hl && spoken
                  ? `0 0 22px ${hlGlow}, 0 4px 14px rgba(0,0,0,0.95)`
                  : '0 4px 14px rgba(0,0,0,0.95), 0 0 2px rgba(0,0,0,0.9)',
              }}
            >
              {w.text}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
