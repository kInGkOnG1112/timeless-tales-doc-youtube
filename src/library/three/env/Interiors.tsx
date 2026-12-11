/**
 * Interiors for scenes 2–4 (reconstructions):
 *  <ModernGallery>  today's Mona Lisa room (Salle des États style): beige walls, lightboxes, the free-standing wall.
 *  <Workshop>       a glazier's workshop: bench, glass panes, frames, a shadow box being assembled.
 *  <StoreRoom>      a small Louvre service / storage room: crates, shelves, a door with light at its edge.
 *  <ServiceStair>   the small service staircase where the empty frame and glass were left.
 * y=0 is the floor everywhere.
 */
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Box, Cyl, KeyLight, LightShaft, mat, Plane, type V3} from '../core';
import {usePlaster, useParquet, useWood} from '../textures';
import {FramedPainting, GiltFrame, MONA_H, MONA_W} from '../Painting3D';
import {Crate, Workbench} from '../props';
import {useTexMat} from './Louvre';

/* ------------------------------------------------------------------ modern gallery */

/** Mona Lisa today: hangs at (0, 1.6, -6.9) on a free-standing wall; the crowd stands behind a curved barrier. */
export const MODERN_MONA: V3 = [0, 1.62, -6.9];

export const ModernGallery: React.FC = () => {
  const wall = usePlaster('#b9ad98', [8, 2], 'modern');
  const wallM = useTexMat(wall, '#ffffff', 0.9);
  const floorTex = useParquet([8, 8], 1);
  const floorM = useTexMat(floorTex, '#c8b8a0', 0.45);
  const panel = mat('#8a8070', 0.85);
  return (
    <group>
      <hemisphereLight args={['#f4f2ee', '#4a4238', 1.2]} />
      <KeyLight pos={[2, 14, 6]} target={[0, 0, -4]} color="#f6f4f0" intensity={2.4} size={12} />
      <spotLight position={[0, 6, -3]} target-position={MODERN_MONA} angle={0.25} penumbra={0.5} intensity={40} color="#fff4e4" />
      <Plane w={30} h={30} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]} m={floorM} />
      {/* back and side walls */}
      <Box s={[30, 9, 0.3]} position={[0, 4.5, -10]} m={wallM} />
      <Box s={[0.3, 9, 30]} position={[-11, 4.5, -2]} m={wallM} />
      <Box s={[0.3, 9, 30]} position={[11, 4.5, -2]} m={wallM} />
      {/* ceiling with lightboxes */}
      <Box s={[30, 0.3, 30]} position={[0, 9, -2]} m={mat('#d8d2c6', 0.9)} cast={false} />
      {Array.from({length: 4}, (_, i) =>
        Array.from({length: 3}, (_, j) => (
          <mesh key={i + '-' + j} position={[-7.5 + i * 5, 8.84, -8 + j * 5]} rotation={[Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.6, 3.6]} />
            <meshBasicMaterial color="#fffaf0" toneMapped={false} side={THREE.DoubleSide} />
          </mesh>
        )),
      )}
      {/* the free-standing wall that carries the case */}
      <Box s={[6.4, 4.2, 0.6]} position={[0, 2.1, -7.3]} m={panel} />
      {/* big paintings on the side walls (Veronese's Wedding at Cana faces her today) */}
      <FramedPainting w={6.2} h={3.8} seed={91} position={[-10.8, 3.6, -2]} rotation={[0, Math.PI / 2, 0]} />
      <FramedPainting w={2.2} h={2.8} seed={92} position={[10.8, 2.8, -5]} rotation={[0, -Math.PI / 2, 0]} />
      <FramedPainting w={2.2} h={2.8} seed={93} position={[10.8, 2.8, 1]} rotation={[0, -Math.PI / 2, 0]} />
      {/* curved wooden barrier and the rope line */}
      {Array.from({length: 13}, (_, i) => {
        const a = -0.9 + (i / 12) * 1.8;
        return <Box key={i} s={[0.62, 0.95, 0.12]} position={[Math.sin(a) * 3.6, 0.48, -6.6 + Math.cos(a) * 2.2 - 2.2]} rotation={[0, a, 0]} m={mat('#5a4430', 0.6)} />;
      })}
      {Array.from({length: 6}, (_, i) => (
        <group key={i} position={[-4.5 + i * 1.8, 0, -1.2]}>
          <Cyl r={0.03} h={0.95} m={mat('#c8c8c8', 0.3, 0.9)} position={[0, 0.48, 0]} />
          <Cyl r={0.14} h={0.03} m={mat('#c8c8c8', 0.3, 0.9)} position={[0, 0.015, 0]} />
        </group>
      ))}
      <mesh position={[0, 0.9, -1.2]} rotation={[0, 0, Math.PI / 2]} material={mat('#8a1c22', 0.7)}>
        <cylinderGeometry args={[0.02, 0.02, 9, 8]} />
      </mesh>
    </group>
  );
};

/* ------------------------------------------------------------------ workshop */

/** A pane of glass (thin, slightly reflective, see-through). */
export const Pane: React.FC<{w: number; h: number; position?: V3; rotation?: V3; tint?: string}> = ({w, h, position, rotation, tint = '#cfe6ea'}) => {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({color: tint, roughness: 0.05, transparent: true, opacity: 0.22, metalness: 0.1, depthWrite: false, side: THREE.DoubleSide}), [tint]);
  return (
    <group position={position} rotation={rotation}>
      <mesh material={m}>
        <boxGeometry args={[w, h, 0.006]} />
      </mesh>
      {/* bright edge */}
      <Box s={[w, 0.006, 0.008]} position={[0, h / 2, 0]} m={mat('#e8f6f8', 0.1, 0, '#bfe0e6', 0.5)} cast={false} />
    </group>
  );
};

/** A glazed wooden shadow box (vitrine) of the kind fitted to Louvre paintings in 1910–11; `glass` 0..1 slides the pane in. */
export const ShadowBox: React.FC<{position?: V3; rotation?: V3; glass?: number; withFrame?: boolean}> = ({position, rotation, glass = 1, withFrame = true}) => {
  const wood = mat('#4a3018', 0.6);
  const W = MONA_W + 0.32;
  const H = MONA_H + 0.32;
  return (
    <group position={position} rotation={rotation}>
      <Box s={[W, H, 0.03]} position={[0, 0, -0.06]} m={wood} />
      <Box s={[W, 0.05, 0.22]} position={[0, H / 2, 0.04]} m={wood} />
      <Box s={[W, 0.05, 0.22]} position={[0, -H / 2, 0.04]} m={wood} />
      <Box s={[0.05, H, 0.22]} position={[W / 2, 0, 0.04]} m={wood} />
      <Box s={[0.05, H, 0.22]} position={[-W / 2, 0, 0.04]} m={wood} />
      {withFrame && <GiltFrame w={MONA_W} h={MONA_H} bar={0.1} position={[0, 0, -0.02]} />}
      <Pane w={W - 0.04} h={H - 0.04} position={[0, (1 - glass) * (H + 0.1), 0.14]} />
    </group>
  );
};

export const Workshop: React.FC<{lamp?: number}> = ({lamp = 1}) => {
  const wall = usePlaster('#a89878', [4, 2], 'workshop');
  const wallM = useTexMat(wall, '#ffffff', 0.92);
  const floor = useWood('#5a4028', [4, 4], 'wsfloor');
  const floorM = useTexMat(floor, '#ffffff', 0.85);
  return (
    <group>
      <hemisphereLight args={['#f0e2c8', '#2a2018', 0.8]} />
      <KeyLight pos={[-5, 6, 2]} target={[0, 0.8, -1.5]} color="#ffe6c0" intensity={2.4} size={5} />
      <LightShaft from={[-3.4, 3.0, -2.8]} to={[0.2, 0.9, -1.2]} r0={0.5} r1={1.3} color="#ffe2b0" opacity={0.07} />
      <pointLight position={[0.4, 1.9, -1.4]} intensity={2 * lamp} distance={5} color="#ffc070" />
      <Plane w={10} h={10} rotation={[-Math.PI / 2, 0, 0]} m={floorM} />
      <Box s={[10, 4, 0.2]} position={[0, 2, -3.2]} m={wallM} />
      <Box s={[0.2, 4, 10]} position={[-3.6, 2, 0]} m={wallM} />
      <Box s={[0.2, 4, 10]} position={[3.6, 2, 0]} m={wallM} />
      {/* window in the left wall */}
      <mesh position={[-3.48, 2.2, -1.8]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.4, 1.8]} />
        <meshBasicMaterial color="#fff0d4" toneMapped={false} />
      </mesh>
      <Box s={[0.12, 0.08, 1.5]} position={[-3.45, 2.2, -1.8]} m={mat('#3a2a1a', 0.7)} />
      <Box s={[0.12, 1.9, 0.08]} position={[-3.45, 2.2, -1.8]} m={mat('#3a2a1a', 0.7)} />
      <Workbench position={[0, 0, -1.5]} />
      {/* panes stacked against the back wall */}
      {Array.from({length: 5}, (_, i) => (
        <Pane key={i} w={1.0 + (i % 2) * 0.2} h={1.3 - (i % 3) * 0.1} position={[1.9 + i * 0.05, 0.66, -2.95 + i * 0.04]} rotation={[-0.12, 0, 0]} />
      ))}
      {/* empty frames hanging and leaning */}
      <GiltFrame w={0.6} h={0.8} bar={0.08} position={[-1.6, 2.4, -3.05]} />
      <GiltFrame w={0.9} h={0.7} bar={0.09} position={[-0.3, 2.6, -3.05]} color="#8a6a2e" />
      <GiltFrame w={0.7} h={1.0} bar={0.09} position={[-2.6, 0.62, -2.8]} rotation={[-0.15, 0.3, 0]} />
      {/* tools on the bench */}
      <Box s={[0.5, 0.03, 0.06]} position={[0.8, 0.935, -1.3]} m={mat('#c0c0c0', 0.3, 0.8)} />
      <Box s={[0.18, 0.05, 0.05]} position={[1.1, 0.94, -1.6]} m={mat('#6a3a1a', 0.6)} />
      <Cyl r={0.04} h={0.1} m={mat('#7a6a4a', 0.6)} position={[-0.9, 0.97, -1.7]} />
      {/* hanging lamp */}
      <Cyl r={0.005} h={1.2} m={mat('#111', 0.5)} position={[0.4, 3.4, -1.4]} />
      <Cyl r={0.05} r2={0.22} h={0.16} m={mat('#2a3a2a', 0.5, 0.4)} position={[0.4, 2.75, -1.4]} open />
      <mesh position={[0.4, 2.7, -1.4]}>
        <sphereGeometry args={[0.04, 12, 8]} />
        <meshBasicMaterial color="#ffd59a" toneMapped={false} />
      </mesh>
    </group>
  );
};

/* ------------------------------------------------------------------ storeroom */

export const StoreRoom: React.FC<{mode?: 'evening' | 'night' | 'dawn'; door?: number}> = ({mode = 'night', door = 0.6}) => {
  const wall = usePlaster('#7a6c58', [3, 2], 'store');
  const wallM = useTexMat(wall, '#ffffff', 0.95);
  const floor = useWood('#3a2a1a', [3, 3], 'storefloor');
  const floorM = useTexMat(floor, '#ffffff', 0.9);
  const crack = mode === 'night' ? '#6f8fc8' : mode === 'dawn' ? '#ffd6a0' : '#ffc070';
  return (
    <group>
      <hemisphereLight args={[mode === 'night' ? '#2a3a5a' : '#8a7a60', '#05050a', mode === 'night' ? 0.35 : 0.5]} />
      <Plane w={8} h={8} rotation={[-Math.PI / 2, 0, 0]} m={floorM} />
      <Box s={[5, 3.2, 0.2]} position={[0, 1.6, -2]} m={wallM} />
      <Box s={[0.2, 3.2, 6]} position={[-2.4, 1.6, 0]} m={wallM} />
      <Box s={[0.2, 3.2, 6]} position={[2.4, 1.6, 0]} m={wallM} />
      <Box s={[5, 0.2, 6]} position={[0, 3.2, 0]} m={wallM} cast={false} />
      {/* door in the right wall, ajar: a blade of light on the floor */}
      <Box s={[0.08, 2.1, 0.95]} position={[2.28, 1.05, -0.4]} m={mat('#3a2616', 0.7)} rotation={[0, 0.05, 0]} />
      <mesh position={[2.29, 1.05, 0.11]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[0.04, 2.1]} />
        <meshBasicMaterial color={crack} toneMapped={false} />
      </mesh>
      <mesh position={[1.6, 0.005, 0.15]} rotation={[-Math.PI / 2, 0, -0.12]}>
        <planeGeometry args={[1.4, 0.06 + door * 0.1]} />
        <meshBasicMaterial color={crack} transparent opacity={0.45 * door} toneMapped={false} />
      </mesh>
      <pointLight position={[2.6, 1.2, 0.1]} intensity={1.6 * door} distance={4} color={crack} />
      {/* crates, rolled canvases, shelves, old frames */}
      <Crate position={[-1.5, 0, -1.4]} />
      <Crate position={[-1.6, 0.6, -1.4]} s={[0.6, 0.45, 0.5]} rotY={0.2} />
      <Crate position={[-0.4, 0, -1.6]} s={[0.9, 0.7, 0.6]} rotY={-0.1} />
      <Box s={[2.4, 0.04, 0.4]} position={[0.9, 1.8, -1.8]} m={mat('#4a321c', 0.8)} />
      <Box s={[2.4, 0.04, 0.4]} position={[0.9, 2.4, -1.8]} m={mat('#4a321c', 0.8)} />
      {[0, 1, 2, 3].map((i) => (
        <Cyl key={i} r={0.07} h={0.9} m={mat('#cfc2a0', 0.9)} position={[0.2 + i * 0.4, 1.9, -1.75]} rotation={[0, 0, Math.PI / 2]} />
      ))}
      <GiltFrame w={0.8} h={1.0} bar={0.08} position={[-2.25, 0.75, 0.4]} rotation={[0, Math.PI / 2 - 0.1, -0.08]} color="#7a5a26" />
      <GiltFrame w={0.5} h={0.7} bar={0.07} position={[-2.22, 0.6, 1.3]} rotation={[0, Math.PI / 2, 0.05]} color="#7a5a26" />
    </group>
  );
};

/* ------------------------------------------------------------------ service stair */

/** Narrow service staircase descending toward -z; landing at y=0 (top), door at the bottom. */
export const ServiceStair: React.FC<{mode?: 'dawn' | 'day'}> = ({mode = 'dawn'}) => {
  const wall = usePlaster('#bfb294', [3, 3], 'stair');
  const wallM = useTexMat(wall, '#ffffff', 0.92);
  const stone = mat('#9a9080', 0.85);
  const rail = mat('#3a2616', 0.55);
  const steps = 14;
  return (
    <group>
      <hemisphereLight args={['#e8dcc6', '#1a140e', mode === 'dawn' ? 0.7 : 1]} />
      <KeyLight pos={[-1, 7, 4]} target={[0, -1, -2]} color={mode === 'dawn' ? '#ffd8a8' : '#fff0d8'} intensity={1.8} size={5} />
      {/* landing */}
      <Box s={[1.6, 0.2, 2]} position={[0, -0.1, 0.6]} m={stone} />
      {Array.from({length: steps}, (_, i) => (
        <Box key={i} s={[1.3, 0.18, 0.3]} position={[0, -0.09 - (i + 1) * 0.18, -0.55 - i * 0.28]} m={stone} />
      ))}
      <Box s={[1.6, 0.2, 2]} position={[0, -0.1 - steps * 0.18 - 0.1, -0.4 - steps * 0.28 - 0.9]} m={stone} />
      <Box s={[0.2, 7, 9]} position={[-0.8, -0.5, -2]} m={wallM} />
      <Box s={[0.2, 7, 9]} position={[0.8, -0.5, -2]} m={wallM} />
      {/* handrail on the right wall */}
      <mesh position={[0.66, -1.3, -2.35]} rotation={[-Math.atan(0.18 / 0.28) + Math.PI / 2, 0, 0]} material={rail} castShadow>
        <cylinderGeometry args={[0.03, 0.03, 4.8, 8]} />
      </mesh>
      {/* door at the foot of the stair */}
      <Box s={[1.2, 2.2, 0.1]} position={[0, -steps * 0.18 - 0.2 + 1.1, -0.4 - steps * 0.28 - 1.85]} m={mat('#4a2e18', 0.7)} />
      <Cyl r={0.03} h={0.08} m={mat('#b08a46', 0.3, 0.9)} position={[0.42, -steps * 0.18 - 0.2 + 1.05, -0.4 - steps * 0.28 - 1.78]} rotation={[Math.PI / 2, 0, 0]} />
      {/* small window high up */}
      <mesh position={[-0.69, 1.6, 0.2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[0.6, 0.9]} />
        <meshBasicMaterial color={mode === 'dawn' ? '#ffe2b8' : '#fff4e0'} toneMapped={false} />
      </mesh>
      <LightShaft from={[-0.6, 1.6, 0.2]} to={[0.3, -0.4, -0.6]} r0={0.3} r1={0.8} color="#ffe0b0" opacity={0.08} />
    </group>
  );
};

/** A 1911 Paris street-facing Louvre façade glimpse (for the exit): a doorway with daylight. */
export const ExitDoor: React.FC<{position?: V3}> = ({position}) => (
  <group position={position}>
    <mesh>
      <planeGeometry args={[1.6, 2.8]} />
      <meshBasicMaterial color="#fff2da" toneMapped={false} />
    </mesh>
  </group>
);
