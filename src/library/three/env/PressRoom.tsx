/**
 * A Paris newspaper printing hall, 1911 (reconstruction): a rotary press whose cylinders turn with the frame,
 * a printed paper web running through it, stacks of papers and hanging work lamps.
 * Floor y=0; the press runs along x at z=-2. `t` (frames) drives every moving part.
 */
import React from 'react';
import * as THREE from 'three';
import {Box, Cyl, KeyLight, mat, Plane, rng, useCanvasTex, type V3} from '../core';
import {usePlaster, useWood} from '../textures';
import {useTexMat} from './Louvre';

/** Newsprint: masthead blocks and grey text columns, repeating down the web. */
export const useNewsprint = () =>
  useCanvasTex('newsprint', 256, 512, (g, w, h) => {
    g.fillStyle = '#e9e2cf';
    g.fillRect(0, 0, w, h);
    const r = rng('newsprint');
    for (let page = 0; page < 2; page++) {
      const y0 = page * 256;
      g.fillStyle = '#1c1810';
      g.fillRect(20, y0 + 14, w - 40, 22);
      g.fillRect(30, y0 + 46, w - 60, 10);
      for (let c = 0; c < 4; c++)
        for (let l = 0; l < 30; l++) {
          g.fillStyle = `rgba(30,26,18,${0.35 + r() * 0.3})`;
          g.fillRect(16 + c * 58, y0 + 66 + l * 6, 46 - r() * 12, 2);
        }
    }
  }, {repeat: [1, 2]});

/** A horizontal cylinder (axis along x) spinning at `spin` radians; ink bars make the rotation visible. */
const Roller: React.FC<{y: number; z: number; r: number; len: number; spin: number; color?: string}> = ({y, z, r, len, spin, color = '#3a3a3c'}) => {
  const steel = mat(color, 0.35, 0.85);
  const ink = mat('#121212', 0.6, 0.2);
  return (
    <group position={[0, y, z]} rotation={[spin, 0, 0]}>
      <Cyl r={r} h={len} m={steel} rotation={[0, 0, Math.PI / 2]} seg={28} />
      {Array.from({length: 6}, (_, i) => {
        const a = (i / 6) * Math.PI * 2;
        return <Box key={i} s={[len * 0.92, r * 0.12, r * 0.2]} position={[0, Math.cos(a) * r, Math.sin(a) * r]} rotation={[-a, 0, 0]} m={ink} cast={false} />;
      })}
    </group>
  );
};

export const RotaryPress: React.FC<{t: number; position?: V3; speed?: number}> = ({t, position, speed = 0.22}) => {
  const iron = mat('#2a2d30', 0.5, 0.75);
  const red = mat('#5a1e18', 0.55, 0.4);
  const brass = mat('#a8843e', 0.35, 0.85);
  const news = useNewsprint();
  const web = React.useMemo(() => {
    const m = new THREE.MeshStandardMaterial({map: news ?? undefined, roughness: 0.9, side: THREE.DoubleSide});
    return m;
  }, [news]);
  if (news) {
    news.offset.set(0, -(t * speed * 0.04) % 1);
  }
  const L = 5.2;
  const a = t * speed;
  return (
    <group position={position}>
      {/* side frames */}
      {[-1, 1].map((s) => (
        <group key={s} position={[(s * (L + 0.4)) / 2, 0, 0]}>
          <Box s={[0.3, 2.6, 2.2]} position={[0, 1.3, 0]} m={iron} />
          <Box s={[0.34, 0.5, 2.4]} position={[0, 0.25, 0]} m={red} />
          <Cyl r={0.35} h={0.08} m={brass} rotation={[0, 0, Math.PI / 2]} position={[s * 0.2, 1.7, 0]} />
          {/* big drive wheel with spokes on the outer side */}
          <group position={[s * 0.32, 1.2, -0.4]} rotation={[a * 0.5, 0, 0]}>
            <mesh rotation={[0, Math.PI / 2, 0]} material={iron} castShadow>
              <torusGeometry args={[0.7, 0.06, 8, 32]} />
            </mesh>
            {Array.from({length: 6}, (_, i) => (
              <Box key={i} s={[0.06, 1.4, 0.06]} rotation={[(i / 6) * Math.PI, 0, 0]} m={iron} />
            ))}
          </group>
        </group>
      ))}
      <Roller y={2.0} z={0.4} r={0.34} len={L} spin={a} />
      <Roller y={2.0} z={-0.4} r={0.34} len={L} spin={-a} color="#5a5a5e" />
      <Roller y={1.25} z={0.55} r={0.22} len={L} spin={a * 1.5} />
      <Roller y={1.25} z={-0.55} r={0.22} len={L} spin={-a * 1.5} color="#5a5a5e" />
      <Roller y={0.7} z={0.0} r={0.28} len={L} spin={a * 1.2} />
      {/* paper web: from the reel at the back, over the rollers, down to the delivery table */}
      <mesh position={[0, 2.5, -1.0]} rotation={[-0.6, 0, 0]} material={web}>
        <planeGeometry args={[L * 0.9, 1.4]} />
      </mesh>
      <mesh position={[0, 1.6, 0.85]} rotation={[0.25, 0, 0]} material={web}>
        <planeGeometry args={[L * 0.9, 0.9]} />
      </mesh>
      {/* paper reel */}
      <group position={[0, 1.6, -1.6]} rotation={[a * 0.35, 0, 0]}>
        <Cyl r={0.55} h={L * 0.92} m={mat('#e8e0cc', 0.9)} rotation={[0, 0, Math.PI / 2]} seg={32} />
      </group>
      {/* delivery table with a growing stack */}
      <Box s={[L * 0.6, 0.08, 1.0]} position={[0, 0.9, 1.4]} m={mat('#4a3420', 0.7)} />
      <Box s={[0.5, 0.06 + ((t * 0.003) % 0.35), 0.7]} position={[-0.8, 0.97 + ((t * 0.003) % 0.35) / 2, 1.4]} m={mat('#ddd5c0', 0.95)} />
      <Box s={[0.5, 0.3, 0.7]} position={[0.8, 1.09, 1.4]} m={mat('#ddd5c0', 0.95)} />
    </group>
  );
};

/** The printing hall around the press: brick-and-plaster walls, plank floor, lamps, stacks of bundled papers. */
export const PressRoom: React.FC<{t: number}> = ({t}) => {
  const floor = useWood('#3a2c20', [8, 8], 'pressfloor');
  const wall = usePlaster('#7a6a54', [6, 2], 'pressroom');
  const floorM = useTexMat(floor, '#ffffff', 0.85);
  const wallM = useTexMat(wall, '#ffffff', 0.95);
  const r = rng('stacks');
  return (
    <group>
      <hemisphereLight args={['#ffe2b8', '#2a1e14', 0.9]} />
      <KeyLight pos={[4, 9, 6]} target={[0, 0, -2]} color="#ffd8a8" intensity={2.2} size={8} />
      <Plane w={20} h={16} rotation={[-Math.PI / 2, 0, 0]} m={floorM} />
      <Box s={[20, 6, 0.3]} position={[0, 3, -6]} m={wallM} />
      <Box s={[0.3, 6, 16]} position={[-8, 3, 0]} m={wallM} />
      <Box s={[0.3, 6, 16]} position={[8, 3, 0]} m={wallM} />
      {/* tall factory windows on the back wall */}
      {[-5, -1.5, 2, 5.5].map((x) => (
        <group key={x} position={[x, 3.4, -5.84]}>
          <mesh>
            <planeGeometry args={[1.8, 3.2]} />
            <meshBasicMaterial color="#cfd8de" toneMapped={false} />
          </mesh>
          <Box s={[0.08, 3.2, 0.06]} m={mat('#2a2622', 0.6)} position={[0, 0, 0.03]} />
          <Box s={[1.8, 0.08, 0.06]} m={mat('#2a2622', 0.6)} position={[0, 0, 0.03]} />
        </group>
      ))}
      {/* roof beams */}
      {[-6, -3, 0, 3, 6].map((x) => (
        <Box key={x} s={[0.25, 0.35, 16]} position={[x, 5.6, 0]} m={mat('#2e2218', 0.8)} />
      ))}
      {/* hanging work lamps */}
      {[-3, 0, 3].map((x) => (
        <group key={x} position={[x, 4.2, 0.5]}>
          <Cyl r={0.01} h={1.4} m={mat('#111', 0.5)} position={[0, 0.7, 0]} />
          <Cyl r={0.05} r2={0.3} h={0.2} m={mat('#2f3a2c', 0.5, 0.5)} />
          <mesh position={[0, -0.12, 0]}>
            <sphereGeometry args={[0.07, 12, 8]} />
            <meshBasicMaterial color="#ffe0a0" toneMapped={false} />
          </mesh>
          <pointLight position={[0, -0.3, 0]} intensity={4} distance={9} decay={1.5} color="#ffcf88" />
        </group>
      ))}
      <RotaryPress t={t} position={[0, 0, -2]} />
      {/* bundled stacks of papers */}
      {Array.from({length: 10}, (_, i) => {
        const x = -6.5 + (i % 5) * 0.8 + r() * 0.2;
        const z = 2.5 + Math.floor(i / 5) * 0.9;
        const h = 0.3 + r() * 0.5;
        return (
          <group key={i} position={[x, 0, z]} rotation={[0, (r() - 0.5) * 0.3, 0]}>
            <Box s={[0.55, h, 0.4]} position={[0, h / 2, 0]} m={mat('#d8d0bc', 0.95)} />
            <Box s={[0.57, 0.02, 0.05]} position={[0, h * 0.5, 0]} m={mat('#6a4a2a', 0.8)} />
          </group>
        );
      })}
    </group>
  );
};
