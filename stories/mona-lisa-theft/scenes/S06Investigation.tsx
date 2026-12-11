/**
 * Scene 6 — THE INVESTIGATION (late August → September 1911, and the months after).
 * International headlines; reporters flood Paris; the Sûreté under pressure with nothing on its board;
 * Apollinaire and Picasso drawn in through Géry Pieret's earlier thefts of Iberian statuettes;
 * Apollinaire arrested, Picasso questioned, both cleared; the wrong leads; meanwhile the real thief at home;
 * the spectacle, and the painting growing more famous by the day.
 * Neither Apollinaire nor Picasso is ever shown handling the Mona Lisa. Headlines are illustrative.
 */
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {Box, Ball, Stage3D, camAt, handheld, lerp, mat, prog, smooth, type V3} from '../../../src/library/three/core';
import {CAST3D, Person3D, idle, walk, walkAlong, overPose, mixPose, HANDS_BEHIND, SIT, TYPE, ARMS_CROSSED, EXAMINE, POINT, SHRUG, type Pose} from '../../../src/library/three/Person3D';
import {SalonCarre} from '../../../src/library/three/env/Louvre';
import {PressRoom} from '../../../src/library/three/env/PressRoom';
import {Automobile, ParisStreet} from '../../../src/library/three/env/ParisStreet';
import {Chair, Trunk} from '../../../src/library/three/props';
import {BOARD, EvidenceBoard, PoliceOffice, type BoardCard} from '../../../src/library/three/env/PoliceOffice';
import {Apartment, TRUNK_SPOT} from '../../../src/library/three/env/Apartment';
import {Archival, ArchiveTag, DateCard, Dip, Grade, LowerThird, P, PHOTO, Paper, Provenance, Slam} from '../art/look';
import {EuropeMap} from '../art/europe';
import {phraseIn} from '../art/sync';

const SEATED_TYPE: Pose = {...SIT, ...TYPE, y: SIT.y};

/** The board's cards. Times are frames relative to the start of the board shot (A.stranger). */
const boardCards = (A: Record<string, number>): BoardCard[] => {
  const b = (f: number) => f - A.stranger;
  return [
    {id: 'staff', x: -1.0, y: 0.42, w: 0.42, h: 0.3, rot: -0.05, title: 'MUSEUM STAFF', lines: ['guards · workmen', 'questioned'], at: b(A.stranger) + 30},
    {id: 'glaziers', x: -0.45, y: 0.5, w: 0.42, h: 0.3, rot: 0.04, title: 'CONTRACTORS', lines: ['glaziers · porters', 'questioned'], at: b(A.stranger) + 46},
    {id: 'copyists', x: -1.05, y: -0.05, w: 0.42, h: 0.3, rot: 0.06, title: 'COPYISTS', lines: ['painters with', 'permits'], at: b(A.stranger) + 62},
    {id: 'q', x: 0.05, y: 0.08, w: 0.36, h: 0.3, rot: -0.03, title: '?', lines: ['NO LEADS'], tone: '#e8d6b0', at: b(A.stranger) + 78},
    {id: 'apo', x: 0.55, y: 0.3, w: 0.44, h: 0.56, rot: -0.04, title: 'G. APOLLINAIRE', lines: ['poet · critic', '', 'ILLUSTRATION', '(no photo)'], tone: '#efe4cb', at: b(A.apollinaire) + 6, stampAt: b(A.cleared) + 6},
    {id: 'pic', x: 1.05, y: 0.18, w: 0.44, h: 0.56, rot: 0.05, photo: PHOTO + 'picasso-1908.jpg', title: 'P. PICASSO, 1908', at: b(A.picasso) + 6, stampAt: b(A.cleared) + 22},
    {id: 'pieret', x: 0.8, y: -0.45, w: 0.46, h: 0.32, rot: 0.03, title: 'GÉRY PIERET', lines: ['took statuettes', 'from the Louvre, 1907'], tone: '#e6dcc0', at: b(A.sculptures) + 20},
  ];
};

/** A glass vitrine with three small Iberian stone heads; head i vanishes at gone[i] (shot-local). */
const Vitrine: React.FC<{t: number; gone: number[]; position?: V3}> = ({t, gone, position}) => {
  const stone = mat('#b8a88a', 0.85);
  const wood = mat('#3a2414', 0.6);
  const glass = React.useMemo(() => mat('#cfe6ea', 0.05, 0.1), []);
  glass.transparent = true;
  glass.opacity = 0.16;
  glass.depthWrite = false;
  return (
    <group position={position}>
      <Box s={[1.4, 0.9, 0.6]} position={[0, 0.45, 0]} m={wood} />
      <Box s={[1.36, 0.02, 0.56]} position={[0, 0.91, 0]} m={mat('#2a2018', 0.9)} />
      {[-0.42, 0, 0.42].map((x, i) => {
        const k = 1 - smooth(prog(t, gone[i] ?? 1e9, (gone[i] ?? 1e9) + 8));
        if (k <= 0.01) return <Box key={i} s={[0.16, 0.005, 0.12]} position={[x, 0.925, 0]} m={mat('#4a3a2a', 0.9)} />;
        return (
          <group key={i} position={[x, 0.92, 0]} scale={[k, k, k]}>
            <Box s={[0.12, 0.06, 0.12]} position={[0, 0.03, 0]} m={stone} />
            <Ball r={0.085} scale={[0.85, 1.15, 0.9]} position={[0, 0.16, 0]} m={stone} />
            <Box s={[0.05, 0.05, 0.03]} position={[0, 0.16, 0.075]} m={stone} />
          </group>
        );
      })}
      <mesh position={[0, 1.2, 0]} material={glass}>
        <boxGeometry args={[1.4, 0.58, 0.6]} />
      </mesh>
    </group>
  );
};

export const S06Investigation: React.FC = () => {
  const at = (i: number) => phraseIn('investigation', i);
  const A = {
    intl: 0,
    headlines: at(1),
    reporters: at(2),
    pressure: at(3),
    nowhere: at(4),
    stranger: at(5),
    questioned: at(6),
    two: at(7),
    apollinaire: at(8),
    picasso: at(9),
    why: at(10),
    sculptures: at(11),
    attention: at(12),
    arrested: at(13),
    picQ: at(14),
    imagine: at(15),
    famous: at(16),
    being: at(17),
    neither: at(18),
    cleared: at(19),
    wrong: at(20),
    real: at(21),
    spectacle: at(22),
    story: at(23),
    more: at(24),
    end: phraseIn('investigation', 24, 'end') + 14,
  };
  const cards = boardCards(A);
  const strings = [
    {a: 'apo', b: 'pieret', at: A.sculptures - A.stranger + 40},
    {a: 'pic', b: 'pieret', at: A.sculptures - A.stranger + 54},
  ];

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. "International news… enormous headlines" — the story spreads across the map, then the front pages */}
      <Shot from={A.intl} to={A.reporters - 2} fadeIn={10} fadeOut={8} blur={false}>
        {() => <AbsoluteFill style={{background: '#0b0907'}} />}
      </Shot>
      <EuropeMap
        from={A.intl}
        to={A.reporters}
        title="THE NEWS TRAVELS"
        sub="AUGUST 1911"
        zoom={0.08}
        cities={['paris', 'london', 'berlin', 'vienna', 'rome', 'madrid', 'brussels', 'amsterdam']}
        pins={[
          {city: 'paris', at: A.intl + 12},
          {city: 'london', at: A.intl + 30},
          {city: 'brussels', at: A.intl + 40},
          {city: 'berlin', at: A.intl + 50},
          {city: 'vienna', at: A.intl + 60},
          {city: 'rome', at: A.intl + 68},
          {city: 'madrid', at: A.intl + 76},
          {city: 'amsterdam', at: A.intl + 84},
        ]}
      />
      <Paper masthead="THE TIMES" date="AUG. 23, 1911" headline="Theft of the Mona Lisa" at={A.headlines} to={A.reporters} x={500} y={520} rot={-8} w={540} spin={false} />
      <Paper masthead="CORRIERE DELLA SERA" date="23 AGOSTO 1911" headline="Rubata la Gioconda" at={A.headlines + 14} to={A.reporters} x={1420} y={500} rot={7} w={540} spin={false} />
      <Paper masthead="LE PETIT PARISIEN" date="24 AOÛT 1911" headline="Où est la Joconde ?" at={A.headlines + 28} to={A.reporters} x={960} y={560} rot={-2} w={620} spin={false} />

      {/* B. "Reporters flooded Paris." — a street of hurrying newsmen, a motor car swings past */}
      <Shot from={A.reporters - 2} to={A.pressure - 2} fadeIn={6} fadeOut={0} blur={false}>
        {(t, d) => {
          const car = lerp(-30, 8, t / d);
          return (
            <Grade era="film">
              <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [4.2, 1.6, 6], look: [1, 1.4, -6], fov: 42}, {t: d, pos: [3.8, 1.6, 4.6], look: [0.6, 1.4, -6], fov: 40}]), t, 0.008)} bg="#c8c4bc" fog={['#c8c4bc', 20, 70]}>
                <ParisStreet />
                <Automobile position={[-2.4, 0, car]} roll={t * 0.18} />
                {[0, 1, 2, 3, 4].map((i) => {
                  const w = walkAlong([5.4 - (i % 2) * 1.6, 0.16 * (i % 2 ? 0 : 1), -5 - i * 1.6], [5.2 - (i % 2) * 1.5, 0.16 * (i % 2 ? 0 : 1), 4.5 - i * 0.8], prog(t, -i * 4, d * 1.1));
                  return <Person3D key={i} look={i % 2 ? CAST3D.reporter : {...CAST3D.reporter, id: 'rep' + i, hat: {kind: 'bowler', color: '#151413', band: '#111'}}} pose={overPose(walk(w.ph * 1.25, 1), i % 2 ? {} : {rSh: [-0.9, -0.2, -0.1], rEl: [-1.2, 0, 0]})} position={w.pos} rotY={w.rotY} lo={i > 1} />;
                })}
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>

      {/* C. "The police were under pressure… going nowhere" — a detective types at his desk under an empty board */}
      <Shot from={A.pressure - 2} to={A.stranger - 2} fadeIn={0} fadeOut={6}>
        {(t, d) => {
          const stuck = smooth(prog(t, A.nowhere - A.pressure, A.nowhere - A.pressure + 20));
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.6, 1.7, 3.0], look: [0.1, 1.2, -1.0], fov: 38}, {t: d, pos: [0.9, 1.5, 2.0], look: [0.2, 1.3, -1.6], fov: 36}])} bg="#0c0a09">
                <PoliceOffice>
                  <EvidenceBoard t={t} cards={[{id: 'q', x: 0, y: 0.05, w: 0.4, h: 0.32, title: '?', lines: ['NO LEADS'], tone: '#e8d6b0', at: A.nowhere - A.pressure + 8}]} />
                  <Person3D look={CAST3D.detective} pose={mixPose(overPose(SEATED_TYPE, {head: [0.2 + Math.sin(t * 0.9) * 0.02, 0, 0]}), overPose(SIT, {...ARMS_CROSSED, head: [0.05, 0.2, 0]}), stuck)} position={[0.3, 0, -0.35]} rotY={0} expr={{brow: -0.6, gazeY: -0.3 * (1 - stuck)}} />
                </PoliceOffice>
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="NO LEADS" at={A.nowhere + 10} to={A.stranger - 4} y={110} size={130} color={P.paper} />

      {/* D. "Then things became even stranger… among those questioned… two figures… Apollinaire… Picasso" — the board fills */}
      <Shot from={A.stranger - 2} to={A.sculptures - 2} fadeIn={6} fadeOut={0} blur={false}>
        {(t, d) => {
          const bx = BOARD.pos;
          const s = (f: number) => f - A.stranger;
          return (
            <Grade era="film">
              <Stage3D
                cam={camAt(t, [
                  {t: 0, pos: [0, 1.75, 0.6], look: [0, 1.72, bx[2]], fov: 52},
                  {t: s(A.two), pos: [0.1, 1.75, -0.4], look: [0.1, 1.72, bx[2]], fov: 50},
                  {t: s(A.picasso) + 40, pos: [0.8, 1.8, -1.4], look: [0.8, 1.8, bx[2]], fov: 46},
                  {t: s(A.why), pos: [0.85, 1.8, -1.5], look: [0.82, 1.78, bx[2]], fov: 45},
                  {t: d, pos: [0.85, 1.8, -1.6], look: [0.82, 1.78, bx[2]], fov: 42},
                ])}
                bg="#0c0a09"
              >
                <PoliceOffice dusk>
                  <EvidenceBoard t={t} cards={cards} strings={strings} />
                </PoliceOffice>
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="STRANGER STILL" at={A.stranger + 4} to={A.questioned - 4} y={120} size={110} color={P.paper} />
      <LowerThird name="GUILLAUME APOLLINAIRE" sub="POET AND ART CRITIC" from={A.apollinaire + 4} to={A.picasso - 2} />
      <LowerThird name="PABLO PICASSO" sub="YOUNG PAINTER · AGED 29" from={A.picasso + 2} to={A.why - 2} />
      <Slam text="WHY?" at={A.why} to={A.sculptures - 2} y={330} size={220} color={P.red} />

      {/* E. "…a man who had previously stolen small sculptures… unwanted attention" — Iberian heads vanish from a vitrine */}
      <Shot from={A.sculptures - 2} to={A.arrested - 2} fadeIn={0} fadeOut={8}>
        {(t, d) => (
          <Grade era="sepia">
            <Stage3D cam={camAt(t, [{t: 0, pos: [1.2, 1.5, -0.2], look: [0, 1.0, -3], fov: 34}, {t: d, pos: [0.6, 1.4, -1.0], look: [0, 1.05, -3], fov: 30}])} bg="#0c0a09">
              <SalonCarre mode="dusk" rails={false} />
              <Vitrine t={t} gone={[46, 88, 1e9]} position={[0, 0, -3]} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <DateCard date="1907" place="IBERIAN STONE HEADS TAKEN FROM THE LOUVRE" from={A.sculptures + 6} to={A.attention - 6} y={120} />
      <LowerThird name="GÉRY PIERET" sub="APOLLINAIRE'S ONE-TIME SECRETARY · TWO HEADS WENT TO PICASSO" from={A.sculptures + 60} to={A.attention + 60} />
      <Slam text="UNWANTED ATTENTION" at={A.attention + 66} to={A.arrested - 6} y={120} size={100} color={P.goldHot} />

      {/* F. "Apollinaire was arrested and briefly imprisoned." — led down a street between two officers */}
      <Shot from={A.arrested - 2} to={A.picQ - 2} fadeIn={8} fadeOut={0} blur={false}>
        {(t, d) => {
          const k = t / d;
          const z = lerp(-9, -1.2, k);
          const ph = (z + 9) / 1.35 * Math.PI;
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [1.6, 1.55, z + 3.6], look: [2.9, 1.3, z], fov: 34}, {t: d, pos: [1.8, 1.55, z + 3.0], look: [2.9, 1.35, z], fov: 32}])} bg="#06070a" fog={['#0a0c12', 10, 45]}>
                <ParisStreet night />
                <pointLight position={[2.9, 3, z + 1.5]} intensity={3} distance={8} color="#ffd8a0" />
                <Person3D look={CAST3D.apollinaire} pose={overPose(walk(ph, 0.7), {head: [0.2, 0, 0], ...HANDS_BEHIND})} position={[2.9, 0, z]} rotY={0} expr={{brow: 0.4}} />
                <Person3D look={CAST3D.police} pose={walk(ph + 0.3, 0.8)} position={[2.25, 0, z - 0.35]} rotY={0} />
                <Person3D look={CAST3D.police} pose={walk(ph + 0.1, 0.8)} position={[3.55, 0, z - 0.4]} rotY={0} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="7 SEPTEMBER 1911" place="APOLLINAIRE ARRESTED · HELD FOR ABOUT FIVE DAYS" from={A.arrested + 4} to={A.picQ - 4} y={120} />

      {/* G. "Picasso was also questioned. Imagine that." — across the detective's desk */}
      <Shot from={A.picQ - 2} to={A.famous - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => {
          const push = smooth(prog(t, A.imagine - A.picQ, d));
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-1.3, 1.4, -0.5], look: [0.3, 1.1, 1.0], fov: 40}, {t: A.imagine - A.picQ, pos: [-1.2, 1.38, -0.35], look: [0.3, 1.1, 1.0], fov: 37}, {t: d, pos: [lerp(-1.2, -0.6, push), 1.32, lerp(-0.35, 0.1, push)], look: [0.3, 1.18, 1.1], fov: 28}])} bg="#0c0a09">
                <PoliceOffice dusk>
                  <EvidenceBoard t={1e4} cards={cards.filter((c) => c.id !== 'q').map((c) => ({...c, stampAt: undefined}))} strings={strings.map((s) => ({...s, at: 0}))} />
                  <Person3D look={CAST3D.detective} pose={overPose(SIT, overPose({lSh: [-0.4, 0, 0.1], lEl: [-1.3, 0, 0]}, POINT, 0.5 + 0.5 * Math.sin(t * 0.05)))} position={[0.3, 0, -0.35]} rotY={0} expr={{brow: -0.5}} />
                  <Chair position={[0.3, 0, 1.2]} rotY={Math.PI} />
                  <Person3D look={CAST3D.picasso} pose={overPose(SIT, {lSh: [-0.3, 0, 0.1], rSh: [-0.3, 0, -0.1], lEl: [-1.1, 0, 0], rEl: [-1.1, 0, 0], head: [0.05, Math.sin(t * 0.03) * 0.1, 0]})} position={[0.3, 0, 1.1]} rotY={Math.PI} expr={{brow: 0.2, gazeX: Math.sin(t * 0.04) * 0.4}} />
                </PoliceOffice>
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="IMAGINE THAT" at={A.imagine} to={A.famous - 4} y={120} size={110} color={P.goldHot} />

      {/* H. "One of the most famous artists in history…" — the real photograph */}
      <Shot from={A.famous - 2} to={A.being + 4} fadeIn={8} fadeOut={8} blur={false}>
        {() => <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 45%, #2a2218, #0a0806 75%)'}} />}
      </Shot>
      <Archival file="picasso-1908.jpg" caption="Pablo Picasso in his studio, 1908" from={A.famous} to={A.being + 4} x={960} y={440} w={560} h={620} rot={-1.5} zoom={0.06} />
      <Shot from={A.famous} to={A.being + 4} fadeIn={6} fadeOut={6} blur={false}>
        {() => <ArchiveTag />}
      </Shot>

      {/* I. "…being questioned during the search for another artist's masterpiece." — wide on the interview */}
      <Shot from={A.being + 2} to={A.neither - 2} fadeIn={8} fadeOut={0} blur={false}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [2.6, 2.2, 3.2], look: [0.2, 1.1, 0], fov: 40}, {t: d, pos: [2.2, 2.0, 2.6], look: [0.2, 1.1, 0], fov: 38}])} bg="#0c0a09">
              <PoliceOffice dusk>
                <EvidenceBoard t={1e4} cards={cards.filter((c) => c.id !== 'q').map((c) => ({...c, stampAt: undefined}))} strings={strings.map((s) => ({...s, at: 0}))} />
                <Person3D look={CAST3D.detective} pose={overPose(SIT, {lSh: [-0.4, 0, 0.1], lEl: [-1.3, 0, 0], rSh: [-0.5, 0, -0.1], rEl: [-1.0, 0, 0]})} position={[0.3, 0, -0.35]} rotY={0} />
                <Chair position={[0.3, 0, 1.2]} rotY={Math.PI} />
                <Person3D look={CAST3D.picasso} pose={overPose(SIT, overPose({lSh: [-0.3, 0, 0.1], lEl: [-1.1, 0, 0]}, SHRUG, smooth(prog(t, 40, 54)) * (1 - smooth(prog(t, 70, 84)))))} position={[0.3, 0, 1.1]} rotY={Math.PI} />
                <Person3D look={CAST3D.police} pose={overPose(idle(t, 2), HANDS_BEHIND)} position={[2.7, 0, 0.9]} rotY={-Math.PI / 2} />
              </PoliceOffice>
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>

      {/* J. "But neither man had stolen the Mona Lisa. They were eventually cleared." — stamps on the board */}
      <Shot from={A.neither - 2} to={A.wrong - 2} fadeIn={0} fadeOut={0} blur={false}>
        {(t, d) => {
          const local = t + A.neither - 2 - A.stranger;
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.85, 1.8, -1.2], look: [0.82, 1.78, BOARD.pos[2]], fov: 44}, {t: d, pos: [0.85, 1.78, -1.6], look: [0.82, 1.76, BOARD.pos[2]], fov: 42}])} bg="#0c0a09">
                <PoliceOffice dusk>
                  <EvidenceBoard t={local} cards={cards.filter((c) => c.id !== 'q')} strings={strings} />
                </PoliceOffice>
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="CLEARED" place="NEITHER MAN HAD TAKEN THE PAINTING" from={A.neither + 10} to={A.wrong - 4} y={120} />

      {/* K. "…while the police were chasing the wrong leads" — the board spirals out of control */}
      <Shot from={A.wrong - 2} to={A.real - 2} fadeIn={0} fadeOut={6}>
        {(t, d) => {
          const extra: BoardCard[] = Array.from({length: 9}, (_, i) => ({
            id: 'x' + i,
            x: -1.15 + (i % 5) * 0.55 + (i > 4 ? 0.25 : 0),
            y: i > 4 ? -0.55 : 0.62,
            w: 0.34,
            h: 0.24,
            rot: Math.sin(i * 2.1) * 0.08,
            title: ['A TIP', 'SIGHTING', 'RUMOUR', 'A LETTER', 'SIGHTING', 'A TIP', 'A HOAX?', 'RUMOUR', 'SIGHTING'][i],
            lines: ['dead end'],
            tone: '#e4d8bc',
            at: 4 + i * 7,
          }));
          const all = [...cards.filter((c) => c.id !== 'q').map((c) => ({...c, at: -100, stampAt: c.stampAt !== undefined ? -50 : undefined})), ...extra];
          const st = extra.map((c, i) => ({a: c.id, b: i % 2 ? 'pieret' : 'staff', at: 10 + i * 7}));
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0.6, 1.8, -1.5], look: [0.5, 1.75, BOARD.pos[2]], fov: 44}, {t: d, pos: [0.2, 1.7, 1.6], look: [0, 1.5, BOARD.pos[2]], fov: 44, ease: 'smooth'}])} bg="#0c0a09">
                <PoliceOffice dusk>
                  <EvidenceBoard t={t} cards={all} strings={[...strings.map((s) => ({...s, at: -100})), ...st]} />
                  <Person3D look={CAST3D.detective} pose={overPose(idle(t, 4), {rSh: [-0.6, 0, -0.1], rEl: [-1.6, 0, 0], head: [0.1, 0, 0]})} position={[-1.6, 0, -1.6]} rotY={Math.PI - 0.3} expr={{brow: -0.7}} />
                </PoliceOffice>
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="WRONG LEADS" at={A.wrong + 6} to={A.real - 6} y={110} size={120} color={P.paper} />

      {/* L. "…the real thief was quietly keeping the painting in his possession." — Peruggia at home, the trunk beside him */}
      <Shot from={A.real - 2} to={A.spectacle - 2} fadeIn={8} fadeOut={8}>
        {(t, d) => (
          <Grade era="warm">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-0.2, 1.4, 1.6], look: [-0.4, 0.9, -1.0], fov: 40}, {t: d, pos: [0.4, 1.2, 0.8], look: [0.6, 0.5, -0.9], fov: 36}])} bg="#0c0a09">
              <Apartment mode="day" />
              <Trunk position={TRUNK_SPOT} rotY={0} />
              <Person3D look={CAST3D.peruggiaCivil} pose={overPose(SIT, {lSh: [-0.5, 0, 0.1], lEl: [-1.1, 0, 0], rSh: [-0.6, 0, -0.1], rEl: [-1.3 + Math.sin(t * 0.08) * 0.1, 0, 0], head: [0.1, 0.25 * smooth(prog(t, 40, 70)), 0]})} position={[-1.1, 0, -0.62]} rotY={Math.PI} expr={{gazeX: 0.6 * smooth(prog(t, 40, 70))}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <DateCard date="MEANWHILE" place="A SMALL ROOM IN PARIS" from={A.real + 4} to={A.spectacle - 6} y={120} />

      {/* M. "The investigation had become a spectacle… found their story… more famous every day" — presses and front pages */}
      <Shot from={A.spectacle - 2} to={A.end} fadeIn={6} fadeOut={14}>
        {(t, d) => (
          <Grade era="sepia">
            <Stage3D cam={camAt(t, [{t: 0, pos: [-3.4, 1.6, 2.6], look: [0, 1.2, -2], fov: 40}, {t: d, pos: [-1.6, 2.6, 4.2], look: [0, 1.0, -2], fov: 44}])} bg="#0c0a09">
              <PressRoom t={t} />
              <Person3D look={CAST3D.printer} pose={overPose(idle(t, 1), EXAMINE, 0.6)} position={[1.8, 0, 0.6]} rotY={-Math.PI / 2 - 0.3} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <Paper masthead="LE MATIN" date="SEPT. 1911" headline="Toujours rien" at={A.spectacle + 10} to={A.end - 4} x={420} y={460} rot={-9} w={480} />
      <Paper masthead="L'ILLUSTRATION" date="SEPT. 1911" headline="Le mystère du Louvre" at={A.spectacle + 30} to={A.end - 4} x={1500} y={440} rot={8} w={480} />
      <Paper masthead="THE NEW YORK HERALD" date="SEPT. 1911" headline="Paris baffled" at={A.story} to={A.end - 4} x={760} y={560} rot={4} w={520} />
      <Paper masthead="CORRIERE DELLA SERA" date="SETT. 1911" headline="La Gioconda: nessuna traccia" at={A.story + 18} to={A.end - 4} x={1180} y={590} rot={-5} w={520} />
      <Slam text="MORE FAMOUS EVERY DAY" at={A.more + 30} to={A.end - 6} y={100} size={96} color={P.goldHot} />
      <Dip at={A.end - 14} len={14} />
    </AbsoluteFill>
  );
};
