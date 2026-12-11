/**
 * A third-class railway compartment, December 1913 (reconstruction). Facing wooden benches along x
 * (left bench at x = -0.8 faces +x, right bench at x = +0.8 faces -x), the window in the back wall (z = -1.1)
 * shows a scrolling winter landscape (canvas texture offset by frame `t`), plus a luggage rack above.
 */
import React from 'react';
import {Box, Cyl, KeyLight, mat, rng, useCanvasTex, type V3} from '../core';
import {useWood} from '../textures';
import {useTexMat} from './Louvre';

const useLandscape = () =>
  useCanvasTex(
    'train-landscape',
    2048,
    512,
    (g, w, h) => {
      const r = rng('train-land');
      const sky = g.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#9fb0c0');
      sky.addColorStop(0.55, '#e4ddd0');
      sky.addColorStop(1, '#c8bca4');
      g.fillStyle = sky;
      g.fillRect(0, 0, w, h);
      // far hills (wrap-safe: sum of sines with integer periods)
      const ridge = (base: number, amp: number, col: string, k: number) => {
        g.fillStyle = col;
        g.beginPath();
        g.moveTo(0, h);
        for (let x = 0; x <= w; x += 8) {
          const u = (x / w) * Math.PI * 2;
          const y = base + amp * (Math.sin(u * 3 + k) * 0.5 + Math.sin(u * 7 + k * 2) * 0.3 + Math.sin(u * 13 + k * 3) * 0.2);
          g.lineTo(x, y);
        }
        g.lineTo(w, h);
        g.fill();
      };
      ridge(260, 50, '#8a92a0', 0.3);
      ridge(320, 40, '#6e7a6a', 1.7);
      ridge(390, 22, '#5a6248', 2.9);
      // cypresses and poplars
      for (let i = 0; i < 70; i++) {
        const x = r() * w;
        const y = 360 + r() * 70;
        const s = 0.6 + r() * 0.8;
        g.fillStyle = i % 3 ? '#2e3a26' : '#3a4630';
        g.beginPath();
        g.ellipse(x, y - 40 * s, 7 * s, 42 * s, 0, 0, Math.PI * 2);
        g.fill();
      }
      // farmhouses
      for (let i = 0; i < 9; i++) {
        const x = r() * (w - 80);
        const y = 380 + r() * 40;
        g.fillStyle = '#d8c8a8';
        g.fillRect(x, y - 26, 44, 26);
        g.fillStyle = '#9a5a3a';
        g.beginPath();
        g.moveTo(x - 4, y - 26);
        g.lineTo(x + 22, y - 40);
        g.lineTo(x + 48, y - 26);
        g.fill();
      }
      // embankment
      g.fillStyle = '#4a4434';
      g.fillRect(0, 450, w, h - 450);
    },
    {repeat: [1, 1]},
  );

/** `t` = shot-local frame (drives the landscape and a gentle sway); `speed` = texture widths per frame. */
export const TrainCompartment: React.FC<{t: number; speed?: number; dusk?: boolean}> = ({t, speed = 0.0016, dusk}) => {
  const land = useLandscape();
  if (land) {
    land.repeat.set(0.45, 1);
    land.offset.x = (t * speed) % 1;
  }
  const wood = useWood('#5a3a22', [2, 2], 'trainwood');
  const woodM = useTexMat(wood, '#ffffff', 0.7);
  const dark = mat('#2a1c12', 0.6);
  const brass = mat('#b08a40', 0.3, 0.9);
  const sway = Math.sin(t * 0.21) * 0.004 + Math.sin(t * 0.53) * 0.002;
  return (
    <group rotation={[0, 0, sway]}>
      <hemisphereLight args={[dusk ? '#e8c8a8' : '#e6e8ec', '#3a2a1c', 1.0]} />
      <KeyLight pos={[0.2, 1.8, -4]} target={[0, 0.8, 0.6]} color={dusk ? '#ffc898' : '#eef0f4'} intensity={1.8} size={3} />
      <pointLight position={[0, 2.1, 0]} intensity={0.8} distance={4} color="#ffe0b0" />
      {/* floor, ceiling, side walls */}
      <Box s={[2.4, 0.06, 2.6]} position={[0, -0.03, 0]} m={dark} />
      <Box s={[2.4, 0.06, 2.6]} position={[0, 2.35, 0]} m={mat('#d8ccb0', 0.9)} />
      <Box s={[0.08, 2.4, 2.6]} position={[-1.2, 1.17, 0]} m={woodM} />
      <Box s={[0.08, 2.4, 2.6]} position={[1.2, 1.17, 0]} m={woodM} />
      {/* back wall with the window */}
      <Box s={[2.4, 0.85, 0.08]} position={[0, 0.425, -1.1]} m={woodM} />
      <Box s={[2.4, 0.55, 0.08]} position={[0, 2.1, -1.1]} m={woodM} />
      <Box s={[0.5, 1.0, 0.08]} position={[-0.95, 1.35, -1.1]} m={woodM} />
      <Box s={[0.5, 1.0, 0.08]} position={[0.95, 1.35, -1.1]} m={woodM} />
      <mesh position={[0, 1.35, -1.16]}>
        <planeGeometry args={[1.4, 1.0]} />
        <meshBasicMaterial key={land ? 'land' : 'none'} map={land ?? undefined} color={dusk ? '#ffd8b0' : '#ffffff'} toneMapped={false} />
      </mesh>
      <Box s={[1.44, 0.05, 0.12]} position={[0, 0.85, -1.06]} m={brass} />
      <Box s={[0.04, 1.0, 0.04]} position={[0, 1.35, -1.08]} m={dark} />
      {/* benches */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.82, 0, 0]}>
          <Box s={[0.5, 0.08, 2.0]} position={[0, 0.45, 0]} m={woodM} />
          <Box s={[0.46, 0.42, 1.9]} position={[0, 0.21, 0]} m={dark} />
          <Box s={[0.07, 0.7, 2.0]} position={[s * 0.25, 0.85, 0]} rotation={[0, 0, -s * 0.08]} m={woodM} />
          {/* luggage rack */}
          <Box s={[0.4, 0.02, 2.0]} position={[s * 0.1, 1.95, 0]} m={brass} />
          {[-0.8, 0, 0.8].map((z) => (
            <Cyl key={z} r={0.01} h={0.3} position={[s * 0.28, 1.95, z]} rotation={[0, 0, Math.PI / 2]} m={brass} />
          ))}
        </group>
      ))}
    </group>
  );
};

export const TRAIN_SEAT_L: V3 = [-0.72, 0, 0.1];
