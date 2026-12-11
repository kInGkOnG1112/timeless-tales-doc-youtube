/**
 * Scene 7 — TWO YEARS OF SILENCE (September 1911 → late 1913).
 * Peruggia's ordinary life in a small Paris room; the trunk and its reported false bottom; 28 months on the
 * calendar; the police visit that found nothing; Europe searching while the painting sat a few metres away;
 * packing it up, the journey to Florence, and the decision to sell.
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {Box, Stage3D, camAt, handheld, lerp, mat, prog, smooth, type V3} from '../../../src/library/three/core';
import {CAST3D, Person3D, idle, walk, walkAlong, overPose, mixPose, SIT, CROUCH, LOWER, HANDS_BEHIND, ARMS_CROSSED, EXAMINE, type Pose} from '../../../src/library/three/Person3D';
import {Apartment, TRUNK_SPOT, type ApartmentMode} from '../../../src/library/three/env/Apartment';
import {TrainCompartment, TRAIN_SEAT_L} from '../../../src/library/three/env/Train';
import {Trunk} from '../../../src/library/three/props';
import {MonaPanel} from '../../../src/library/three/Painting3D';

/** The bare panel lifted out of the trunk (k = 0 lying in the bottom, 1 raised and tilted toward camera). */
const LiftedPanel: React.FC<{k: number}> = ({k}) => (
  <MonaPanel position={[TRUNK_SPOT[0], lerp(0.09, 0.72, k), TRUNK_SPOT[2] + lerp(0, 0.12, k)]} rotation={[lerp(-Math.PI / 2, -0.45, k), 0, 0]} scale={0.98} />
);
import {DateCard, Dip, Grade, P, Paper, Provenance, Slam} from '../art/look';
import {EuropeMap} from '../art/europe';
import {MonthCalendar} from '../art/calendar';
import {phraseIn} from '../art/sync';

const PER = CAST3D.peruggiaCivil;
const TS = TRUNK_SPOT;
/** Writing in a notebook held at chest height (left hand holds, right hand writes). */
const WRITE: Pose = {lSh: [-0.75, 0.3, 0.1], lEl: [-1.2, 0, 0], rSh: [-0.65, -0.25, -0.1], rEl: [-1.35, 0, 0], head: [0.3, 0, 0], chest: [0.12, 0, 0]};
const notebook = <Box s={[0.14, 0.02, 0.2]} position={[0, -0.08, 0.04]} m={mat('#3a2a1c', 0.8)} />;

export const S07Silence: React.FC = () => {
  const at = (i: number) => phraseIn('silence', i);
  const A = {
    ordinary: 0,
    hidden: at(1),
    trunk: at(2),
    years: at(3),
    paris: at(4),
    questioned: at(5),
    failed: at(6),
    absurd: at(7),
    europe: at(8),
    theories: at(9),
    lovers: at(10),
    quietly: at(11),
    home: at(12),
    late1913: at(13),
    decision: at(14),
    sell: at(15),
    end: phraseIn('silence', 15, 'end') + 27,
  };

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. "Meanwhile, Peruggia was living a surprisingly ordinary life." — morning in his room */}
      <Shot from={A.ordinary} to={A.hidden - 2} fadeIn={12} fadeOut={0} blur={false}>
        {(t, d) => {
          const k = smooth(prog(t, 20, 90));
          const w = walkAlong([0.1, 0, 1.5], [-1.1, 0, -0.45], k);
          const sat = smooth(prog(t, 90, 108));
          return (
            <Grade era="warm">
              <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [1.6, 1.55, 1.9], look: [-0.6, 1.1, -1.0], fov: 42}, {t: d, pos: [1.0, 1.45, 1.4], look: [-0.9, 1.0, -1.1], fov: 38}]), t, 0.004)} bg="#0c0a09">
                <Apartment mode="morning" />
                <Trunk position={TS} />
                <Person3D look={PER} pose={k < 1 ? walk(w.ph, 0.85) : mixPose(idle(t, 2), overPose(SIT, {rSh: [-0.6, 0, -0.1], rEl: [-1.3, 0, 0]}), sat)} position={k < 1 ? w.pos : [-1.1, 0, lerp(-0.45, -0.62, sat)]} rotY={k < 1 ? w.rotY : Math.PI} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="1911 – 1913" place="A ROOM ON RUE DE L'HÔPITAL-SAINT-LOUIS · PARIS" from={A.ordinary + 14} to={A.hidden - 6} y={120} />

      {/* B. "The painting was hidden in his apartment, reportedly inside a trunk with a concealed compartment." */}
      <Shot from={A.hidden - 2} to={A.years - 2} fadeIn={0} fadeOut={8}>
        {(t, d) => {
          const tt = A.trunk - A.hidden;
          const open = smooth(prog(t, tt + 4, tt + 30));
          const fb = smooth(prog(t, tt + 34, tt + 62));
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [TS[0] - 1.6, 1.5, TS[2] + 2.0], look: [TS[0], 0.35, TS[2]], fov: 40}, {t: tt, pos: [TS[0] - 0.6, 1.5, TS[2] + 1.5], look: [TS[0], 0.3, TS[2]], fov: 38}, {t: d, pos: [TS[0] - 0.15, 1.45, TS[2] + 1.75], look: [TS[0], 0.5, TS[2]], fov: 38}])} bg="#0c0a09">
                <Apartment mode="day" />
                <Trunk position={TS} open={open} falseBottom={fb} />
                <LiftedPanel k={smooth(prog(t, tt + 66, tt + 96))} />
                <Person3D look={PER} pose={overPose(CROUCH, {lSh: [-0.9, 0.2, 0.2], lEl: [-0.5, 0, 0], rSh: [-0.9 - open * 0.4, -0.2, -0.2], rEl: [-0.5, 0, 0], head: [0.35, 0, 0]})} position={[TS[0] - 0.75, 0, TS[2] + 0.05]} rotY={Math.PI / 2} expr={{brow: -0.2}} />
              </Stage3D>
              <Provenance text="DRAMATIZED RECONSTRUCTION · AS REPORTED" />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="A FALSE BOTTOM" sub="AS IT WAS REPORTED" at={A.trunk + 70} to={A.years - 6} y={110} size={100} color={P.goldHot} />

      {/* C. "For more than two years… still in Paris." — the room through the seasons, the calendar tearing away */}
      <Shot from={A.years - 2} to={A.questioned - 2} fadeIn={8} fadeOut={6}>
        {(t, d) => {
          const modes: ApartmentMode[] = ['morning', 'day', 'night'];
          const mode = modes[Math.floor(t / 26) % 3];
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.9, 2.3, 1.9], look: [-0.2, 0.7, -1.0], fov: 44}, {t: d, pos: [1.7, 2.2, 1.5], look: [-0.2, 0.7, -1.0], fov: 42}])} bg="#0c0a09">
                <Apartment mode={mode} candle={mode === 'night' ? 1 : 0} />
                <Trunk position={TS} />
                <Person3D look={PER} pose={mode === 'night' ? overPose(SIT, ARMS_CROSSED) : overPose(SIT, {rSh: [-0.6, 0, -0.1], rEl: [-1.3, 0, 0]})} position={[-1.1, 0, -0.62]} rotY={Math.PI} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <MonthCalendar from={A.years} to={A.questioned - 4} flipFrom={A.years + 14} flipTo={A.paris + 30} x={1440} y={400} />
      <Slam text="STILL IN PARIS" at={A.paris + 8} to={A.questioned - 6} y={110} size={110} color={P.paper} />

      {/* D1. "The police had even questioned him…" — the door opens; a detective and an officer step in */}
      <Shot from={A.questioned - 2} to={A.failed - 2} fadeIn={6} fadeOut={0} blur={false}>
        {(t, d) => {
          const door = smooth(prog(t, 6, 26));
          const kd = smooth(prog(t, 18, 64));
          const ko = smooth(prog(t, 30, 74));
          const wd = walkAlong([2.9, 0, 0.0], [1.6, 0, 1.15], kd);
          const wo = walkAlong([2.9, 0, 0.0], [2.05, 0, 1.6], ko);
          const up = smooth(prog(t, 10, 30));
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-1.6, 1.6, 2.0], look: [1.6, 1.2, -0.3], fov: 42}, {t: d, pos: [-1.4, 1.55, 1.7], look: [1.2, 1.2, -0.2], fov: 38}])} bg="#0c0a09">
                <Apartment mode="day" door={door} />
                <Trunk position={TS} />
                <Person3D look={PER} pose={mixPose(SIT, overPose(idle(t, 2), {...HANDS_BEHIND, head: [0.05, 0, 0]}), up)} position={[lerp(-1.1, -0.9, up), 0, lerp(-0.62, -0.2, up)]} rotY={lerp(Math.PI, Math.PI / 2 + 0.3, up)} expr={{brow: 0.2, smile: 0.1}} />
                {kd > 0 && <Person3D look={CAST3D.detective} pose={kd < 1 ? walk(wd.ph, 0.9) : overPose(idle(t, 3), WRITE)} position={wd.pos} rotY={kd < 1 ? wd.rotY : -Math.PI / 2 - 0.25} attach={{lHand: notebook}} />}
                {ko > 0 && <Person3D look={CAST3D.police} pose={ko < 1 ? walk(wo.ph, 0.9) : overPose(idle(t, 4), HANDS_BEHIND)} position={wo.pos} rotY={ko < 1 ? wo.rotY : -Math.PI / 2 - 0.4} />}
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="QUESTIONED" place="A ROUTINE CHECK OF FORMER LOUVRE WORKERS" from={A.questioned + 30} to={A.failed - 6} y={120} />

      {/* D2. "Yet they failed to discover the painting hidden in his room." — notes taken a step from the closed trunk */}
      <Shot from={A.failed - 2} to={A.absurd - 2} fadeIn={0} fadeOut={8}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [TS[0] - 0.9, 1.1, TS[2] + 2.1], look: [TS[0] + 0.3, 0.8, TS[2]], fov: 46}, {t: d, pos: [TS[0] - 0.8, 1.05, TS[2] + 1.8], look: [TS[0] + 0.3, 0.8, TS[2]], fov: 44}])} bg="#0c0a09">
              <Apartment mode="day" door={1} />
              <Trunk position={TS} />
              <Person3D look={CAST3D.detective} pose={overPose(idle(t, 3), WRITE)} position={[TS[0] + 0.55, 0, TS[2] + 0.55]} rotY={-Math.PI / 2 - 0.5} attach={{lHand: notebook}} expr={{brow: -0.3, gazeY: -0.6}} />
              <Person3D look={PER} pose={overPose(idle(t, 2), HANDS_BEHIND)} position={[TS[0] - 0.85, 0, TS[2] + 0.7]} rotY={Math.PI / 2 + 0.2} expr={{smile: 0.15}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="THEY FOUND NOTHING" at={A.failed + 20} to={A.absurd - 6} y={110} size={110} color={P.red} />

      {/* E. "Think about the absurdity… searching across Europe… theories… art lovers wondering" — split: the map | the trunk */}
      <Shot from={A.absurd - 2} to={A.quietly - 2} fadeIn={8} fadeOut={8}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [TS[0] - 0.6, 1.3, TS[2] + 2.4], look: [TS[0] - 0.95, 0.5, TS[2]], fov: 42}, {t: d, pos: [TS[0] - 0.6, 1.2, TS[2] + 2.0], look: [TS[0] - 0.9, 0.45, TS[2]], fov: 40}])} bg="#0c0a09">
              <Apartment mode="day" />
              <Trunk position={TS} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <EuropeMap
        from={A.absurd + 6}
        to={A.quietly - 2}
        x={0}
        y={0}
        w={960}
        h={1080}
        title="THE SEARCH"
        sub="1911 – 1913"
        cities={['paris', 'london', 'berlin', 'vienna', 'rome', 'florence', 'madrid', 'brussels', 'geneva', 'amsterdam']}
        pins={[
          {city: 'london', at: A.europe + 4},
          {city: 'berlin', at: A.europe + 14},
          {city: 'vienna', at: A.europe + 24},
          {city: 'brussels', at: A.europe + 32},
          {city: 'madrid', at: A.europe + 40},
          {city: 'geneva', at: A.europe + 48},
          {city: 'amsterdam', at: A.europe + 56},
          {city: 'rome', at: A.europe + 62},
        ]}
      />
      <Slam text="THE ABSURDITY" at={A.absurd + 4} to={A.europe - 4} y={110} size={96} color={P.paper} />
      <Paper masthead="LE MATIN" date="1912" headline="Partie pour l'Amérique ?" at={A.theories} to={A.lovers + 40} x={420} y={560} rot={-7} w={440} spin={false} />
      <Paper masthead="THE WORLD" date="1912" headline="A collector's secret?" at={A.theories + 18} to={A.lovers + 40} x={640} y={600} rot={5} w={440} spin={false} />
      <Slam text="WILL IT EVER COME BACK?" at={A.lovers + 44} to={A.quietly - 4} y={130} size={84} color={P.goldHot} />
      <DateCard date="MEANWHILE" place="THE TRUNK, A FEW METRES FROM HIS BED" from={A.europe + 10} to={A.lovers + 38} x={1440} y={120} />

      {/* F. "And the painting was sitting quietly in a small apartment." — night push to the trunk */}
      <Shot from={A.quietly - 2} to={A.home - 2} fadeIn={8} fadeOut={8}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-0.6, 1.9, 2.4], look: [TS[0], 0.3, TS[2]], fov: 44}, {t: d, pos: [TS[0] - 0.4, 1.3, TS[2] + 1.4], look: [TS[0], 0.3, TS[2]], fov: 36, ease: 'smooth'}])} bg="#030304">
              <Apartment mode="night" candle={1.5} />
              <Trunk position={TS} />
              <Person3D look={PER} pose={overPose(SIT, ARMS_CROSSED)} position={[-1.1, 0, -0.62]} rotY={Math.PI - 0.6} expr={{blink: (t % 80) < 5 ? 1 : 0}} />
            </Stage3D>
          </Grade>
        )}
      </Shot>

      {/* G. "But eventually, Peruggia decided it was time to take it home." — the panel checked one last time, the lid closed */}
      <Shot from={A.home - 2} to={A.late1913 - 2} fadeIn={8} fadeOut={8}>
        {(t, d) => {
          const fb = 1 - smooth(prog(t, 30, 60));
          const open = 1 - smooth(prog(t, 66, 92));
          return (
            <Grade era="warm">
              <Stage3D cam={camAt(t, [{t: 0, pos: [TS[0] + 0.3, 1.6, TS[2] + 2.1], look: [TS[0] - 0.4, 0.6, TS[2]], fov: 44}, {t: d, pos: [TS[0] + 0.2, 1.5, TS[2] + 1.8], look: [TS[0] - 0.4, 0.6, TS[2]], fov: 42}])} bg="#0c0a09">
                <Apartment mode="morning" />
                <Trunk position={TS} open={open} falseBottom={fb} />
                {open > 0.3 && <LiftedPanel k={1 - smooth(prog(t, 4, 30))} />}
                <Person3D look={PER} pose={overPose(LOWER, {head: [0.35, 0, 0], rSh: [-1.0 - open * 0.3, -0.1, -0.15], rEl: [-0.4, 0, 0]})} position={[TS[0] - 0.85, 0, TS[2] + 0.05]} rotY={Math.PI / 2} expr={{brow: -0.4}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="TIME TO TAKE IT HOME" at={A.home + 10} to={A.late1913 - 6} y={110} size={96} color={P.goldHot} />

      {/* H. "In late 1913, he traveled to Florence, Italy." — the route */}
      <Shot from={A.late1913 - 2} to={A.decision - 2} fadeIn={6} fadeOut={6} blur={false}>
        {() => <AbsoluteFill style={{background: '#0b0907'}} />}
      </Shot>
      <EuropeMap from={A.late1913} to={A.decision} cities={['paris', 'turin', 'milan', 'florence', 'rome', 'geneva']} route={{a: 'paris', b: 'florence', at: A.late1913 + 16, len: 70}} zoom={0.12} title="PARIS → FLORENCE" sub="LATE 1913 · BY TRAIN" />

      {/* I. "And he made a decision…" — the night train south, the trunk at his feet */}
      <Shot from={A.decision - 2} to={A.sell - 2} fadeIn={8} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [0.75, 1.3, 1.6], look: [-0.5, 1.0, -0.6], fov: 44}, {t: d, pos: [0.55, 1.25, 1.2], look: [-0.6, 1.05, -0.3], fov: 40}]), t, 0.004)} bg="#0c0a09">
              <TrainCompartment t={t + A.decision} dusk />
              <Trunk position={[0, 0, 0.35]} rotY={Math.PI / 2} />
              <Person3D look={PER} pose={overPose(SIT, {lSh: [-0.35, 0, 0.1], lEl: [-1.0, 0, 0], rSh: [-0.35, 0, -0.1], rEl: [-1.0, 0, 0], head: [0, -0.5 + 0.1 * Math.sin(t * 0.02), 0]})} position={TRAIN_SEAT_L} rotY={Math.PI / 2} expr={{gazeX: -0.6, brow: -0.2}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>

      {/* J. "He tried to sell the painting." — close on his face, the landscape running behind */}
      <Shot from={A.sell - 2} to={A.end} fadeIn={0} fadeOut={14}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.45, 1.2, 0.75], look: [-0.72, 1.12, 0.1], fov: 34}, {t: d, pos: [0.3, 1.18, 0.6], look: [-0.72, 1.12, 0.1], fov: 28}])} bg="#0c0a09">
              <TrainCompartment t={t + A.sell} dusk />
              <Person3D look={PER} pose={overPose(SIT, {lSh: [-0.35, 0, 0.1], lEl: [-1.0, 0, 0], rSh: [-0.35, 0, -0.1], rEl: [-1.0, 0, 0], head: [0.02, 0.15, 0]})} position={TRAIN_SEAT_L} rotY={Math.PI / 2} expr={{gazeX: 0.2, brow: -0.5, smile: 0.12}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="HE TRIED TO SELL IT" at={A.sell + 4} to={A.end - 4} y={110} size={110} color={P.red} />
      <Dip at={A.end - 14} len={14} />
    </AbsoluteFill>
  );
};
