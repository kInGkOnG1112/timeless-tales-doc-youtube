/**
 * Peruggia's lodging in Paris, 1911–1913 (reconstruction): a single small room with faded wallpaper,
 * floorboards, a tall window on the left wall (x = -2.2), a door in the right wall (x = +2.2, hinge `door` 0..1),
 * an iron bed against the back wall (z = -2.2), a table and chair, a washstand and a wall hook with his cap.
 * The trunk is placed by the scene (default spot: TRUNK_SPOT, foot of the bed).
 */
import React from 'react';
import {Box, Cyl, KeyLight, LightShaft, mat, Plane, type V3} from '../core';
import {useWallpaper, useWood} from '../textures';
import {Chair, Table} from '../props';
import {FramedPainting} from '../Painting3D';
import {useTexMat} from './Louvre';

export type ApartmentMode = 'morning' | 'day' | 'night';
export const TRUNK_SPOT: V3 = [1.15, 0, 0.25];
export const ROOM = {w: 4.4, d: 4.4, h: 3.0};

export const Apartment: React.FC<{mode?: ApartmentMode; door?: number; candle?: number}> = ({mode = 'morning', door = 0, candle = 0}) => {
  const wp = useWallpaper('#9a8c6e', [5, 2]);
  const wallM = useTexMat(wp, '#ffffff', 0.93);
  const floor = useWood('#5a3e26', [3, 3], 'aptfloor');
  const floorM = useTexMat(floor, '#ffffff', 0.78);
  const wood = mat('#3a2616', 0.7);
  const iron = mat('#24201c', 0.5, 0.6);
  const {w: W, d: D, h: H} = ROOM;
  const night = mode === 'night';
  const sky = night ? '#1e2a44' : mode === 'morning' ? '#f2dcb8' : '#e6ecee';
  const keyC = night ? '#6a7aa8' : mode === 'morning' ? '#ffd6a0' : '#f4f0e8';
  const win = {z: -0.4, y: 1.65, w: 1.2, h: 1.8};
  return (
    <group>
      <hemisphereLight args={[night ? '#3a4466' : '#efe4d0', '#3a2a1c', night ? 0.6 : 1.0]} />
      <pointLight position={[0.4, 2.4, 0.6]} intensity={night ? 0.6 : 1.6} distance={7} decay={1.4} color={night ? '#8090c0' : '#ffe8c8'} />
      <KeyLight pos={[-6, mode === 'morning' ? 2.6 : 3.6, win.z + 0.6]} target={[0.6, 0.4, -0.6]} color={keyC} intensity={night ? 1.5 : 2.6} size={4} />
      {!night && <LightShaft from={[-W / 2, 2.3, win.z]} to={[0.6, 0, -0.3]} r0={0.5} r1={1.25} color={sky} opacity={0.06} />}
      {/* floor, ceiling */}
      <Plane w={W} h={D + 2} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 1]} m={floorM} />
      <Box s={[W, 0.1, D + 2]} position={[0, H + 0.05, 1]} m={mat('#cfc4ac', 0.95)} />
      {/* back wall */}
      <Box s={[W, H, 0.12]} position={[0, H / 2, -D / 2 - 0.06]} m={wallM} />
      {/* left wall with window opening */}
      <Box s={[0.12, H, D / 2 + win.z - win.w / 2 + 2]} position={[-W / 2 - 0.06, H / 2, (-D / 2 + win.z - win.w / 2) / 2]} m={wallM} />
      <Box s={[0.12, H, D / 2 - win.z - win.w / 2 + 2]} position={[-W / 2 - 0.06, H / 2, (win.z + win.w / 2 + D / 2 + 2) / 2]} m={wallM} />
      <Box s={[0.12, win.y - win.h / 2, win.w]} position={[-W / 2 - 0.06, (win.y - win.h / 2) / 2, win.z]} m={wallM} />
      <Box s={[0.12, H - win.y - win.h / 2, win.w]} position={[-W / 2 - 0.06, H - (H - win.y - win.h / 2) / 2, win.z]} m={wallM} />
      <mesh position={[-W / 2 - 0.1, win.y, win.z]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[win.w, win.h]} />
        <meshBasicMaterial color={sky} toneMapped={false} />
      </mesh>
      <Box s={[0.06, win.h, 0.05]} position={[-W / 2 - 0.04, win.y, win.z]} m={wood} />
      <Box s={[0.06, 0.05, win.w]} position={[-W / 2 - 0.04, win.y + 0.25, win.z]} m={wood} />
      <Box s={[0.18, 0.05, win.w + 0.1]} position={[-W / 2 + 0.03, win.y - win.h / 2, win.z]} m={wood} />
      {/* thin curtain */}
      <Box s={[0.02, win.h + 0.2, 0.35]} position={[-W / 2 + 0.06, win.y + 0.05, win.z - win.w / 2 - 0.1]} m={mat('#d8ccb0', 0.95)} />
      {/* right wall with a door (hinged at its back edge) */}
      <Box s={[0.12, H, 1.7]} position={[W / 2 + 0.06, H / 2, -D / 2 + 0.85]} m={wallM} />
      <Box s={[0.12, H, 3.1]} position={[W / 2 + 0.06, H / 2, 1.45 + 0.55]} m={wallM} />
      <Box s={[0.12, H - 2.15, 1.0]} position={[W / 2 + 0.06, 2.15 + (H - 2.15) / 2, -0.85 + 0.5 + 0.35]} m={wallM} />
      <mesh position={[W / 2 + 0.3, 1.05, -0.0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.0, 2.15]} />
        <meshBasicMaterial color={night ? '#2a2016' : '#5a4a36'} />
      </mesh>
      <group position={[W / 2, 0, -0.5]} rotation={[0, -door * 1.4, 0]}>
        <Box s={[0.06, 2.12, 0.98]} position={[0, 1.06, 0.49]} m={mat('#4a3020', 0.7)} />
        <Cyl r={0.03} h={0.05} rotation={[0, 0, Math.PI / 2]} position={[-0.05, 1.0, 0.85]} m={mat('#a8843e', 0.3, 0.9)} />
      </group>
      {/* iron bed against the back wall */}
      <group position={[1.3, 0, -1.25]}>
        <Box s={[1.1, 0.22, 1.9]} position={[0, 0.48, 0]} m={mat('#e6e0d0', 0.95)} />
        <Box s={[1.12, 0.1, 1.5]} position={[0, 0.63, 0.2]} m={mat('#6a5a46', 0.95)} />
        <Box s={[0.5, 0.12, 0.32]} position={[0, 0.66, -0.7]} m={mat('#f0ece2', 0.9)} />
        {[-0.95, 0.95].map((z) => (
          <group key={z} position={[0, 0, z]}>
            <Box s={[1.15, 0.04, 0.04]} position={[0, z < 0 ? 1.05 : 0.8, 0]} m={iron} />
            <Box s={[0.04, z < 0 ? 1.05 : 0.8, 0.04]} position={[0.56, (z < 0 ? 1.05 : 0.8) / 2, 0]} m={iron} />
            <Box s={[0.04, z < 0 ? 1.05 : 0.8, 0.04]} position={[-0.56, (z < 0 ? 1.05 : 0.8) / 2, 0]} m={iron} />
          </group>
        ))}
      </group>
      {/* table, chair, bread, bottle, a candle */}
      <Table position={[-1.1, 0, -1.2]} w={1.0} d={0.7} />
      <Chair position={[-1.1, 0, -0.6]} rotY={Math.PI} />
      <Box s={[0.22, 0.08, 0.1]} position={[-1.3, 0.8, -1.25]} rotation={[0, 0.4, 0]} m={mat('#b88a4a', 0.9)} />
      <Cyl r={0.035} h={0.26} position={[-0.95, 0.89, -1.35]} m={mat('#2a3a26', 0.15, 0.1)} />
      <Cyl r={0.05} h={0.02} position={[-0.75, 0.77, -1.1]} m={mat('#a8843e', 0.3, 0.9)} />
      <Cyl r={0.015} h={0.14} position={[-0.75, 0.84, -1.1]} m={mat('#efe6d0', 0.6, 0, '#ffd890', candle * 0.4)} />
      {candle > 0 && (
        <>
          <mesh position={[-0.75, 0.94, -1.1]} scale={[1, 1.8, 1]}>
            <sphereGeometry args={[0.012, 8, 6]} />
            <meshBasicMaterial color="#ffd080" toneMapped={false} />
          </mesh>
          <pointLight position={[-0.75, 1.0, -1.1]} intensity={3 * candle} distance={5} decay={1.5} color="#ffb860" />
        </>
      )}
      {/* washstand + mirror */}
      <Box s={[0.6, 0.78, 0.42]} position={[-1.7, 0.39, -2.0]} m={wood} />
      <Cyl r={0.18} r2={0.12} h={0.09} position={[-1.7, 0.83, -2.0]} m={mat('#efeae0', 0.3)} />
      <Box s={[0.42, 0.55, 0.03]} position={[-1.7, 1.5, -2.18]} m={mat('#8a969a', 0.1, 0.8)} />
      {/* small print and the cap on its hook */}
      <FramedPainting w={0.4} h={0.3} seed={512} position={[0.2, 1.75, -2.19]} frameColor="#5a3a1a" />
      <Box s={[0.04, 0.04, 0.08]} position={[W / 2 - 0.04, 1.7, -1.6]} m={iron} />
      <mesh position={[W / 2 - 0.1, 1.66, -1.6]} rotation={[0, 0, Math.PI / 2]} material={mat('#2a2622', 0.85)}>
        <cylinderGeometry args={[0.11, 0.11, 0.06, 18]} />
      </mesh>
      {/* hanging bulb-less oil lamp */}
      <Cyl r={0.14} r2={0.05} h={0.14} position={[0, H - 0.5, -0.6]} m={mat('#d8c8a0', 0.6, 0, '#ffcf8a', night ? 0 : 0.15)} />
      <Cyl r={0.006} h={0.4} position={[0, H - 0.22, -0.6]} m={iron} />
    </group>
  );
};
