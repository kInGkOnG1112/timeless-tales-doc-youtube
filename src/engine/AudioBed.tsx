import React from 'react';
import {Audio, interpolate, Sequence, staticFile} from 'remotion';
import type {EngineTiming} from './timing';
import {clamp} from './fx';

/** One-shot sound effect at an absolute frame. `dur` (frames) trims it with a 12-frame fade. */
export type Cue = {file: string; at: number; volume?: number; dur?: number};
/** Looping ambience bed between two absolute frames. */
export type Bed = {file: string; from: number; to: number; volume: number; fadeIn?: number; fadeOut?: number};
/**
 * Music shaping (absolute frames).
 *  hush:  interpolation points for a multiplier, e.g. dip before a breakthrough, silence before a reveal.
 *  swell: boost after the reveal: [at, at+20, end] → [values[0], values[1], 1].
 */
export type MusicShape = {
  file?: string;
  hush?: {frames: number[]; values: number[]};
  swell?: {at: number; values: [number, number]; end: number};
  base?: number; // level under speech (default 0.22, then capped by MUSIC_UNDER_SPEECH_DB)
  open?: number; // extra level between lines (default 0.3)
  /** Multi-track score: each file starts at absolute frame `at` (fades `fade` frames at both ends). Replaces `file`. */
  tracks?: {file: string; at: number; to?: number; fade?: number; gain?: number}[];
};

export const sfx = (id: string) => `sound-effects/${id}.mp3`;

/** 0..1: how much narration is being spoken around frame `fr` (used for ducking). */
const speechEnvelope = (timing: EngineTiming, fr: number) => {
  const t = fr / 30;
  let v = 0;
  for (const w of timing.TIMELINE.words) {
    if (t < w.start - 0.6 || t > w.end + 0.8) continue;
    v = Math.max(v, interpolate(t, [w.start - 0.35, w.start - 0.05, w.end + 0.1, w.end + 0.6], [0, 1, 1, 0], clamp));
  }
  return v;
};

/**
 * HOUSE STANDARD (since Episode 8): the voiceover is never changed in level (it plays from a dual-mono stereo copy at
 * volume 1), and SFX, beds and music are mixed present, 8 / 12 / 10 dB under the voice while it speaks. Earlier
 * stories used 11 / 15 / 13 dB with the voice 3 dB down. Keep clarity by placing cues, never by turning the voice down.
 *
 * Voice-first ceilings, in dB relative to the voiceover's active loudness (npm run scan measures every file).
 * Under speech an SFX may reach at most VO − SFX_UNDER_SPEECH_DB, in the gaps between lines VO − SFX_IN_GAPS_DB;
 * ambience beds at most VO − BED_UNDER_SPEECH_DB under speech. Quiet cues are never boosted, only loud ones capped.
 * The SFX ceiling under speech is a shared budget: when n cues overlap a word, each gets 10·log10(n) dB less.
 */
export const SFX_UNDER_SPEECH_DB = 8;
export const SFX_IN_GAPS_DB = 0;
export const BED_UNDER_SPEECH_DB = 12;
export const BED_IN_GAPS_DB = 3;
/** A mono voiceover lands in the stereo mix at −3 dB (pan law); the stereo copy lands at its own level. Ceilings use that level. */
const voPanDb = (timing: EngineTiming) => (timing.VO_STEREO ? 0 : 3);
/** Music: at most VO − 10 dB under speech (judged by the score's loudness at that moment); in the gaps up to the voice's level. */
export const MUSIC_UNDER_SPEECH_DB = 10;
export const MUSIC_IN_GAPS_DB = 0;

/**
 * Multiplier (≤ 1) that keeps `file` played at `volume` under the voice-first ceiling at absolute frame `fr`.
 * `stack`: how many sounds share the under-speech budget at that frame. `lvl`: the file's loudness (dB) to assume.
 */
export const ceilingGain = (timing: EngineTiming, file: string, volume: number, fr: number, under: number, gaps: number, stack = 1, lvl = timing.level(file)) => {
  if (lvl === undefined || volume <= 0) return 1;
  const env = speechEnvelope(timing, fr);
  const ceiling = timing.VO_LEVEL - voPanDb(timing) - (gaps + (under - gaps + 10 * Math.log10(Math.max(1, stack))) * env);
  const effective = lvl + 20 * Math.log10(volume);
  return Math.min(1, Math.pow(10, (ceiling - effective) / 20));
};

export const musicVolume = (timing: EngineTiming, shape: MusicShape, fr: number, file = shape.file ?? 'music/score.mp3', startFrame = 0) => {
  const duck = (shape.base ?? 0.22) + (1 - speechEnvelope(timing, fr)) * (shape.open ?? 0.3);
  const hush = shape.hush ? interpolate(fr, shape.hush.frames, shape.hush.values, clamp) : 1;
  const sw = shape.swell;
  const swell = sw && fr >= sw.at ? interpolate(fr, [sw.at, sw.at + 20, sw.end], [sw.values[0], sw.values[1], 1], clamp) : 1;
  const fadeIn = interpolate(fr, [0, 20], [0, 1], clamp);
  const fadeOut = interpolate(fr, [timing.TOTAL_FRAMES - 45, timing.TOTAL_FRAMES - 2], [1, 0], clamp);
  const v = duck * hush * swell;
  // The score is placed at `startFrame`, so its loudness profile tells how hot it is at this exact moment.
  return v * ceilingGain(timing, file, v, fr, MUSIC_UNDER_SPEECH_DB, MUSIC_IN_GAPS_DB, 1, timing.levelAt(file, (fr - startFrame) / 30)) * fadeIn * fadeOut;
};

/**
 * The mix: voiceover always at its original level (stereo copy, volume 1, never changed), music ducked under speech, ambience beds and SFX cues.
 * Only files listed in the story's audio-manifest.json are scheduled (npm run scan -- <slug>).
 * Beds and cues are capped against the voiceover's loudness (ceilingGain): they sit well under every spoken
 * word and can only come up to just below the voice in pauses. check-audio verifies voice clarity.
 */
export const AudioBed: React.FC<{timing: EngineTiming; beds?: Bed[]; cues?: Cue[]; music?: MusicShape}> = ({timing, beds = [], cues = [], music = {}}) => {
  const {ASSET, VOICEOVER, hasAudio} = timing;
  const musicFile = music.file ?? 'music/score.mp3';
  const live = cues.filter((c) => hasAudio(c.file));
  /** Cues sounding at absolute frame `fr` (most SFX are ≤ 3 s, so an untrimmed cue counts for 90 frames). */
  const stackAt = (fr: number) => live.reduce((n, c) => n + (fr >= c.at && fr < c.at + (c.dur ?? 90) ? 1 : 0), 0);
  return (
    <>
      <Audio src={staticFile(VOICEOVER)} volume={1} />
      {!music.tracks && hasAudio(musicFile) && <Audio src={staticFile(ASSET + musicFile)} volume={(fr) => musicVolume(timing, music, fr, musicFile)} />}
      {(music.tracks ?? [])
        .filter((tr) => hasAudio(tr.file))
        .map((tr, i) => {
          const end = tr.to ?? timing.TOTAL_FRAMES;
          const d = end - tr.at;
          const fd = tr.fade ?? 24;
          return (
            <Sequence key={`mus${i}`} from={tr.at} durationInFrames={d} layout="none">
              <Audio
                src={staticFile(ASSET + tr.file)}
                volume={(fr) => interpolate(fr, [0, fd, d - fd, d], [0, 1, 1, 0], clamp) * (tr.gain ?? 1) * musicVolume(timing, music, tr.at + fr, tr.file, tr.at)}
              />
            </Sequence>
          );
        })}
      {beds
        .filter((b) => hasAudio(b.file))
        .map((b, i) => {
          const d = b.to - b.from;
          const fi = b.fadeIn ?? 20;
          const fo = b.fadeOut ?? 20;
          return (
            <Sequence key={`bed${i}`} from={b.from} durationInFrames={d} layout="none">
              <Audio src={staticFile(ASSET + b.file)} loop volume={(fr) => interpolate(fr, [0, fi, d - fo, d], [0, b.volume, b.volume, 0], clamp) * ceilingGain(timing, b.file, b.volume, b.from + fr, BED_UNDER_SPEECH_DB, BED_IN_GAPS_DB)} />
            </Sequence>
          );
        })}
      {live.map((c, i) => (
          <Sequence key={i} from={Math.max(0, c.at)} durationInFrames={c.dur ?? 180} layout="none">
            <Audio src={staticFile(ASSET + c.file)} volume={(fr) => {
                const v = c.volume ?? 0.6;
                const trim = c.dur ? interpolate(fr, [c.dur - 12, c.dur], [1, 0], clamp) : 1;
                const abs = Math.max(0, c.at) + fr;
                return v * trim * ceilingGain(timing, c.file, v, abs, SFX_UNDER_SPEECH_DB, SFX_IN_GAPS_DB, stackAt(abs));
              }} />
          </Sequence>
        ))}
    </>
  );
};
