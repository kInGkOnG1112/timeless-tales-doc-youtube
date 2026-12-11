/**
 * Florence, 1913-1914 (reconstruction): a street at dusk with the Duomo, Alfredo Geri's antiques shop,
 * Peruggia's modest hotel room (Albergo Tripoli-Italia), a Uffizi exhibition room, and a courtroom.
 * Floor y=0. Rooms are centred on the origin with their open side toward +z (where the camera usually is).
 */
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Box, Cyl, KeyLight, Lathe, LightShaft, mat, Plane, rng, useCanvasTex, type V3} from '../core';
import {useCobbles, usePlaster, useStone, useTerracotta, useWallpaper, useWood, useParquet} from '../textures';
import {useTexMat} from './Louvre';
import {FramedPainting} from '../Painting3D';

/* ------------------------------------------------------------ helpers */

/** A wall along +x (length len, height h), facing +z, with one rectangular opening (window/door). */
export const WallOpening: React.FC<{len: number; h: number; m: THREE.Material; open?: {x: number; y: number; w: number; h: number}; t?: number; position?: V3; rotation?: V3}> = ({
  len,
  h,
  m,
  open,
  t = 0.2,
  position,
  rotation,
}) => {
  if (!open)
    return (
      <group position={position} rotation={rotation}>
        <Box s={[len, h, t]} position={[0, h / 2, -t / 2]} m={m} />
      </group>
    );
  const L = -len / 2;
  const R = len / 2;
  const ox0 = open.x - open.w / 2;
  const ox1 = open.x + open.w / 2;
  const oy0 = open.y - open.h / 2;
  const oy1 = open.y + open.h / 2;
  return (
    <group position={position} rotation={rotation}>
      <Box s={[ox0 - L, h, t]} position={[(L + ox0) / 2, h / 2, -t / 2]} m={m} />
      <Box s={[R - ox1, h, t]} position={[(ox1 + R) / 2, h / 2, -t / 2]} m={m} />
      {oy0 > 0.001 && <Box s={[open.w, oy0, t]} position={[open.x, oy0 / 2, -t / 2]} m={m} />}
      <Box s={[open.w, h - oy1, t]} position={[open.x, (oy1 + h) / 2, -t / 2]} m={m} />
    </group>
  );
};

/** Window frame with mullions and a glowing sky behind it. */
const WindowFrame: React.FC<{w: number; h: number; sky: string; skyI?: number; wood?: string; position?: V3; rotation?: V3; shutters?: boolean}> = ({w, h, sky, skyI = 1, wood = '#3a2818', position, rotation, shutters}) => {
  const m = mat(wood, 0.7);
  return (
    <group position={position} rotation={rotation}>
      <mesh position={[0, 0, -0.6]}>
        <planeGeometry args={[w * 1.6, h * 1.6]} />
        <meshBasicMaterial color={sky} toneMapped={false} />
      </mesh>
      <Box s={[w, 0.06, 0.08]} position={[0, h / 2, 0]} m={m} />
      <Box s={[w, 0.06, 0.08]} position={[0, -h / 2, 0]} m={m} />
      <Box s={[0.06, h, 0.08]} position={[w / 2, 0, 0]} m={m} />
      <Box s={[0.06, h, 0.08]} position={[-w / 2, 0, 0]} m={m} />
      <Box s={[0.04, h, 0.05]} m={m} />
      <Box s={[w, 0.04, 0.05]} position={[0, h * 0.15, 0]} m={m} />
      <Box s={[w + 0.2, 0.08, 0.25]} position={[0, -h / 2 - 0.04, 0.1]} m={m} />
      {shutters && (
        <>
          <Box s={[w / 2, h, 0.04]} position={[-w * 0.85, 0, -0.15]} rotation={[0, 0.5, 0]} m={mat('#3e5a3a', 0.8)} />
          <Box s={[w / 2, h, 0.04]} position={[w * 0.85, 0, -0.15]} rotation={[0, -0.5, 0]} m={mat('#3e5a3a', 0.8)} />
        </>
      )}
      {skyI > 0 && <pointLight position={[0, 0, 0.6]} intensity={skyI * 1.6} distance={6} color={sky} decay={1.5} />}
    </group>
  );
};

/** Gradient dusk/day sky as a big backdrop plane. */
const SkyBackdrop: React.FC<{top: string; bottom: string; position?: V3; size?: [number, number]; rotation?: V3}> = ({top, bottom, position = [0, 30, -120], size = [400, 140], rotation}) => {
  const tex = useCanvasTex('sky' + top + bottom, 8, 256, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, top);
    gr.addColorStop(1, bottom);
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  });
  const m = useMemo(() => new THREE.MeshBasicMaterial({map: tex ?? undefined, toneMapped: false, fog: false}), [tex]);
  return (
    <mesh position={position} rotation={rotation} material={m}>
      <planeGeometry args={size} />
    </mesh>
  );
};

/* ------------------------------------------------------------ Florence street */

/** One Florentine palazzo façade (front faces +z), w wide, floors x 3.6 m, deep eaves and terracotta roof. */
const Palazzo: React.FC<{w: number; floors: number; tone: string; seed: number; position?: V3; rotation?: V3; lit?: number}> = ({w, floors, tone, seed, position, rotation, lit = 0.5}) => {
  const stone = usePlaster(tone, [w / 4, floors], 'pal' + tone);
  const wallM = useTexMat(stone, '#ffffff', 0.92);
  const rust = useStone('#b8a88a', [w / 3, 1], 'rust');
  const rustM = useTexMat(rust, '#ffffff', 0.9);
  const tiles = useTerracotta([w / 2, 2]);
  const roofM = useTexMat(tiles, '#ffffff', 0.85);
  const H = floors * 3.6 + 1.2;
  const r = rng('palazzo' + seed);
  const cols = Math.max(2, Math.floor(w / 2.6));
  const shutter = mat(['#3e5a3a', '#5a4a32', '#4a3a2a'][seed % 3], 0.8);
  const glass = mat('#161412', 0.4);
  const warm = mat('#ffcf8a', 0.5, 0, '#ffb060', 1.6);
  return (
    <group position={position} rotation={rotation}>
      <Box s={[w, H, 1]} position={[0, H / 2, -0.5]} m={wallM} />
      {/* rusticated ground floor */}
      <Box s={[w + 0.04, 3.8, 0.12]} position={[0, 1.9, 0.04]} m={rustM} />
      {/* string courses */}
      {Array.from({length: floors}, (_, f) => (
        <Box key={f} s={[w + 0.1, 0.16, 0.22]} position={[0, 3.8 + f * 3.6, 0.08]} m={mat('#a89878', 0.85)} />
      ))}
      {/* windows */}
      {Array.from({length: floors - 1}, (_, f) =>
        Array.from({length: cols}, (_, c) => {
          const x = -w / 2 + (c + 0.5) * (w / cols);
          const y = 5.6 + f * 3.6;
          const on = r() < lit;
          return (
            <group key={f + '-' + c} position={[x, y, 0.02]}>
              <Box s={[1.0, 1.9, 0.1]} m={on ? warm : glass} />
              <Box s={[1.25, 0.12, 0.2]} position={[0, 1.05, 0.06]} m={mat('#a89878', 0.85)} />
              <Box s={[0.5, 1.9, 0.05]} position={[-0.78, 0, 0.08]} m={shutter} />
              <Box s={[0.5, 1.9, 0.05]} position={[0.78, 0, 0.08]} m={shutter} />
            </group>
          );
        }),
      )}
      {/* ground floor arches / shop doors */}
      {Array.from({length: Math.max(1, Math.floor(cols / 2))}, (_, c) => (
        <Box key={'d' + c} s={[1.6, 2.7, 0.1]} position={[-w / 2 + (c + 0.5) * (w / Math.max(1, Math.floor(cols / 2))), 1.35, 0.12]} m={r() < 0.5 ? warm : mat('#2a1c12', 0.6)} />
      ))}
      {/* deep Tuscan eaves + roof */}
      <Box s={[w + 0.4, 0.25, 1.6]} position={[0, H, 0.4]} m={mat('#5a3a22', 0.8)} />
      <mesh position={[0, H + 1.1, -1.4]} rotation={[-0.35, 0, 0]} material={roofM} castShadow>
        <boxGeometry args={[w + 0.4, 0.2, 4.6]} />
      </mesh>
    </group>
  );
};

/** Brunelleschi's dome (terracotta with white ribs) on its octagonal drum, with the lantern. Scale ~1:1 (m). */
export const Duomo: React.FC<{position?: V3; scale?: number}> = ({position = [0, 0, -110], scale = 1}) => {
  const tiles = useTerracotta([12, 6]);
  const roofM = useTexMat(tiles, '#d08a62', 0.85);
  const marble = mat('#e2d8c4', 0.6);
  const green = mat('#5a6a52', 0.7);
  const prof: [number, number][] = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * (Math.PI / 2);
    prof.push([22 * Math.cos(a) * (1 - 0.12 * Math.sin(a)), 28 * Math.sin(a) * 1.08]);
  }
  return (
    <group position={position} scale={scale}>
      {/* nave + drum */}
      <Box s={[38, 32, 90]} position={[0, 16, -56]} m={marble} />
      <Box s={[38.4, 3, 90.4]} position={[0, 26, -56]} m={green} />
      <Cyl r={24} h={14} seg={8} m={marble} position={[0, 40, 0]} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <Box key={i} s={[1.2, 14, 1.2]} m={green} position={[Math.cos((i * Math.PI) / 4 + Math.PI / 8) * 23.6, 40, Math.sin((i * Math.PI) / 4 + Math.PI / 8) * 23.6]} />
      ))}
      <group position={[0, 47, 0]}>
        <Lathe k="duomo" pts={prof} seg={8} m={roofM} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <mesh key={i} rotation={[0, (i * Math.PI) / 4 + Math.PI / 8, 0]} material={marble} castShadow>
            <torusGeometry args={[21.2, 0.55, 6, 20, Math.PI / 2]} />
          </mesh>
        ))}
        {/* lantern */}
        <Cyl r={3} h={7} seg={8} m={marble} position={[0, 31, 0]} />
        <Cyl r={2.6} r2={0.2} h={6} seg={8} m={marble} position={[0, 37, 0]} />
        <mesh position={[0, 40.5, 0]} material={mat('#c9a24a', 0.3, 0.9)}>
          <sphereGeometry args={[0.9, 12, 10]} />
        </mesh>
      </group>
      {/* Giotto's campanile */}
      <Box s={[14, 84, 14]} position={[-30, 42, -40]} m={marble} />
      <Box s={[14.4, 2, 14.4]} position={[-30, 84, -40]} m={green} />
    </group>
  );
};

/** Gas street lamp on a wall bracket. */
const StreetLamp: React.FC<{position?: V3; on?: number}> = ({position, on = 1}) => (
  <group position={position}>
    <Box s={[0.06, 0.06, 0.7]} position={[0, 0, 0.35]} m={mat('#1a1a1a', 0.5, 0.6)} />
    <Cyl r={0.16} r2={0.1} h={0.42} position={[0, -0.25, 0.7]} m={mat('#ffd890', 0.4, 0, '#ffb860', 2.4 * on)} />
    <pointLight position={[0, -0.4, 0.8]} intensity={9 * on} distance={14} decay={1.6} color="#ffbe72" />
  </group>
);

/** A Florentine street at dusk running along -z from the camera, the Duomo rising at its end. */
export const FlorenceStreet: React.FC<{mode?: 'dusk' | 'night' | 'day'}> = ({mode = 'dusk'}) => {
  const cob = useCobbles([6, 40], '#7a7062');
  const cobM = useTexMat(cob, '#ffffff', 0.85);
  const W = 9;
  const tones = ['#d8b98a', '#cfae7e', '#e0c59a', '#c9a676', '#dcc095', '#d2b083'];
  const night = mode === 'night';
  return (
    <group>
      {mode === 'day' ? (
        <>
          <hemisphereLight args={['#dfe8f4', '#7a6a50', 1.1]} />
          <KeyLight pos={[20, 40, 10]} target={[0, 0, -30]} color="#fff0d8" intensity={2.6} size={40} shadow={false} />
        </>
      ) : (
        <>
          <hemisphereLight args={[night ? '#2a3a5a' : '#7a7ea8', '#2a1a10', night ? 0.35 : 0.75]} />
          <KeyLight pos={[-40, 30, 30]} target={[0, 0, -60]} color={night ? '#6a80b0' : '#ff9a5a'} intensity={night ? 0.5 : 1.6} size={50} shadow={false} />
        </>
      )}
      <SkyBackdrop top={night ? '#060a18' : mode === 'day' ? '#8fb2d8' : '#2a2c58'} bottom={night ? '#1a2238' : mode === 'day' ? '#e8eef2' : '#f0a060'} position={[0, 40, -170]} size={[420, 160]} />
      <Plane w={W + 2} h={140} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -60]} m={cobM} />
      {/* pavements */}
      <Box s={[1.2, 0.14, 140]} position={[-W / 2 + 0.6, 0.07, -60]} m={mat('#9a907e', 0.85)} />
      <Box s={[1.2, 0.14, 140]} position={[W / 2 - 0.6, 0.07, -60]} m={mat('#9a907e', 0.85)} />
      {Array.from({length: 7}, (_, i) => {
        const len = 13;
        const z = -6 - i * len;
        return (
          <group key={i}>
            <Palazzo w={len - 0.3} floors={3 + (i % 2)} tone={tones[i % tones.length]} seed={i} position={[-W / 2, 0, z]} rotation={[0, Math.PI / 2, 0]} lit={night ? 0.55 : 0.35} />
            <Palazzo w={len - 0.3} floors={3 + ((i + 1) % 2)} tone={tones[(i + 3) % tones.length]} seed={i + 10} position={[W / 2, 0, z]} rotation={[0, -Math.PI / 2, 0]} lit={night ? 0.55 : 0.35} />
            {mode !== 'day' && i < 4 && (
              <>
                <StreetLamp position={[-W / 2 + 0.05, 4.2, z + 4]} />
                <group rotation={[0, Math.PI, 0]} position={[W / 2 - 0.05, 4.2, z - 2]}>
                  <StreetLamp />
                </group>
              </>
            )}
          </group>
        );
      })}
      <Duomo position={[4, 0, -135]} scale={0.95} />
      {mode !== 'day' && <pointLight position={[-20, 60, -90]} intensity={night ? 400 : 1600} distance={140} decay={1.2} color={night ? '#8aa0d0' : '#ffb27a'} />}
    </group>
  );
};

/* ------------------------------------------------------------ interiors */

const Vase: React.FC<{position?: V3; h?: number; color?: string; k: string}> = ({position, h = 0.45, color = '#6a8a9a', k}) => (
  <Lathe
    k={'vase' + k}
    pts={[
      [0.001, 0],
      [0.08, 0.01],
      [0.12, h * 0.3],
      [0.14, h * 0.5],
      [0.08, h * 0.8],
      [0.06, h * 0.9],
      [0.09, h],
    ]}
    position={position}
    m={mat(color, 0.35, 0.1)}
  />
);

/** A generic interior box with an open front (+z): back wall at z=-d/2, side walls, floor, ceiling. */
const Room: React.FC<{w: number; d: number; h: number; wallM: THREE.Material; floorM: THREE.Material; ceilM?: THREE.Material; back?: {x: number; y: number; w: number; h: number}; left?: {x: number; y: number; w: number; h: number}; children?: React.ReactNode}> = ({
  w,
  d,
  h,
  wallM,
  floorM,
  ceilM,
  back,
  left,
  children,
}) => (
  <group>
    <Plane w={w} h={d} rotation={[-Math.PI / 2, 0, 0]} m={floorM} />
    <Plane w={w} h={d} rotation={[Math.PI / 2, 0, 0]} position={[0, h, 0]} m={ceilM ?? wallM} />
    <WallOpening len={w} h={h} m={wallM} open={back} position={[0, 0, -d / 2]} />
    <WallOpening len={d} h={h} m={wallM} open={left} position={[-w / 2, 0, 0]} rotation={[0, Math.PI / 2, 0]} />
    <WallOpening len={d} h={h} m={wallM} position={[w / 2, 0, 0]} rotation={[0, -Math.PI / 2, 0]} />
    {children}
  </group>
);

/** Alfredo Geri's antiques shop, Florence: cluttered shelves, a desk by the window, dusk light. */
export const AntiqueShop: React.FC<{light?: number}> = ({light = 1}) => {
  const plaster = usePlaster('#bfa27a', [3, 2], 'shop');
  const wallM = useTexMat(plaster, '#ffffff', 0.9);
  const floor = useWood('#5a3a22', [4, 4], 'shopfloor');
  const floorM = useTexMat(floor, '#ffffff', 0.7);
  const wood = mat('#3a2414', 0.7);
  const W = 7;
  const D = 6;
  const H = 3.6;
  return (
    <group>
      <hemisphereLight args={['#ffe6c4', '#3a2614', 0.55 * light]} />
      <KeyLight pos={[-6, 4, 2]} target={[0, 1, -1]} color="#ffb070" intensity={1.6 * light} size={5} />
      <pointLight position={[1.2, 2.6, -0.6]} intensity={3 * light} distance={8} color="#ffc27a" />
      <Room w={W} d={D} h={H} wallM={wallM} floorM={floorM} left={{x: 0.3, y: 1.7, w: 2.2, h: 2}}>
        <WindowFrame w={2.2} h={2} sky="#f0a060" skyI={0.8 * light} position={[-W / 2 - 0.12, 1.7, 0.3]} rotation={[0, Math.PI / 2, 0]} />
        <LightShaft from={[-W / 2, 2.4, 0.3]} to={[-0.5, 0, 0.6]} r0={0.6} r1={1.4} color="#ffb070" opacity={0.06 * light} />
        {/* shelves of antiques on the back wall */}
        {[0.5, 1.3, 2.1, 2.9].map((y, i) => (
          <group key={i}>
            <Box s={[5.6, 0.05, 0.45]} position={[0.4, y, -D / 2 + 0.25]} m={wood} />
            {[-2, -1.1, -0.3, 0.6, 1.5, 2.4].map((x, j) => (
              <Vase key={j} k={`${(i + j) % 4}`} position={[x + ((i * 0.3) % 0.5), y + 0.025, -D / 2 + 0.25]} h={0.3 + ((i + j) % 3) * 0.1} color={['#6a8a9a', '#8a5a3a', '#c9b48a', '#4a5a4a', '#9a3a2a'][(i * 2 + j) % 5]} />
            ))}
          </group>
        ))}
        {/* framed pictures and a gilt mirror on the right wall */}
        <FramedPainting w={0.9} h={0.7} seed={301} position={[W / 2 - 0.06, 2.2, -1.2]} rotation={[0, -Math.PI / 2, 0]} />
        <FramedPainting w={0.6} h={0.8} seed={302} position={[W / 2 - 0.06, 1.9, 0.6]} rotation={[0, -Math.PI / 2, 0]} />
        {/* desk with papers */}
        <Box s={[1.6, 0.06, 0.8]} position={[-1.6, 0.78, 0.4]} m={wood} />
        <Box s={[0.08, 0.78, 0.7]} position={[-2.35, 0.39, 0.4]} m={wood} />
        <Box s={[0.5, 0.78, 0.7]} position={[-0.9, 0.39, 0.4]} m={wood} />
        <Box s={[0.3, 0.005, 0.22]} position={[-1.9, 0.815, 0.35]} rotation={[0, 0.2, 0]} m={mat('#ece2c8', 0.9)} cast={false} />
        <Cyl r={0.07} r2={0.12} h={0.3} position={[-1.1, 0.96, 0.2]} m={mat('#b08a46', 0.3, 0.8)} />
        <pointLight position={[-1.1, 1.2, 0.2]} intensity={1.2 * light} distance={3} color="#ffc070" />
        {/* a marble bust and a chest */}
        <Cyl r={0.18} h={1.0} position={[2.6, 0.5, 0.2]} m={mat('#d8d0c0', 0.5)} />
        <mesh position={[2.6, 1.22, 0.2]} material={mat('#e8e0d0', 0.45)} castShadow>
          <sphereGeometry args={[0.16, 18, 14]} />
        </mesh>
        <Box s={[1.1, 0.6, 0.6]} position={[1.6, 0.3, -1.6]} m={mat('#4a2e18', 0.6)} />
      </Room>
    </group>
  );
};

/** Peruggia's modest room at the Albergo Tripoli-Italia: iron bed, washstand, chair, window, door at the back. */
export const HotelRoom: React.FC<{light?: number; daylight?: boolean}> = ({light = 1, daylight = true}) => {
  const wp = useWallpaper('#8a7a5c', [4, 2]);
  const wallM = useTexMat(wp, '#ffffff', 0.92);
  const floor = useWood('#6a4a2c', [3, 3], 'hotelfloor');
  const floorM = useTexMat(floor, '#ffffff', 0.75);
  const iron = mat('#2a2622', 0.5, 0.6);
  const W = 5;
  const D = 5;
  const H = 3.3;
  const sky = daylight ? '#e8eef0' : '#2a3450';
  return (
    <group>
      <hemisphereLight args={[daylight ? '#e8e4dc' : '#6a7090', '#3a2a1a', 0.55 * light]} />
      <KeyLight pos={[-6, 3.5, -0.5]} target={[0.5, 0.8, -0.5]} color={daylight ? '#f4f0e8' : '#8a9ac0'} intensity={1.7 * light} size={4} />
      <Room w={W} d={D} h={H} wallM={wallM} floorM={floorM} left={{x: -0.6, y: 1.65, w: 1.3, h: 1.9}} back={{x: 1.4, y: 1.05, w: 1.0, h: 2.1}}>
        <WindowFrame w={1.3} h={1.9} sky={sky} skyI={0.7 * light} position={[-W / 2 - 0.12, 1.65, -0.6]} rotation={[0, Math.PI / 2, 0]} shutters />
        <LightShaft from={[-W / 2, 2.3, -0.6]} to={[0.2, 0, -0.2]} r0={0.5} r1={1.3} color={sky} opacity={0.05 * light} />
        {/* door at the back (opened by `doorOpen` in scenes via a separate prop) */}
        <Box s={[1.0, 2.1, 0.1]} position={[1.4, 1.05, -D / 2 - 0.1]} m={mat('#2a1a10', 0.9)} />
        {/* iron bed */}
        <group position={[1.3, 0, -1.0]}>
          <Box s={[1.1, 0.25, 2.0]} position={[0, 0.5, 0]} m={mat('#e8e2d2', 0.95)} />
          <Box s={[1.12, 0.12, 2.02]} position={[0, 0.66, 0]} m={mat('#a8442e', 0.9)} />
          <Box s={[0.5, 0.12, 0.35]} position={[0, 0.69, -0.75]} m={mat('#f0ece2', 0.9)} />
          {[-1, 1].map((e) => (
            <group key={e} position={[0, 0, e * 1.0]}>
              <Box s={[1.15, 0.04, 0.04]} position={[0, e < 0 ? 1.1 : 0.85, 0]} m={iron} />
              <Box s={[0.04, e < 0 ? 1.1 : 0.85, 0.04]} position={[0.56, (e < 0 ? 1.1 : 0.85) / 2, 0]} m={iron} />
              <Box s={[0.04, e < 0 ? 1.1 : 0.85, 0.04]} position={[-0.56, (e < 0 ? 1.1 : 0.85) / 2, 0]} m={iron} />
            </group>
          ))}
        </group>
        {/* washstand with jug and basin */}
        <Box s={[0.7, 0.8, 0.45]} position={[-1.7, 0.4, -2.2]} m={mat('#4a3020', 0.7)} />
        <Cyl r={0.2} r2={0.14} h={0.1} position={[-1.7, 0.85, -2.2]} m={mat('#efeae0', 0.3)} />
        <Cyl r={0.07} r2={0.09} h={0.3} position={[-1.55, 0.95, -2.2]} m={mat('#efeae0', 0.3)} />
        <Box s={[0.5, 0.7, 0.04]} position={[-1.7, 1.6, -2.45]} m={mat('#9aa6aa', 0.1, 0.8)} />
        {/* a small framed print and a crucifix-free plain wall clock */}
        <FramedPainting w={0.45} h={0.35} seed={401} position={[2.44, 1.8, -0.6]} rotation={[0, -Math.PI / 2, 0]} frameColor="#6a4a2a" />
        {/* hanging lamp */}
        <Cyl r={0.2} r2={0.05} h={0.18} position={[0, 2.8, -0.6]} m={mat('#efe2c0', 0.6, 0, '#ffd090', 0.6 * light)} />
        <pointLight position={[0, 2.6, -0.6]} intensity={1.6 * light} distance={6} color="#ffcf8a" />
      </Room>
    </group>
  );
};

/** A Uffizi exhibition room, December 1913: the panel on a draped easel behind a rope, skylight above. */
export const UffiziRoom: React.FC<{light?: number}> = ({light = 1}) => {
  const plaster = usePlaster('#7a8478', [4, 2], 'uffizi');
  const wallM = useTexMat(plaster, '#ffffff', 0.9);
  const floor = useParquet([5, 5], 1);
  const floorM = useTexMat(floor, '#ffffff', 0.55);
  const W = 12;
  const D = 12;
  const H = 6.5;
  const gold = mat('#a8843e', 0.4, 0.7);
  return (
    <group>
      <hemisphereLight args={['#f4ecdc', '#3a2c1e', 0.9 * light]} />
      <KeyLight pos={[2, 14, 4]} target={[0, 0, -2]} color="#fff2dc" intensity={2.4 * light} size={8} />
      <LightShaft from={[0.5, H, 0]} to={[0, 0, -2.2]} r0={1.4} r1={2.6} color="#ffeccc" opacity={0.05 * light} />
      <Room w={W} d={D} h={H} wallM={wallM} floorM={floorM} back={{x: 0, y: 1.6, w: 2.4, h: 3.2}}>
        <Box s={[2.4, 3.2, 0.1]} position={[0, 1.6, -D / 2 - 0.4]} m={mat('#1a1410', 1)} />
        {[-4, 4].map((x) => (
          <FramedPainting key={x} w={1.6} h={2.0} seed={500 + x} position={[x, 2.6, -D / 2 + 0.05]} />
        ))}
        <FramedPainting w={1.4} h={1.8} seed={511} position={[-W / 2 + 0.05, 2.5, -2]} rotation={[0, Math.PI / 2, 0]} />
        <FramedPainting w={1.4} h={1.8} seed={512} position={[W / 2 - 0.05, 2.5, -2]} rotation={[0, -Math.PI / 2, 0]} />
        <Box s={[W, 0.3, 0.3]} position={[0, H - 0.15, -D / 2 + 0.15]} m={gold} />
        {/* velvet rope on brass stanchions around the easel */}
        {[-1.4, -0.47, 0.47, 1.4].map((x) => (
          <Cyl key={x} r={0.025} h={0.95} position={[x, 0.475, -1.2]} m={mat('#b08a46', 0.35, 0.9)} />
        ))}
        <mesh position={[0, 0.85, -1.2]} rotation={[0, 0, Math.PI / 2]} material={mat('#7a1a1a', 0.8)}>
          <cylinderGeometry args={[0.025, 0.025, 2.8, 8]} />
        </mesh>
        {/* skylight */}
        <mesh position={[0, H - 0.01, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[6, 6]} />
          <meshBasicMaterial color="#fff4de" toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      </Room>
    </group>
  );
};

/** Draped easel that displays the bare panel (scene places the MonaPanel on it at EASEL_PANEL). */
export const Easel: React.FC<{position?: V3}> = ({position}) => {
  const w = mat('#3a2414', 0.7);
  return (
    <group position={position}>
      <Box s={[0.06, 2.0, 0.06]} position={[-0.35, 1.0, 0.1]} rotation={[0.1, 0, 0.08]} m={w} />
      <Box s={[0.06, 2.0, 0.06]} position={[0.35, 1.0, 0.1]} rotation={[0.1, 0, -0.08]} m={w} />
      <Box s={[0.06, 2.0, 0.06]} position={[0, 0.95, -0.35]} rotation={[-0.35, 0, 0]} m={w} />
      <Box s={[0.9, 0.06, 0.12]} position={[0, 0.98, 0.14]} m={w} />
      {/* velvet drape */}
      <Box s={[1.0, 0.9, 0.04]} position={[0, 0.5, 0.18]} rotation={[0.1, 0, 0]} m={mat('#6a1416', 0.9)} />
    </group>
  );
};
/** Panel position on <Easel position={[0,0,-2.2]} />. */
export const EASEL_PANEL: V3 = [0, 1.42, -2.04];

/** Florence courtroom, June 1914: panelled walls, the judges' bench, the defendant's dock. */
export const Courtroom: React.FC<{light?: number}> = ({light = 1}) => {
  const panel = useWood('#4a2e1a', [4, 2], 'court');
  const wallM = useTexMat(panel, '#ffffff', 0.6);
  const floor = useWood('#3a2414', [4, 4], 'courtfloor');
  const floorM = useTexMat(floor, '#ffffff', 0.7);
  const wood = mat('#3a2010', 0.55);
  const W = 10;
  const D = 9;
  const H = 5;
  return (
    <group>
      <hemisphereLight args={['#f0e0c4', '#2a1a0e', 0.6 * light]} />
      <KeyLight pos={[-5, 8, 3]} target={[0, 1, -2]} color="#ffe2b8" intensity={1.8 * light} size={6} />
      <Room w={W} d={D} h={H} wallM={wallM} floorM={floorM} left={{x: -1, y: 3, w: 1.6, h: 2.6}}>
        <WindowFrame w={1.6} h={2.6} sky="#f0ece2" skyI={0.8 * light} position={[-W / 2 - 0.12, 3, -1]} rotation={[0, Math.PI / 2, 0]} />
        <LightShaft from={[-W / 2, 4, -1]} to={[0, 0, -1.5]} r0={0.7} r1={1.8} color="#fff0d8" opacity={0.05 * light} />
        {/* judges' bench, raised */}
        <Box s={[5, 0.4, 1.6]} position={[0, 0.2, -3.6]} m={wood} />
        <Box s={[5, 1.3, 0.2]} position={[0, 1.05, -2.9]} m={wood} />
        <Box s={[5.2, 0.08, 0.6]} position={[0, 1.72, -3.0]} m={mat('#5a3a1e', 0.5)} />
        {[-1.4, 0, 1.4].map((x) => (
          <Box key={x} s={[0.6, 1.2, 0.1]} position={[x, 1.9, -4.3]} m={mat('#5a1a18', 0.8)} />
        ))}
        {/* coat of arms panel */}
        <Box s={[1.4, 1.6, 0.08]} position={[0, 3.6, -D / 2 + 0.06]} m={mat('#8a6a3a', 0.5, 0.4)} />
        {/* the dock: a wooden enclosure with a rail */}
        <group position={[2.6, 0, 0.2]}>
          <Box s={[1.8, 1.0, 0.08]} position={[0, 0.5, 0.7]} m={wood} />
          <Box s={[0.08, 1.0, 1.4]} position={[-0.9, 0.5, 0]} m={wood} />
          <Box s={[0.08, 1.0, 1.4]} position={[0.9, 0.5, 0]} m={wood} />
          <Box s={[1.9, 0.06, 0.12]} position={[0, 1.03, 0.7]} m={mat('#5a3a1e', 0.5)} />
        </group>
        {/* benches for the public */}
        {[1.6, 2.6, 3.6].map((z) => (
          <Box key={z} s={[3.4, 0.45, 0.4]} position={[-2.2, 0.22, z]} m={wood} />
        ))}
      </Room>
    </group>
  );
};
