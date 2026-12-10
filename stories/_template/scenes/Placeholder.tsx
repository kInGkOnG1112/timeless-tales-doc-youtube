import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Dust, PaperBg} from '../../../src/engine/fx';
import {Headline} from '../../../src/engine/Headline';
import {C, FONT} from '../../../src/engine/theme';
import {f, scene, TIMELINE, type SceneId} from '../timing';

/**
 * Stand-in for a scene that has not been designed yet: shows the scene id and its lines, timed to the
 * voiceover, so the cut can be watched end to end. Replace each with a real scene built from
 * src/library + src/engine (see STORY_GUIDE.md).
 */
export const placeholder = (id: SceneId): React.FC => {
  const Scene: React.FC = () => {
    const fr = useCurrentFrame();
    const S = scene(id);
    const si = TIMELINE.scenes.findIndex((s) => s.id === id);
    const lines = TIMELINE.phrases.filter((p) => p.scene === si);
    return (
      <AbsoluteFill style={{background: C.black}}>
        <PaperBg style={{opacity: 0.08}} />
        <Dust count={40} seed={id} color={C.amberHot} opacity={0.4} speed={0.3} />
        <div style={{position: 'absolute', top: 90, width: '100%', textAlign: 'center', fontFamily: FONT.caption, fontSize: 30, letterSpacing: '0.3em', color: 'rgba(255,220,170,0.5)'}}>
          SCENE {si + 1} · {id.toUpperCase()} · f{fr + S.from}
        </div>
        {lines.map((p, i) => (
          <Headline key={i} lines={[p.text]} from={f(p.start) - S.from} to={f(p.end) - S.from + 10} y={400} size={64} variant="serif" />
        ))}
      </AbsoluteFill>
    );
  };
  Scene.displayName = `Placeholder(${id})`;
  return Scene;
};
