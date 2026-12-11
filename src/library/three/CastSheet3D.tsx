/** Reference sheet: the 3D cast side by side under neutral studio light (consistency check, `npm run refs`). */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Stage3D, KeyLight, Plane, mat, type V3} from './core';
import {CAST3D, Person3D, idle, type Look} from './Person3D';
import {MonaLisa} from './Painting3D';
import {FONT} from '../../engine/theme';

const LINE: {look: Look; label: string}[] = [
  {look: CAST3D.peruggia, label: 'PERUGGIA · SMOCK'},
  {look: CAST3D.peruggiaCivil, label: 'PERUGGIA · CIVIL'},
  {look: CAST3D.picasso, label: 'PICASSO'},
  {look: CAST3D.apollinaire, label: 'APOLLINAIRE'},
  {look: CAST3D.geri, label: 'GERI'},
  {look: CAST3D.poggi, label: 'POGGI'},
  {look: CAST3D.guard, label: 'GUARD'},
  {look: CAST3D.police, label: 'POLICE'},
  {look: CAST3D.detective, label: 'DETECTIVE'},
  {look: CAST3D.reporter, label: 'REPORTER'},
];

export const CastSheet3D: React.FC<{closeup?: boolean; mona?: boolean; portrait?: boolean}> = ({closeup, mona, portrait}) => {
  if (portrait) return <Portraits />;
  const n = LINE.length;
  const gap = 0.78;
  const cam = mona ? {pos: [0.6, 1.5, 1.6] as V3, look: [0, 1.45, 0] as V3, fov: 34} : closeup ? {pos: [0, 1.52, 1.6] as V3, look: [0, 1.5, 0] as V3, fov: 28} : {pos: [0, 1.25, 9.2] as V3, look: [0, 0.95, 0] as V3, fov: 34};
  const people = closeup ? LINE.slice(0, 5) : LINE;
  const g = closeup ? 0.36 : gap;
  return (
    <AbsoluteFill style={{background: '#14110e'}}>
      <Stage3D cam={cam} bg="#1c1814" exposure={1.05}>
        <hemisphereLight args={['#fff4e0', '#3a3026', 1.2]} />
        <KeyLight pos={[3, 6, 6]} intensity={2.4} size={6} />
        <directionalLight position={[-4, 3, -2]} intensity={0.6} color="#9fb4d0" />
        <Plane w={40} h={40} rotation={[-Math.PI / 2, 0, 0]} m={mat('#2a241e', 0.95)} />
        {mona && <MonaLisa position={[0, 1.45, 0]} />}
        {!mona && people.map((p, i) => (
          <Person3D key={p.label} look={p.look} pose={idle(0, i)} position={[(i - (people.length - 1) / 2) * g, 0, 0]} />
        ))}
        {!closeup && <MonaLisa position={[(n / 2) * gap + 0.4, 1.45, -0.2]} />}
      </Stage3D>
      {!closeup && (
        <div style={{position: 'absolute', bottom: 70, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 0}}>
          {LINE.map((p) => (
            <div key={p.label} style={{width: 140, textAlign: 'center', color: '#e8d9b8', fontFamily: FONT.caption, fontSize: 15, fontWeight: 800}}>
              {p.label}
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

/** Head-and-shoulders portraits, front and three-quarter, for face checks. */
const Portraits: React.FC = () => {
  const who = [CAST3D.peruggia, CAST3D.picasso, CAST3D.apollinaire, CAST3D.geri];
  return (
    <AbsoluteFill style={{background: '#14110e', flexDirection: 'row', flexWrap: 'wrap'}}>
      {who.map((look, i) => (
        <div key={i} style={{width: 480, height: 540, position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: -720, top: -270}}>
            <Stage3D cam={{pos: [0.55, 1.6, 1.25], look: [0, 1.52, 0], fov: 24}} bg="#2a241e" exposure={1.1}>
              <hemisphereLight args={['#fff4e0', '#3a3026', 1.0]} />
              <KeyLight pos={[2, 3, 3]} intensity={2.6} size={2} />
              <directionalLight position={[-3, 2, -1]} intensity={0.8} color="#9fb4d0" />
              <Person3D look={look} pose={idle(0, 0)} rotY={0.25} />
            </Stage3D>
          </div>
        </div>
      ))}
      {who.map((look, i) => (
        <div key={'f' + i} style={{width: 480, height: 540, position: 'relative', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: -720, top: -270}}>
            <Stage3D cam={{pos: [0, 1.56, 1.3], look: [0, 1.52, 0], fov: 24}} bg="#2a241e" exposure={1.1}>
              <hemisphereLight args={['#fff4e0', '#3a3026', 1.0]} />
              <KeyLight pos={[2, 3, 3]} intensity={2.6} size={2} />
              <Person3D look={look} pose={idle(0, 0)} />
            </Stage3D>
          </div>
        </div>
      ))}
    </AbsoluteFill>
  );
};
