/**
 * Scene 1 — THE EASIEST ART HEIST IN HISTORY (0:00–1:03).
 * Cold open in the dawn-lit Grande Galerie, the four "No…" beats, the lift and the walk-out,
 * the empty wall nobody noticed for more than a day, the "celebrity" flashbulbs, Peruggia's police photo, title.
 * All shot boundaries are word-anchored phrase starts (scene-relative frames from timeline.json).
 */
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {Box, Stage3D, camAt, handheld, mat, prog, smooth, lerp, type V3} from '../../../src/library/three/core';
import {CAST3D, Person3D, idle, walk, walkAlong, mixPose, overPose, CLUTCH, STAND, visitor1911, type Pose} from '../../../src/library/three/Person3D';
import {MonaLisa} from '../../../src/library/three/Painting3D';
import {GrandeGalerie, MONA_SPOT, SalonCarre} from '../../../src/library/three/env/Louvre';
import {Chair, SmockBundle} from '../../../src/library/three/props';
import {Archival, DateCard, Dip, FlashFrame, FreezeTag, Grade, HoursClock, LowerThird, Nope, P, Paper, Provenance, Slam, TitleCard} from '../art/look';
import {phraseIn} from '../art/sync';

const PER = CAST3D.peruggia;

/** Arms lifting the framed painting off its hooks (hands at the frame's sides). */
const LIFT: Pose = {lSh: [-1.72, 0.32, 0.18], lEl: [-0.5, 0, 0], rSh: [-1.72, -0.32, -0.18], rEl: [-0.5, 0, 0], head: [-0.12, 0, 0]};

export const S01Heist: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (i: number) => phraseIn('heist', i);
  const A = {
    open: 0,
    guards: at(1),
    disguise: at(2),
    explosives: at(3),
    car: at(4),
    uniform: at(5),
    monday: at(6),
    walked: at(7),
    removed: at(8),
    out: at(9),
    strange: at(10),
    day: at(11),
    twist: at(12),
    before: at(13),
    after: at(14),
    mastermind: at(15),
    handyman: at(16),
    name: at(17),
    story: at(18),
    end: phraseIn('heist', 19, 'end') + 14,
  };

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. Cold open: a man in a white smock walks toward us down the dawn-lit Grande Galerie */}
      <Shot from={A.open} to={A.guards - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => {
          const w = walkAlong([0.6, 0, -24], [0.2, 0, -17.5], t / 175);
          return (
            <Grade era="film">
              <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [-1.2, 0.75, -11.5], look: [0.3, 1.3, -22], fov: 30}, {t: d, pos: [-1.0, 0.8, -12.6], look: [0.3, 1.35, -19], fov: 28}]), t)} bg="#0c0a09" fog={['#14100c', 14, 48]}>
                <GrandeGalerie mode="dawn" len={60} />
                <Person3D look={PER} pose={walk(w.ph, 0.9)} position={w.pos} rotY={Math.PI} expr={{brow: -0.4}} />
              </Stage3D>
            </Grade>
          );
        }}
      </Shot>
      <Dip at={-2} len={24} />

      {/* B1. "No armed guards." — an empty warder's chair */}
      <Shot from={A.guards - 2} to={A.disguise - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-3.4, 1.4, 3.6], look: [-5.6, 0.7, 5.6], fov: 34}, {t: d, pos: [-3.9, 1.25, 4.1], look: [-5.6, 0.65, 5.6], fov: 30}])} bg="#0c0a09">
              <SalonCarre mode="dawn" />
              <Chair position={[-5.6, 0, 5.6]} rotY={Math.PI * 0.75} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Nope text="ARMED GUARDS" at={A.guards} to={A.disguise - 2} />

      {/* B2. "No elaborate disguises." — just his own face */}
      <Shot from={A.disguise - 2} to={A.explosives - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.25, 1.56, -1.0], look: [0, 1.5, -2.4], fov: 30}, {t: d, pos: [0.2, 1.56, -1.25], look: [0, 1.5, -2.4], fov: 27}])} bg="#0c0a09">
              <SalonCarre mode="dawn" rails={false} />
              <Person3D look={PER} pose={overPose(idle(t, 2), {head: [0, 0.35 * Math.sin(t * 0.06), 0]})} position={[0, 0, -2.4]} rotY={0} expr={{gazeX: Math.sin(t * 0.06) * 0.8, brow: -0.3}} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Nope text="ELABORATE DISGUISES" at={A.disguise} to={A.explosives - 2} y={150} size={104} />

      {/* B3. "No explosives." — the Mona Lisa, perfectly calm */}
      <Shot from={A.explosives - 2} to={A.car - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.15, 1.65, -5.0], look: [0, 1.62, -7.4], fov: 30}, {t: d, pos: [0.1, 1.64, -5.5], look: [0, 1.62, -7.4], fov: 29}])} bg="#0c0a09">
              <SalonCarre mode="dawn" />
              <MonaLisa position={MONA_SPOT} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Nope text="EXPLOSIVES" at={A.explosives} to={A.car - 2} y={140} />

      {/* B4. "No dramatic getaway car." — an empty doorway */}
      <Shot from={A.car - 2} to={A.uniform - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [6.2, 5.6, 6.2], look: [-1, 0.8, -2], fov: 46}, {t: d, pos: [5.6, 5.2, 6.4], look: [-1.4, 0.8, -2], fov: 44}])} bg="#0c0a09">
              <SalonCarre mode="dawn" />
              <MonaLisa position={MONA_SPOT} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Nope text="GETAWAY CAR" at={A.car} to={A.uniform - 2} />

      {/* C. "Just a white work uniform… and a very ordinary Monday morning." — tracking him across the Salon Carré */}
      <Shot from={A.uniform - 2} to={A.walked - 4} fadeIn={6} fadeOut={8}>
        {(t, d) => {
          const w = walkAlong([-5.2, 0, -5.2], [1.4, 0, -5.4], t / d);
          const camX = lerp(-4.4, 1.0, smooth(t / d));
          return (
            <Grade era="film">
              <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [camX, 1.35, -1.6], look: [w.pos[0], 1.2, -5.3], fov: 34}]), t, 0.008)} bg="#0c0a09">
                <SalonCarre mode="dawn" />
                <MonaLisa position={MONA_SPOT} />
                <Person3D look={PER} pose={walk(w.ph)} position={w.pos} rotY={w.rotY} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="MONDAY, 21 AUGUST 1911" place="THE LOUVRE · PARIS · CLOSED TO VISITORS" from={A.monday - 6} to={A.walked - 6} y={120} />

      {/* D. "In 1911, a man walked into the Louvre…" — over the shoulder, along the wall to the painting */}
      <Shot from={A.walked - 4} to={A.removed} fadeIn={8} fadeOut={4}>
        {(t, d) => {
          const k = smooth(Math.min(1, t / (d - 16)));
          const w = walkAlong([-3.2, 0, -6.95], [-0.05, 0, -6.95], k);
          const pose = k < 1 ? walk(w.ph, 1) : idle(t, 1);
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [w.pos[0] - 1.6, 1.75, -5.6], look: [w.pos[0] + 1.2, 1.45, -7.3], fov: 32}])} bg="#0c0a09">
                <SalonCarre mode="dawn" />
                <MonaLisa position={MONA_SPOT} />
                <Person3D look={PER} pose={mixPose(pose, overPose(idle(t, 1), {head: [-0.15, -0.3, 0]}), prog(t, d - 16, d))} position={w.pos} rotY={k < 1 ? w.rotY : lerp(w.rotY, Math.PI, prog(t, d - 16, d))} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* E. "…removed Leonardo da Vinci's Mona Lisa from the wall" — the lift off the four hooks */}
      <Shot from={A.removed} to={A.out - 2} fadeIn={4} fadeOut={6}>
        {(t, d) => {
          const reach = smooth(prog(t, 0, 18));
          const up = smooth(prog(t, 18, 34));
          const away = smooth(prog(t, 34, d - 6));
          const pose = overPose(mixPose(STAND, LIFT, reach), {lSh: [lerp(-1.72, -1.05, away), 0.32, 0.18], rSh: [lerp(-1.72, -1.05, away), -0.32, -0.18], lEl: [lerp(-0.5, -0.9, away), 0, 0], rEl: [lerp(-0.5, -0.9, away), 0, 0]}, reach);
          const pos: V3 = [MONA_SPOT[0], MONA_SPOT[1] + up * 0.06 - away * 0.42, MONA_SPOT[2] + away * 0.34];
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [2.1, 1.7, -5.3], look: [-0.1, 1.5, -7.2], fov: 30}, {t: d, pos: [1.8, 1.6, -5.1], look: [-0.1, 1.35, -7.0], fov: 32}])} bg="#0c0a09">
                <SalonCarre mode="dawn" hooks />
                <MonaLisa position={pos} />
                <Person3D look={PER} pose={pose} position={[0, 0, -6.85 + away * 0.3]} rotY={Math.PI} expr={{brow: -0.5}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* F. "…and walked out with it hidden beneath his clothing." — walking away down the gallery */}
      <Shot from={A.out - 2} to={A.strange} fadeIn={6} fadeOut={0} blur={false}>
        {(t, d) => {
          const w = walkAlong([0.4, 0, -14], [0.1, 0, -24], t / 230);
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.6, 1.9, -9.5], look: [0.3, 1.0, -16], fov: 32}, {t: d, pos: [1.2, 1.7, -10.2], look: [0.2, 1.0, -19], fov: 30}])} bg="#0c0a09" fog={['#14100c', 14, 48]}>
                <GrandeGalerie mode="dawn" />
                <Person3D look={PER} pose={overPose(walk(w.ph, 0.85, 0.6), CLUTCH)} position={w.pos} rotY={w.rotY} attach={{chest: <SmockBundle position={[0, 0.12, 0.16]} rotation={[0.08, 0, Math.PI / 2]} />}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* G. "And here's the strangest part. For more than a day, the museum didn't even realize it was gone." */}
      <Shot from={A.strange} to={A.twist - 4} fadeIn={0} fadeOut={8} blur={false}>
        {(t, d) => {
          const frozen = t < A.day - A.strange;
          const tt = frozen ? 0 : t - (A.day - A.strange);
          const v1 = walkAlong([4.6, 0, -5.6], [-4.6, 0, -5.7], tt / 260, 0.4);
          const v2 = walkAlong([5.6, 0, -5.0], [-3.6, 0, -5.1], tt / 280, 2.1);
          const g = walkAlong([-5, 0, -4.4], [5, 0, -4.4], Math.max(0, tt - 40) / 300, 1);
          return (
            <Grade era={frozen ? 'sepia' : 'film'}>
              <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.62, -5.6], look: [0, 1.66, -7.5], fov: 34}, {t: d, pos: [0, 1.62, -2.4], look: [0, 1.6, -7.5], fov: 38}])} bg="#0c0a09">
                <SalonCarre mode="day" hooks />
                {!frozen && (
                  <>
                    <Person3D look={visitor1911(3)} pose={walk(v1.ph)} position={v1.pos} rotY={v1.rotY} />
                    <Person3D look={visitor1911(8)} pose={walk(v2.ph)} position={v2.pos} rotY={v2.rotY} />
                    <Person3D look={CAST3D.guard} pose={overPose(walk(g.ph, 0.7), {head: [0, 0.6 * smooth(prog(tt, 120, 150)) * (1 - smooth(prog(tt, 175, 200))), 0]})} position={g.pos} rotY={g.rotY} />
                  </>
                )}
              </Stage3D>
              <FreezeTag text="THE EMPTY WALL" opacity={frozen ? 1 : 0} />
            </Grade>
          );
        }}
      </Shot>
      <FlashFrame at={A.strange} dur={12} peak={0.8} />
      <HoursClock from={A.day} to={A.twist - 4} hours={28} label="HOURS" sub="BEFORE ANYONE RAISED THE ALARM" x={1500} y={330} />

      {/* H. "Before this robbery, the Mona Lisa was respected by art historians and museum visitors." */}
      <Shot from={A.twist - 4} to={A.after - 2} fadeIn={10} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="sepia">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-2.6, 1.55, -3.2], look: [0, 1.5, -7.3], fov: 32}, {t: d, pos: [-1.3, 1.6, -3.6], look: [0, 1.55, -7.3], fov: 28}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={MONA_SPOT} />
              {[0, 1, 2].map((i) => (
                <Person3D key={i} look={visitor1911(20 + i)} pose={overPose(idle(t, i * 3), {head: [-0.12, 0, 0]})} position={[-0.9 + i * 0.85, 0, -5.9 + (i % 2) * 0.3]} rotY={Math.PI + (i - 1) * 0.15} />
              ))}
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="RESPECTED" sub="A RENAISSANCE MASTERPIECE AMONG MANY" at={A.before + 50} to={A.after - 4} y={120} size={110} />

      {/* I. "After the theft, she became an international celebrity." — flashbulbs and front pages */}
      <Shot from={A.after - 2} to={A.mastermind - 2} fadeIn={0} fadeOut={6} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.62, -6.1], look: [0, 1.62, -7.44], fov: 40}, {t: d, pos: [0, 1.66, -6.4], look: [0, 1.66, -7.44], fov: 30}])} bg="#050403" exposure={0.9}>
              <SalonCarre mode="night" lights={false} />
              <ambientLight intensity={0.25} />
              <spotLight position={[0, 4, -3]} target-position={[0, 1.6, -7.4]} angle={0.35} penumbra={0.6} intensity={60} color="#ffe6c0" />
              <MonaLisa position={MONA_SPOT} glass={false} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      {[0, 9, 15, 26, 33, 47, 52, 64, 78, 85].map((k) => (
        <FlashFrame key={k} at={A.after + 18 + k} dur={6} peak={0.55} />
      ))}
      <Paper masthead="LE PETIT PARISIEN" date="23 AOÛT 1911" headline="La Joconde a disparu" at={A.after + 26} to={A.mastermind - 4} x={470} y={540} rot={-8} w={600} />
      <Paper masthead="THE WORLD" date="AUG. 23, 1911" headline="Mona Lisa stolen!" at={A.after + 44} to={A.mastermind - 4} x={1450} y={560} rot={7} w={600} />
      <Slam text="CELEBRITY" at={A.after + 60} to={A.mastermind - 4} y={110} size={130} color={P.goldHot} />

      {/* J. "…wasn't some criminal mastermind. He was an ordinary Italian handyman." — polishing the glass */}
      <Shot from={A.mastermind - 2} to={A.name - 2} fadeIn={8} fadeOut={6}>
        {(t, d) => {
          const wipe: Pose = {rSh: [-1.55 + 0.12 * Math.sin(t * 0.25), -0.2, -0.15 + 0.12 * Math.cos(t * 0.25)], rEl: [-0.55, 0, 0], lSh: [-0.2, 0, 0.1], lEl: [-0.3, 0, 0]};
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.6, 1.65, -5.6], look: [0, 1.5, -7.0], fov: 30}, {t: d, pos: [1.3, 1.62, -5.9], look: [0, 1.52, -7.0], fov: 28}])} bg="#0c0a09">
                <SalonCarre mode="day" />
                <MonaLisa position={MONA_SPOT} />
                <Person3D look={PER} pose={overPose(idle(t, 4), wipe)} position={[0.15, 0, -6.95]} rotY={Math.PI} attach={{rHand: <Box s={[0.1, 0.12, 0.03]} position={[0, -0.07, 0.03]} m={mat('#d8d0c0', 0.95)} />}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Nope text="CRIMINAL MASTERMIND" at={A.mastermind + 30} to={A.handyman - 2} strikeAt={A.mastermind + 62} y={140} size={100} />
      <Slam text="AN ORDINARY HANDYMAN" at={A.handyman + 6} to={A.name - 4} y={140} size={96} />

      {/* K. "His name was Vincenzo Peruggia." — the 1909 police identification photograph */}
      <Shot from={A.name - 2} to={A.story} fadeIn={6} fadeOut={10}>
        {(t) => (
          <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #2a211a, #070605 70%)'}}>
            <Archival file="peruggia.jpg" caption="Vincenzo Peruggia, police identification photograph" from={A.name + 2} to={A.story + 8} x={640} y={500} w={520} h={560} rot={-2} zoom={0.05} />
          </AbsoluteFill>
        )}
      </Shot>
      <LowerThird name="VINCENZO PERUGGIA" sub="ITALIAN HANDYMAN · BORN 1881" from={A.name + 8} to={A.story - 2} x={1040} y={430} />

      {/* L. Title: pull back from the four hooks on the empty wall */}
      <Shot from={A.story} to={A.end + 30} fadeIn={14} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="night">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.7, -6.6], look: [0, 1.68, -7.5], fov: 34}, {t: d, pos: [0, 2.6, -0.5], look: [0, 1.9, -7.5], fov: 44, ease: 'smooth'}])} bg="#03050a" exposure={1.1}>
              <SalonCarre mode="night" hooks />
              <spotLight position={[0, 5, -4]} target-position={[0, 1.62, -7.45]} angle={0.3} penumbra={0.8} intensity={22} color="#cfe0ff" />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <TitleCard kicker="PARIS · 1911" title="THE MAN WHO STOLE THE WORLD'S MOST FAMOUS PAINTING" from={A.story + 26} to={A.end + 30} size={84} />
    </AbsoluteFill>
  );
};
