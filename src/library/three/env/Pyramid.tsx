/**
 * The Louvre today (stylized): the glass Pyramid in the Cour Napoléon at golden hour, and the modern gallery
 * where the Mona Lisa hangs in her case on a freestanding wall behind a curved barrier.
 * Floor y=0. Pyramid centred at the origin; the gallery's feature wall faces +z at z = GALLERY_WALL_Z.
 */
import React, {useLayoutEffect, useMemo} from 'react';
import * as THREE from 'three';
import {Box, KeyLight, mat, Plane, useCanvasTex, type V3} from '../core';
import {useStone, useZinc, useParquet, usePlaster} from '../textures';
import {useTexMat} from './Louvre';
import {MonaLisa} from '../Painting3D';

/* ------------------------------------------------------------ Pyramid exterior */

const GlassPyramid: React.FC<{size?: number; height?: number; position?: V3; glow?: number}> = ({size = 35, height = 21.6, position = [0, 0, 0], glow = 0.35}) => {
  const grid = useCanvasTex('pyrgrid', 512, 512, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#9ab4c8');
    gr.addColorStop(1, '#5a6a78');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(30,34,40,0.85)';
    g.lineWidth = 3;
    const n = 18;
    for (let i = 0; i <= n; i++) {
      const p = (i / n) * w;
      g.beginPath();
      g.moveTo(p, 0);
      g.lineTo(w, h - p);
      g.stroke();
      g.beginPath();
      g.moveTo(0, p);
      g.lineTo(w - p, h);
      g.stroke();
    }
  });
  const m = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: grid ?? undefined,
        color: '#ffffff',
        roughness: 0.12,
        metalness: 0.55,
        emissive: new THREE.Color('#ffcf8a'),
        emissiveIntensity: glow,
        transparent: true,
        opacity: 0.88,
      }),
    [grid, glow],
  );
  const r = size / Math.SQRT2;
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} rotation={[0, Math.PI / 4, 0]} material={m} castShadow>
        <coneGeometry args={[r, height, 4, 1, false]} />
      </mesh>
      {/* warm interior glow under the glass */}
      <pointLight position={[0, 3, 0]} intensity={60 * glow} distance={40} color="#ffc070" />
    </group>
  );
};

/** One wing of the palace: rusticated stone façade with tall windows and a zinc mansard roof. Front faces +z. */
const Wing: React.FC<{len: number; position?: V3; rotation?: V3; pavilion?: boolean}> = ({len, position, rotation, pavilion}) => {
  const stone = useStone('#d9c6a0', [len / 6, 3], 'wing');
  const stoneM = useTexMat(stone, '#ffffff', 0.88);
  const zinc = useZinc([len / 4, 2]);
  const zincM = useTexMat(zinc, '#ffffff', 0.5, 0.4);
  const H = 20;
  const bays = Math.floor(len / 4.5);
  const win = mat('#2a2620', 0.35, 0.2);
  const warm = mat('#ffd59a', 0.5, 0, '#ffb060', 1.2);
  const trim = mat('#cbb68e', 0.8);
  return (
    <group position={position} rotation={rotation}>
      <Box s={[len, H, 14]} position={[0, H / 2, -7]} m={stoneM} />
      {[6.5, 13].map((y) => (
        <Box key={y} s={[len, 0.4, 0.5]} position={[0, y, 0.1]} m={trim} />
      ))}
      {Array.from({length: bays}, (_, i) => {
        const x = -len / 2 + (i + 0.5) * (len / bays);
        return (
          <group key={i}>
            <Box s={[1.8, 4.2, 0.2]} position={[x, 3.4, 0.05]} m={i % 5 === 2 ? warm : win} />
            <Box s={[1.8, 4.2, 0.2]} position={[x, 9.8, 0.05]} m={i % 7 === 3 ? warm : win} />
            <Box s={[0.5, H - 1, 0.5]} position={[x + len / bays / 2, H / 2, 0.15]} m={trim} />
            <Box s={[1.4, 2.2, 1]} position={[x, H + 2.2, -1.4]} m={zincM} />
          </group>
        );
      })}
      <mesh position={[0, H + 3, -5]} rotation={[-0.62, 0, 0]} material={zincM} castShadow>
        <boxGeometry args={[len, 0.4, 9]} />
      </mesh>
      {pavilion && (
        <group>
          <Box s={[16, H + 4, 16]} position={[0, (H + 4) / 2, -6]} m={stoneM} />
          <mesh position={[0, H + 9, -6]} rotation={[0, Math.PI / 4, 0]} material={zincM}>
            <coneGeometry args={[11.5, 10, 4]} />
          </mesh>
        </group>
      )}
    </group>
  );
};

/** Golden-hour sky + sun glow. */
const Sky: React.FC<{top: string; bottom: string}> = ({top, bottom}) => {
  const tex = useCanvasTex('pyrsky' + top + bottom, 8, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, top);
    gr.addColorStop(0.7, bottom);
    gr.addColorStop(1, '#ffd8a0');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  });
  const m = useMemo(() => new THREE.MeshBasicMaterial({map: tex ?? undefined, toneMapped: false, fog: false, side: THREE.BackSide}), [tex]);
  return (
    <mesh material={m} position={[0, 0, 0]}>
      <sphereGeometry args={[300, 24, 16]} />
    </mesh>
  );
};

/** The Cour Napoléon: the Pyramid at the origin, palace wings on three sides, triangular pools, paving. */
export const PyramidExterior: React.FC<{mode?: 'golden' | 'blue'}> = ({mode = 'golden'}) => {
  const pave = useStone('#cdbf9f', [30, 30], 'cour');
  const paveM = useTexMat(pave, '#ffffff', 0.85);
  const water = mat('#3a5266', 0.05, 0.6);
  const golden = mode === 'golden';
  return (
    <group>
      <Sky top={golden ? '#4a6a98' : '#0e1a38'} bottom={golden ? '#f0b070' : '#3a4a78'} />
      <hemisphereLight args={[golden ? '#bcd0ea' : '#3a4a78', '#6a5038', golden ? 0.9 : 0.5]} />
      <KeyLight pos={[-40, 16, 34]} target={[0, 0, 0]} color={golden ? '#ffb070' : '#8a9ad0'} intensity={golden ? 3.0 : 0.8} size={45} />
      <Plane w={260} h={260} rotation={[-Math.PI / 2, 0, 0]} m={paveM} />
      {/* triangular pools around the pyramid */}
      {[0, 1, 2].map((i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, (i * Math.PI) / 2 + Math.PI / 2]} position={[Math.cos((i * Math.PI) / 2) * 28, 0.05, Math.sin((i * Math.PI) / 2) * 28]} material={water} receiveShadow>
          <circleGeometry args={[11, 3]} />
        </mesh>
      ))}
      <GlassPyramid glow={golden ? 0.35 : 0.8} />
      {/* small pyramids */}
      {[-1, 1].map((s) => (
        <GlassPyramid key={s} size={5} height={3} position={[s * 30, 0, 18]} glow={golden ? 0.25 : 0.6} />
      ))}
      {/* the palace wings (Richelieu north, Denon south, Sully east) */}
      <Wing len={150} position={[0, 0, -60]} />
      <Wing len={150} position={[-62, 0, 20]} rotation={[0, Math.PI / 2, 0]} />
      <Wing len={150} position={[62, 0, 20]} rotation={[0, -Math.PI / 2, 0]} />
      <Wing len={1} position={[0, 0, -60]} pavilion />
    </group>
  );
};

/* ------------------------------------------------------------ Modern gallery */

/** Spot light whose target is part of the scene graph (so it actually aims). */
export const Spot: React.FC<{pos: V3; target: V3; intensity?: number; angle?: number; color?: string}> = ({pos, target, intensity = 100, angle = 0.22, color = '#fff2dc'}) => {
  const light = useMemo(() => new THREE.SpotLight(color, intensity, 24, angle, 0.6, 1.6), []);
  useLayoutEffect(() => {
    light.color.set(color);
    light.intensity = intensity;
    light.angle = angle;
    light.position.set(...pos);
    light.target.position.set(...target);
    light.target.updateMatrixWorld();
  });
  return (
    <>
      <primitive object={light} />
      <primitive object={light.target} />
    </>
  );
};

export const GALLERY_WALL_Z = -6;
/** Where the painting hangs on the freestanding wall. */
export const MODERN_SPOT: V3 = [0, 1.75, GALLERY_WALL_Z + 0.2];

/** Today's gallery: deep blue-grey walls, parquet, skylight panels, the freestanding wall with the Mona Lisa
 *  in her glass case, and a curved wooden barrier holding the crowd back. */
export const ModernGallery10: React.FC<{light?: number; barrier?: boolean; painting?: boolean}> = ({light = 1, barrier = true, painting = true}) => {
  const plaster = usePlaster('#2e3e52', [6, 2], 'g10');
  const wallM = useTexMat(plaster, '#ffffff', 0.92);
  const floor = useParquet([10, 10], 1);
  const floorM = useTexMat(floor, '#ffffff', 0.5);
  const featureM = mat('#5a5f62', 0.85);
  const wood = mat('#5a3a22', 0.5);
  const W = 30;
  const D = 30;
  const H = 9;
  const arcs = 16;
  return (
    <group>
      <hemisphereLight args={['#e8ecf4', '#2a2418', 0.75 * light]} />
      <KeyLight pos={[0, 16, 8]} target={[0, 0, -2]} color="#f4f0ea" intensity={2.0 * light} size={18} />
      {/* spotlight on the painting */}
      <Spot pos={[0, 7.5, GALLERY_WALL_Z + 6]} target={MODERN_SPOT} intensity={140 * light} />
      <pointLight position={[0, 2.2, GALLERY_WALL_Z + 2]} intensity={4 * light} distance={6} color="#ffe6c0" />
      <Plane w={W} h={D} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} m={floorM} />
      <Box s={[W, H, 0.3]} position={[0, H / 2, -D / 2]} m={wallM} />
      <Box s={[0.3, H, D]} position={[-W / 2, H / 2, 0]} m={wallM} />
      <Box s={[0.3, H, D]} position={[W / 2, H / 2, 0]} m={wallM} />
      {/* luminous ceiling panels */}
      {[-8, 0, 8].map((x) =>
        [-8, 0, 8].map((z) => (
          <mesh key={x + ':' + z} position={[x, H - 0.02, z]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[6, 6]} />
            <meshBasicMaterial color="#e8ecf2" toneMapped={false} side={THREE.DoubleSide} />
          </mesh>
        )),
      )}
      <Plane w={W} h={D} rotation={[Math.PI / 2, 0, 0]} position={[0, H, 0]} m={mat('#1e2430', 0.9)} />
      {/* freestanding feature wall */}
      <Box s={[9, 5.2, 0.6]} position={[0, 2.6, GALLERY_WALL_Z - 0.3]} m={featureM} />
      {painting && <MonaLisa position={MODERN_SPOT} modern />}
      {/* curved wooden barrier (arc of rail segments) and the inner rope */}
      {barrier &&
        Array.from({length: arcs}, (_, i) => {
          const a0 = -Math.PI * 0.42 + (i / arcs) * Math.PI * 0.84;
          const a1 = -Math.PI * 0.42 + ((i + 1) / arcs) * Math.PI * 0.84;
          const R = 5.2;
          const x0 = Math.sin(a0) * R;
          const z0 = GALLERY_WALL_Z + Math.cos(a0) * R;
          const x1 = Math.sin(a1) * R;
          const z1 = GALLERY_WALL_Z + Math.cos(a1) * R;
          const len = Math.hypot(x1 - x0, z1 - z0);
          const ang = Math.atan2(x1 - x0, z1 - z0);
          return <Box key={i} s={[0.12, 0.95, len + 0.02]} position={[(x0 + x1) / 2, 0.475, (z0 + z1) / 2]} rotation={[0, ang, 0]} m={wood} />;
        })}
      {barrier && <Box s={[3.4, 0.05, 0.05]} position={[0, 0.9, GALLERY_WALL_Z + 2.4]} m={mat('#1a1a1a', 0.6)} />}
      {/* other paintings on the side walls */}
      {[-9, 9].map((x) => (
        <Box key={x} s={[0.1, 3.2, 4.6]} position={[x < 0 ? -W / 2 + 0.2 : W / 2 - 0.2, 3.4, -4]} m={mat('#3a2a1a', 0.6)} />
      ))}
    </group>
  );
};
