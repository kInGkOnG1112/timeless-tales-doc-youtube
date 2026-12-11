/** Reusable period props (procedural, low-poly). All face +z; y=0 is the floor. */
import React from 'react';
import {Box, Cyl, mat, type V3} from './core';
import {MonaPanel} from './Painting3D';

const wood = (c = '#4a2e1a') => mat(c, 0.7);

export const Chair: React.FC<{position?: V3; rotY?: number; color?: string}> = ({position, rotY = 0, color = '#4a2e1a'}) => {
  const m = wood(color);
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <Box s={[0.44, 0.05, 0.42]} position={[0, 0.46, 0]} m={m} />
      {[
        [-0.19, -0.18],
        [0.19, -0.18],
        [-0.19, 0.18],
        [0.19, 0.18],
      ].map(([x, z], i) => (
        <Box key={i} s={[0.04, 0.46, 0.04]} position={[x, 0.23, z]} m={m} />
      ))}
      <Box s={[0.04, 0.5, 0.04]} position={[-0.19, 0.72, -0.19]} m={m} />
      <Box s={[0.04, 0.5, 0.04]} position={[0.19, 0.72, -0.19]} m={m} />
      <Box s={[0.42, 0.14, 0.03]} position={[0, 0.88, -0.19]} m={m} />
      <Box s={[0.42, 0.05, 0.03]} position={[0, 0.66, -0.19]} m={m} />
    </group>
  );
};

export const Table: React.FC<{position?: V3; rotY?: number; w?: number; d?: number; h?: number; color?: string}> = ({position, rotY = 0, w = 1.2, d = 0.7, h = 0.76, color = '#3e2716'}) => {
  const m = wood(color);
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <Box s={[w, 0.05, d]} position={[0, h, 0]} m={m} />
      <Box s={[w - 0.1, 0.1, d - 0.1]} position={[0, h - 0.07, 0]} m={m} />
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([sx, sz], i) => (
        <Box key={i} s={[0.06, h, 0.06]} position={[sx * (w / 2 - 0.06), h / 2, sz * (d / 2 - 0.06)]} m={m} />
      ))}
    </group>
  );
};

export const Crate: React.FC<{position?: V3; rotY?: number; s?: V3}> = ({position, rotY = 0, s = [0.8, 0.6, 0.6]}) => {
  const m = wood('#7a5a36');
  const d = wood('#4a321c');
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <Box s={s} position={[0, s[1] / 2, 0]} m={m} />
      {[-1, 1].map((k) => (
        <Box key={k} s={[s[0] + 0.02, 0.06, s[2] + 0.02]} position={[0, s[1] / 2 + (k * s[1]) / 3, 0]} m={d} />
      ))}
      <Box s={[0.06, s[1] + 0.02, s[2] + 0.02]} position={[s[0] / 2 - 0.03, s[1] / 2, 0]} m={d} />
      <Box s={[0.06, s[1] + 0.02, s[2] + 0.02]} position={[-s[0] / 2 + 0.03, s[1] / 2, 0]} m={d} />
    </group>
  );
};

/** Iron-bound travelling trunk (Peruggia's), with a lid that opens (0..1) and an optional false bottom. */
export const Trunk: React.FC<{position?: V3; rotY?: number; open?: number; painting?: boolean; falseBottom?: number}> = ({position, rotY = 0, open = 0, painting = false, falseBottom = 0}) => {
  const body = wood('#5a3a20');
  const iron = mat('#2a2622', 0.45, 0.7);
  const lining = mat('#6a2a24', 0.9);
  const W = 0.9;
  const D = 0.55;
  const H = 0.48;
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* box walls (open top) */}
      <Box s={[W, 0.04, D]} position={[0, 0.02, 0]} m={body} />
      <Box s={[W, H, 0.04]} position={[0, H / 2, D / 2 - 0.02]} m={body} />
      <Box s={[W, H, 0.04]} position={[0, H / 2, -D / 2 + 0.02]} m={body} />
      <Box s={[0.04, H, D]} position={[W / 2 - 0.02, H / 2, 0]} m={body} />
      <Box s={[0.04, H, D]} position={[-W / 2 + 0.02, H / 2, 0]} m={body} />
      {/* iron bands */}
      {[-0.3, 0.3].map((x) => (
        <Box key={x} s={[0.05, H + 0.01, D + 0.02]} position={[x, H / 2, 0]} m={iron} />
      ))}
      {/* clothes on top, then the false bottom that lifts out to reveal the panel */}
      <Box s={[W - 0.1, 0.05, D - 0.1]} position={[0, 0.22 + falseBottom * 0.3, 0]} m={lining} />
      {!falseBottom && <Box s={[W - 0.12, 0.12, D - 0.12]} position={[0, 0.32, 0]} m={mat('#5a5448', 0.95)} />}
      {painting && <MonaPanel position={[0, 0.09, 0]} rotation={[-Math.PI / 2, 0, 0]} scale={0.98} />}
      {/* lid hinged at the back edge */}
      <group position={[0, H, -D / 2]} rotation={[-open * 1.9, 0, 0]}>
        <Box s={[W + 0.02, 0.06, D + 0.02]} position={[0, 0.03, D / 2]} m={body} />
        <mesh position={[0, 0.06, D / 2]} rotation={[0, 0, Math.PI / 2]} scale={[1, W + 0.02, 1]} material={body} castShadow>
          <cylinderGeometry args={[D / 2 + 0.01, D / 2 + 0.01, 1, 20, 1, false, 0, Math.PI]} />
        </mesh>
        <Box s={[0.08, 0.08, 0.03]} position={[0, -0.02, D + 0.01]} m={iron} />
      </group>
    </group>
  );
};

/** Hand lantern (a guard's or night watchman's) with an emissive flame and a small point light. */
export const Lantern: React.FC<{position?: V3; on?: number}> = ({position, on = 1}) => (
  <group position={position}>
    <Cyl r={0.06} h={0.18} m={mat('#ffcf7a', 0.4, 0, '#ffb24a', 2 * on)} position={[0, 0, 0]} />
    <Cyl r={0.07} r2={0.03} h={0.06} m={mat('#2a2420', 0.4, 0.8)} position={[0, 0.12, 0]} />
    <Cyl r={0.07} h={0.02} m={mat('#2a2420', 0.4, 0.8)} position={[0, -0.1, 0]} />
    {on > 0 && <pointLight intensity={2.2 * on} distance={7} decay={1.6} color="#ffb860" />}
  </group>
);

/** Carpenter's / glazier's workbench. */
export const Workbench: React.FC<{position?: V3; rotY?: number}> = ({position, rotY = 0}) => {
  const top = wood('#6a4a2a');
  const leg = wood('#3a2614');
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <Box s={[2.2, 0.08, 0.8]} position={[0, 0.88, 0]} m={top} />
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([sx, sz], i) => (
        <Box key={i} s={[0.09, 0.88, 0.09]} position={[sx * 1.0, 0.44, sz * 0.33]} m={leg} />
      ))}
      <Box s={[2.0, 0.05, 0.7]} position={[0, 0.25, 0]} m={leg} />
    </group>
  );
};

/** A smock-wrapped flat bundle (the panel hidden under the smock), held against the chest. */
export const SmockBundle: React.FC<{position?: V3; rotation?: V3; peek?: number}> = ({position, rotation, peek = 0.15}) => (
  <group position={position} rotation={rotation}>
    <MonaPanel scale={0.92} position={[0, -peek * 0.3, 0]} rotation={[0, Math.PI, 0]} />
    <Box s={[0.56, 0.62, 0.07]} position={[0, 0.08, 0.005]} m={mat('#e6dfcf', 0.9)} />
  </group>
);
