/**
 * Scene 2 — BEFORE THE WORLD KNEW HER (1:03–2:01).
 * Today's crush of phones in front of the bullet-proof case, then 1911: a calm Salon Carré where she is one
 * masterpiece among many. Every cut is a phrase start (phraseIn) from the voiceover.
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {Box, Stage3D, camAt, handheld, lerp, mat, prog, rng, smooth, type V3} from '../../../src/library/three/core';
import {CAST3D, EXAMINE, PEER, PHONE_UP, Person3D, SIT, idle, mixPose, overPose, visitor1911, visitorModern, walk, walkAlong, type Pose} from '../../../src/library/three/Person3D';
import {FramedPainting, MonaLisa} from '../../../src/library/three/Painting3D';
import {GrandeGalerie, MONA_SPOT, SalonCarre} from '../../../src/library/three/env/Louvre';
import {MODERN_MONA, ModernGallery} from '../../../src/library/three/env/Interiors';
import {Chair} from '../../../src/library/three/props';
import {DateCard, FlashFrame, Grade, LowerThird, Provenance, Slam} from '../art/look';
import {phraseIn} from '../art/sync';

/** A phone in the hand with a glowing screen. */
const Phone: React.FC = () => (
  <group position={[0, -0.08, 0.04]} rotation={[0.3, 0, 0]}>
    <Box s={[0.075, 0.15, 0.01]} m={mat('#111', 0.3, 0.6)} cast={false} />
    <Box s={[0.065, 0.135, 0.002]} position={[0, 0, -0.006]} m={mat('#9cc8ff', 0.2, 0, '#b8dcff', 1.6)} cast={false} />
  </group>
);

type Spot = {pos: V3; rotY: number; seed: number; phone: boolean};
/** The modern crowd: rows facing the case, seeded so it is the same crowd in every shot. */
const CROWD: Spot[] = (() => {
  const r = rng('modern-crowd');
  const out: Spot[] = [];
  for (let row = 0; row < 7; row++)
    for (let i = 0; i < 9; i++) {
      const x = -4.4 + i * 1.1 + (r() - 0.5) * 0.5 + (row % 2) * 0.4;
      const z = -3.5 + row * 0.85 + (r() - 0.5) * 0.3;
      if (Math.abs(x) > 3.2 + row * 0.45) continue;
      out.push({pos: [x, 0, z], rotY: Math.PI + Math.atan2(x, -6.9 - z) * -0.9, seed: row * 20 + i, phone: r() < 0.62});
    }
  return out;
})();

const Crowd: React.FC<{t: number; jostle?: number; phones?: number; lo?: boolean}> = ({t, jostle = 0, phones = 1, lo = true}) => (
  <>
    {CROWD.map((c, i) => {
      const base = idle(t, c.seed);
      const up = c.phone ? phones * smooth(prog(t, (c.seed % 7) * 3, (c.seed % 7) * 3 + 18)) : 0;
      const pose: Pose = mixPose(base, overPose(base, PHONE_UP), up);
      const sway = jostle * Math.sin(t * 0.18 + c.seed) * 0.08;
      return (
        <Person3D
          key={i}
          look={visitorModern(c.seed)}
          pose={pose}
          position={[c.pos[0] + sway, 0, c.pos[2] + jostle * Math.cos(t * 0.13 + c.seed) * 0.05]}
          rotY={c.rotY}
          lo={lo}
          attach={c.phone && up > 0.5 ? {rHand: <Phone />} : undefined}
        />
      );
    })}
  </>
);

/** Queue along the rope line (modern), walking slowly forward. */
const Queue: React.FC<{t: number}> = ({t}) => (
  <>
    {Array.from({length: 12}, (_, i) => {
      const k = (t * 0.006 + i * 0.08) % 1;
      const w = walkAlong([-9 + i * 0.05, 0, 0.2], [-3, 0, -0.4], k, i);
      const stop = Math.sin(t * 0.05 + i) > 0.2;
      return <Person3D key={i} look={visitorModern(200 + i)} pose={stop ? idle(t, i) : walk(w.ph, 0.6)} position={[-9 + i * 0.62 + (stop ? 0 : 0.2), 0, -0.1 + (i % 2) * 0.35]} rotY={Math.PI / 2 - 0.1} lo />;
    })}
  </>
);

/** 1911 visitors placed around the Salon Carré (calm). */
const SALON_1911: {pos: V3; rotY: number; seed: number; walkTo?: V3}[] = [
  {pos: [-4.8, 0, -4.2], rotY: Math.PI + 0.4, seed: 31},
  {pos: [-4.2, 0, -4.6], rotY: Math.PI + 0.3, seed: 32},
  {pos: [4.6, 0, -4.5], rotY: Math.PI - 0.5, seed: 33},
  {pos: [5.6, 0, 1.2], rotY: -Math.PI / 2, seed: 34},
  {pos: [-5.8, 0, 2.6], rotY: Math.PI / 2, seed: 35},
  {pos: [1.2, 0, 4.6], rotY: 0.2, seed: 36},
];

export const S02Before: React.FC = () => {
  const at = (i: number) => phraseIn('before', i);
  const A = {
    today: at(0),
    queues: at(1),
    phones: at(2),
    photo: at(3),
    squeeze: at(4),
    glimpse: at(5),
    y1911: at(6),
    master: at(7),
    leonardo: at(8),
    admired: at(9),
    studied: at(10),
    superstar: at(11),
    shared: at(12),
    travel: at(13),
    distinction: at(14),
    worker: at(15),
    end: phraseIn('before', 16, 'end') + 30,
  };

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. Today: a crane over the crowd toward the case */}
      <Shot from={0} to={A.queues - 2} fadeIn={0} fadeOut={6}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.5, 5.2, 7.5], look: [0, 1.4, -6.9], fov: 40}, {t: d, pos: [0.2, 3.4, 3.6], look: [0, 1.6, -6.9], fov: 36}])} bg="#d8d2c6">
              <ModernGallery />
              <MonaLisa position={MODERN_MONA} modern frame glass={false} />
              <Crowd t={t + 40} />
            </Stage3D>
            <Provenance text="ILLUSTRATION · THE LOUVRE TODAY" />
          </Grade>
        )}
      </Shot>
      <DateCard date="TODAY" place="THE LOUVRE · PARIS" from={10} to={A.queues - 6} y={120} />

      {/* B. Long queues along the rope line */}
      <Shot from={A.queues - 2} to={A.phones - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-1.5, 1.2, 2.6], look: [-7, 1.3, -0.2], fov: 34}, {t: d, pos: [-2.0, 1.15, 2.4], look: [-7.5, 1.3, -0.2], fov: 32}])} bg="#d8d2c6">
              <ModernGallery />
              <Queue t={t + 300} />
              <Crowd t={t + 80} />
            </Stage3D>
          </Grade>
        )}
      </Shot>

      {/* C. They raise their phones */}
      <Shot from={A.phones - 2} to={A.photo - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.6, 1.4, 3.2], look: [0, 1.8, -2], fov: 36}, {t: d, pos: [0.5, 1.55, 2.6], look: [0, 1.85, -2], fov: 34}])} bg="#d8d2c6">
              <ModernGallery />
              <MonaLisa position={MODERN_MONA} modern frame glass={false} />
              <Crowd t={t * 1.4} lo={false} />
            </Stage3D>
          </Grade>
        )}
      </Shot>

      {/* D. They fight for a clear photograph: over the shoulders, the crowd jostles */}
      <Shot from={A.photo - 2} to={A.squeeze - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [0.2, 1.82, -0.6], look: [0, 1.62, -6.9], fov: 30}, {t: d, pos: [-0.1, 1.86, -1.0], look: [0, 1.62, -6.9], fov: 28}]), t, 0.03, 4)} bg="#d8d2c6">
              <ModernGallery />
              <MonaLisa position={MODERN_MONA} modern frame glass={false} />
              <Crowd t={t + 120} jostle={1} lo={false} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      {[6, 19, 27, 41, 52].map((k) => (
        <FlashFrame key={k} at={A.photo + k} dur={5} peak={0.4} />
      ))}

      {/* E. …and squeeze through crowds: pushing forward between shoulders */}
      <Shot from={A.squeeze - 2} to={A.glimpse - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [0.9, 1.55, 3.0], look: [0.2, 1.5, -6.9], fov: 34}, {t: d, pos: [0.3, 1.6, -1.6], look: [0, 1.6, -6.9], fov: 32}]), t, 0.025, 7)} bg="#d8d2c6">
              <ModernGallery />
              <MonaLisa position={MODERN_MONA} modern frame glass={false} />
              <Crowd t={t + 200} jostle={0.8} lo={false} />
            </Stage3D>
          </Grade>
        )}
      </Shot>

      {/* F. …just to catch a glimpse of a painting behind protective glass */}
      <Shot from={A.glimpse - 2} to={A.y1911} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.55, 1.75, -3.4], look: [0, 1.62, -6.9], fov: 26}, {t: d, pos: [0.15, 1.66, -4.6], look: [0, 1.62, -6.9], fov: 20}])} bg="#d8d2c6">
              <ModernGallery />
              <MonaLisa position={MODERN_MONA} modern frame glass={false} />
              {/* a raised phone in the foreground frames her on its screen */}
              <group position={[0.42, 1.55, -3.9]} rotation={[0, 0.1, 0]}>
                <Box s={[0.08, 0.16, 0.01]} m={mat('#111', 0.3, 0.6)} />
                <Box s={[0.07, 0.145, 0.002]} position={[0, 0, 0.006]} m={mat('#8ab0d8', 0.2, 0, '#9cc0e8', 0.9)} cast={false} />
              </group>
            </Stage3D>
            <Slam text="BEHIND GLASS" sub="TODAY: BULLET-PROOF, CLIMATE-CONTROLLED" at={A.glimpse + 30} to={A.y1911 - 4} y={120} size={100} />
          </Grade>
        )}
      </Shot>

      {/* G. "But in 1911, things were very different." — the calm Salon Carré */}
      <Shot from={A.y1911} to={A.master - 2} fadeIn={0} fadeOut={6} blur={false}>
        {(t, d) => (
          <Grade era="sepia">
            <Stage3D cam={camAt(t, [{t: 0, pos: [5.6, 3.2, 6.4], look: [-0.5, 1.4, -5], fov: 44}, {t: d, pos: [4.2, 2.6, 5.4], look: [-0.5, 1.5, -6], fov: 40}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={MONA_SPOT} />
              {SALON_1911.map((v, i) => (
                <Person3D key={i} look={visitor1911(v.seed)} pose={idle(t, i)} position={v.pos} rotY={v.rotY} lo />
              ))}
              <Person3D look={CAST3D.guard} pose={idle(t, 9)} position={[6.4, 0, -1.6]} rotY={-Math.PI / 2 - 0.3} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <FlashFrame at={A.y1911} dur={14} peak={0.85} color="#fff4de" />
      <DateCard date="1911" place="THE SALON CARRÉ · LOUVRE" from={A.y1911 + 4} to={A.master - 4} y={120} size={96} />

      {/* H. "…already an important Renaissance masterpiece." */}
      <Shot from={A.master - 2} to={A.leonardo - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-1.8, 1.7, -4.4], look: [0, 1.62, -7.44], fov: 30}, {t: d, pos: [-1.0, 1.66, -4.9], look: [0, 1.62, -7.44], fov: 28}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={MONA_SPOT} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="A RENAISSANCE MASTERPIECE" sub="PAINTED c. 1503 – 1519" at={A.master + 26} to={A.leonardo - 4} y={130} size={96} />

      {/* I. "It was painted by Leonardo da Vinci…" — slow move across the panel */}
      <Shot from={A.leonardo - 2} to={A.admired - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.1, 1.4, -6.6], look: [0.02, 1.4, -7.44], fov: 30}, {t: d, pos: [-0.05, 1.86, -6.75], look: [0.0, 1.86, -7.44], fov: 26}])} bg="#0c0a09">
              <SalonCarre mode="day" rails={false} />
              <MonaLisa position={MONA_SPOT} glass={false} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <LowerThird name="LEONARDO DA VINCI" sub="1452 – 1519 · PAINTER, ENGINEER, INVENTOR" from={A.leonardo + 30} to={A.admired - 4} y={640} />

      {/* J. "Art enthusiasts admired it. Historians studied it." — a copyist at her easel, a scholar peering */}
      <Shot from={A.admired - 2} to={A.superstar - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => {
          const studied = t > A.studied - A.admired;
          return (
            <Grade era="film">
              <Stage3D
                cam={studied ? camAt(t - (A.studied - A.admired), [{t: 0, pos: [1.6, 1.7, -5.2], look: [0.2, 1.6, -7.2], fov: 30}, {t: d, pos: [1.3, 1.68, -5.6], look: [0.2, 1.6, -7.2], fov: 28}]) : camAt(t, [{t: 0, pos: [-2.6, 1.5, -3.6], look: [-0.6, 1.3, -6.4], fov: 32}, {t: d, pos: [-2.2, 1.45, -3.9], look: [-0.6, 1.3, -6.4], fov: 30}])}
                bg="#0c0a09"
              >
                <SalonCarre mode="day" />
                <MonaLisa position={MONA_SPOT} />
                {/* copyist on a stool with an easel and a small copy */}
                <Chair position={[-0.9, 0, -5.4]} rotY={Math.PI + 0.3} />
                <Person3D look={visitor1911(41)} pose={overPose(SIT, {rSh: [-1.1 + 0.08 * Math.sin(t * 0.3), -0.2, -0.1], rEl: [-0.7, 0, 0], head: [-0.1, -0.2 + 0.25 * Math.sin(t * 0.04), 0]})} position={[-0.9, 0, -5.45]} rotY={Math.PI + 0.3} />
                <group position={[-0.35, 0, -5.95]} rotation={[0, Math.PI + 0.3, 0]}>
                  <Box s={[0.04, 1.7, 0.04]} position={[-0.3, 0.85, 0]} rotation={[0, 0, 0.12]} m={mat('#5a3a20', 0.7)} />
                  <Box s={[0.04, 1.7, 0.04]} position={[0.3, 0.85, 0]} rotation={[0, 0, -0.12]} m={mat('#5a3a20', 0.7)} />
                  <Box s={[0.04, 1.6, 0.04]} position={[0, 0.8, 0.25]} rotation={[0.25, 0, 0]} m={mat('#5a3a20', 0.7)} />
                  <FramedPainting img="stories/mona-lisa-theft/historical-photos/mona-lisa.jpg" w={0.36} h={0.52} position={[0, 1.25, -0.04]} rotation={[0.08, Math.PI, 0]} />
                </group>
                {/* historian with spectacles, peering closely */}
                <Person3D look={{...CAST3D.poggi, id: 'historian', hat: undefined, glasses: true}} pose={overPose(idle(t, 3), studied ? EXAMINE : PEER)} position={[0.7, 0, -6.3]} rotY={Math.PI - 0.35} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* K. "But it wasn't yet the global superstar…" — visitors stroll past without stopping */}
      <Shot from={A.superstar - 2} to={A.shared - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.5, -2.6], look: [0, 1.5, -7.4], fov: 38}, {t: d, pos: [0, 1.52, -3.2], look: [0, 1.55, -7.4], fov: 36}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={MONA_SPOT} />
              {[0, 1, 2, 3].map((i) => {
                const w = walkAlong([-5.5 - i * 1.1, 0, -5.2 + (i % 2) * 0.6], [5.5 - i * 1.1, 0, -5.4 + (i % 2) * 0.6], (t + i * 20) / 300, i);
                return <Person3D key={i} look={visitor1911(50 + i)} pose={walk(w.ph, 0.8)} position={w.pos} rotY={w.rotY} />;
              })}
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="NOT YET A SUPERSTAR" at={A.superstar + 20} to={A.shared - 4} y={120} size={100} />

      {/* L. "It shared the Louvre with thousands of other remarkable artworks." — pull back down the Grande Galerie */}
      <Shot from={A.shared - 2} to={A.travel - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [3.5, 2.0, -12], look: [6.4, 2.3, -14], fov: 34}, {t: d, pos: [0, 6.2, -2.5], look: [0, 1.6, -40], fov: 46}])} bg="#0c0a09" fog={['#1a140e', 20, 64]}>
              <GrandeGalerie mode="day" />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Person3D key={i} look={visitor1911(60 + i)} pose={idle(t, i)} position={[(i % 2 ? 4.6 : -4.6) + (i % 3) * 0.3, 0, -10 - i * 5]} rotY={(i % 2 ? -1 : 1) * (Math.PI / 2)} lo />
              ))}
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="ONE MASTERPIECE AMONG THOUSANDS" at={A.shared + 40} to={A.travel - 4} y={120} size={86} />

      {/* M. "Most visitors weren't traveling across the world just to see her…" — the room's attention is elsewhere */}
      <Shot from={A.travel - 2} to={A.distinction - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-6.0, 2.2, 5.8], look: [1, 1.5, -3], fov: 42}, {t: d, pos: [-5.0, 2.0, 5.2], look: [0, 1.5, -4], fov: 40}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={MONA_SPOT} />
              {/* a crowd around the big pictures on the side wall, nobody at hers */}
              {[0, 1, 2, 3, 4].map((i) => (
                <Person3D key={i} look={visitor1911(70 + i)} pose={overPose(idle(t, i), {head: [-0.2, 0, 0]})} position={[5.8 - (i % 2) * 0.5, 0, -3 + i * 0.9]} rotY={Math.PI / 2 + 0.1} lo />
              ))}
              <Person3D look={CAST3D.guard} pose={overPose(idle(t, 5), {head: [0.15, 0, 0]})} position={[-1.8, 0, -6.0]} rotY={0.2} />
            </Stage3D>
          </Grade>
        )}
      </Shot>

      {/* N. "And that distinction would soon disappear." — push toward her smile, the light cools */}
      <Shot from={A.distinction - 2} to={A.worker - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.75, -6.2], look: [0, 1.78, -7.44], fov: 26}, {t: d, pos: [0, 1.82, -6.75], look: [0, 1.82, -7.44], fov: 20}])} bg="#0c0a09" exposure={lerp(1.25, 0.9, smooth(t / d))}>
              <SalonCarre mode={t / d > 0.6 ? 'dusk' : 'day'} />
              <MonaLisa position={MONA_SPOT} glass={false} />
            </Stage3D>
          </Grade>
        )}
      </Shot>

      {/* O. "Because one ordinary museum worker…" — a man in a white smock in the doorway */}
      <Shot from={A.worker - 2} to={A.end} fadeIn={8} fadeOut={20}>
        {(t, d) => {
          const w = walkAlong([7.6, 0, 0.4], [6.2, 0, 0.2], prog(t, 30, 110));
          return (
            <Grade era="night">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-3.5, 1.5, 3.5], look: [7.4, 1.6, 0], fov: 32}, {t: d, pos: [-2.4, 1.5, 2.6], look: [7.4, 1.6, 0.2], fov: 28}])} bg="#03050a">
                <SalonCarre mode="dusk" />
                <MonaLisa position={MONA_SPOT} />
                <Person3D look={CAST3D.peruggia} pose={prog(t, 30, 110) < 1 && t > 30 ? walk(w.ph, 0.8) : overPose(idle(t, 2), {head: [0, 0.5 * smooth(prog(t, 120, 150)), 0]})} position={w.pos} rotY={-Math.PI / 2} expr={{brow: -0.4}} />
                <pointLight position={[8.5, 2, 0.3]} intensity={3} distance={6} color="#ffd0a0" />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
    </AbsoluteFill>
  );
};
