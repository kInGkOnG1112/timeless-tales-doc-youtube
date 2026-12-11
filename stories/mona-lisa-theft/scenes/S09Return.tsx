/**
 * Scene 9 — THE RETURN (December 1913 – 1914).
 * The Uffizi showing, the farewell tour (Florence, Rome, Milan) and the homecoming to the Louvre in January 1914;
 * the crowds that once stared at an empty wall now stare at a celebrity; Peruggia's trial in Florence; a global icon.
 */
import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {Stage3D, camAt, handheld, lerp, prog, rng, smooth, type V3} from '../../../src/library/three/core';
import {CAST3D, Person3D, idle, walk, walkAlong, mixPose, overPose, HANDS_BEHIND, visitor1911, type Pose} from '../../../src/library/three/Person3D';
import {MonaLisa, MonaPanel} from '../../../src/library/three/Painting3D';
import {MONA_SPOT, SalonCarre} from '../../../src/library/three/env/Louvre';
import {Courtroom, EASEL_PANEL, Easel, UffiziRoom} from '../../../src/library/three/env/Italy';
import {Archival, ArchiveTag, DateCard, FlashFrame, Grade, Provenance, Slam} from '../art/look';
import {InfoCard, PhotoPlate, SplitLabel, TourMap} from '../art/kitC';
import {phraseIn} from '../art/sync';

const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const LOOK_UP: Pose = {head: [-0.14, 0, 0]};

/** A crowd standing in rows in front of a point (deterministic). */
const Crowd: React.FC<{n: number; seed: number; center: V3; r0: number; r1: number; spread: number; t: number; lo?: boolean; jostle?: number}> = ({n, seed, center, r0, r1, spread, t, lo = true, jostle = 1}) => {
  const r = rng('crowd' + seed);
  const people = Array.from({length: n}, (_, i) => {
    const a = (r() - 0.5) * spread;
    const d = lerp(r0, r1, r());
    const pos: V3 = [center[0] + Math.sin(a) * d, 0, center[2] + Math.cos(a) * d];
    return {pos, look: visitor1911(seed * 7 + i), s: i};
  });
  return (
    <>
      {people.map((p) => {
        const sway = Math.sin(t * 0.04 + p.s) * 0.04 * jostle;
        const pos: V3 = [p.pos[0] + sway, 0, p.pos[2]];
        return <Person3D key={p.s} look={p.look} pose={overPose(idle(t, p.s), LOOK_UP)} position={pos} rotY={face(pos, center)} lo={lo} />;
      })}
    </>
  );
};

export const S09Return: React.FC = () => {
  const at = (i: number) => phraseIn('return', i);
  const A = {
    sensation: 0,
    italy: at(1),
    louvre: at(2),
    noLonger: at(3),
    celebrity: at(4),
    wanted: at(5),
    fooled: at(6),
    center: at(7),
    crowds: at(8),
    papers: at(9),
    wall: at(10),
    bigger: at(11),
    obsession: at(12),
    tried: at(13),
    succeeded: at(14),
    helped: at(15),
    icon: at(16),
    end: 1816,
  };
  const M: V3 = MONA_SPOT;
  const CROWD_C: V3 = [M[0], 0, M[2]];

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. A sensation: the Uffizi showing, people pressing toward the easel */}
      <Shot from={A.sensation} to={A.italy - 2} fadeIn={12}>
        {(t, d) => (
          <Grade era="warm">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-2.6, 1.9, 3.2], look: [0, 1.3, -2.0], fov: 40}, {t: d, pos: [-1.5, 1.75, 2.2], look: [0, 1.35, -2.0], fov: 36}])} bg="#140e09">
              <UffiziRoom />
              <Easel position={[0, 0, -2.2]} />
              <MonaPanel position={EASEL_PANEL} rotation={[-0.1, 0, 0]} />
              <Crowd n={11} seed={3} center={[0, 0, -2.2]} r0={1.5} r1={3.6} spread={2.2} t={t} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <DateCard date="DECEMBER 1913" place="UFFIZI GALLERY · FLORENCE" from={A.sensation + 10} to={A.italy - 6} />

      {/* B. The farewell tour through Italy, then home to Paris */}
      <Shot from={A.italy - 2} to={A.louvre - 2} fadeIn={8} fadeOut={10} blur={false}>
        {() => (
          <TourMap
            from={A.italy}
            to={A.louvre + 8}
            stops={[
              {name: 'FLORENCE', xy: [1010, 440], at: A.italy + 8, note: 'UFFIZI'},
              {name: 'ROME', xy: [1120, 610], at: A.italy + 36, note: 'PALAZZO FARNESE'},
              {name: 'MILAN', xy: [880, 230], at: A.italy + 64, note: 'BRERA'},
              {name: 'PARIS', xy: [420, 150], at: A.italy + 92, note: 'THE LOUVRE'},
            ]}
          />
        )}
      </Shot>

      {/* C. 4 January 1914: the Louvre reopens the Salon Carré to the returning painting; visitors stream in */}
      <Shot from={A.louvre - 2} to={A.noLonger - 2}>
        {(t, d) => {
          const walkers = Array.from({length: 9}, (_, i) => {
            const x = -3 + (i % 5) * 1.4 + (i > 4 ? 0.6 : 0);
            const w = walkAlong([x, 0, 2.2 + (i % 3) * 0.9], [x * 0.5, 0, -3.6 - (i % 3) * 0.7], prog(t, i * 4, d + 90), i * 0.37);
            return {w, i};
          });
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [3.6, 2.4, 6.8], look: [0, 1.4, -6], fov: 44}, {t: d, pos: [2.6, 2.2, 5.2], look: [0, 1.5, -6.5], fov: 40}])} bg="#0c0a09">
                <SalonCarre mode="day" />
                <MonaLisa position={M} />
                <Person3D look={CAST3D.guard} pose={idle(t, 2)} position={[1.6, 0, -6.4]} rotY={-0.3} lo />
                {walkers.map(({w, i}) => (
                  <Person3D key={i} look={visitor1911(40 + i)} pose={walk(w.ph, 0.85)} position={w.pos} rotY={w.rotY} lo />
                ))}
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="4 JANUARY 1914" place="THE LOUVRE, PARIS" from={A.louvre + 6} to={A.noLonger - 6} />

      {/* D. No longer just another painting: push over the heads toward her */}
      <Shot from={A.noLonger - 2} to={A.celebrity - 2}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.4, 2.1, -1.0], look: [0, 1.6, -7.4], fov: 36}, {t: d, pos: [0.15, 1.9, -3.4], look: [0, 1.62, -7.4], fov: 30, ease: 'smooth'}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={M} />
              <Crowd n={14} seed={5} center={CROWD_C} r0={1.6} r1={4.2} spread={1.6} t={t} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>

      {/* E. A celebrity: flashbulbs */}
      <Shot from={A.celebrity - 2} to={A.wanted - 2} fadeIn={0}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [0.1, 1.64, -5.6], look: [0, 1.62, -7.44], fov: 30}, {t: d, pos: [0.05, 1.63, -6.0], look: [0, 1.62, -7.44], fov: 28}]), t, 0.004)} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={M} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <FlashFrame at={A.celebrity} dur={8} peak={0.85} />
      <FlashFrame at={A.celebrity + 22} dur={7} peak={0.6} />
      <FlashFrame at={A.celebrity + 40} dur={7} peak={0.7} />
      <Slam text="A CELEBRITY" at={A.celebrity + 2} to={A.wanted - 2} y={110} size={140} />

      {/* F1. Everyone wanted to see the painting that had vanished: faces in the crowd */}
      <Shot from={A.wanted - 2} to={A.fooled - 2} fadeIn={0}>
        {(t, d) => {
          const people = [0, 1, 2, 3];
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-1.3, 1.62, -5.4], look: [0.6, 1.5, -2.4], fov: 34}, {t: d, pos: [-0.8, 1.6, -5.4], look: [0.9, 1.5, -2.4], fov: 32}])} bg="#0c0a09">
                <SalonCarre mode="day" />
                {people.map((i) => {
                  const p: V3 = [-1.0 + i * 0.75, 0, -3.3 + (i % 2) * 0.55];
                  return <Person3D key={i} look={visitor1911(60 + i)} pose={overPose(idle(t, i), LOOK_UP)} position={p} rotY={face(p, CROWD_C)} expr={{brow: 0.4, gazeY: 0.3, mouth: i === 1 ? 0.2 : 0}} />;
                })}
                <Crowd n={10} seed={9} center={CROWD_C} r0={4.6} r1={7} spread={1.3} t={t} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="THE ONE THAT VANISHED" at={A.wanted + 4} to={A.fooled - 2} y={110} size={96} />

      {/* F2. ...that fooled the police */}
      <Shot from={A.fooled - 2} to={A.center - 2} fadeIn={0}>
        {(t, d) => {
          const p: V3 = [0.4, 0, -3.2];
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.0, 1.7, -4.6], look: [0.5, 1.55, -2.8], fov: 30}, {t: d, pos: [0.1, 1.68, -4.4], look: [0.5, 1.58, -2.8], fov: 28}])} bg="#0c0a09">
                <SalonCarre mode="day" />
                <Person3D look={CAST3D.detective} pose={overPose(idle(t, 3), LOOK_UP)} position={p} rotY={face(p, CROWD_C)} expr={{brow: -0.35, gazeY: 0.3}} />
                <Person3D look={visitor1911(71)} pose={overPose(idle(t, 6), LOOK_UP)} position={[-0.6, 0, -2.6]} rotY={face([-0.6, 0, -2.6], CROWD_C)} lo />
                <Person3D look={visitor1911(72)} pose={overPose(idle(t, 7), LOOK_UP)} position={[1.4, 0, -2.4]} rotY={face([1.4, 0, -2.4], CROWD_C)} lo />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="THE ONE THAT FOOLED THE POLICE" at={A.fooled + 4} to={A.center - 2} y={110} size={84} />

      {/* G. The centre of an international mystery: slow orbit around the painting and its admirers */}
      <Shot from={A.center - 2} to={A.crowds - 2}>
        {(t, d) => {
          const a = lerp(-0.7, 0.5, t / d);
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [Math.sin(a) * 5.5, 2.4, M[2] + Math.cos(a) * 5.5], look: [0, 1.4, M[2]], fov: 40, ease: 'linear'}, {t: d, pos: [Math.sin(a) * 5.5, 2.4, M[2] + Math.cos(a) * 5.5], look: [0, 1.4, M[2]], fov: 40}])} bg="#0c0a09">
                <SalonCarre mode="day" />
                <MonaLisa position={M} />
                <Crowd n={16} seed={11} center={CROWD_C} r0={1.5} r1={3.8} spread={1.8} t={t} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <InfoCard from={A.center + 10} to={A.crowds - 4} kicker="AUGUST 1911 – DECEMBER 1913" title="AN INTERNATIONAL MYSTERY" x={110} y={130} w={620} />

      {/* H. Crowds returned... and the newspapers */}
      <Shot from={A.crowds - 2} to={A.wall - 2}>
        {(t, d) => {
          const walkers = Array.from({length: 8}, (_, i) => {
            const w = walkAlong([-6 + i * 1.6, 0, 6 + (i % 2)], [-2.6 + i * 0.7, 0, -3.4 - (i % 3) * 0.5], prog(t, i * 3, d + 80), i * 0.3);
            return {w, i};
          });
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-5.8, 4.8, 6.4], look: [0, 1.0, -4], fov: 46}, {t: d, pos: [-4.8, 4.3, 5.6], look: [0, 1.0, -4.5], fov: 44}])} bg="#0c0a09">
                <SalonCarre mode="day" />
                <MonaLisa position={M} />
                <Crowd n={18} seed={13} center={CROWD_C} r0={1.6} r1={4.6} spread={1.8} t={t} />
                {walkers.map(({w, i}) => (
                  <Person3D key={i} look={visitor1911(90 + i)} pose={walk(w.ph, 0.8)} position={w.pos} rotY={w.rotY} lo />
                ))}
              </Stage3D>
              <AbsoluteFill style={{background: `rgba(0,0,0,${0.5 * smooth(prog(t, A.papers - A.crowds - 6, A.papers - A.crowds + 10))})`}} />
              <Provenance opacity={t < A.papers - A.crowds ? 1 : 0} />
            </Grade>
          );
        }}
      </Shot>
      <Archival file="excelsior-1914.jpg" caption="Excelsior (Paris), 1 January 1914: the Mona Lisa is back" from={A.papers} to={A.wall - 2} x={960} y={420} w={600} h={620} fit="contain" />
      <ArchiveTagWindow from={A.papers} to={A.wall - 2} />

      {/* I. The empty wall of 1911 vs. the crowd of 1914 */}
      <Shot from={A.wall - 2} to={A.obsession - 2}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-1.7, 1.9, -2.4], look: [-0.9, 1.5, -7.4], fov: 40}, {t: d, pos: [-1.6, 1.85, -2.9], look: [-0.85, 1.5, -7.4], fov: 38}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={M} />
              <Crowd n={14} seed={17} center={CROWD_C} r0={1.5} r1={3.6} spread={1.5} t={t} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <PhotoPlate file="empty-wall-1911.jpg" from={A.wall} to={A.obsession - 2} x={0} w={960} />
      <SplitLabel from={A.wall} to={A.obsession - 2} left="1911" leftSub="AN EMPTY WALL" right="1914" rightSub="A BIGGER CROWD" rightAt={A.bigger} />

      {/* J. A worldwide obsession: crane up over the packed room */}
      <Shot from={A.obsession - 2} to={A.tried - 2}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 2.2, 3.6], look: [0, 1.4, -6], fov: 42}, {t: d, pos: [0, 6.6, 5.6], look: [0, 0.8, -5], fov: 44, ease: 'smooth'}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={M} />
              <Crowd n={26} seed={19} center={CROWD_C} r0={1.5} r1={7.5} spread={1.9} t={t} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="A WORLDWIDE OBSESSION" at={A.obsession + 6} to={A.tried - 2} y={110} size={104} />

      {/* K. Tried in Florence, June 1914 */}
      <Shot from={A.tried - 2} to={A.succeeded - 2}>
        {(t, d) => {
          const dock: V3 = [2.6, 0, 0.1];
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-2.6, 2.4, 4.2], look: [0.8, 1.3, -1.6], fov: 44}, {t: d, pos: [-1.8, 2.2, 3.6], look: [1.0, 1.3, -1.4], fov: 40}])} bg="#140e09" exposure={1.55}>
                <Courtroom light={1.5} />
                {[-1.4, 0, 1.4].map((x, i) => (
                  <Person3D key={x} look={[CAST3D.detective, CAST3D.poggi, CAST3D.printer][i]} pose={idle(t, i + 2)} position={[x, 0.4, -3.85]} rotY={0} lo />
                ))}
                <Person3D look={CAST3D.peruggiaCivil} pose={mixPose(idle(t, 1), HANDS_BEHIND, 0.6)} position={dock} rotY={face(dock, [0, 0, -3.4])} />
                <Person3D look={CAST3D.police} pose={idle(t, 5)} position={[3.6, 0, -0.5]} rotY={face([3.6, 0, -0.5], [0, 0, -3])} lo />
                {[0, 1, 2, 3, 4].map((i) => (
                  <Person3D key={'p' + i} look={visitor1911(120 + i)} pose={overPose(idle(t, i), LOOK_UP)} position={[-3.4 + i * 0.6, 0, 2.0 + (i % 2)]} rotY={Math.PI} lo />
                ))}
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <InfoCard
        from={A.tried + 4}
        to={A.succeeded - 4}
        kicker="FLORENCE · JUNE 1914"
        title="THE TRIAL"
        x={110}
        y={130}
        w={640}
        lines={[
          {text: 'Sentenced to 1 year and 15 days', at: A.tried + 40},
          {text: 'Cut on appeal to about 7 months, which he had already served', at: A.tried + 80},
        ]}
      />

      {/* L. He failed to keep the painting... */}
      <Shot from={A.succeeded - 2} to={A.helped - 2}>
        {(t, d) => {
          const dock: V3 = [2.6, 0, 0.1];
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.5, 1.55, -1.3], look: [2.6, 1.42, 0.1], fov: 30}, {t: d, pos: [1.75, 1.52, -1.0], look: [2.6, 1.45, 0.1], fov: 26}])} bg="#140e09" exposure={1.55}>
                <Courtroom light={1.3} />
                <Person3D look={CAST3D.peruggiaCivil} pose={mixPose(idle(t, 1), HANDS_BEHIND, 0.6)} position={dock} rotY={face(dock, [0, 0, -3.4]) + 0.15} expr={{gazeY: -0.3, brow: -0.2, blink: t % 70 < 4 ? 1 : 0}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* M. ...but helped create something he never intended: the painting, lit, the crowd beyond */}
      <Shot from={A.helped - 2} to={A.icon - 2}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [2.4, 1.5, -5.2], look: [0, 1.62, -7.44], fov: 32}, {t: d, pos: [1.2, 1.6, -5.4], look: [0, 1.62, -7.44], fov: 30, ease: 'smooth'}])} bg="#0c0a09">
              <SalonCarre mode="dusk" />
              <MonaLisa position={M} />
              <Crowd n={8} seed={23} center={CROWD_C} r0={2.2} r1={3.6} spread={1.4} t={t} />
              <pointLight position={[0.5, 2.1, -6.6]} intensity={1.0} distance={3} color="#ffd9a0" />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>

      {/* N. A global icon */}
      <Shot from={A.icon - 2} to={A.end} fadeOut={0}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.05, 1.63, -5.9], look: [0, 1.62, -7.44], fov: 30}, {t: d, pos: [0.02, 1.62, -6.25], look: [0, 1.62, -7.44], fov: 28}])} bg="#0c0a09" exposure={lerp(1.25, 1.45, prog(t, 0, d))}>
              <SalonCarre mode="dusk" />
              <MonaLisa position={M} />
              <pointLight position={[0.3, 2.0, -6.5]} intensity={1.2} distance={3} color="#ffd9a0" />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="A GLOBAL ICON" at={A.icon + 2} to={A.end + 12} y={110} size={140} color="#ffe6b0" />
    </AbsoluteFill>
  );
};

/** Corner archival label only while the photo is up. */
const ArchiveTagWindow: React.FC<{from: number; to: number}> = ({from, to}) => {
  const f = useCurrentFrame();
  return f >= from && f < to ? <ArchiveTag /> : null;
};

