/**
 * Story timing factory. Every story calls createTiming() once with its own generated timeline.json
 * (from `npm run timeline -- <slug>`) and audio-manifest.json, and gets back typed helpers.
 * The supplied voiceover is the source of truth: nothing here is hand-timed.
 */
export const FPS = 30;
/** Output frame: YouTube 16:9. Scene code reads its drawing canvas from useCanvas() (src/engine/canvas.tsx). */
export const W = 1920;
export const H = 1080;

export type TimelineWord = {text: string; start: number; end: number; phrase: number; scene: number; hl: boolean};
export type TimelinePhrase = {text: string; scene: number; start: number; end: number};
export type TimelineScene = {id: string; start: number; end: number};
export type Timeline = {
  mode: string;
  fps: number;
  voDuration: number;
  duration: number;
  scenes: TimelineScene[];
  phrases: TimelinePhrase[];
  words: TimelineWord[];
  cues: Record<string, number | null | undefined>;
};

/** audio-manifest.json (npm run scan): scheduled files and their active loudness in dB. */
export type AudioManifest = {files: string[]; levels?: Record<string, number>; profiles?: Record<string, number[]>};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Shared, story-independent public assets (grain, paper textures). */
export const SHARED = 'shared/';

export const createTiming = <SceneId extends string, T extends Timeline = Timeline>(tl: T, slug: string, manifest: AudioManifest) => {
  /** seconds → frame */
  const f = (s: number) => Math.round(s * FPS);
  const scene = (id: SceneId) => {
    const s = tl.scenes.find((x) => x.id === id);
    if (!s) throw new Error(`[${slug}] unknown scene "${id}" — check story.json scene ids and re-run npm run timeline -- ${slug}`);
    const from = f(s.start);
    return {from, dur: f(s.end) - from, start: s.start, end: s.end};
  };
  const hit = (w: string, after: number) => {
    const h = tl.words.find((x) => norm(x.text) === norm(w) && x.start >= after - 0.001);
    if (!h) throw new Error(`[${slug}] word "${w}" not found after ${after}s`);
    return h;
  };
  /** cue time in absolute seconds (cues are declared in story.json) */
  const cue = (name: keyof T['cues'] & string): number => {
    const v = tl.cues[name];
    if (typeof v !== 'number') throw new Error(`[${slug}] cue "${name}" missing from timeline — re-run npm run timeline -- ${slug}`);
    return v;
  };
  const ASSET = `stories/${slug}/`;
  return {
    slug,
    TIMELINE: tl,
    FPS,
    W,
    H,
    f,
    TOTAL_FRAMES: f(tl.duration),
    scene,
    cue,
    /** cue as a frame relative to the start of a scene */
    cueIn: (name: keyof T['cues'] & string, id: SceneId) => f(cue(name)) - scene(id).from,
    /** start (seconds) of the first occurrence of word `w` at/after `after` seconds */
    word: (w: string, after = 0) => hit(w, after).start,
    wordEnd: (w: string, after = 0) => hit(w, after).end,
    /** frame of a word start */
    fw: (w: string, after = 0) => f(hit(w, after).start),
    /** public/ path prefix of this story's assets */
    ASSET,
    /** the file the mix plays: the dual-mono stereo copy (original level) once `npm run scan` has made it */
    VOICEOVER: manifest.files.includes('voiceover/voiceover-stereo.wav') ? `${ASSET}voiceover/voiceover-stereo.wav` : `${ASSET}voiceover/voiceover.mp3`,
    /** true when the voiceover plays as stereo at its original level (no -3 dB pan law) */
    VO_STEREO: manifest.files.includes('voiceover/voiceover-stereo.wav'),
    AUDIO_MANIFEST: manifest.files,
    hasAudio: (file: string) => manifest.files.includes(file),
    /** active loudness (dB) of an asset file, if measured */
    level: (file: string): number | undefined => manifest.levels?.[file],
    /** loudness (dB) of a track `sec` seconds into it: its 0.1 s profile if scanned (music), else its overall level */
    levelAt: (file: string, sec: number): number | undefined => {
      const p = manifest.profiles?.[file];
      return p?.length ? p[Math.min(p.length - 1, Math.max(0, Math.round(sec * 10)))] : manifest.levels?.[file];
    },
    /** active loudness (dB) of the voiceover (-22 if not measured yet) */
    VO_LEVEL: manifest.levels?.['voiceover/voiceover.mp3'] ?? -22,
  };
};

/** The subset of a story's timing that engine components (captions, mixer, shell) need. */
export type EngineTiming = {
  slug: string;
  TIMELINE: Timeline;
  f: (s: number) => number;
  TOTAL_FRAMES: number;
  ASSET: string;
  VOICEOVER: string;
  VO_STEREO: boolean;
  hasAudio: (file: string) => boolean;
  level: (file: string) => number | undefined;
  levelAt: (file: string, sec: number) => number | undefined;
  VO_LEVEL: number;
};
