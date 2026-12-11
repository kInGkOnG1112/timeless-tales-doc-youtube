/**
 * Sûreté detectives' office, Paris 1911 (reconstruction): plaster walls over a wooden dado, plank floor,
 * a desk with a typewriter and green-shaded lamp, a filing cabinet, a window, and a cork evidence board.
 * The board sits on the back wall (z = -2.9) centred at x=0, y=1.75. Cards are placed in board coordinates
 * (metres from the board centre) and animate in by frame: pins drop in, strings draw, stamps slam.
 */
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {Box, Cyl, KeyLight, LightShaft, mat, Plane, prog, smooth, useCanvasTex, useTex, type V3} from '../core';
import {usePlaster, useWood} from '../textures';
import {Table, Chair} from '../props';
import {useTexMat, Dado} from './Louvre';

export const BOARD: {pos: V3; w: number; h: number} = {pos: [0, 1.75, -2.88], w: 2.6, h: 1.6};

/** Card content: a public-domain photo, or a drawn note (title + lines). */
export type BoardCard = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  rot?: number;
  photo?: string;
  title?: string;
  lines?: string[];
  tone?: string;
  /** frame (shot-local t) when it is pinned */
  at: number;
  /** frame when CLEARED is stamped across it */
  stampAt?: number;
  stampText?: string;
};

const NoteFace: React.FC<{card: BoardCard}> = ({card}) => {
  const key = 'note' + card.id + (card.title ?? '') + (card.lines ?? []).join('|');
  const tex = useCanvasTex(key, 384, Math.round((384 * card.h) / card.w), (g, w, h) => {
    g.fillStyle = card.tone ?? '#ece2c8';
    g.fillRect(0, 0, w, h);
    g.strokeStyle = 'rgba(60,40,20,0.35)';
    g.lineWidth = 6;
    g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#1a140e';
    g.textAlign = 'center';
    g.font = `700 ${Math.round(w * 0.11)}px "Cormorant Garamond", serif`;
    g.fillText(card.title ?? '', w / 2, h * 0.26);
    g.font = `600 ${Math.round(w * 0.075)}px "Cormorant Garamond", serif`;
    (card.lines ?? []).forEach((l, i) => g.fillText(l, w / 2, h * 0.44 + i * w * 0.1));
  });
  const m = useMemo(() => new THREE.MeshStandardMaterial({map: tex ?? undefined, roughness: 0.9}), [tex]);
  return (
    <mesh material={m} receiveShadow>
      <planeGeometry args={[card.w, card.h]} />
    </mesh>
  );
};

const PhotoFace: React.FC<{card: BoardCard}> = ({card}) => {
  const tex = useTex(card.photo!);
  const m = useMemo(() => new THREE.MeshStandardMaterial({map: tex ?? undefined, roughness: 0.6}), [tex]);
  return (
    <group>
      <Plane w={card.w} h={card.h} m={mat('#efe6d2', 0.9)} />
      <mesh material={m} position={[0, card.h * 0.06, 0.002]}>
        <planeGeometry args={[card.w * 0.86, card.h * 0.74]} />
      </mesh>
      {card.title && <CaptionStrip text={card.title} w={card.w * 0.86} y={-card.h * 0.39} />}
    </group>
  );
};

const CaptionStrip: React.FC<{text: string; w: number; y: number}> = ({text, w, y}) => {
  const tex = useCanvasTex('cap' + text, 512, 64, (g, W, H) => {
    g.fillStyle = '#efe6d2';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#1a140e';
    g.textAlign = 'center';
    g.font = `700 40px "Cormorant Garamond", serif`;
    g.fillText(text, W / 2, 44);
  });
  const m = useMemo(() => new THREE.MeshBasicMaterial({map: tex ?? undefined}), [tex]);
  return (
    <mesh material={m} position={[0, y, 0.003]}>
      <planeGeometry args={[w, w / 8]} />
    </mesh>
  );
};

const Stamp: React.FC<{text: string; k: number; w: number}> = ({text, k, w}) => {
  const tex = useCanvasTex('stamp' + text, 512, 160, (g, W, H) => {
    g.clearRect(0, 0, W, H);
    g.strokeStyle = '#b3201a';
    g.lineWidth = 12;
    g.strokeRect(12, 12, W - 24, H - 24);
    g.fillStyle = '#b3201a';
    g.textAlign = 'center';
    g.font = `700 96px Oswald, sans-serif`;
    g.fillText(text, W / 2, 116);
  });
  const m = useMemo(() => new THREE.MeshBasicMaterial({map: tex ?? undefined, transparent: true, opacity: 0.92, depthWrite: false}), [tex]);
  if (k <= 0) return null;
  const s = 1 + (1 - k) * 1.6;
  m.opacity = 0.92 * Math.min(1, k * 1.5);
  return (
    <mesh material={m} position={[0, 0, 0.02]} rotation={[0, 0, -0.18]} scale={[s, s, 1]}>
      <planeGeometry args={[w * 1.15, (w * 1.15 * 160) / 512]} />
    </mesh>
  );
};

/** Cork board with animated cards, pins and red string. `t` is shot-local. */
export const EvidenceBoard: React.FC<{t: number; cards: BoardCard[]; strings?: {a: string; b: string; at: number}[]; position?: V3}> = ({t, cards, strings = [], position = BOARD.pos}) => {
  const cork = useCanvasTex('cork', 256, 256, (g, w, h) => {
    g.fillStyle = '#8a6440';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const x = (i * 97) % w;
      const y = (i * 61 + Math.floor(i / 7) * 13) % h;
      g.fillStyle = i % 3 ? 'rgba(60,36,16,0.35)' : 'rgba(200,160,110,0.3)';
      g.fillRect(x, y, 2, 2);
    }
  }, {repeat: [3, 2]});
  const corkM = useTexMat(cork, '#ffffff', 0.95);
  const frameM = mat('#3a2414', 0.6);
  const red = mat('#b3201a', 0.5);
  const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
  return (
    <group position={position}>
      <Box s={[BOARD.w + 0.12, BOARD.h + 0.12, 0.05]} position={[0, 0, -0.03]} m={frameM} />
      <Box s={[BOARD.w, BOARD.h, 0.03]} m={corkM} />
      {cards.map((c) => {
        const k = smooth(prog(t, c.at, c.at + 10));
        if (k <= 0) return null;
        const st = c.stampAt !== undefined ? smooth(prog(t, c.stampAt, c.stampAt + 6)) : 0;
        return (
          <group key={c.id} position={[c.x, c.y + (1 - k) * 0.25, 0.025 + (1 - k) * 0.4]} rotation={[0, 0, c.rot ?? 0]}>
            {c.photo ? <PhotoFace card={c} /> : <NoteFace card={c} />}
            {/* pin */}
            <Cyl r={0.018} h={0.03} m={red} rotation={[Math.PI / 2, 0, 0]} position={[0, c.h / 2 - 0.05, 0.02]} />
            <Stamp text={c.stampText ?? 'CLEARED'} k={st} w={c.w} />
          </group>
        );
      })}
      {strings.map((s, i) => {
        const a = byId[s.a];
        const b = byId[s.b];
        if (!a || !b) return null;
        const k = smooth(prog(t, s.at, s.at + 14));
        if (k <= 0) return null;
        const ax = a.x;
        const ay = a.y + a.h / 2 - 0.05;
        const bx = ax + (b.x - ax) * k;
        const by = ay + (b.y + b.h / 2 - 0.05 - ay) * k;
        const len = Math.hypot(bx - ax, by - ay);
        return (
          <mesh key={i} position={[(ax + bx) / 2, (ay + by) / 2, 0.045]} rotation={[0, 0, Math.atan2(by - ay, bx - ax)]} material={red}>
            <boxGeometry args={[len, 0.008, 0.004]} />
          </mesh>
        );
      })}
    </group>
  );
};

/** Desk typewriter; `keys` 0..1 bobs the typebars. */
export const Typewriter: React.FC<{position?: V3; rotY?: number; t?: number; typing?: boolean}> = ({position, rotY = 0, t = 0, typing}) => {
  const black = mat('#141414', 0.35, 0.5);
  const chrome = mat('#b8b8b8', 0.25, 0.9);
  const carriage = typing ? ((t * 0.006) % 0.25) - 0.12 : 0;
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <Box s={[0.42, 0.12, 0.34]} position={[0, 0.06, 0]} m={black} />
      <Box s={[0.4, 0.08, 0.16]} position={[0, 0.13, -0.08]} rotation={[0.3, 0, 0]} m={black} />
      {/* keys */}
      {Array.from({length: 3}, (_, r) =>
        Array.from({length: 9}, (_, c) => (
          <Cyl key={`${r}-${c}`} r={0.012} h={0.02} m={chrome} position={[-0.16 + c * 0.04, 0.13 + r * 0.02 + (typing && (Math.floor(t / 2) + c * 3 + r) % 7 === 0 ? -0.006 : 0), 0.12 - r * 0.035]} />
        )),
      )}
      {/* carriage + paper */}
      <group position={[carriage, 0.2, -0.13]}>
        <Cyl r={0.03} h={0.5} m={black} rotation={[0, 0, Math.PI / 2]} />
        <Box s={[0.24, 0.26, 0.004]} position={[0, 0.12, -0.02]} rotation={[-0.2, 0, 0]} m={mat('#f2ecdc', 0.9)} />
      </group>
    </group>
  );
};

export const DeskLamp: React.FC<{position?: V3}> = ({position}) => (
  <group position={position}>
    <Cyl r={0.08} h={0.03} m={mat('#a8843e', 0.3, 0.9)} />
    <Cyl r={0.012} h={0.36} m={mat('#a8843e', 0.3, 0.9)} position={[0, 0.18, 0]} />
    <mesh position={[0, 0.38, 0.06]} rotation={[0.5, 0, 0]} material={mat('#1f5a38', 0.35, 0.2)} castShadow>
      <cylinderGeometry args={[0.04, 0.13, 0.1, 20, 1, true]} />
    </mesh>
    <mesh position={[0, 0.35, 0.09]}>
      <sphereGeometry args={[0.03, 10, 8]} />
      <meshBasicMaterial color="#fff0c0" toneMapped={false} />
    </mesh>
    <pointLight position={[0, 0.3, 0.12]} intensity={2.5} distance={4} decay={1.6} color="#ffe0a0" />
  </group>
);

/** The office. Origin at the room centre floor; back wall at z=-3, door wall at x=+3.5. */
export const PoliceOffice: React.FC<{dusk?: boolean; children?: React.ReactNode}> = ({dusk, children}) => {
  const wall = usePlaster('#9a9a84', [4, 2], 'police');
  const floor = useWood('#4a3220', [5, 5], 'policefloor');
  const wallM = useTexMat(wall, '#ffffff', 0.95);
  const floorM = useTexMat(floor, '#ffffff', 0.8);
  const wood = mat('#3a2616', 0.6);
  return (
    <group>
      <hemisphereLight args={[dusk ? '#c8a888' : '#efe6d6', '#2a2018', dusk ? 0.6 : 0.95]} />
      <KeyLight pos={[-6, 5, 2]} target={[0, 1, -1]} color={dusk ? '#ffb880' : '#fff0dc'} intensity={dusk ? 1.6 : 2.4} size={5} />
      <LightShaft from={[-3.3, 2.4, 0.4]} to={[0.5, 0, 0.2]} r0={0.5} r1={1.3} color="#ffe6c0" opacity={0.05} />
      <Plane w={7} h={6} rotation={[-Math.PI / 2, 0, 0]} m={floorM} />
      <Box s={[7, 3.6, 0.2]} position={[0, 1.8, -3.1]} m={wallM} />
      <Box s={[0.2, 3.6, 6]} position={[3.6, 1.8, 0]} m={wallM} />
      {/* window wall (left) with a tall window */}
      <Box s={[0.2, 3.6, 2.2]} position={[-3.6, 1.8, -1.9]} m={wallM} />
      <Box s={[0.2, 3.6, 2.4]} position={[-3.6, 1.8, 1.8]} m={wallM} />
      <Box s={[0.2, 0.9, 1.5]} position={[-3.6, 0.45, 0.25]} m={wallM} />
      <Box s={[0.2, 0.7, 1.5]} position={[-3.6, 3.25, 0.25]} m={wallM} />
      <mesh position={[-3.62, 1.9, 0.25]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.5, 2.0]} />
        <meshBasicMaterial color={dusk ? '#f0b880' : '#e8eef0'} toneMapped={false} />
      </mesh>
      <Box s={[0.08, 2.0, 0.06]} position={[-3.55, 1.9, 0.25]} m={wood} />
      <Box s={[0.08, 0.06, 1.5]} position={[-3.55, 2.2, 0.25]} m={wood} />
      <group position={[0, 0, -3.0]}>
        <Dado len={7} h={0.9} />
      </group>
      {/* door on the right wall */}
      <group position={[3.48, 0, 1.4]}>
        <Box s={[0.08, 2.3, 1.0]} position={[0, 1.15, 0]} m={wood} />
        <Box s={[0.1, 0.1, 1.2]} position={[0, 2.35, 0]} m={wood} />
        <Cyl r={0.03} h={0.06} m={mat('#a8843e', 0.3, 0.9)} rotation={[0, 0, Math.PI / 2]} position={[-0.06, 1.05, -0.38]} />
      </group>
      {/* desk, chairs, typewriter, lamp */}
      <Table position={[0.3, 0, 0.3]} w={1.6} d={0.85} />
      <Typewriter position={[0.1, 0.79, 0.35]} />
      <DeskLamp position={[0.85, 0.79, 0.1]} />
      <Box s={[0.32, 0.04, 0.24]} position={[-0.5, 0.8, 0.2]} rotation={[0, 0.2, 0]} m={mat('#e8dfc8', 0.9)} />
      <Box s={[0.3, 0.06, 0.22]} position={[-0.52, 0.85, 0.22]} rotation={[0, 0.25, 0]} m={mat('#ddd2b8', 0.9)} />
      <Chair position={[0.3, 0, -0.45]} rotY={0} />
      {/* filing cabinet + coat stand */}
      <Box s={[0.8, 1.4, 0.55]} position={[2.6, 0.7, -2.6]} m={wood} />
      {[0, 1, 2].map((i) => (
        <Box key={i} s={[0.7, 0.03, 0.02]} position={[2.6, 0.35 + i * 0.42, -2.31]} m={mat('#a8843e', 0.3, 0.9)} />
      ))}
      <Cyl r={0.025} h={1.8} m={wood} position={[-2.9, 0.9, -2.5]} />
      <mesh position={[-2.9, 1.6, -2.42]} material={mat('#1a1816', 0.8)} castShadow>
        <boxGeometry args={[0.4, 0.7, 0.15]} />
      </mesh>
      <mesh position={[-2.9, 1.86, -2.5]} material={mat('#141312', 0.7)}>
        <sphereGeometry args={[0.12, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
      {children}
    </group>
  );
};
