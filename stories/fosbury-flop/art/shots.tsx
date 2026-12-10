import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {f, scene, TIMELINE, type SceneId, word as wordAt} from '../timing';

/**
 * Narration-anchored cutting. Every shot starts on a spoken phrase (or a spoken word), never on a typed
 * frame number, so re-timing the voiceover re-syncs the whole edit.
 */
export const phrasesIn = (id: SceneId) => {
  const si = TIMELINE.scenes.findIndex((s) => s.id === id);
  const S = scene(id);
  return TIMELINE.phrases
    .filter((p) => p.scene === si)
    .map((p) => ({text: p.text, from: f(p.start) - S.from, to: f(p.end) - S.from, start: p.start, end: p.end}));
};

/** Scene-relative frame of the first occurrence of `w` inside the scene (optionally after phrase n). */
export const wordIn = (id: SceneId, w: string, afterPhrase = 0, end = false) => {
  const S = scene(id);
  const ph = phrasesIn(id)[afterPhrase];
  const t0 = ph ? ph.start - 0.05 : S.start;
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const hit = TIMELINE.words.find((x) => norm(x.text) === norm(w) && x.start >= t0);
  if (!hit) throw new Error(`word "${w}" not found in scene ${id} after phrase ${afterPhrase}`);
  void wordAt;
  return f(end ? hit.end : hit.start) - S.from;
};

export type CutSpec = {
  /** phrase index (scene-relative) the shot starts on, or {frame} for a scene-relative frame */
  at: number | {frame: number};
  /** frames before the phrase to cut (default 6) */
  lead?: number;
  fade?: number;
  render: (t: number, dur: number) => React.ReactNode;
};

/** Lays out a scene's shots back to back; each runs until the next starts (last one to the scene end). */
export const Cuts: React.FC<{id: SceneId; cuts: CutSpec[]; tail?: number}> = ({id, cuts, tail = 8}) => {
  const S = scene(id);
  const ph = phrasesIn(id);
  const starts = cuts.map((c, i) => (i === 0 ? 0 : typeof c.at === 'number' ? Math.max(0, ph[c.at].from - (c.lead ?? 6)) : c.at.frame));
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {cuts.map((c, i) => {
        const from = starts[i];
        const to = i + 1 < cuts.length ? starts[i + 1] : S.dur + tail;
        const fade = c.fade ?? (i === 0 ? 0 : 6);
        return (
          <Shot key={i} from={from} to={to} fadeIn={fade} fadeOut={i + 1 < cuts.length ? (cuts[i + 1].fade ?? 6) : 0} blur={fade > 8}>
            {(t, dur) => (
              <Sequence from={from} layout="none">
                {c.render(t, dur)}
              </Sequence>
            )}
          </Shot>
        );
      })}
    </AbsoluteFill>
  );
};

/** Distance (cm) → running phase (one full stride cycle ≈ 4.2 m at sprint). */
export const strideAt = (xcm: number, cycle = 420) => xcm / cycle;
/** Simple eased progress helper. */
export const prog = (t: number, a: number, b: number) => Math.max(0, Math.min(1, (t - a) / Math.max(1, b - a)));
export const smooth = (x: number) => x * x * (3 - 2 * x);

/** Looping jump time: repeats the plant-to-landing cycle (pre = seconds before take-off, rest = pause after). */
export const loopTau = (t: number, T: number, speed = 0.5, pre = 0.25, rest = 0.5, start = 0) => {
  const cyc = pre + T + rest;
  const s = Math.max(0, ((t - start) * speed) / 30);
  return -pre + (s % cyc);
};
