/**
 * Scene 5 — THE EMPTY WALL (Tuesday 22 August 1911 → the reopening a week later).
 * Louis Béroud arrives to paint and finds four iron hooks; the guards assume the photographers have it;
 * hours pass; "gone"; the museum closes, police search with lanterns; the news spreads; the archival
 * photograph of the bare wall; the reopening, and crowds queueing to look at nothing.
 * All shot boundaries are phrase starts (scene-relative frames from timeline.json).
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {Box, Cyl, Stage3D, camAt, handheld, lerp, mat, prog, smooth, type V3} from '../../../src/library/three/core';
import {CAST3D, Person3D, idle, walk, walkAlong, mixPose, overPose, HANDS_BEHIND, PEER, POINT, SHRUG, ARMS_CROSSED, EXAMINE, visitor1911, type Look, type Pose} from '../../../src/library/three/Person3D';
import {GrandeGalerie, MONA_SPOT, SalonCarre} from '../../../src/library/three/env/Louvre';
import {PressRoom} from '../../../src/library/three/env/PressRoom';
import {Lantern} from '../../../src/library/three/props';
import {Archival, ArchiveTag, DateCard, Dip, Grade, LowerThird, P, Paper, Provenance, Slam} from '../art/look';
import {phraseIn} from '../art/sync';

/** Louis Béroud (1852–1930), painter: grey-bearded, in a dark suit and homburg (reconstruction, no likeness). */
const BEROUD: Look = {
  id: 'beroud',
  h: 1.72,
  build: 1.05,
  skin: '#e0ae90',
  hair: '#9a948a',
  hairStyle: 'receding',
  stache: 'walrus',
  stacheColor: '#a8a298',
  beard: 'short',
  jaw: 0.6,
  outfit: {kind: 'suit', top: '#2a2a30', bottom: '#2a2a30', shirt: '#ece6da', tie: '#5a1c1c', shoes: '#141010', hem: 0.32},
  hat: {kind: 'homburg', color: '#2a2620', band: '#111'},
};

/** Painter's sketching easel with a primed canvas (local prop). */
const SketchEasel: React.FC<{position?: V3; rotY?: number}> = ({position, rotY = 0}) => {
  const w = mat('#6a4a2a', 0.7);
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      <Box s={[0.04, 1.7, 0.04]} position={[-0.28, 0.85, 0]} rotation={[-0.1, 0, 0.1]} m={w} />
      <Box s={[0.04, 1.7, 0.04]} position={[0.28, 0.85, 0]} rotation={[-0.1, 0, -0.1]} m={w} />
      <Box s={[0.04, 1.7, 0.04]} position={[0, 0.8, 0.38]} rotation={[0.3, 0, 0]} m={w} />
      <Box s={[0.7, 0.04, 0.08]} position={[0, 0.95, -0.05]} m={w} />
      <Box s={[0.6, 0.48, 0.03]} position={[0, 1.22, -0.07]} rotation={[-0.1, 0, 0]} m={mat('#e8e0cc', 0.9)} />
      {/* a few sketched strokes */}
      <Box s={[0.3, 0.01, 0.005]} position={[-0.05, 1.3, -0.05]} rotation={[-0.1, 0, 0.2]} m={mat('#5a3a2a', 0.9)} />
      <Box s={[0.22, 0.01, 0.005]} position={[0.08, 1.16, -0.05]} rotation={[-0.1, 0, -0.1]} m={mat('#6a2420', 0.9)} />
    </group>
  );
};

const crowdSpot = (i: number): V3 => {
  const row = Math.floor(i / 6);
  const col = i % 6;
  return [-2.3 + col * 0.92 + (row % 2) * 0.42 + Math.sin(i * 2.3) * 0.12, 0, -6.05 + row * 0.85 + Math.cos(i * 1.7) * 0.1];
};

export const S05Wall: React.FC = () => {
  const at = (i: number) => phraseIn('wall', i);
  const A = {
    morning: 0,
    missing: at(1),
    panic: at(2),
    photo: at(3),
    away: at(4),
    hours: at(5),
    gone: at(6),
    closed: at(7),
    police: at(8),
    searched: at(9),
    news: at(10),
    stolen: at(11),
    remarkable: at(12),
    empty: at(13),
    reopened: at(14),
    crowds: at(15),
    notLooking: at(16),
    nothing: at(17),
    sights: at(18),
    end: phraseIn('wall', 18, 'end') + 1,
  };

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. "The following morning…" — Béroud sets up his easel facing the Salon Carré's north wall */}
      <Shot from={A.morning} to={A.panic - 2} fadeIn={10} fadeOut={0} blur={false}>
        {(t, d) => {
          const k = smooth(prog(t, 0, 70));
          const w = walkAlong([-3.2, 0, -3.2], [-0.9, 0, -4.4], k);
          const look = prog(t, A.missing - 10, A.missing + 20);
          const pose: Pose = k < 1 ? walk(w.ph, 0.9) : mixPose(idle(t, 3), overPose(idle(t, 3), {head: [-0.1, 0, 0]}), look);
          return (
            <Grade era="film">
              <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [-3.6, 1.5, -0.6], look: [-0.6, 1.4, -6.5], fov: 36}, {t: A.missing, pos: [-2.6, 1.55, -1.8], look: [-0.2, 1.5, -7.2], fov: 32}, {t: d, pos: [-1.6, 1.6, -2.8], look: [0, 1.6, -7.4], fov: 24}]), t, 0.005)} bg="#0c0a09">
                <SalonCarre mode="day" hooks />
                <SketchEasel position={[-1.3, 0, -4.9]} rotY={Math.PI + 0.25} />
                <Person3D look={BEROUD} pose={pose} position={w.pos} rotY={k < 1 ? w.rotY : lerp(w.rotY, Math.PI + 0.2, smooth(prog(t, 70, 90)))} expr={{brow: look * 0.6, gazeX: 0.3 * look}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="TUESDAY, 22 AUGUST 1911" place="THE LOUVRE · SALON CARRÉ" from={A.morning + 8} to={A.missing - 4} y={120} />
      <LowerThird name="LOUIS BÉROUD" sub="PAINTER · CAME TO PAINT THE ROOM" from={A.missing + 6} to={A.panic - 6} />

      {/* B. "There was no immediate panic." — a guard strolls up, looks, shrugs */}
      <Shot from={A.panic - 2} to={A.photo - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => {
          const k = smooth(prog(t, 0, 40));
          const w = walkAlong([2.4, 0, -3.6], [0.6, 0, -5.2], k);
          const shrug = smooth(prog(t, 46, 60)) * (1 - smooth(prog(t, 78, 94)));
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-1.6, 1.45, -2.2], look: [0.2, 1.4, -5.6], fov: 34}, {t: d, pos: [-1.3, 1.45, -2.6], look: [0.2, 1.4, -5.6], fov: 31}])} bg="#0c0a09">
                <SalonCarre mode="day" hooks />
                <SketchEasel position={[-1.3, 0, -4.9]} rotY={Math.PI + 0.25} />
                <Person3D look={BEROUD} pose={overPose(idle(t, 3), POINT, smooth(prog(t, 20, 34)) * (1 - smooth(prog(t, 56, 70))))} position={[-0.9, 0, -4.4]} rotY={0.6} expr={{brow: 0.5}} />
                <Person3D look={CAST3D.guard} pose={k < 1 ? walk(w.ph, 0.8) : overPose(overPose(idle(t, 5), HANDS_BEHIND), SHRUG, shrug)} position={w.pos} rotY={k < 1 ? w.rotY : lerp(w.rotY, -0.9, smooth(prog(t, 40, 54)))} expr={{brow: 0.3 * shrug, smile: 0.2}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* C. "…assumed it had been taken for photography or restoration… taken away" — a photographer's studio camera */}
      <Shot from={A.photo - 2} to={A.hours - 2} fadeIn={0} fadeOut={8}>
        {(t, d) => (
          <Grade era="sepia">
            <Stage3D cam={camAt(t, [{t: 0, pos: [1.8, 1.5, -2.4], look: [0, 1.45, -6.8], fov: 34}, {t: d, pos: [1.3, 1.55, -3.4], look: [0, 1.5, -7.2], fov: 30}])} bg="#0c0a09">
              <SalonCarre mode="day" hooks />
              <StudioCamera position={[0.2, 0, -4.6]} rotY={Math.PI} t={t} />
              <Person3D look={CAST3D.guard} pose={overPose(idle(t, 5), HANDS_BEHIND)} position={[-1.2, 0, -5.4]} rotY={0.5} expr={{smile: 0.25}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="AT THE PHOTOGRAPHERS?" sub="THE GUARDS' FIRST ASSUMPTION" at={A.photo + 10} to={A.away - 4} y={130} size={92} color={P.paper} />
      <Slam text="…OR RESTORATION?" at={A.away + 2} to={A.hours - 6} y={130} size={92} color={P.paper} />

      {/* D. "Hours passed." — Béroud waits, the light swings across the floor, visitors blur past */}
      <Shot from={A.hours - 2} to={A.gone} fadeIn={8} fadeOut={0} blur={false}>
        {(t, d) => {
          const lap = t / d;
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [3.4, 2.6, 1.2], look: [-0.6, 0.9, -5], fov: 44}, {t: d, pos: [3.0, 2.4, 0.6], look: [-0.6, 0.9, -5], fov: 42}])} bg="#0c0a09">
                <SalonCarre mode={lap < 0.5 ? 'day' : 'dusk'} hooks />
                <SketchEasel position={[-1.3, 0, -4.9]} rotY={Math.PI + 0.25} />
                <Person3D look={BEROUD} pose={overPose(idle(t * 0.5, 3), ARMS_CROSSED)} position={[-0.9, 0, -4.4]} rotY={Math.PI + 0.4 + Math.sin(t * 0.05) * 0.4} expr={{brow: -0.2}} />
                {[0, 1, 2].map((i) => {
                  const kk = ((t * 0.035 + i * 0.37) % 1 + 1) % 1;
                  const v = walkAlong(i % 2 ? [6.5, 0, -1 - i] : [-6.5, 0, -1.5 - i * 0.6], i % 2 ? [-6.5, 0, -1.4 - i] : [6.5, 0, -2 - i * 0.6], kk);
                  return <Person3D key={i} look={visitor1911(60 + i)} pose={walk(v.ph * 2)} position={v.pos} rotY={v.rotY} lo />;
                })}
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="HOURS PASS" place="THE PAINTER IS STILL WAITING" from={A.hours + 6} to={A.gone - 4} y={120} />

      {/* E. "Gone." — hard on the four hooks */}
      <Shot from={A.gone} to={A.closed - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.66, -5.6], look: [0, 1.66, -7.5], fov: 34}, {t: d, pos: [0, 1.66, -6.2], look: [0, 1.66, -7.5], fov: 32}])} bg="#0c0a09">
              <SalonCarre mode="dusk" hooks />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="GONE" at={A.gone + 2} to={A.closed - 2} y={330} size={210} color={P.red} />

      {/* F. "The museum was closed. Police arrived." — the detective and officers stride in through the east door */}
      <Shot from={A.closed - 2} to={A.searched - 2} fadeIn={0} fadeOut={6}>
        {(t, d) => {
          const cops = [
            {look: CAST3D.detective, from: [7.6, 0, 0.2] as V3, to: [1.4, 0, -4.8] as V3, delay: 0},
            {look: CAST3D.police, from: [7.6, 0, -0.6] as V3, to: [2.4, 0, -4.2] as V3, delay: 10},
            {look: CAST3D.police, from: [7.6, 0, 0.8] as V3, to: [2.6, 0, -3.1] as V3, delay: 18},
          ];
          return (
            <Grade era="film">
              <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [-2.6, 1.7, 2.4], look: [4, 1.4, -1.4], fov: 40}, {t: d, pos: [-2.4, 1.65, 1.2], look: [1.2, 1.4, -4.2], fov: 36}]), t, 0.006)} bg="#0c0a09">
                <SalonCarre mode="dusk" hooks />
                <Person3D look={CAST3D.guard} pose={overPose(idle(t, 5), HANDS_BEHIND)} position={[-0.6, 0, -5.4]} rotY={0.9} />
                {cops.map((c, i) => {
                  const k = smooth(prog(t, A.police - A.closed + c.delay - 20, A.police - A.closed + c.delay + 60));
                  if (k <= 0) return null;
                  const w = walkAlong(c.from, c.to, k);
                  return <Person3D key={i} look={c.look} pose={k < 1 ? walk(w.ph, 1) : overPose(idle(t, i), i === 0 ? EXAMINE : HANDS_BEHIND, 0.6)} position={w.pos} rotY={k < 1 ? w.rotY : Math.PI + 0.3} expr={{brow: -0.5}} />;
                })}
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="THE LOUVRE CLOSES" place="IT STAYS SHUT FOR A WEEK" from={A.closed + 4} to={A.searched - 6} y={120} />

      {/* G. "Rooms were searched." — lanterns down the dark Grande Galerie */}
      <Shot from={A.searched - 2} to={A.news - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => {
          const k = t / d;
          return (
            <Grade era="night">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-1.6, 1.5, -6], look: [0.6, 1.2, -22], fov: 36}, {t: d, pos: [-1.4, 1.5, -9.5], look: [0.6, 1.2, -24], fov: 34}])} bg="#030304" fog={['#05060a', 10, 40]}>
                <GrandeGalerie mode="dusk" len={50} />
                {[0, 1, 2].map((i) => {
                  const w = walkAlong([-2.4 + i * 2.4, 0, -14 - i * 2], [-2.6 + i * 2.6, 0, -24 - i * 2], k * 0.9);
                  return <Person3D key={i} look={i === 1 ? CAST3D.detective : CAST3D.police} pose={overPose(walk(w.ph, 0.7), {rSh: [-0.9, 0, -0.2], rEl: [-0.6, 0, 0]})} position={w.pos} rotY={w.rotY} attach={{rHand: <Lantern position={[0, -0.12, 0.05]} on={1} />}} lo />;
                })}
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* H. "News began spreading… a masterpiece stolen" — the presses run; front pages */}
      <Shot from={A.news - 2} to={A.remarkable - 2} fadeIn={6} fadeOut={8}>
        {(t, d) => (
          <Grade era="sepia">
            <Stage3D cam={camAt(t, [{t: 0, pos: [3.6, 2.2, 3.2], look: [0, 1.1, -2], fov: 40}, {t: d, pos: [2.2, 1.8, 2.0], look: [0, 1.1, -2], fov: 36}])} bg="#0c0a09">
              <PressRoom t={t} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Paper masthead="LE MATIN" date="23 AOÛT 1911" headline="La Joconde volée au Louvre" at={A.news + 20} to={A.remarkable - 4} x={520} y={500} rot={-7} w={560} />
      <Paper masthead="EXCELSIOR" date="23 AOÛT 1911" headline="Disparue !" at={A.news + 42} to={A.remarkable - 4} x={1400} y={480} rot={6} w={540} />
      <Paper masthead="THE NEW YORK HERALD" date="AUG. 23, 1911" headline="Mona Lisa stolen from the Louvre" at={A.stolen - 8} to={A.remarkable - 4} x={960} y={560} rot={-2} w={640} />
      <Slam text="STOLEN" at={A.stolen + 30} to={A.remarkable - 4} y={110} size={150} color={P.red} />

      {/* I. "The most remarkable part… the empty wall" — the real photograph */}
      <Shot from={A.remarkable - 2} to={A.reopened - 2} fadeIn={10} fadeOut={8} blur={false}>
        {() => <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #2a2218, #0a0806 75%)'}} />}
      </Shot>
      <Archival file="empty-wall-1911.jpg" caption="The Salon Carré wall after the theft, 1911: four iron hooks" from={A.remarkable + 4} to={A.reopened - 2} x={960} y={420} w={520} h={680} fit="cover" zoom={0.08} />
      <ArchiveTagWindow from={A.remarkable} to={A.reopened - 2} />

      {/* J. "When the Louvre reopened… crowds" — they file in toward the hooks */}
      <Shot from={A.reopened - 2} to={A.notLooking - 2} fadeIn={8} fadeOut={0} blur={false}>
        {(t, d) => {
          const n = Math.round(lerp(3, 14, smooth(prog(t, 0, d * 0.8))));
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.4, 2.6, 2.6], look: [0, 1.4, -7], fov: 40}, {t: d, pos: [0.2, 2.1, 0.2], look: [0, 1.5, -7], fov: 38}])} bg="#0c0a09">
                <SalonCarre mode="day" hooks />
                {Array.from({length: 14}, (_, i) => {
                  if (i >= n) return null;
                  const spot = crowdSpot(i);
                  const ent = smooth(prog(t, (i * d * 0.8) / 14, (i * d * 0.8) / 14 + 50));
                  const src: V3 = [i % 2 ? 7.4 : -7.4, 0, -0.2 + (i % 3) * 0.4];
                  const w = walkAlong(src, spot, ent);
                  const pose = ent < 1 ? walk(w.ph, 0.9) : overPose(idle(t, i * 3), i % 4 === 0 ? PEER : i % 4 === 1 ? HANDS_BEHIND : {head: [-0.1, 0, 0]});
                  return <Person3D key={i} look={visitor1911(100 + i)} pose={pose} position={w.pos} rotY={ent < 1 ? w.rotY : Math.PI + Math.sin(i) * 0.15} lo={i > 5} />;
                })}
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="ONE WEEK LATER" place="TUESDAY, 29 AUGUST 1911 · THE LOUVRE REOPENS" from={A.reopened + 6} to={A.crowds + 70} y={120} />
      <Slam text="CROWDS" sub="QUEUEING TO SEE THE GAP" at={A.crowds + 72} to={A.notLooking - 4} y={110} size={120} color={P.goldHot} />

      {/* K. "They weren't looking at the Mona Lisa. They were looking at nothing." — from the wall, out at their faces */}
      <Shot from={A.notLooking - 2} to={A.sights - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.1, 1.62, -7.2], look: [0, 1.5, -4.5], fov: 40}, {t: d, pos: [0.0, 1.62, -7.1], look: [0, 1.52, -4.5], fov: 33}])} bg="#0c0a09">
              <SalonCarre mode="day" hooks />
              {Array.from({length: 12}, (_, i) => {
                const spot = crowdSpot(i);
                return (
                  <Person3D
                    key={i}
                    look={visitor1911(100 + i)}
                    pose={overPose(idle(t, i * 3), i % 4 === 0 ? PEER : i % 4 === 1 ? HANDS_BEHIND : i % 4 === 2 ? EXAMINE : {head: [-0.05, 0, 0]}, i % 4 === 2 ? 0.4 : 1)}
                    position={spot}
                    rotY={Math.PI + Math.sin(i) * 0.12}
                    expr={{gazeY: 0.1, brow: 0.3 + 0.2 * Math.sin(i), blink: (t + i * 17) % 90 < 4 ? 1 : 0}}
                    lo={i > 5}
                  />
                );
              })}
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="NOTHING" at={A.nothing + 4} to={A.sights - 4} y={110} size={170} color={P.paper} />

      {/* L. "…one of the most talked-about sights in Paris" — crane up and back over the crowd and the bare wall */}
      <Shot from={A.sights - 2} to={A.end} fadeIn={0} fadeOut={14}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.9, -1.6], look: [0, 1.5, -7.5], fov: 38}, {t: d, pos: [0, 5.4, 4.6], look: [0, 1.3, -6.5], fov: 46, ease: 'smooth'}])} bg="#0c0a09">
              <SalonCarre mode="day" hooks />
              {Array.from({length: 20}, (_, i) => {
                const spot = crowdSpot(i);
                return <Person3D key={i} look={visitor1911(100 + i)} pose={overPose(idle(t, i * 3), i % 3 === 0 ? PEER : HANDS_BEHIND)} position={spot} rotY={Math.PI + Math.sin(i) * 0.15} lo />;
              })}
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="THE EMPTY WALL" sub="ONE OF THE MOST TALKED-ABOUT SIGHTS IN PARIS" at={A.sights + 20} to={A.end - 6} y={120} size={110} color={P.goldHot} />
      <Dip at={A.end - 14} len={14} />
    </AbsoluteFill>
  );
};

/** A big wooden bellows camera on a tripod (the Louvre's photographers were allowed to take works away to shoot them). */
const StudioCamera: React.FC<{position?: V3; rotY?: number; t: number}> = ({position, rotY = 0, t}) => {
  const wood = mat('#6a4424', 0.55);
  const brass = mat('#b08a40', 0.3, 0.9);
  const black = mat('#111', 0.7);
  const cloth = Math.sin(t * 0.08) * 0.03;
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return <Box key={i} s={[0.04, 1.45, 0.04]} position={[Math.sin(a) * 0.28, 0.7, Math.cos(a) * 0.28]} rotation={[Math.cos(a) * 0.2, 0, -Math.sin(a) * 0.2]} m={wood} />;
      })}
      <Box s={[0.36, 0.06, 0.5]} position={[0, 1.42, 0]} m={wood} />
      <Box s={[0.34, 0.34, 0.06]} position={[0, 1.62, -0.2]} m={wood} />
      <Box s={[0.3, 0.3, 0.32]} position={[0, 1.62, 0.0]} m={black} />
      <Box s={[0.24, 0.24, 0.06]} position={[0, 1.62, 0.2]} m={wood} />
      <Cyl r={0.06} h={0.12} position={[0, 1.62, 0.28]} rotation={[Math.PI / 2, 0, 0]} m={brass} />
      {/* focusing cloth */}
      <Box s={[0.42, 0.5 + cloth, 0.02]} position={[0, 1.5, -0.25]} rotation={[0.1, 0, 0]} m={mat('#1a1614', 0.95)} />
    </group>
  );
};

const ArchiveTagWindow: React.FC<{from: number; to: number}> = ({from, to}) => (
  <Shot from={from} to={to} fadeIn={6} fadeOut={6} blur={false}>
    {() => <ArchiveTag />}
  </Shot>
);
