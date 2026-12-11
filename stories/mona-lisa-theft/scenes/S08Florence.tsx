/**
 * Scene 8 — FLORENCE, DECEMBER 1913.
 * Dusk street under the Duomo, Alfredo Geri reading the letter signed "Leonardo", the hoped-for reward, Geri bringing in
 * Giovanni Poggi of the Uffizi, the trunk's false bottom in the hotel room, the examination, the arrest, the press.
 * Every shot boundary is a phrase start from the VO timeline (scene-relative frames).
 */
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {Stage3D, camAt, handheld, lerp, prog, smooth, type V3} from '../../../src/library/three/core';
import {CAST3D, Person3D, idle, walk, walkAlong, mixPose, overPose, CARRY_FRONT, EXAMINE, HANDS_BEHIND, PEER, SIT, TYPE, ARMS_CROSSED, type Pose} from '../../../src/library/three/Person3D';
import {MonaPanel} from '../../../src/library/three/Painting3D';
import {Chair, Trunk} from '../../../src/library/three/props';
import {AntiqueShop, EASEL_PANEL, Easel, FlorenceStreet, HotelRoom, UffiziRoom} from '../../../src/library/three/env/Italy';
import {Archival, ArchiveTag, DateCard, Dip, FlashFrame, Grade, LowerThird, Provenance, Slam} from '../art/look';
import {InfoCard, LetterCard, LetterSheet, Magnifier} from '../art/kitC';
import {phraseIn} from '../art/sync';

const PER = CAST3D.peruggiaCivil;
const GERI = CAST3D.geri;
const POGGI = CAST3D.poggi;
const COP = CAST3D.police;

/** Face toward a point (characters face +z at rotY 0). */
const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
/** Talking mouth (deterministic). */
const talk = (t: number, on = 1) => on * Math.max(0, Math.sin(t * 0.55) * Math.sin(t * 0.21 + 1)) * 0.8;

/** Reading a letter held in front of the chest. */
const READ: Pose = {lSh: [-0.7, 0.2, 0.1], lEl: [-1.3, 0, 0], rSh: [-0.7, -0.2, -0.1], rEl: [-1.3, 0, 0], head: [0.32, 0, 0], chest: [0.06, 0, 0]};

/* hotel-room layout */
const TRUNK: V3 = [-0.6, 0, -0.4];
const PER_AT: V3 = [-0.6, 0, -1.15];
const GERI_AT: V3 = [0.75, 0, 0.35];
const POGGI_AT: V3 = [-1.75, 0, 0.45];

export const S08Florence: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (i: number) => phraseIn('florence', i);
  const A = {
    dec: 0,
    geri: at(2),
    letter: at(3),
    money: at(4),
    understood: at(5),
    poggi: at(6),
    arranged: at(7),
    light: at(8),
    examined: at(9),
    compared: at(10),
    genuine: at(11),
    authorities: at(12),
    arrested: at(13),
    solved: at(14),
    hiding: at(15),
    safe: at(16),
    end: 1876,
  };
  const lightMid = A.light + 84;
  const arrestMid = A.arrested - 6;
  void fr;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. December 1913, Florence: dusk street under Brunelleschi's dome; Peruggia walks the street */}
      <Shot from={A.dec} to={A.geri - 2} fadeIn={14} fadeOut={8}>
        {(t, d) => {
          const w = walkAlong([1.2, 0, -2], [1.6, 0, -11], t / d);
          return (
            <Grade era="warm">
              <Stage3D
                cam={camAt(t, [
                  {t: 0, pos: [-1.2, 1.0, 5], look: [0.8, 1.6, -8], fov: 40},
                  {t: d, pos: [-0.6, 5.5, 7], look: [3, 24, -140], fov: 36, ease: 'smooth'},
                ])}
                bg="#2a2440"
                fog={['#5a4a5a', 60, 220]}
                exposure={1.35}
              >
                <FlorenceStreet mode="dusk" />
                <Person3D look={PER} pose={walk(w.ph, 0.9)} position={w.pos} rotY={w.rotY} lo />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="DECEMBER 1913" place="FLORENCE, ITALY" from={12} to={A.geri - 8} />

      {/* B. Alfredo Geri, antiques dealer, reads an unexpected letter */}
      <Shot from={A.geri - 2} to={A.letter - 2}>
        {(t, d) => (
          <Grade era="warm">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.4, 1.35, 2.9], look: [-1.5, 1.0, -0.2], fov: 38}, {t: d, pos: [-0.3, 1.3, 2.1], look: [-1.6, 1.05, -0.2], fov: 32}])} bg="#140e09">
              <AntiqueShop />
              <Chair position={[-1.6, 0, -0.28]} />
              <Person3D
                look={GERI}
                pose={mixPose(SIT, overPose(idle(t, 3), READ), 0.5)}
                position={[-1.6, 0, -0.2]}
                rotY={0}
                expr={{brow: lerp(0, 0.5, prog(t, d * 0.5, d)), gazeY: -0.6, blink: t % 90 < 4 ? 1 : 0}}
                attach={{rHand: <LetterSheet position={[0.05, -0.1, 0.05]} rotation={[-1.2, 0, 0]} />}}
              />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <LowerThird name="ALFREDO GERI" sub="ANTIQUES DEALER · FLORENCE" from={A.geri + 10} to={A.letter - 6} y={640} />

      {/* C. The letter: claims the stolen Leonardo, wants it back in Italy, signed "Leonardo" */}
      <Shot from={A.letter - 2} to={A.money - 2}>
        {(t, d) => (
          <Grade era="warm">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-0.55, 1.5, 1.5], look: [-1.6, 1.05, -0.05], fov: 30}, {t: d, pos: [-0.85, 1.45, 1.25], look: [-1.6, 1.05, -0.05], fov: 26}])} bg="#140e09">
              <AntiqueShop light={0.9} />
              <Chair position={[-1.6, 0, -0.28]} />
              <Person3D look={GERI} pose={mixPose(SIT, READ, 0.5)} position={[-1.6, 0, -0.2]} rotY={0} expr={{brow: 0.5, gazeY: -0.7, mouth: 0.15}} attach={{rHand: <LetterSheet position={[0.05, -0.1, 0.05]} rotation={[-1.2, 0, 0]} />}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <LetterCard
        from={A.letter + 4}
        to={A.money - 4}
        x={1180}
        y={110}
        lines={[
          {text: 'He has the stolen Leonardo.', at: A.letter + 14},
          {text: 'He wants it back in Italy.', at: A.letter + 60},
        ]}
        sign="Leonardo"
        signAt={A.letter + 100}
      />

      {/* D. He expected to be paid: Peruggia waits in his hotel room, the trunk beside him */}
      <Shot from={A.money - 2} to={A.understood - 2}>
        {(t, d) => (
          <Grade era="warm">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.9, 1.5, 2.4], look: [-0.3, 0.8, -0.8], fov: 40}, {t: d, pos: [0.5, 1.4, 1.9], look: [-0.3, 0.85, -0.8], fov: 36}])} bg="#140e09">
              <HotelRoom />
              <Trunk position={TRUNK} />
              <Chair position={[0.2, 0, -1.2]} rotY={-0.5} />
              <Person3D look={PER} pose={mixPose(SIT, overPose(idle(t, 5), {lSh: [-0.4, 0, 0.1], lEl: [-1.2, 0, 0], rSh: [-0.4, 0, -0.1], rEl: [-1.2, 0, 0]}), 0.4)} position={[0.2, 0, -1.12]} rotY={-0.5} expr={{gazeX: -0.6, smile: 0.25}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="A REWARD?" at={A.money + 6} to={A.understood - 4} y={150} size={120} sub="HE REPORTEDLY ASKED FOR 500,000 LIRE" />

      {/* E. Geri understood: slow push into his face */}
      <Shot from={A.understood - 2} to={A.poggi - 2}>
        {(t, d) => (
          <Grade era="warm">
            <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [-1.25, 1.4, 1.8], look: [-1.6, 1.28, -0.2], fov: 30}, {t: d, pos: [-1.45, 1.36, 1.15], look: [-1.6, 1.3, -0.2], fov: 24, ease: 'smooth'}]), t, 0.003)} bg="#140e09">
              <AntiqueShop />
              <Chair position={[-1.6, 0, -0.28]} />
              <Person3D
                look={GERI}
                pose={mixPose(SIT, overPose(READ, {head: [lerp(0.3, -0.05, prog(t, 20, 60)), 0, 0]}), 0.5)}
                position={[-1.6, 0, -0.2]}
                rotY={0}
                expr={{brow: lerp(0.2, 0.85, prog(t, 30, 70)), gazeY: lerp(-0.7, 0, prog(t, 20, 60)), mouth: lerp(0, 0.35, prog(t, 40, 80)), blink: t > 120 && t < 124 ? 1 : 0}}
                attach={{rHand: <LetterSheet position={[0.05, -0.1, 0.05]} rotation={[-1.2, 0, 0]} />}}
              />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="THE REAL THING?" at={A.understood + 70} to={A.poggi - 4} y={140} size={96} />

      {/* F. Geri brings in Giovanni Poggi, director of the Uffizi */}
      <Shot from={A.poggi - 2} to={A.arranged - 2}>
        {(t, d) => {
          const g: V3 = [0.2, 0, 0.1];
          const p: V3 = [-1.0, 0, 0.5];
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.6, 1.55, 3.4], look: [-0.4, 1.4, 0.2], fov: 36}, {t: d, pos: [0.6, 1.5, 3.2], look: [-0.4, 1.45, 0.2], fov: 32}])} bg="#140e09">
                <AntiqueShop />
                <Person3D look={GERI} pose={overPose(idle(t, 7), {rSh: [-0.6, -0.2, -0.1], rEl: [-0.8, 0, 0]}, 0.6 * smooth(prog(t, 0, 20)))} position={g} rotY={face(g, p)} expr={{mouth: talk(t, t < d * 0.5 ? 1 : 0), brow: 0.3}} />
                <Person3D look={POGGI} pose={overPose(idle(t, 8), ARMS_CROSSED, 0.7)} position={p} rotY={face(p, g)} expr={{mouth: talk(t + 30, t > d * 0.5 ? 1 : 0), brow: -0.2}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <LowerThird name="GIOVANNI POGGI" sub="DIRECTOR · UFFIZI GALLERY" from={A.poggi + 20} to={A.arranged - 6} y={640} align="right" />

      {/* G. To the hotel: Geri and Poggi walk down the street in daylight */}
      <Shot from={A.arranged - 2} to={A.light - 2}>
        {(t, d) => {
          const k = t / (d + 10);
          const g = walkAlong([-1.6, 0, -10], [-1.2, 0, -4], k);
          const p = walkAlong([-0.6, 0, -10.4], [-0.2, 0, -4.4], k, 0.5);
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.6, 1.4, 1], look: [-1, 1.5, -9], fov: 38}, {t: d, pos: [1.4, 1.5, 0.4], look: [-1, 1.4, -5], fov: 36}])} bg="#9ab4d0" fog={['#c8c0b0', 60, 220]} exposure={1.2}>
                <FlorenceStreet mode="day" />
                <Person3D look={GERI} pose={walk(g.ph, 0.9)} position={g.pos} rotY={g.rotY} lo />
                <Person3D look={POGGI} pose={walk(p.ph, 0.9)} position={p.pos} rotY={p.rotY} lo />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="11 DECEMBER 1913" place="ALBERGO TRIPOLI-ITALIA" from={A.arranged + 4} to={A.light - 6} />

      {/* H1. The trunk: clothes out, the false bottom comes up */}
      <Shot from={A.light - 2} to={lightMid}>
        {(t, d) => {
          const open = smooth(prog(t, 0, 24));
          const fb = smooth(prog(t, 34, d - 4));
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.6, 1.9, 1.9], look: [-0.6, 0.3, -0.4], fov: 40}, {t: d, pos: [0.25, 1.75, 1.3], look: [-0.6, 0.25, -0.4], fov: 36}])} bg="#140e09">
                <HotelRoom light={0.85} />
                <Trunk position={TRUNK} open={open} falseBottom={fb} />
                <MonaPanel position={[TRUNK[0], 0.075, TRUNK[2]]} rotation={[-Math.PI / 2, 0, Math.PI / 2]} scale={0.84} />
                <Person3D look={PER} pose={mixPose(overPose(idle(t, 2), CARRY_FRONT, 0.4), {chest: [0.35, 0, 0], head: [0.3, 0, 0]}, 0.6)} position={PER_AT} rotY={0} expr={{gazeY: -0.8}} />
                <Person3D look={GERI} pose={mixPose(idle(t, 4), PEER, 0.7)} position={GERI_AT} rotY={face(GERI_AT, TRUNK)} expr={{brow: 0.5, gazeY: -0.6}} lo />
                <Person3D look={POGGI} pose={mixPose(idle(t, 6), PEER, 0.8)} position={POGGI_AT} rotY={face(POGGI_AT, TRUNK)} expr={{brow: 0.4, gazeY: -0.6}} lo />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* H2. Brought into the light: the panel rises out of the trunk, warm light blooms on Leonardo's face */}
      <Shot from={lightMid} to={A.examined - 2} fadeIn={6}>
        {(t, d) => {
          const k = smooth(prog(t, 6, 70));
          const pos: V3 = [TRUNK[0], lerp(0.075, 1.2, k), lerp(TRUNK[2], TRUNK[2] - 0.15, k)];
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-0.35, 1.1, 1.3], look: [-0.6, 0.6, -0.4], fov: 34}, {t: d, pos: [-0.5, 1.25, 0.55], look: [-0.6, 1.2, -0.55], fov: 30, ease: 'smooth'}])} bg="#140e09">
                <HotelRoom light={0.75} />
                <Trunk position={TRUNK} open={1} falseBottom={1} />
                <MonaPanel position={pos} rotation={[lerp(-Math.PI / 2, -0.08, k), 0, lerp(Math.PI / 2, 0, k)]} scale={lerp(0.84, 1, k)} />
                <pointLight position={[-0.2, 1.6, 0.8]} intensity={lerp(0, 1.2, k)} distance={4} color="#ffd8a0" />
                <Person3D look={PER} pose={mixPose(idle(t, 2), CARRY_FRONT, k)} position={PER_AT} rotY={0} expr={{smile: 0.3 * k}} />
                <Person3D look={POGGI} pose={mixPose(idle(t, 6), PEER, 0.8)} position={POGGI_AT} rotY={face(POGGI_AT, TRUNK)} expr={{brow: 0.8 * k, mouth: 0.3 * k}} lo />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* I. Carefully examined at the Uffizi: magnifier, the back of the panel, the photographs */}
      <Shot from={A.examined - 2} to={A.genuine - 2}>
        {(t, d) => {
          const pp: V3 = [0.42, 0, -1.55];
          const gp: V3 = [-0.85, 0, -1.5];
          const sway = Math.sin(t * 0.05) * 0.12;
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.9, 1.55, -0.7], look: [0.05, 1.35, -1.9], fov: 34}, {t: d, pos: [1.6, 1.5, -1.05], look: [0.05, 1.38, -1.95], fov: 30}])} bg="#140e09">
                <UffiziRoom />
                <Easel position={[0, 0, -2.2]} />
                <MonaPanel position={EASEL_PANEL} rotation={[-0.1, 0, 0]} />
                <Person3D look={POGGI} pose={overPose(EXAMINE, {head: [0.15, sway, 0]})} position={pp} rotY={face(pp, EASEL_PANEL)} expr={{brow: 0.3, gazeY: -0.2}} attach={{rHand: <Magnifier position={[0, -0.09, 0.04]} rotation={[0, 0, 0]} />}} />
                <Person3D look={GERI} pose={overPose(idle(t, 9), ARMS_CROSSED, 0.8)} position={gp} rotY={face(gp, EASEL_PANEL)} expr={{brow: 0.4}} lo />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <InfoCard
        from={A.compared - 4}
        to={A.genuine - 4}
        kicker="THE CHECKS"
        title="IS IT THE ONE?"
        x={110}
        y={140}
        w={600}
        lines={[
          {text: 'Compared with photographs of the original', at: A.compared + 6},
          {text: 'The Louvre’s marks on the back of the poplar panel', at: A.compared + 34},
        ]}
      />

      {/* J. Confirmed genuine */}
      <Shot from={A.genuine - 2} to={A.authorities - 2} fadeIn={0}>
        {(t, d) => (
          <Grade era="warm">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.05, 1.42, -0.9], look: [0, 1.42, -2.04], fov: 34}, {t: d, pos: [0.02, 1.43, -1.25], look: [0, 1.43, -2.04], fov: 30}])} bg="#140e09">
              <UffiziRoom />
              <Easel position={[0, 0, -2.2]} />
              <MonaPanel position={EASEL_PANEL} rotation={[-0.1, 0, 0]} />
              <pointLight position={[0.4, 2.0, -0.6]} intensity={0.8} distance={3} color="#ffe2b0" />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <FlashFrame at={A.genuine} dur={8} peak={0.5} />
      <Slam text="GENUINE" at={A.genuine + 4} to={A.authorities - 2} y={90} size={140} sub="THE REAL MONA LISA" />

      {/* K1. The authorities are called; police climb to the room */}
      <Shot from={A.authorities - 2} to={arrestMid}>
        {(t, d) => {
          const c1 = walkAlong([1.4, 0, -3.2], [0.9, 0, -0.9], t / d);
          return (
            <Grade era="warm">
              <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [-1.6, 1.6, 2.2], look: [0.8, 1.2, -1.8], fov: 40}, {t: d, pos: [-1.3, 1.55, 1.9], look: [0.6, 1.2, -1.2], fov: 36}]), t, 0.004)} bg="#140e09">
                <HotelRoom light={0.8} />
                <Trunk position={TRUNK} open={1} falseBottom={0} />
                <Person3D look={COP} pose={walk(c1.ph, 0.8)} position={c1.pos} rotY={c1.rotY} expr={{brow: -0.5}} />
                <Person3D look={PER} pose={idle(t, 3)} position={[-0.3, 0, 0.3]} rotY={face([-0.3, 0, 0.3], c1.pos)} expr={{brow: 0.6, mouth: 0.2}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* K2. Arrested */}
      <Shot from={arrestMid} to={A.solved - 2} fadeIn={0}>
        {(t, d) => {
          const pp: V3 = [-0.3, 0, 0.3];
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.2, 1.55, 2.2], look: [-0.3, 1.3, 0.2], fov: 32}, {t: d, pos: [0.1, 1.5, 1.7], look: [-0.3, 1.35, 0.2], fov: 28}])} bg="#140e09">
                <HotelRoom light={0.8} />
                <Person3D look={PER} pose={mixPose(idle(t, 3), HANDS_BEHIND, smooth(prog(t, 0, 16)))} position={pp} rotY={0.25} expr={{brow: -0.3, gazeY: -0.5}} />
                <Person3D look={COP} pose={overPose(idle(t, 1), {rSh: [-0.8, -0.3, -0.1], rEl: [-0.6, 0, 0]})} position={[0.15, 0, -0.35]} rotY={face([0.15, 0, -0.35], pp)} expr={{brow: -0.5}} />
                <Person3D look={COP} pose={idle(t, 4)} position={[-1.0, 0, -0.6]} rotY={face([-1.0, 0, -0.6], pp)} lo />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="ARRESTED" at={A.arrested + 2} to={A.solved - 2} y={110} size={140} sub="VINCENZO PERUGGIA · FLORENCE" />

      {/* L. The mystery solved: the press */}
      <Shot from={A.solved - 2} to={A.hiding - 2}>
        {(t, d) => (
          <Grade era="night">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 2.0, 4], look: [1, 6, -80], fov: 40}, {t: d, pos: [0, 2.6, 2], look: [1.5, 9, -80], fov: 38}])} bg="#0a0e1a" fog={['#101626', 40, 200]}>
              <FlorenceStreet mode="night" />
            </Stage3D>
            <AbsoluteFill style={{background: 'rgba(0,0,0,0.45)'}} />
          </Grade>
        )}
      </Shot>
      <Archival file="excelsior-peruggia.jpg" caption="Excelsior (Paris), 14 December 1913: the thief is caught" from={A.solved + 2} to={A.hiding - 2} x={960} y={420} w={600} h={620} fit="contain" />
      {fr >= A.solved && fr < A.hiding && <ArchiveTag />}

      {/* M. Hiding in plain sight: the trunk in a cheap room for 28 months */}
      <Shot from={A.hiding - 2} to={A.safe - 2}>
        {(t, d) => (
          <Grade era="night">
            <Stage3D cam={camAt(t, [{t: 0, pos: [1.2, 1.2, 2.4], look: [-0.6, 0.4, -0.4], fov: 40}, {t: d, pos: [0.5, 0.9, 1.4], look: [-0.6, 0.35, -0.4], fov: 34, ease: 'smooth'}])} bg="#06080e" exposure={1.6}>
              <HotelRoom light={1.1} daylight={false} />
              <Trunk position={TRUNK} />
              <pointLight position={[-0.2, 1.4, 0.6]} intensity={1.4} distance={4} color="#ffbf78" />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="28 MONTHS" at={A.hiding + 6} to={A.safe - 2} y={120} size={130} sub="AUGUST 1911 – DECEMBER 1913" />

      {/* N. The Mona Lisa safe */}
      <Shot from={A.safe - 2} to={A.end} fadeOut={0}>
        {(t, d) => (
          <Grade era="warm">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.6, 1.5, 0.6], look: [0, 1.42, -2.04], fov: 36}, {t: d, pos: [0.2, 1.45, -0.4], look: [0, 1.42, -2.04], fov: 32}])} bg="#140e09">
              <UffiziRoom light={1.1} />
              <Easel position={[0, 0, -2.2]} />
              <MonaPanel position={EASEL_PANEL} rotation={[-0.1, 0, 0]} />
              <pointLight position={[0.4, 2.0, -0.6]} intensity={0.9} distance={3} color="#ffe2b0" />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Dip at={A.end} len={24} />
    </AbsoluteFill>
  );
};
