/**
 * The Louvre, 1911 (reconstruction).
 *
 * <SalonCarre>: the square skylit room where the Mona Lisa hung. Modelled on the police photograph of the
 * empty wall (Aug 1911): dark-red silk walls above a wooden dado with diamond insets, a brass barrier rail on
 * posts, parquet, salon-hung paintings, and four iron hooks where the panel hung.
 * <GrandeGalerie>: the long vaulted gallery that leads into it.
 *
 * Coordinates: floor y=0. Salon Carré is 15 x 15 m, centred on the origin; the Mona Lisa wall is the north
 * wall at z=-7.5 (facing +z). MONA_SPOT is where the painting hangs.
 */
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Box, Cyl, KeyLight, LightShaft, mat, Plane, type V3} from '../core';
import {useDamask, useParquet, usePlaster, useWood} from '../textures';
import {FramedPainting} from '../Painting3D';

export type LightMode = 'day' | 'night' | 'dawn' | 'dusk';
const PH = 'stories/mona-lisa-theft/historical-photos/';

export const SALON = {half: 7.5, wallH: 7.2, top: 10};
/** Centre of the Mona Lisa's hanging place on the north wall. */
export const MONA_SPOT: V3 = [0, 1.62, -7.5 + 0.06];

/** Texture-mapped standard material, memoised on the texture. */
export const useTexMat = (tex: THREE.Texture | null, color = '#ffffff', rough = 0.8, metal = 0) =>
  useMemo(() => new THREE.MeshStandardMaterial({map: tex ?? undefined, color, roughness: rough, metalness: metal}), [tex, color, rough, metal]);

/** Wooden dado (wainscot) with diamond insets, as in the 1911 photograph. Runs along +x, faces +z. */
export const Dado: React.FC<{len: number; h?: number; position?: V3; rotation?: V3}> = ({len, h = 1.15, position, rotation}) => {
  const wood = useWood('#3b2616', [len / 2, 1], 'dado');
  const m = useTexMat(wood, '#ffffff', 0.55);
  const dark = mat('#24170d', 0.6);
  const n = Math.max(1, Math.round(len / 1.6));
  return (
    <group position={position} rotation={rotation}>
      <Box s={[len, h, 0.06]} position={[0, h / 2, 0.03]} m={m} />
      {/* capping rail and skirting */}
      <Box s={[len, 0.07, 0.12]} position={[0, h, 0.06]} m={m} />
      <Box s={[len, 0.16, 0.09]} position={[0, 0.08, 0.05]} m={dark} />
      {/* diamond insets */}
      {Array.from({length: n}, (_, i) => (
        <group key={i} position={[-len / 2 + (i + 0.5) * (len / n), h * 0.5, 0.065]}>
          <Box s={[0.36, 0.36, 0.03]} rotation={[0, 0, Math.PI / 4]} m={m} />
          <Box s={[0.26, 0.26, 0.04]} rotation={[0, 0, Math.PI / 4]} m={dark} />
          <Box s={[0.12, 0.12, 0.05]} rotation={[0, 0, Math.PI / 4]} m={m} />
          <Box s={[0.03, h * 0.86, 0.02]} position={[len / n / 2, 0, 0]} m={dark} />
        </group>
      ))}
    </group>
  );
};

/** Brass barrier rail on turned posts. */
export const Rail: React.FC<{len: number; position?: V3; rotation?: V3; posts?: number}> = ({len, position, rotation, posts}) => {
  const brass = mat('#b08a46', 0.35, 0.9);
  const n = posts ?? Math.max(2, Math.round(len / 1.8) + 1);
  return (
    <group position={position} rotation={rotation}>
      {Array.from({length: n}, (_, i) => {
        const x = -len / 2 + (i * len) / (n - 1);
        return (
          <group key={i} position={[x, 0, 0]}>
            <Cyl r={0.07} r2={0.05} h={0.05} m={brass} position={[0, 0.025, 0]} />
            <Cyl r={0.018} h={0.88} m={brass} position={[0, 0.46, 0]} />
            <mesh position={[0, 0.92, 0]} material={brass} castShadow>
              <sphereGeometry args={[0.035, 14, 10]} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, 0.86, 0]} rotation={[0, 0, Math.PI / 2]} material={brass} castShadow>
        <cylinderGeometry args={[0.015, 0.015, len, 10]} />
      </mesh>
    </group>
  );
};

/** One salon-hung wall of paintings: `items` in wall-local coordinates (x along wall, y up). */
type Hang = {x: number; y: number; w: number; h: number; img?: string; seed?: number};
const NORTH: Hang[] = [
  // the Mona Lisa's neighbours at eye level (in 1911: Correggio and Titian flanked it)
  {x: -1.75, y: 1.75, w: 0.82, h: 1.02, img: PH + 'wall-raphael-castiglione.jpg', seed: 1},
  {x: 1.8, y: 1.78, w: 0.86, h: 1.12, seed: 2},
  {x: -3.7, y: 1.95, w: 1.2, h: 1.55, seed: 3},
  {x: 3.75, y: 1.95, w: 1.15, h: 1.5, img: PH + 'wall-titian-toilette.jpg', seed: 4},
  {x: -6.0, y: 1.8, w: 0.9, h: 1.2, seed: 5},
  {x: 6.0, y: 1.8, w: 0.9, h: 1.2, seed: 6},
  // upper register
  {x: 0, y: 4.25, w: 2.6, h: 2.05, img: PH + 'wall-titian-concert.jpg', seed: 7},
  {x: -3.6, y: 4.4, w: 1.9, h: 2.4, img: PH + 'wall-raphael-michael.jpg', seed: 8},
  {x: 3.6, y: 4.4, w: 1.9, h: 2.4, seed: 9},
  {x: -6.0, y: 4.3, w: 1.4, h: 1.9, seed: 10},
  {x: 6.0, y: 4.3, w: 1.4, h: 1.9, seed: 11},
  {x: 0, y: 6.35, w: 4.2, h: 1.3, seed: 12},
];
const SIDE: Hang[] = [
  {x: -5.6, y: 1.9, w: 1.1, h: 1.4, seed: 20},
  {x: -3.3, y: 1.75, w: 0.8, h: 1.0, seed: 21},
  {x: 3.3, y: 1.75, w: 0.8, h: 1.0, seed: 22},
  {x: 5.6, y: 1.9, w: 1.1, h: 1.4, seed: 23},
  {x: -4.6, y: 4.3, w: 2.2, h: 2.4, seed: 24},
  {x: 4.6, y: 4.3, w: 2.2, h: 2.4, seed: 25},
  {x: 0, y: 6.1, w: 3.2, h: 1.4, seed: 26},
];

/** Some of the PD images exist only after `npm run photos`; fall back to a procedural canvas otherwise. */
const AVAILABLE = new Set(['wall-raphael-castiglione.jpg', 'wall-titian-concert.jpg', 'wall-raphael-michael.jpg', 'wall-titian-toilette.jpg']);
const img = (h: Hang) => (h.img && AVAILABLE.has(h.img.replace(PH, '')) ? h.img : undefined);

const PaintedWall: React.FC<{items: Hang[]; seedOffset?: number; omit?: number[]}> = ({items, seedOffset = 0, omit = []}) => (
  <>
    {items.map((h, i) =>
      omit.includes(i) ? null : <FramedPainting key={i} img={img(h)} w={h.w} h={h.h} position={[h.x, h.y, 0.05]} seed={(h.seed ?? i) + seedOffset} />,
    )}
  </>
);

/** Four iron hooks on the wall where the Mona Lisa hung (visible on the empty wall). */
export const Hooks: React.FC<{position?: V3}> = ({position = MONA_SPOT}) => {
  const iron = mat('#2a2622', 0.5, 0.7);
  return (
    <group position={position}>
      {[
        [-0.27, 0.36],
        [0.27, 0.36],
        [-0.36, -0.12],
        [0.36, -0.12],
      ].map(([x, y], i) => (
        <group key={i} position={[x, y, 0]}>
          <Cyl r={0.012} h={0.07} m={iron} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.035]} />
          <Cyl r={0.008} h={0.04} m={iron} position={[0, 0.018, 0.07]} />
        </group>
      ))}
      {/* paler rectangle of silk where the frame shielded the wall from light */}
      <Plane w={0.98} h={1.2} position={[0, 0.08, -0.025]} m={mat('#6a2420', 0.95)} />
    </group>
  );
};

/** Skylit lighting rig for a mode. */
export const MuseumLights: React.FC<{mode: LightMode; shafts?: boolean; spread?: number; z?: number}> = ({mode, shafts = true, spread = 7, z = 0}) => {
  if (mode === 'night')
    return (
      <>
        <hemisphereLight args={['#3a5a8c', '#06070c', 0.5]} />
        <KeyLight pos={[-3, 16, 3 + z]} target={[0, 0, -2 + z]} color="#7fa0d8" intensity={0.8} size={spread} />
        {shafts && <LightShaft from={[-1.5, 10, 1 + z]} to={[0, 0, -2 + z]} r0={2.2} r1={3.6} color="#6f8fc8" opacity={0.045} />}
      </>
    );
  if (mode === 'dawn')
    return (
      <>
        <hemisphereLight args={['#d6ccbe', '#2a201a', 0.95]} />
        <KeyLight pos={[6, 15, 4 + z]} target={[0, 0, -3 + z]} color="#ffd7a6" intensity={2.4} size={spread} />
        {shafts && <LightShaft from={[2.5, 10, 2 + z]} to={[0.5, 0, -3 + z]} r0={2.4} r1={4} color="#ffd9a8" opacity={0.06} />}
      </>
    );
  if (mode === 'dusk')
    return (
      <>
        <hemisphereLight args={['#a88a70', '#120c08', 0.45]} />
        <KeyLight pos={[-7, 13, 2 + z]} target={[0, 0, -3 + z]} color="#ffb070" intensity={1.3} size={spread} />
        {shafts && <LightShaft from={[-3, 10, 1 + z]} to={[0, 0, -3 + z]} r0={2} r1={3.6} color="#ffb478" opacity={0.05} />}
      </>
    );
  return (
    <>
      <hemisphereLight args={['#fff1dc', '#4a3624', 1.15]} />
      <KeyLight pos={[3, 16, 5 + z]} target={[0, 0, -3 + z]} color="#fff0d8" intensity={3.0} size={spread} />
      <directionalLight position={[-6, 8, 6 + z]} intensity={0.35} color="#cfe0ff" />
      {shafts && <LightShaft from={[1.5, 10, 1.5 + z]} to={[0, 0, -3 + z]} r0={2.6} r1={4.4} color="#ffe8c4" opacity={0.05} />}
    </>
  );
};

/** The Salon Carré. `monaWall` paints the north wall with its neighbours; the Mona Lisa itself is placed by the scene. */
export const SalonCarre: React.FC<{mode?: LightMode; hooks?: boolean; lights?: boolean; rails?: boolean}> = ({mode = 'day', hooks = false, lights = true, rails = true}) => {
  const {half, wallH, top} = SALON;
  const parquet = useParquet([7, 7]);
  const damask = useDamask('#5c1c17', [10, 5]);
  const plaster = usePlaster('#c9b898', [6, 2], 'salon');
  const floorM = useTexMat(parquet, '#ffffff', 0.55);
  const wallM = useTexMat(damask, '#ffffff', 0.92);
  const coveM = useTexMat(plaster, '#ffffff', 0.85);
  const gilt = mat('#a8843e', 0.4, 0.7);
  const sky = mode === 'night' ? '#1a2a4a' : mode === 'dawn' ? '#f2dcc0' : mode === 'dusk' ? '#e2a070' : '#fff4de';
  const skyI = mode === 'night' ? 0.35 : 1.3;
  const walls: {pos: V3; rot: V3; north?: boolean; door?: boolean}[] = [
    {pos: [0, 0, -half], rot: [0, 0, 0], north: true},
    {pos: [0, 0, half], rot: [0, Math.PI, 0]},
    {pos: [-half, 0, 0], rot: [0, Math.PI / 2, 0], door: true},
    {pos: [half, 0, 0], rot: [0, -Math.PI / 2, 0], door: true},
  ];
  return (
    <group>
      {lights && <MuseumLights mode={mode} />}
      <Plane w={half * 2} h={half * 2} rotation={[-Math.PI / 2, 0, 0]} m={floorM} />
      {walls.map((w, i) => (
        <group key={i} position={w.pos} rotation={w.rot}>
          {w.door ? (
            <>
              {/* wall with a tall doorway in the middle */}
              <Box s={[half - 1.4, wallH, 0.3]} position={[-(half + 1.4) / 2, wallH / 2, -0.15]} m={wallM} receive />
              <Box s={[half - 1.4, wallH, 0.3]} position={[(half + 1.4) / 2, wallH / 2, -0.15]} m={wallM} receive />
              <Box s={[2.8, wallH - 4.6, 0.3]} position={[0, 4.6 + (wallH - 4.6) / 2, -0.15]} m={wallM} />
              <Box s={[3.3, 0.35, 0.4]} position={[0, 4.62, 0.05]} m={gilt} />
              <Box s={[0.25, 4.6, 0.4]} position={[-1.52, 2.3, 0.05]} m={gilt} />
              <Box s={[0.25, 4.6, 0.4]} position={[1.52, 2.3, 0.05]} m={gilt} />
              <Box s={[2.8, 4.6, 0.1]} position={[0, 2.3, -3]} m={mat('#0e0a08', 1)} />
              <Dado len={half - 1.65} position={[-(half + 1.65) / 2, 0, 0]} />
              <Dado len={half - 1.65} position={[(half + 1.65) / 2, 0, 0]} />
              <PaintedWall items={SIDE.filter((h) => Math.abs(h.x) > 2.3 || h.y > 5)} seedOffset={i * 10} />
            </>
          ) : (
            <>
              <Box s={[half * 2, wallH, 0.3]} position={[0, wallH / 2, -0.15]} m={wallM} />
              <Dado len={half * 2} />
              {w.north ? <PaintedWall items={NORTH} /> : <PaintedWall items={SIDE} seedOffset={i * 10} />}
            </>
          )}
          {/* cornice */}
          <Box s={[half * 2, 0.35, 0.5]} position={[0, wallH + 0.05, 0.1]} m={gilt} />
          <Box s={[half * 2, 0.12, 0.3]} position={[0, wallH - 0.2, 0.05]} m={mat('#d8c49a', 0.6)} />
          {/* cove up to the skylight */}
          <mesh position={[0, wallH + (top - wallH) / 2, 1.2]} rotation={[-0.75, 0, 0]} material={coveM} receiveShadow>
            <planeGeometry args={[half * 2, 3.8]} />
          </mesh>
          {w.north && hooks && <Hooks position={[MONA_SPOT[0], MONA_SPOT[1], 0.06]} />}
        </group>
      ))}
      {/* skylight */}
      <mesh position={[0, top, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[half * 2 - 4.6, half * 2 - 4.6]} />
        <meshBasicMaterial color={sky} toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
      {/* skylight glazing bars */}
      {Array.from({length: 9}, (_, i) => (
        <Box key={i} s={[0.08, 0.1, half * 2 - 4.6]} position={[-(half - 2.3) + (i * (half * 2 - 4.6)) / 8, top - 0.05, 0]} m={mat('#2a241c', 0.6)} cast={false} />
      ))}
      {rails && (
        <>
          <Rail len={half * 2 - 1.4} position={[0, 0, -half + 0.9]} />
          <Rail len={half * 2 - 1.4} position={[0, 0, half - 0.9]} />
          <Rail len={half - 2.6} position={[-half + 0.9, 0, -(half + 2.2) / 2 + 0.2]} rotation={[0, Math.PI / 2, 0]} posts={3} />
          <Rail len={half - 2.6} position={[half - 0.9, 0, -(half + 2.2) / 2 + 0.2]} rotation={[0, Math.PI / 2, 0]} posts={3} />
        </>
      )}
      <pointLight position={[0, 7, 0]} intensity={mode === 'night' ? 0.2 : 0.8 * skyI} distance={30} color={sky} />
    </group>
  );
};

/**
 * The Grande Galerie: a long barrel-vaulted gallery along -z (from z=0 to z=-len), 13 m wide,
 * paintings on both walls, paired columns, overhead skylights.
 */
export const GrandeGalerie: React.FC<{mode?: LightMode; len?: number; lights?: boolean}> = ({mode = 'day', len = 60, lights = true}) => {
  const W = 13;
  const H = 8;
  const parquet = useParquet([6, 30], 1);
  const wallTex = usePlaster('#8a7458', [20, 2], 'galerie');
  const floorM = useTexMat(parquet, '#ffffff', 0.5);
  const wallM = useTexMat(wallTex, '#ffffff', 0.9);
  const vault = useMemo(() => new THREE.MeshStandardMaterial({color: '#cdbb98', roughness: 0.9, side: THREE.BackSide}), []);
  const marble = mat('#c8b494', 0.35, 0.05);
  const sky = mode === 'night' ? '#1c2c4c' : mode === 'dawn' ? '#f0d8bc' : '#fff2da';
  const bays = Math.floor(len / 7.5);
  return (
    <group>
      {lights && (
        <>
          {mode === 'night' ? (
            <hemisphereLight args={['#3a5a8c', '#05060a', 0.3]} />
          ) : (
            <hemisphereLight args={[mode === 'dawn' ? '#d8c8b0' : '#fff0d8', '#3a2a1c', mode === 'dawn' ? 0.9 : 1.15]} />
          )}
          <KeyLight
            pos={[2, 18, -len * 0.25]}
            target={[0, 0, -len * 0.45]}
            color={mode === 'night' ? '#7f9fd8' : mode === 'dawn' ? '#ffd8a8' : '#fff0d8'}
            intensity={mode === 'night' ? 0.7 : mode === 'dawn' ? 2.2 : 2.8}
            size={len * 0.5}
          />
        </>
      )}
      <Plane w={W} h={len} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -len / 2]} m={floorM} />
      {/* barrel vault */}
      <mesh position={[0, H, -len / 2]} rotation={[Math.PI / 2, 0, 0]} scale={[W / 2, len, 2.6]} material={vault} receiveShadow>
        <cylinderGeometry args={[1, 1, 1, 32, 1, true, -Math.PI / 2, Math.PI]} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <Box s={[0.3, H, len]} position={[(side * W) / 2 + side * 0.15, H / 2, -len / 2]} m={wallM} />
          <group position={[(side * W) / 2, 0, -len / 2]} rotation={[0, -side * (Math.PI / 2), 0]}>
            <Dado len={len} h={0.9} />
          </group>
          {Array.from({length: bays}, (_, b) => {
            const z = -3.75 - b * 7.5;
            return (
              <group key={b}>
                <FramedPainting w={1.6 + ((b * 7) % 3) * 0.3} h={1.2 + ((b * 5) % 4) * 0.25} seed={b * 2 + (side > 0 ? 1 : 0) + 40} position={[(side * W) / 2 - side * 0.05, 2.3 + ((b * 3) % 2) * 0.3, z]} rotation={[0, -side * (Math.PI / 2), 0]} />
                <FramedPainting w={1.0} h={1.3} seed={b * 3 + (side > 0 ? 7 : 2) + 60} position={[(side * W) / 2 - side * 0.05, 2.0, z - 2.6]} rotation={[0, -side * (Math.PI / 2), 0]} />
                <FramedPainting w={1.0} h={1.3} seed={b * 5 + (side > 0 ? 3 : 9) + 80} position={[(side * W) / 2 - side * 0.05, 2.0, z + 2.6]} rotation={[0, -side * (Math.PI / 2), 0]} />
                {/* paired columns between bays */}
                {b % 2 === 0 && (
                  <>
                    <Cyl r={0.32} h={H - 0.6} m={marble} position={[(side * W) / 2 - side * 0.5, (H - 0.6) / 2, z - 3.75]} seg={24} />
                    <Box s={[0.9, 0.5, 0.9]} m={marble} position={[(side * W) / 2 - side * 0.5, 0.25, z - 3.75]} />
                    <Box s={[0.9, 0.35, 0.9]} m={mat('#b89c66', 0.4, 0.6)} position={[(side * W) / 2 - side * 0.5, H - 0.45, z - 3.75]} />
                  </>
                )}
              </group>
            );
          })}
        </group>
      ))}
      {/* skylight strips in the vault */}
      {Array.from({length: bays}, (_, b) => (
        <mesh key={b} position={[0, H + 2.58, -3.75 - b * 7.5]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[2.4, 4.5]} />
          <meshBasicMaterial color={sky} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
      {/* end wall */}
      <Box s={[W, H + 3, 0.3]} position={[0, (H + 3) / 2, -len]} m={wallM} />
      <Box s={[W, H + 3, 0.3]} position={[0, (H + 3) / 2, 0.15]} m={wallM} />
    </group>
  );
};
