/**
 * Scene 3 — THE MAN BEHIND THE THEFT (2:01–2:58).
 * Vincenzo Peruggia, glazier: the workshop, the Louvre he knew, the glass he helped fit, and the belief that
 * drove him (presented as HIS belief, with the historical record set beside it).
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {Box, Stage3D, camAt, clamp01, handheld, lerp, mat, prog, smooth} from '../../../src/library/three/core';
import {CAST3D, HANDS_BEHIND, LOWER, Person3D, SIT, TYPE, idle, overPose, walk, walkAlong} from '../../../src/library/three/Person3D';
import {MonaLisa} from '../../../src/library/three/Painting3D';
import {GrandeGalerie, MONA_SPOT, SalonCarre} from '../../../src/library/three/env/Louvre';
import {Pane, ShadowBox, Workshop} from '../../../src/library/three/env/Interiors';
import {Chair} from '../../../src/library/three/props';
import {Grade, HoursClock, LowerThird, Provenance, Slam} from '../art/look';
import {MapItalyFrance, TwoSided} from '../art/map';
import {phraseIn} from '../art/sync';

export const S03Man: React.FC = () => {
  const at = (i: number) => phraseIn('man', i);
  const A = {
    immigrant: at(0),
    worked: at(1),
    glass: at(2),
    stranger: at(3),
    building: at(4),
    staff: at(5),
    routines: at(6),
    mounted: at(7),
    believed: at(8),
    napoleon: at(9),
    mind: at(10),
    homeland: at(11),
    debated: at(12),
    plan: at(13),
    tested: at(14),
    embarrass: at(15),
    end: phraseIn('man', 15, 'end') + 12,
  };

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. "Vincenzo Peruggia, an Italian immigrant…" — the glazier at his bench, seen across it */}
      <Shot from={0} to={A.worked - 2} fadeIn={10} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [1.4, 1.75, -2.8], look: [0, 1.35, -0.9], fov: 40}, {t: d, pos: [0.7, 1.6, -2.6], look: [0, 1.5, -0.95], fov: 32}])} bg="#0c0907">
              <Workshop />
              <Person3D look={CAST3D.peruggia} pose={overPose(idle(t, 1), LOWER, 0.7)} position={[0, 0, -0.95]} rotY={Math.PI} expr={{brow: -0.2, gazeY: -0.4}} />
              <Pane w={0.6} h={0.85} position={[0, 0.97, -1.45]} rotation={[-Math.PI / 2, 0, 0.1]} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <LowerThird name="VINCENZO PERUGGIA" sub="ITALIAN GLAZIER · BORN 1881, DUMENZA" from={A.immigrant + 20} to={A.worked - 6} y={640} />

      {/* B. "…who had previously worked at the Louvre." — carrying a pane through the galleries */}
      <Shot from={A.worked - 2} to={A.glass - 2} fadeIn={6} fadeOut={0} blur={false}>
        {(t, d) => {
          const w = walkAlong([3.2, 0, -14], [3.0, 0, -6], t / 120);
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-1.5, 1.7, -2.4], look: [3, 1.3, -12], fov: 36}, {t: d, pos: [-1.2, 1.7, -2.8], look: [3, 1.3, -9], fov: 34}])} bg="#0c0a09" fog={['#1a140e', 16, 50]}>
                <GrandeGalerie mode="day" len={40} />
                <Person3D look={CAST3D.peruggia} pose={overPose(walk(w.ph, 0.7), {lSh: [-0.6, 0.3, 0.1], lEl: [-1.1, 0, 0], rSh: [-0.6, -0.3, -0.1], rEl: [-1.1, 0, 0]})} position={w.pos} rotY={w.rotY} attach={{chest: <Pane w={0.55} h={0.8} position={[0, 0.05, 0.3]} />}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="HE HAD WORKED AT THE LOUVRE" at={A.worked + 6} to={A.glass - 4} y={120} size={84} />

      {/* C. "…employed by a company hired to install protective glass" — hands lower a pane into a shadow box */}
      <Shot from={A.glass - 2} to={A.stranger - 2} fadeIn={0} fadeOut={6} blur={false}>
        {(t, d) => {
          const k = smooth(prog(t, 20, d - 30));
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.3, 1.75, -1.0], look: [0, 0.98, -1.5], fov: 36}, {t: d, pos: [1.1, 1.6, -1.15], look: [0, 1.0, -1.5], fov: 32}])} bg="#0c0907">
                <Workshop />
                <ShadowBox position={[0, 0.98, -1.5]} rotation={[-Math.PI / 2, 0, 0]} glass={0} withFrame={false} />
                <Pane w={0.6} h={0.86} position={[0, lerp(1.35, 1.03, k), -1.5]} rotation={[-Math.PI / 2 + lerp(0.35, 0, k), 0, 0]} />
                <Person3D look={CAST3D.peruggia} pose={overPose(LOWER, {lSh: [-0.9 + 0.2 * k, 0.3, 0.15], rSh: [-0.9 + 0.2 * k, -0.3, -0.15]})} position={[0, 0, -0.95]} rotY={Math.PI} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="PROTECTIVE GLASS" sub="FITTED TO THE LOUVRE'S MASTERPIECES IN 1910–11" at={A.glass + 30} to={A.stranger - 4} y={120} size={92} />

      {/* D. "He wasn't a stranger." — his eyes follow a guard across the Salon Carré */}
      <Shot from={A.stranger - 2} to={A.building - 2} fadeIn={6} fadeOut={0} blur={false}>
        {(t, d) => {
          const gw = walkAlong([-6, 0, -6.0], [4, 0, -6.0], t / d);
          const yaw = Math.atan2(2.5, gw.pos[0] + 1);
          const head = clamp01((yaw - 0.3) / 1.6) * 0.7;
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.6, 1.62, -2.1], look: [-1, 1.6, -3.6], fov: 34}, {t: d, pos: [1.2, 1.62, -2.35], look: [-1, 1.62, -3.4], fov: 28}])} bg="#0c0a09">
                <SalonCarre mode="day" />
                <MonaLisa position={MONA_SPOT} />
                <Person3D look={CAST3D.peruggia} pose={overPose(idle(t, 4), {head: [0, head, 0]})} position={[-1, 0, -3]} rotY={Math.PI / 2} expr={{brow: -0.35, gazeX: lerp(-0.6, 0.6, head / 0.7)}} />
                <Person3D look={CAST3D.guard} pose={overPose(walk(gw.ph, 0.6), HANDS_BEHIND)} position={gw.pos} rotY={gw.rotY} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="NOT A STRANGER" at={A.stranger + 50} to={A.building - 4} y={120} size={100} />

      {/* E1. "He knew the building," — the long gallery, he crosses it without looking */}
      <Shot from={A.building - 2} to={A.staff - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => {
          const w = walkAlong([-2, 0, -4], [-1.5, 0, -16], t / 140);
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0, 5.5, -1.5], look: [0, 1, -20], fov: 50}, {t: d, pos: [0, 5.0, -3], look: [0, 1, -22], fov: 48}])} bg="#0c0a09" fog={['#1a140e', 18, 56]}>
                <GrandeGalerie mode="day" len={50} />
                <Person3D look={CAST3D.peruggia} pose={walk(w.ph, 0.8)} position={w.pos} rotY={w.rotY} />
              </Stage3D>
            </Grade>
          );
        }}
      </Shot>
      <Slam text="THE BUILDING" at={A.building} to={A.staff - 3} y={120} size={110} />

      {/* E2. "…how the staff worked," — two guards chat by a doorway */}
      <Shot from={A.staff - 2} to={A.routines - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [3.0, 1.6, 2.6], look: [6.3, 1.5, 0], fov: 34}, {t: d, pos: [3.4, 1.6, 2.2], look: [6.3, 1.5, 0], fov: 32}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <Person3D look={CAST3D.guard} pose={overPose(idle(t, 2), HANDS_BEHIND)} position={[6.2, 0, -0.5]} rotY={-Math.PI / 2 + 0.6} />
              <Person3D look={{...CAST3D.guard, id: 'guard2', stache: 'brush', h: 1.7}} pose={overPose(idle(t, 6), {rSh: [-0.5 - 0.3 * Math.abs(Math.sin(t * 0.12)), -0.2, -0.3], rEl: [-1.2, 0, 0]})} position={[6.2, 0, 0.6]} rotY={-Math.PI / 2 - 0.6} />
              <Person3D look={CAST3D.peruggia} pose={idle(t, 3)} position={[2.2, 0, -1.4]} rotY={Math.PI / 2 - 0.3} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="THE STAFF" at={A.staff} to={A.routines - 3} y={120} size={110} />

      {/* E3. "…and the museum's routines." — the clock: Monday closure */}
      <Shot from={A.routines - 2} to={A.mounted - 2} fadeIn={0} fadeOut={6} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-3, 1.8, 3], look: [0, 1.4, -7.4], fov: 40}, {t: d, pos: [-2.6, 1.8, 2.4], look: [0, 1.4, -7.4], fov: 38}])} bg="#0c0a09">
              <SalonCarre mode="dusk" />
              <MonaLisa position={MONA_SPOT} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="THE ROUTINES" at={A.routines} to={A.mounted - 3} y={120} size={110} />
      <HoursClock from={A.routines + 4} to={A.mounted - 4} hours={24} label="HOURS" sub="OPENING · ROUNDS · CLOSED MONDAYS" x={1440} y={420} />

      {/* F. "He may even have helped work on the way it was mounted and protected." — the shadow box, close */}
      <Shot from={A.mounted - 2} to={A.believed - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-1.0, 1.75, -6.4], look: [0, 1.62, -7.44], fov: 28}, {t: d, pos: [0.65, 1.55, -6.7], look: [0, 1.62, -7.44], fov: 24}])} bg="#0c0a09">
              <SalonCarre mode="day" rails={false} />
              <MonaLisa position={MONA_SPOT} />
              <ShadowBox position={[0, 1.62, -7.38]} glass={1} withFrame={false} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="MOUNTED & PROTECTED" sub="A WOODEN SHADOW BOX BEHIND GLASS" at={A.mounted + 30} to={A.believed - 4} y={120} size={92} />

      {/* G. "Peruggia believed the Mona Lisa belonged in Italy." — his face, warm side light */}
      <Shot from={A.believed - 2} to={A.napoleon - 6} fadeIn={6} fadeOut={8}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.5, 1.65, 0.9], look: [0, 1.62, 0], fov: 30}, {t: d, pos: [0.25, 1.64, 0.7], look: [0, 1.62, 0], fov: 24}])} bg="#0c0907">
              <Workshop lamp={0.6} />
              <Person3D look={CAST3D.peruggia} pose={overPose(idle(t, 7), {head: [-0.08, 0.15, 0]})} position={[0, 0, 0]} rotY={0.2} expr={{brow: -0.5, gazeX: 0.3}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="HE BELIEVED IT BELONGED IN ITALY" at={A.believed + 12} to={A.napoleon - 8} y={120} size={80} />

      {/* H. Napoleon (his belief) vs. the record — the map, ends as "in his mind" settles */}
      <MapItalyFrance from={A.napoleon - 6} to={A.homeland - 2} belief={A.napoleon + 10} fact={A.mind + 6} />

      {/* I. "…he was 'returning' it to its homeland." — he looks up at her, warm and quiet */}
      <Shot from={A.homeland - 2} to={A.debated - 2} fadeIn={8} fadeOut={6}>
        {(t, d) => (
          <Grade era="warm">
            <Stage3D cam={camAt(t, [{t: 0, pos: [1.6, 1.4, -4.2], look: [0, 1.6, -7.2], fov: 34}, {t: d, pos: [1.2, 1.45, -4.8], look: [0, 1.62, -7.3], fov: 30}])} bg="#0c0907" exposure={1.1}>
              <SalonCarre mode="dusk" />
              <MonaLisa position={MONA_SPOT} />
              <Person3D look={CAST3D.peruggia} pose={overPose(idle(t, 8), {head: [-0.18, 0, 0]})} position={[0.3, 0, -5.6]} rotY={Math.PI - 0.1} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="“RETURNING” HER HOME" sub="IN HIS MIND" at={A.homeland + 16} to={A.debated - 4} y={120} size={92} />

      {/* J. "Whether that was patriotism or justification is still debated." */}
      <TwoSided from={A.debated - 2} to={A.plan - 2} left="PATRIOTISM" right="JUSTIFICATION" note="HISTORIANS STILL DEBATE HIS MOTIVES" />

      {/* K. "But one thing is certain — he had a plan." — the lamp at the bench, night */}
      <Shot from={A.plan - 2} to={A.tested - 2} fadeIn={6} fadeOut={6}>
        {(t, d) => (
          <Grade era="night">
            <Stage3D cam={camAt(t, [{t: 0, pos: [1.2, 1.7, -2.7], look: [0, 1.25, -1.1], fov: 36}, {t: d, pos: [0.6, 1.55, -2.5], look: [0, 1.45, -0.95], fov: 26}])} bg="#03050a" exposure={1.0}>
              <Workshop lamp={1} />
              <Person3D look={CAST3D.peruggia} pose={overPose(idle(t, 9), TYPE, 0.5)} position={[0, 0, -0.95]} rotY={Math.PI} expr={{brow: -0.6, gazeY: -0.3}} />
              {/* a floor plan sketch on the bench */}
              <Box s={[0.5, 0.004, 0.36]} position={[0.05, 0.93, -1.45]} rotation={[0, 0.2, 0]} m={mat('#e8dcc0', 0.95)} cast={false} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Slam text="HE HAD A PLAN" at={A.plan + 30} to={A.tested - 4} y={120} size={110} />

      {/* L. "…the Louvre's security was about to be tested…" — the guard on his chair, the empty salon */}
      <Shot from={A.tested - 2} to={A.end} fadeIn={6} fadeOut={14}>
        {(t, d) => {
          const nod = smooth(prog(t, 60, 110));
          return (
            <Grade era="film">
              <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [-4.2, 1.6, 2.5], look: [-5.6, 1.0, -1.5], fov: 36}, {t: d, pos: [-3.6, 1.5, 1.6], look: [-5.6, 1.0, -1.5], fov: 30}]), t, 0.004)} bg="#0c0a09">
                <SalonCarre mode="day" />
                <MonaLisa position={MONA_SPOT} />
                <Chair position={[-6.2, 0, -1.6]} rotY={Math.PI / 2} />
                <Person3D look={CAST3D.guard} pose={overPose(SIT, {head: [0.45 * nod, 0.1, 0.15 * nod], chest: [0.1 * nod, 0, 0], lSh: [-0.2, 0.1, 0.1], rSh: [-0.2, -0.1, -0.1], lEl: [-0.9, 0, 0], rEl: [-0.9, 0, 0]})} position={[-6.2, 0, -1.65]} rotY={Math.PI / 2} expr={{blink: nod}} />
              </Stage3D>
              <Provenance text="DRAMATIZED" />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="SECURITY: ABOUT TO BE TESTED" at={A.tested + 10} to={A.embarrass - 2} y={120} size={80} />
      <Slam text="EMBARRASSINGLY." at={A.embarrass + 4} to={A.end - 4} y={120} size={120} color="#f2c86a" />
    </AbsoluteFill>
  );
};
