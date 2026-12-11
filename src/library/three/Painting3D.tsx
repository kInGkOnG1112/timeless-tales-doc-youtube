/**
 * The Mona Lisa as one consistent 3D object, plus generic framed paintings.
 *
 * The panel is poplar, 77 x 53 cm, ~4 cm thick, with the public-domain photograph of the painting
 * (Wikimedia Commons, C2RMF) as its face, so it is never redrawn or cartoonised.
 * In 1911 it hung in the Salon Carré in a carved frame inside a glazed shadow box; Peruggia took the panel
 * out of that frame and box (they were found on a service staircase). So the panel, frame and glass are
 * separate parts: <MonaLisa panelOffset ... frame={false} /> lifts the panel out.
 */
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Box, mat, useCanvasTex, useTex, type V3} from './core';

export const MONA_W = 0.53;
export const MONA_H = 0.77;
export const MONA_D = 0.035;
export const MONA_IMG = 'stories/mona-lisa-theft/historical-photos/mona-lisa.jpg';

const usePoplar = () =>
  useCanvasTex('poplar', 256, 256, (g, w, h) => {
    g.fillStyle = '#8a6a44';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 90; i++) {
      const y = (i * 2.9) % h;
      g.strokeStyle = `rgba(${60 + ((i * 37) % 40)},${40 + ((i * 23) % 30)},20,${0.15 + ((i * 13) % 10) / 40})`;
      g.lineWidth = 1 + (i % 3);
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(w * 0.3, y + 4 * Math.sin(i), w * 0.6, y - 3 * Math.cos(i), w, y + 2);
      g.stroke();
    }
  });

/** Just the panel (painted face toward +Z). Use it on its own when it is carried, hidden or examined. */
export const MonaPanel: React.FC<{position?: V3; rotation?: V3; scale?: number}> = ({position, rotation, scale = 1}) => {
  const img = useTex(MONA_IMG);
  const poplar = usePoplar();
  const mats = useMemo(() => {
    const side = new THREE.MeshStandardMaterial({color: '#6a5034', roughness: 0.85, map: poplar ?? undefined});
    const face = new THREE.MeshStandardMaterial({map: img ?? undefined, color: img ? '#ffffff' : '#4a4030', roughness: 0.42, metalness: 0});
    const back = new THREE.MeshStandardMaterial({color: '#7a5c3a', roughness: 0.9, map: poplar ?? undefined});
    // BoxGeometry material order: +x, -x, +y, -y, +z (face), -z (back)
    return [side, side, side, side, face, back];
  }, [img, poplar]);
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh material={mats} castShadow receiveShadow>
        <boxGeometry args={[MONA_W, MONA_H, MONA_D]} />
      </mesh>
    </group>
  );
};

/** Carved gilt frame (open centre) of inner size w x h. */
export const GiltFrame: React.FC<{w: number; h: number; bar?: number; depth?: number; color?: string; position?: V3; rotation?: V3}> = ({
  w,
  h,
  bar = 0.11,
  depth = 0.07,
  color = '#b08a3e',
  position,
  rotation,
}) => {
  const gold = mat(color, 0.35, 0.85);
  const goldDark = mat('#6a4f1e', 0.45, 0.8);
  const W = w + bar * 2;
  const H = h + bar * 2;
  const rails = (b: number, d: number, z: number, m: THREE.Material, inset = 0) => (
    <>
      <Box s={[W - inset * 2, b, d]} position={[0, H / 2 - inset - b / 2, z]} m={m} />
      <Box s={[W - inset * 2, b, d]} position={[0, -H / 2 + inset + b / 2, z]} m={m} />
      <Box s={[b, H - inset * 2 - b * 2, d]} position={[W / 2 - inset - b / 2, 0, z]} m={m} />
      <Box s={[b, H - inset * 2 - b * 2, d]} position={[-W / 2 + inset + b / 2, 0, z]} m={m} />
    </>
  );
  return (
    <group position={position} rotation={rotation}>
      {rails(bar * 0.45, depth * 0.7, 0, gold)}
      {rails(bar * 0.3, depth, depth * 0.15, goldDark, bar * 0.35)}
      {rails(bar * 0.25, depth * 0.85, depth * 0.3, gold, bar * 0.7)}
      {/* carved corner cartouches */}
      {[
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ].map(([sx, sy], i) => (
        <mesh key={i} position={[(sx * W) / 2 - sx * bar * 0.45, (sy * H) / 2 - sy * bar * 0.45, depth * 0.45]} material={gold} castShadow>
          <sphereGeometry args={[bar * 0.38, 14, 10]} />
        </mesh>
      ))}
      {[
        [0, 1],
        [0, -1],
      ].map(([, sy], i) => (
        <mesh key={'c' + i} position={[0, (sy * H) / 2 - sy * bar * 0.4, depth * 0.45]} scale={[1.6, 0.8, 0.6]} material={gold} castShadow>
          <sphereGeometry args={[bar * 0.36, 14, 10]} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * The Mona Lisa as hung in the Salon Carré in 1911: panel in a gilt frame inside a glazed wooden shadow box.
 * `panelOffset` moves the panel relative to its hanging place (to lift it out); `panel={false}` hides it
 * (the empty frame); `frame`/`glass` toggle those parts; `modern` shows today's bulletproof case instead.
 */
export const MonaLisa: React.FC<{
  position?: V3;
  rotation?: V3;
  panel?: boolean;
  panelOffset?: V3;
  panelRotation?: V3;
  frame?: boolean;
  glass?: boolean;
  modern?: boolean;
}> = ({position, rotation, panel = true, panelOffset = [0, 0, 0], panelRotation = [0, 0, 0], frame = true, glass = true, modern}) => {
  const glassM = useMemo(() => new THREE.MeshPhysicalMaterial({color: '#dfeef0', roughness: 0.05, metalness: 0, transmission: 0, transparent: true, opacity: 0.12, depthWrite: false}), []);
  return (
    <group position={position} rotation={rotation}>
      {panel && <MonaPanel position={[panelOffset[0], panelOffset[1], 0.02 + panelOffset[2]]} rotation={panelRotation} />}
      {frame && <GiltFrame w={MONA_W} h={MONA_H} bar={0.1} position={[0, 0, 0.0]} />}
      {frame && glass && !modern && (
        <group>
          {/* glazed shadow box (vitrine) of 1911 */}
          <Box s={[MONA_W + 0.32, MONA_H + 0.32, 0.03]} position={[0, 0, -0.04]} m={mat('#3a2a1a', 0.7)} />
          <mesh position={[0, 0, 0.14]} material={glassM}>
            <boxGeometry args={[MONA_W + 0.3, MONA_H + 0.3, 0.006]} />
          </mesh>
        </group>
      )}
      {modern && (
        <group>
          <mesh position={[0, 0, 0.35]} material={glassM}>
            <boxGeometry args={[1.5, 1.5, 0.02]} />
          </mesh>
          <Box s={[1.6, 0.06, 0.5]} position={[0, -0.78, 0.15]} m={mat('#2a2a2a', 0.5, 0.4)} />
          <Box s={[1.6, 0.06, 0.5]} position={[0, 0.78, 0.15]} m={mat('#2a2a2a', 0.5, 0.4)} />
        </group>
      )}
    </group>
  );
};

/** Any framed painting on a wall: a public/ image, or a procedural dark "old master" when no image is given. */
export const FramedPainting: React.FC<{img?: string; w: number; h: number; position?: V3; rotation?: V3; seed?: number; frameColor?: string}> = ({img, w, h, position, rotation, seed = 0, frameColor}) => {
  const tex = useTex(img ?? 'stories/mona-lisa-theft/historical-photos/mona-lisa.jpg');
  const proc = useCanvasTex('oldmaster' + seed, 256, 256, (g, W, H) => {
    let s = seed * 9301 + 49297;
    const r = () => ((s = (s * 9301 + 49297) % 233280), s / 233280);
    const base = ['#3a2a1a', '#2a2a22', '#3a3020', '#22261e', '#2e2218'][seed % 5];
    g.fillStyle = base;
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 14; i++) {
      const gr = g.createRadialGradient(r() * W, r() * H, 0, r() * W, r() * H, 40 + r() * 120);
      const c = ['rgba(200,160,110,', 'rgba(120,70,40,', 'rgba(90,110,80,', 'rgba(220,190,150,', 'rgba(60,70,90,'][Math.floor(r() * 5)];
      gr.addColorStop(0, c + (0.25 + r() * 0.35) + ')');
      gr.addColorStop(1, c + '0)');
      g.fillStyle = gr;
      g.fillRect(0, 0, W, H);
    }
    const v = g.createRadialGradient(W / 2, H / 2, W * 0.2, W / 2, H / 2, W * 0.75);
    v.addColorStop(0, 'rgba(0,0,0,0)');
    v.addColorStop(1, 'rgba(0,0,0,0.55)');
    g.fillStyle = v;
    g.fillRect(0, 0, W, H);
  });
  const face = useMemo(() => new THREE.MeshStandardMaterial({map: (img ? tex : proc) ?? undefined, roughness: 0.5}), [img, tex, proc]);
  return (
    <group position={position} rotation={rotation}>
      <mesh material={face} position={[0, 0, 0.012]} receiveShadow>
        <planeGeometry args={[w, h]} />
      </mesh>
      <Box s={[w, h, 0.02]} m={mat('#2a1e12', 0.9)} />
      <GiltFrame w={w} h={h} bar={Math.min(0.16, 0.06 + Math.max(w, h) * 0.05)} color={frameColor} />
    </group>
  );
};
