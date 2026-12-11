/**
 * Word-anchored timing helpers. Every cut in a scene comes from the voiceover's timestamps (timeline.json):
 * phraseIn('heist', 3) is the scene-relative frame where that scene's 4th phrase starts.
 */
import {f, scene, TIMELINE, type SceneId} from '../timing';

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Scene-relative frame of the start (or end) of the i-th phrase of a scene. */
export const phraseIn = (id: SceneId, i: number, edge: 'start' | 'end' = 'start') => {
  const si = TIMELINE.scenes.findIndex((s) => s.id === id);
  const ps = TIMELINE.phrases.filter((p) => p.scene === si);
  const p = ps[i];
  if (!p) throw new Error(`scene ${id} has no phrase ${i} (it has ${ps.length})`);
  return f(edge === 'start' ? p.start : p.end) - scene(id).from;
};

/** Scene-relative frame of the first word `w` in the scene at or after phrase `fromPhrase`. */
export const wordIn = (id: SceneId, w: string, fromPhrase = 0, edge: 'start' | 'end' = 'start') => {
  const si = TIMELINE.scenes.findIndex((s) => s.id === id);
  const ps = TIMELINE.phrases.filter((p) => p.scene === si);
  const after = ps[fromPhrase]?.start ?? 0;
  const hit = TIMELINE.words.find((x) => x.scene === si && x.start >= after - 0.001 && norm(x.text) === norm(w));
  if (!hit) throw new Error(`word "${w}" not found in scene ${id} after phrase ${fromPhrase}`);
  return f(edge === 'start' ? hit.start : hit.end) - scene(id).from;
};
