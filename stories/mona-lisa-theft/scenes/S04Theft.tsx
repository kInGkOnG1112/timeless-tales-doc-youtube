/**
 * Scene 4 — THE THEFT (2:58–4:19). The centerpiece.
 * Sunday closing → a night hidden inside (accounts differ: shown as ONE reconstruction) → Monday dawn → the Salon
 * Carré → off the hooks → frame and shadow box abandoned on the service stair → out the door under a smock → the
 * empty wall with its four hooks. Comic "Nope" beats for the crate and the tunnel myths.
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {Box, Cyl, Stage3D, camAt, handheld, lerp, mat, prog, smooth, type V3} from '../../../src/library/three/core';
import {CAST3D, CARRY_FRONT, CLUTCH, CROUCH, HANDS_BEHIND, LOWER, Person3D, STAND, idle, mixPose, overPose, visitor1911, walk, walkAlong, type Pose} from '../../../src/library/three/Person3D';
import {GiltFrame, MONA_H, MONA_W, MonaLisa, MonaPanel} from '../../../src/library/three/Painting3D';
import {GrandeGalerie, MONA_SPOT, SalonCarre} from '../../../src/library/three/env/Louvre';
import {ExitDoor, ServiceStair, ShadowBox, StoreRoom} from '../../../src/library/three/env/Interiors';
import {Crate, Lantern, SmockBundle} from '../../../src/library/three/props';
import {DateCard, Dip, FlashFrame, Grade, HoursClock, Nope, Provenance, Slam} from '../art/look';
import {phraseIn} from '../art/sync';

const PER = CAST3D.peruggia;
const LIFT: Pose = {lSh: [-1.72, 0.32, 0.18], lEl: [-0.5, 0, 0], rSh: [-1.72, -0.32, -0.18], rEl: [-0.5, 0, 0], head: [-0.12, 0, 0]};
const BUNDLE = <SmockBundle position={[0, 0.12, 0.16]} rotation={[0.08, 0, Math.PI / 2]} />;
/** Stair geometry (ServiceStair): step i top at y=-(i+1)*0.18, z=-0.55-i*0.28. Foot of the stair ≈ step 13. */
const STAIR_TOP: V3 = [0, 0, 0.5];
const STAIR_FOOT: V3 = [0, -2.52, -4.2];
const EXIT_Z = -6.1;

export const S04Theft: React.FC = () => {
  const at = (i: number) => phraseIn('theft', i);
  const A = {
    date: at(0),
    closing: at(1),
    remain: at(2),
    differ: at(3),
    concealed: at(4),
    quiet: at(5),
    gone: at(6),
    staff: at(7),
    waiting: at(8),
    morning: at(9),
    salon: at(10),
    there: at(11),
    mona: at(12),
    removed: at(13),
    think: at(14),
    crate: at(15),
    tunnel: at(16),
    small: at(17),
    exited: at(18),
    just: at(19),
    vanished: at(20),
    alarms: at(21),
    chase: at(22),
    empty: at(23),
    end: phraseIn('theft', 23, 'end') + 5,
  };
  const carryOff = Math.round(A.removed + (A.think - A.removed) * 0.5);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. "On August 20th, 1911…" — Sunday afternoon, the gallery still full */}
      <Shot from={0} to={A.closing - 2} fadeIn={10} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 4.2, -1.5], look: [0, 1.2, -24], fov: 46}, {t: d, pos: [0, 3.6, -3.5], look: [0, 1.2, -24], fov: 44}])} bg="#0c0a09" fog={['#1a140e', 18, 56]}>
              <GrandeGalerie mode="dusk" len={50} />
              {Array.from({length: 10}, (_, i) => {
                const w = walkAlong([(i % 2 ? 2.4 : -2.4) + (i % 3) * 0.4, 0, -30 + i * 2], [(i % 2 ? 2.2 : -2.2), 0, -6 + i], (t + i * 30) / 420, i);
                return <Person3D key={i} look={visitor1911(80 + i)} pose={walk(w.ph, 0.7)} position={w.pos} rotY={w.rotY} lo />;
              })}
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <DateCard date="SUNDAY, 20 AUGUST 1911" place="THE LOUVRE · PARIS" from={A.date + 2} to={A.closing - 6} y={120} size={84} />

      {/* B. "…the Louvre was preparing to close… Monday shutdown." — the guard ushers the last visitors, lights dim */}
      <Shot from={A.closing - 2} to={A.remain - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => {
          const dim = smooth(prog(t, d * 0.45, d * 0.9));
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-4.5, 1.8, 4.5], look: [4, 1.3, -2], fov: 40}, {t: d, pos: [-4.0, 1.9, 4.0], look: [4, 1.3, -2], fov: 38}])} bg="#03050a" exposure={lerp(1.25, 0.75, dim)}>
                <SalonCarre mode={dim > 0.5 ? 'night' : 'dusk'} />
                <MonaLisa position={MONA_SPOT} />
                {[0, 1, 2].map((i) => {
                  const w = walkAlong([1 - i * 0.9, 0, -2 + i * 0.6], [7.8, 0, 0.3 + i * 0.3], (t - i * 10) / (d * 0.8), i);
                  return <Person3D key={i} look={visitor1911(90 + i)} pose={walk(w.ph, 0.7)} position={w.pos} rotY={w.rotY} lo />;
                })}
                <Person3D look={CAST3D.guard} pose={overPose(idle(t, 2), {rSh: [-1.2, -0.4, -0.2], rEl: [-0.2, 0, 0]})} position={[5.6, 0, -1.2]} rotY={-Math.PI / 2 - 0.5} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="MONDAY: CLOSED" sub="THE WEEKLY CLEANING DAY" at={A.closing + 40} to={A.remain - 4} y={120} size={100} />

      {/* C. "Peruggia… remain inside overnight." — a white smock slips through a side door */}
      <Shot from={A.remain - 2} to={A.differ - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => {
          const w = walkAlong([-4.5, 0, -3.5], [-7.2, 0, -1.5], prog(t, 10, d - 15), 0);
          const gone = t > d - 18;
          return (
            <Grade era="night">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.5, 1.7, 3.0], look: [-6.5, 1.3, -2.2], fov: 34}, {t: d, pos: [1.0, 1.6, 2.4], look: [-6.8, 1.3, -1.8], fov: 30}])} bg="#03050a" exposure={1.4}>
                <SalonCarre mode="dusk" />
                <ambientLight intensity={0.6} color="#8a9ac8" />
                {!gone && <Person3D look={PER} pose={walk(w.ph, 0.6, 0.3)} position={w.pos} rotY={w.rotY} expr={{gazeX: -0.6}} />}
                <Person3D look={CAST3D.guard} pose={overPose(idle(t, 5), HANDS_BEHIND)} position={[4.5, 0, 2.5]} rotY={Math.PI / 2 + 0.6} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="HE STAYED INSIDE" sub="OVERNIGHT" at={A.remain + 24} to={A.differ - 4} y={120} size={100} />

      {/* D–E. "Accounts differ… concealed himself inside a storage area." — the storeroom, a reconstruction */}
      <Shot from={A.differ - 2} to={A.quiet - 2} fadeIn={8} fadeOut={8}>
        {(t, d) => {
          const sit = smooth(prog(t, A.concealed - A.differ, A.concealed - A.differ + 50));
          return (
            <Grade era="night">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.5, 1.9, 2.8], look: [-0.6, 0.8, -1], fov: 44}, {t: d, pos: [0.9, 1.3, 1.6], look: [-0.9, 0.7, -0.9], fov: 36}])} bg="#020306" exposure={1.05}>
                <StoreRoom mode="evening" door={lerp(1, 0.35, sit)} />
                <ambientLight intensity={0.9} color="#a89070" />
                <Person3D look={PER} pose={mixPose(idle(t, 3), CROUCH, sit)} position={[lerp(0.6, -0.8, sit), 0, lerp(0.4, -0.7, sit)]} rotY={lerp(-Math.PI / 2, 0.4, sit)} expr={{brow: -0.4, gazeX: 0.5}} />
              </Stage3D>
              <Provenance text="ACCOUNTS DIFFER · ONE RECONSTRUCTION" />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="ACCOUNTS DIFFER" at={A.differ + 6} to={A.concealed - 4} y={120} size={110} color="#f2c86a" />
      <Slam text="A STOREROOM, OVERNIGHT" sub="ONE LIKELY VERSION · DETAILS ARE DISPUTED" at={A.concealed + 40} to={A.quiet - 6} y={120} size={84} />

      {/* F. "As the museum grew quiet… visitors disappeared…" — the gallery empties into night blue */}
      <Shot from={A.quiet - 2} to={A.staff - 2} fadeIn={8} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="night">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 2.2, -2], look: [0, 1.4, -30], fov: 40}, {t: d, pos: [0, 2.0, -4.5], look: [0, 1.4, -30], fov: 38}])} bg="#020306" fog={['#05070d', 14, 50]} exposure={1.5}>
              <GrandeGalerie mode="night" len={50} />
              <ambientLight intensity={0.7} color="#7088c0" />
              {[0, 1].map((i) => {
                const w = walkAlong([i ? 1.8 : -1.6, 0, -12], [i ? 2 : -1.8, 0, -36], prog(t, 0, A.gone - A.quiet + 40) + i * 0.1, i);
                return t < A.gone - A.quiet + 50 ? <Person3D key={i} look={visitor1911(95 + i)} pose={walk(w.ph, 0.7)} position={w.pos} rotY={w.rotY} lo /> : null;
              })}
            </Stage3D>
          </Grade>
        )}
      </Shot>

      {/* G. "…and staff finished their rounds…" — a lantern walks away, a door closes on the light */}
      <Shot from={A.staff - 2} to={A.waiting - 2} fadeIn={0} fadeOut={8} blur={false}>
        {(t, d) => {
          const w = walkAlong([-0.5, 0, -8], [-0.5, 0, -22], t / (d + 30));
          return (
            <Grade era="night">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.8, 1.5, -3.5], look: [0, 1.2, -16], fov: 34}, {t: d, pos: [0.8, 1.5, -4], look: [0, 1.2, -18], fov: 34}])} bg="#020306" fog={['#05070d', 8, 36]} exposure={1.3}>
                <GrandeGalerie mode="night" len={40} />
                <ambientLight intensity={0.35} color="#6078b0" />
                <Person3D look={CAST3D.guard} pose={overPose(walk(w.ph, 0.7), {rSh: [-0.35, -0.1, -0.15], rEl: [-0.6, 0, 0]})} position={w.pos} rotY={w.rotY} attach={{rHand: <Lantern position={[0, -0.12, 0]} on={1} />}} />
                <pointLight position={[w.pos[0] - 0.3, 1.0, w.pos[2]]} intensity={2.5} distance={7} color="#ffb860" />
              </Stage3D>
            </Grade>
          )
        }}
      </Shot>

      {/* H. "…a man was waiting." — eyes open in the dark; the hours tick by */}
      <Shot from={A.waiting - 2} to={A.morning - 2} fadeIn={8} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="night">
            <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [-0.1, 1.05, 0.6], look: [-0.8, 0.95, -0.7], fov: 30}, {t: d, pos: [-0.35, 1.0, 0.15], look: [-0.8, 0.98, -0.7], fov: 24}]), t, 0.003)} bg="#020306" exposure={1.05}>
              <StoreRoom mode="night" door={0.4} />
              <ambientLight intensity={0.8} color="#6a80b8" />
              <pointLight position={[1.6, 1.2, 0.2]} intensity={2.5} distance={4} color="#8aa8e0" />
              <Person3D look={PER} pose={overPose(CROUCH, {head: [0.05, 0.2 * Math.sin(t * 0.02), 0]})} position={[-0.8, 0, -0.7]} rotY={0.4} expr={{brow: -0.3, gazeX: 0.6 * Math.sin(t * 0.02), blink: t % 90 < 5 ? 1 : 0}} />
            </Stage3D>
            <Provenance text="ACCOUNTS DIFFER · ONE RECONSTRUCTION" />
          </Grade>
        )}
      </Shot>
      <HoursClock from={A.waiting + 30} to={A.morning - 6} hours={12} label="HOURS" sub="A NIGHT INSIDE · SUNDAY → MONDAY" x={1600} y={330} />

      {/* I. "The following morning, dressed in a white worker's smock…" — dawn in the storeroom; he stands */}
      <Shot from={A.morning - 2} to={A.salon - 2} fadeIn={12} fadeOut={6}>
        {(t, d) => {
          const up = smooth(prog(t, 10, 50));
          const w = walkAlong([-0.6, 0, -0.5], [1.9, 0, -0.3], prog(t, 55, d), 0);
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.4, 1.4, 2.6], look: [-0.4, 1.0, -0.6], fov: 40}, {t: d, pos: [0.2, 1.55, 2.4], look: [0.8, 1.4, -0.4], fov: 38}])} bg="#020306">
                <StoreRoom mode="dawn" door={lerp(0.6, 1, up)} />
                <ambientLight intensity={0.9} color="#c8a880" />
                <Person3D look={PER} pose={t < 55 ? mixPose(CROUCH, STAND, up) : walk(w.ph, 0.6)} position={t < 55 ? [-0.6, 0, -0.5] : w.pos} rotY={t < 55 ? 0.4 : w.rotY} />
              </Stage3D>
              <Provenance text="ACCOUNTS DIFFER · ONE RECONSTRUCTION" />
            </Grade>
          );
        }}
      </Shot>
      <Dip at={A.morning - 2} len={14} />
      <DateCard date="MONDAY, 21 AUGUST 1911" place="MUSEUM CLOSED TO THE PUBLIC" from={A.morning + 8} to={A.salon - 6} y={120} size={84} />

      {/* J. "…he made his way to the Salon Carré." — an empty gallery at dawn, a white smock among the masterpieces */}
      <Shot from={A.salon - 2} to={A.there - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => {
          const w = walkAlong([1.2, 0, -26], [0.3, 0, -12], t / d);
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-2.4, 1.6, -6], look: [1, 1.2, -24], fov: 34}, {t: d, pos: [-2.2, 1.6, -5.5], look: [0.5, 1.2, -14], fov: 34}])} bg="#0c0a09" fog={['#1a140e', 14, 46]}>
                <GrandeGalerie mode="dawn" len={40} />
                <Person3D look={PER} pose={walk(w.ph, 0.8, 0.3)} position={w.pos} rotY={w.rotY} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* K. "There it was. The Mona Lisa." — over his shoulder, slow push to her */}
      <Shot from={A.there - 2} to={A.removed - 2} fadeIn={8} fadeOut={4}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.9, 1.85, -3.4], look: [0, 1.6, -7.4], fov: 34, ease: 'in'}, {t: d, pos: [0.25, 1.72, -5.4], look: [0, 1.62, -7.44], fov: 22}])} bg="#0c0a09" exposure={1.15}>
              <SalonCarre mode="dawn" />
              <MonaLisa position={MONA_SPOT} />
              <Person3D look={PER} pose={idle(t, 1)} position={[0.45, 0, -4.4]} rotY={Math.PI - 0.08} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="THE MONA LISA" at={A.mona} to={A.removed - 4} y={110} size={110} color="#f2c86a" />

      {/* L1. "He removed the painting…" — up off the four hooks */}
      <Shot from={A.removed - 2} to={carryOff} fadeIn={4} fadeOut={4}>
        {(t, d) => {
          const reach = smooth(prog(t, 0, 18));
          const up = smooth(prog(t, 18, 34));
          const away = smooth(prog(t, 34, d - 4));
          const pose = overPose(mixPose(STAND, LIFT, reach), {lSh: [lerp(-1.72, -1.05, away), 0.32, 0.18], rSh: [lerp(-1.72, -1.05, away), -0.32, -0.18], lEl: [lerp(-0.5, -0.9, away), 0, 0], rEl: [lerp(-0.5, -0.9, away), 0, 0]}, reach);
          const pos: V3 = [MONA_SPOT[0], MONA_SPOT[1] + up * 0.06 - away * 0.42, MONA_SPOT[2] + away * 0.34];
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-2.0, 1.7, -5.3], look: [0.1, 1.5, -7.2], fov: 30}, {t: d, pos: [-1.7, 1.6, -5.0], look: [0.1, 1.35, -7.0], fov: 32}])} bg="#0c0a09">
                <SalonCarre mode="dawn" hooks />
                <MonaLisa position={pos} />
                <Person3D look={PER} pose={pose} position={[0, 0, -6.85 + away * 0.3]} rotY={Math.PI} expr={{brow: -0.5}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* L2. "…from its protective frame and carried it away." — the service stair: frame and glass box left behind */}
      <Shot from={carryOff} to={A.think - 2} fadeIn={0} fadeOut={6} blur={false}>
        {(t, d) => {
          const w = walkAlong([0, -0.54, -0.95], STAIR_FOOT, prog(t, 25, d + 40), 0);
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.35, 2.3, 1.5], look: [0, -0.6, -2.0], fov: 52}, {t: d, pos: [0.3, 2.1, 1.3], look: [0, -1.4, -3.4], fov: 50}])} bg="#0c0a09">
                <ServiceStair mode="dawn" />
                {/* abandoned on the steps: the shadow box and the gilt frame */}
                <ShadowBox position={[-0.35, 0.18, 0.3]} rotation={[-0.25, 0.3, 0.05]} glass={1} withFrame={false} />
                <GiltFrame w={MONA_W} h={MONA_H} bar={0.1} position={[0.4, 0.05, -0.1]} rotation={[-1.3, 0, 0.15]} />
                <Person3D look={PER} pose={overPose(walk(w.ph, 0.5, 0.5), CARRY_FRONT)} position={w.pos} rotY={w.rotY} attach={{chest: <MonaPanel position={[0, 0.05, 0.32]} rotation={[0.1, 0, 0]} />}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="FRAME & GLASS — LEFT ON THE STAIRS" at={carryOff + 12} to={A.think - 4} y={120} size={78} />

      {/* M. "Think about how extraordinary that is." — he pauses on the landing with the bare panel */}
      <Shot from={A.think - 2} to={A.crate - 2} fadeIn={6} fadeOut={4}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [1.1, -0.9, -4.0], look: [0, -1.3, -6], fov: 40}, {t: d, pos: [-0.3, -0.95, -3.6], look: [0, -1.3, -6], fov: 34}])} bg="#0c0a09">
              <ServiceStair mode="dawn" />
              <Person3D look={PER} pose={overPose(idle(t, 6), CARRY_FRONT)} position={[0, STAIR_FOOT[1] - 0.2, -5.2]} rotY={0.25} expr={{brow: 0.3, gazeX: -0.4}} attach={{chest: <MonaPanel position={[0, 0.05, 0.32]} rotation={[0.1, 0, 0]} />}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="NO TOOLS. NO GANG." sub="ONE MAN, A SMOCK AND A WOODEN PANEL" at={A.think + 10} to={A.crate - 4} y={120} size={90} />

      {/* N. "No enormous crate." — gag: straining behind a ridiculous crate */}
      <Shot from={A.crate - 2} to={A.tunnel - 2} fadeIn={4} fadeOut={4}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [3.2, 1.6, -3], look: [0, 1.3, -10], fov: 40}, {t: d, pos: [3.0, 1.6, -3.4], look: [0, 1.3, -10], fov: 38}])} bg="#0c0a09" fog={['#1a140e', 14, 46]}>
              <GrandeGalerie mode="dawn" len={30} />
              <Crate position={[0, 0, -10 + 0.003 * t]} s={[2.6, 2.4, 2.2]} rotY={0.04 * Math.sin(t * 0.4)} />
              <Person3D look={PER} pose={overPose(walk(t * 0.12, 0.3), {chest: [0.45, 0, 0], lSh: [-1.4, 0.2, 0.1], rSh: [-1.4, -0.2, -0.1], lEl: [-0.3, 0, 0], rEl: [-0.3, 0, 0]})} position={[0.2, 0, -8.4]} rotY={Math.PI} expr={{brow: 0.8, mouth: 0.6}} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Nope text="AN ENORMOUS CRATE" at={A.crate} to={A.tunnel - 4} strikeAt={A.crate + 50} y={140} size={100} />

      {/* O. "No underground tunnel." — gag: his head pops out of a hole with a lantern */}
      <Shot from={A.tunnel - 2} to={A.small - 2} fadeIn={4} fadeOut={6}>
        {(t, d) => {
          const pop = smooth(prog(t, 6, 22));
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.4, 1.0, 1.6], look: [0, 0.4, -0.4], fov: 38}, {t: d, pos: [1.2, 0.9, 1.3], look: [0, 0.4, -0.4], fov: 34}])} bg="#020306">
                <StoreRoom mode="dawn" door={0.8} />
                <Cyl r={0.55} h={0.02} m={mat('#020202', 1)} position={[0, 0.006, -0.4]} cast={false} />
                <Box s={[0.9, 0.06, 0.5]} position={[0.9, 0.03, -0.1]} rotation={[0, 0.6, 0]} m={mat('#5a3a20', 0.8)} />
                <Person3D look={PER} pose={overPose(STAND, {lSh: [-2.6, 0, 0.3], lEl: [-0.4, 0, 0]})} position={[0, lerp(-1.9, -1.15, pop), -0.4]} rotY={0.6} expr={{brow: 0.6, mouth: 0.3}} attach={{lHand: <Lantern position={[0, -0.12, 0]} on={1} />}} />
                <pointLight position={[0.1, 0.6, -0.2]} intensity={1.6 * pop} distance={3} color="#ffb860" />
              </Stage3D>
            </Grade>
          );
        }}
      </Shot>
      <Nope text="A SECRET TUNNEL" at={A.tunnel} to={A.small - 4} strikeAt={A.tunnel + 46} y={140} size={100} />

      {/* P. "Just a small portrait… a man who looked like he belonged there." — the smock bundle, walking past a workman */}
      <Shot from={A.small - 2} to={A.exited - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => {
          const w = walkAlong([0.6, 0, -6], [0.3, 0, -26], t / (d + 60));
          const close = t > d * 0.5;
          return (
            <Grade era="film">
              <Stage3D
                cam={close ? camAt(t - d * 0.5, [{t: 0, pos: [w.pos[0] + 1.9, 1.5, w.pos[2] - 2.8], look: [w.pos[0], 1.2, w.pos[2]], fov: 34}, {t: d * 0.5, pos: [w.pos[0] + 1.7, 1.45, w.pos[2] - 2.9], look: [w.pos[0], 1.2, w.pos[2]], fov: 32}]) : camAt(t, [{t: 0, pos: [-2.4, 1.6, -2.5], look: [0.5, 1.2, -12], fov: 34}, {t: d * 0.5, pos: [-2.2, 1.6, -4], look: [0.5, 1.2, -14], fov: 34}])}
                bg="#0c0a09"
                fog={['#1a140e', 14, 46]}
              >
                <GrandeGalerie mode="dawn" len={40} />
                <Person3D look={PER} pose={overPose(walk(w.ph, 0.8, 0.5), CLUTCH)} position={w.pos} rotY={w.rotY} attach={{chest: BUNDLE}} />
                <Person3D look={{...CAST3D.guard, id: 'workman', outfit: {...CAST3D.guard.outfit, top: '#5a4a38', kind: 'shirt'}, hat: undefined}} pose={overPose(idle(t, 4), LOWER, 0.6)} position={[-4.5, 0, -15]} rotY={Math.PI / 2} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="77 × 53 CM" sub="SMALL ENOUGH TO HIDE UNDER A SMOCK" at={A.small + 10} to={A.small + 110} y={120} size={110} />

      {/* Q. "He exited the museum with it concealed beneath his clothing." — down to the daylit door */}
      <Shot from={A.exited - 2} to={A.vanished - 2} fadeIn={6} fadeOut={0} blur={false}>
        {(t, d) => {
          const k = prog(t, 0, A.just - A.exited + 10);
          const w = walkAlong([0, -0.54, -0.95], [0, STAIR_FOOT[1] - 0.2, EXIT_Z + 0.2], k, 0);
          const out = k >= 1;
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.15, 1.4, 1.2], look: [0, -1.0, -4], fov: 42}, {t: d, pos: [0.1, 1.0, 0.2], look: [0, -1.2, -5.6], fov: 34}])} bg="#0c0a09" exposure={1.1}>
                <ServiceStair mode="day" />
                <ExitDoor position={[0, STAIR_FOOT[1] - 0.2 + 1.3, EXIT_Z]} />
                <pointLight position={[0, STAIR_FOOT[1] + 1.2, EXIT_Z + 0.5]} intensity={3} distance={6} color="#fff0d8" />
                {!out && <Person3D look={PER} pose={overPose(walk(w.ph, 0.6, 0.5), CLUTCH)} position={w.pos} rotY={w.rotY} attach={{chest: BUNDLE}} />}
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <FlashFrame at={A.just + 6} dur={16} peak={0.7} color="#fff4de" />
      <Slam text="JUST LIKE THAT." at={A.just} to={A.vanished - 4} y={120} size={120} />

      {/* R. "…the world's most famous painting had disappeared." — the empty Salon Carré, wide */}
      <Shot from={A.vanished - 2} to={A.alarms - 2} fadeIn={8} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [4.5, 2.6, 5.2], look: [0, 1.5, -7], fov: 44}, {t: d, pos: [3.2, 2.2, 3.6], look: [0, 1.6, -7.4], fov: 38}])} bg="#0c0a09">
              <SalonCarre mode="day" hooks />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="GONE" at={A.vanished + 40} to={A.alarms - 4} y={120} size={150} color="#f2c86a" />

      {/* S. "No dramatic alarms. No immediate chase." — a quiet hallway, nothing happens */}
      <Shot from={A.alarms - 2} to={A.empty - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.7, -3], look: [0, 1.5, -30], fov: 36}, {t: d, pos: [0, 1.7, -3.4], look: [0, 1.5, -30], fov: 36}])} bg="#0c0a09" fog={['#1a140e', 14, 46]}>
              <GrandeGalerie mode="day" len={40} />
              <Person3D look={CAST3D.guard} pose={overPose(idle(t, 9), HANDS_BEHIND)} position={[-4.6, 0, -20]} rotY={Math.PI / 2} lo />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Nope text="ALARMS" at={A.alarms} to={A.empty - 4} strikeAt={A.alarms + 14} y={140} size={100} />
      <Nope text="A CHASE" at={A.chase} to={A.empty - 4} strikeAt={A.chase + 12} y={300} size={100} />

      {/* T. "Just an empty space waiting to be discovered." — four hooks on a bare wall */}
      <Shot from={A.empty - 2} to={A.end} fadeIn={8} fadeOut={0}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.65, -4.4], look: [0, 1.62, -7.5], fov: 34}, {t: d, pos: [0, 1.63, -5.9], look: [0, 1.62, -7.5], fov: 28}])} bg="#0c0a09">
              <SalonCarre mode="day" hooks />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
    </AbsoluteFill>
  );
};
