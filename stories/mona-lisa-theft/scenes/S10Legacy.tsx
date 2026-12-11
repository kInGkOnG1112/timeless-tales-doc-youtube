/**
 * Scene 10 — THE LEGACY (today).
 * The Pyramid at golden hour, the phone-raised crowd, the endless reproductions, the timeline c.1503 → 1911 → today,
 * the irony of the theft, Peruggia's place in history, and a last look at the painting before the closing line.
 */
import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {Shot} from '../../../src/engine/Shot';
import {clamp} from '../../../src/engine/fx';
import {Stage3D, camAt, handheld, lerp, prog, rng, smooth, type V3} from '../../../src/library/three/core';
import {CAST3D, Person3D, idle, walk, walkAlong, overPose, CLUTCH, PHONE_UP, visitor1911, visitorModern, type Pose} from '../../../src/library/three/Person3D';
import {MonaLisa, MonaPanel} from '../../../src/library/three/Painting3D';
import {GrandeGalerie, MONA_SPOT, SalonCarre} from '../../../src/library/three/env/Louvre';
import {SmockBundle} from '../../../src/library/three/props';
import {HotelRoom} from '../../../src/library/three/env/Italy';
import {MODERN_SPOT, ModernGallery10, PyramidExterior} from '../../../src/library/three/env/Pyramid';
import {Archival, ArchiveTag, DateCard, FlashFrame, Grade, Provenance, Slam, TitleCard} from '../art/look';
import {InfoCard, ReproMontage, TimelineBar} from '../art/kitC';
import {phraseIn, wordIn} from '../art/sync';

const face = (from: V3, to: V3) => Math.atan2(to[0] - from[0], to[2] - from[2]);
const LOOK_UP: Pose = {head: [-0.12, 0, 0]};

/** Today's crowd in front of the barrier, many with phones raised. */
const ModernCrowd: React.FC<{n: number; seed: number; t: number; phones?: number; r0?: number; r1?: number}> = ({n, seed, t, phones = 0.6, r0 = 5.6, r1 = 10}) => {
  const r = rng('mcrowd' + seed);
  const C: V3 = [MODERN_SPOT[0], 0, MODERN_SPOT[2]];
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const a = (r() - 0.5) * 1.5;
        const d = lerp(r0, r1, r());
        const phone = r() < phones;
        const pos: V3 = [Math.sin(a) * d + Math.sin(t * 0.03 + i) * 0.05, 0, C[2] + Math.cos(a) * d];
        const pose = phone ? overPose(idle(t, i), PHONE_UP) : overPose(idle(t, i), LOOK_UP);
        return (
          <Person3D
            key={i}
            look={visitorModern(seed * 11 + i)}
            pose={pose}
            position={pos}
            rotY={face(pos, C)}
            lo
            attach={phone ? {rHand: <mesh position={[0, -0.08, 0.02]}><boxGeometry args={[0.075, 0.15, 0.01]} /><meshStandardMaterial color="#111" emissive="#9ab8ff" emissiveIntensity={0.4} /></mesh>} : undefined}
          />
        );
      })}
    </>
  );
};

/** 1911-style crowd in the Salon Carré. */
const OldCrowd: React.FC<{n: number; seed: number; t: number}> = ({n, seed, t}) => {
  const r = rng('ocrowd' + seed);
  const C: V3 = [MONA_SPOT[0], 0, MONA_SPOT[2]];
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const a = (r() - 0.5) * 1.6;
        const d = lerp(1.6, 4.2, r());
        const pos: V3 = [Math.sin(a) * d, 0, C[2] + Math.cos(a) * d];
        return <Person3D key={i} look={visitor1911(seed * 7 + i)} pose={overPose(idle(t, i), LOOK_UP)} position={pos} rotY={face(pos, C)} lo />;
      })}
    </>
  );
};

export const S10Legacy: React.FC = () => {
  const fr = useCurrentFrame();
  const at = (i: number) => phraseIn('legacy', i);
  const A = {
    today: 0,
    millions: at(1),
    repro: at(2),
    leonardo: at(3),
    events: at(4),
    irony: at(5),
    stole: at(6),
    obsessed: at(7),
    famous: at(8),
    history: at(9),
    did: at(10),
    notWay: at(11),
    biggest: at(12),
    extraordinary: at(13),
    sometimes: at(14),
    allIt: at(15),
    voEnd: phraseIn('legacy', 15, 'end'),
    end: 1923,
  };
  const W = {
    posters: wordIn('legacy', 'posters', 2),
    books: wordIn('legacy', 'books', 2),
    ads: wordIn('legacy', 'advertisements', 2),
    souvenirs: wordIn('legacy', 'souvenirs', 2),
    memes: wordIn('legacy', 'memes', 2),
    y1911: wordIn('legacy', '1911', 4),
    famous: wordIn('legacy', 'famous', 15),
  };
  const famousMid = A.famous + 60;
  const titleAt = W.famous + 4;

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A. Today: the Pyramid at golden hour, a slow crane-orbit */}
      <Shot from={A.today} to={A.millions - 2} fadeIn={14}>
        {(t, d) => {
          const a = lerp(-0.35, -0.12, t / d);
          const walkers = Array.from({length: 6}, (_, i) => walkAlong([-14 + i * 4, 0, 46 - i * 2], [-6 + i * 2.5, 0, 24], prog(t, 0, d + 40), i * 0.4));
          return (
            <Grade era="modern">
              <Stage3D cam={camAt(t, [{t: 0, pos: [Math.sin(a) * 62, 4, Math.cos(a) * 62], look: [0, 9, 0], fov: 38, ease: 'linear'}, {t: d, pos: [Math.sin(a) * 52, 7, Math.cos(a) * 52], look: [0, 10, 0], fov: 40}])} bg="#f0b070" fog={['#e0b090', 120, 320]} exposure={1.15}>
                <PyramidExterior mode="golden" />
                {walkers.map((w, i) => (
                  <Person3D key={i} look={visitorModern(200 + i)} pose={walk(w.ph, 0.85)} position={w.pos} rotY={w.rotY} lo />
                ))}
              </Stage3D>
            </Grade>
          );
        }}
      </Shot>
      <DateCard date="TODAY" place="THE LOUVRE, PARIS" from={A.today + 14} to={A.millions - 8} />

      {/* B. Millions visit her every year: phones up behind the barrier */}
      <Shot from={A.millions - 2} to={A.repro - 2}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={handheld(camAt(t, [{t: 0, pos: [-3.8, 1.9, 7.2], look: [0, 1.6, -6], fov: 40}, {t: d, pos: [-3.2, 1.85, 6.4], look: [0, 1.65, -6], fov: 36}]), t, 0.003)} bg="#0e1218">
              <ModernGallery10 />
              <ModernCrowd n={22} seed={1} t={t} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <FlashFrame at={A.millions + 18} dur={6} peak={0.35} />
      <FlashFrame at={A.millions + 50} dur={6} peak={0.3} />
      <Slam text="MILLIONS EVERY YEAR" at={A.millions + 2} to={A.repro - 2} y={110} size={104} />

      {/* C. Posters, books, advertisements, souvenirs, memes: reproductions pile up over the gallery */}
      <Shot from={A.repro - 2} to={A.leonardo - 2}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.75, -0.5], look: [0, 1.75, -6], fov: 30}, {t: d, pos: [0, 1.75, -2.0], look: [0, 1.75, -6], fov: 28}])} bg="#0e1218">
              <ModernGallery10 light={0.7} />
            </Stage3D>
            <AbsoluteFill style={{background: 'rgba(8,10,14,0.45)'}} />
          </Grade>
        )}
      </Shot>
      <ReproMontage
        from={A.repro}
        to={A.leonardo - 2}
        items={[
          {kind: 'poster', label: 'LA JOCONDE', at: W.posters, x: 330, y: 400, rot: -7},
          {kind: 'book', label: 'LEONARDO', at: W.books, x: 760, y: 430, rot: 4},
          {kind: 'ad', label: 'SMILE!', at: W.ads, x: 1200, y: 400, rot: -3},
          {kind: 'souvenir', label: 'PARIS', at: W.souvenirs, x: 1620, y: 440, rot: 6},
          {kind: 'meme', label: 'WHEN YOU…', at: W.memes, x: 960, y: 420, rot: -2},
        ]}
      />

      {/* D. Leonardo made her centuries ago; 1911 made her a phenomenon: the painting with the timeline */}
      <Shot from={A.leonardo - 2} to={A.irony - 2}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.0, 1.85, -2.6], look: [0, 1.85, -6], fov: 34}, {t: d, pos: [0.0, 1.8, -4.0], look: [0, 1.78, -6], fov: 30, ease: 'smooth'}])} bg="#0e1218">
              <ModernGallery10 light={0.75} />
            </Stage3D>
            <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0) 45%, rgba(0,0,0,0.75) 80%)'}} />
          </Grade>
        )}
      </Shot>
      <TimelineBar
        from={A.leonardo}
        to={A.irony - 2}
        y={740}
        points={[
          {label: 'c. 1503', sub: 'LEONARDO BEGINS HER', at: A.leonardo + 6, x: 360},
          {label: '1911', sub: 'STOLEN FROM THE LOUVRE', at: W.y1911, x: 960, hot: true},
          {label: 'TODAY', sub: 'A CULTURAL PHENOMENON', at: W.y1911 + 50, x: 1560},
        ]}
      />

      {/* E1. History's strangest irony: dawn, the white smock, the bundle under his arm */}
      <Shot from={A.irony - 2} to={A.stole - 2}>
        {(t, d) => {
          const w = walkAlong([0.4, 0, -20], [0.2, 0, -14], t / d);
          return (
            <Grade era="film">
              <Stage3D cam={camAt(t, [{t: 0, pos: [-1.4, 0.8, -9], look: [0.3, 1.2, -20], fov: 32}, {t: d, pos: [-1.2, 0.85, -9.6], look: [0.3, 1.25, -17], fov: 30}])} bg="#0c0a09" fog={['#14100c', 12, 44]}>
                <GrandeGalerie mode="dawn" len={60} />
                <Person3D look={CAST3D.peruggia} pose={overPose(walk(w.ph, 0.85, 0.6), CLUTCH)} position={w.pos} rotY={w.rotY} attach={{chest: <SmockBundle position={[0, 0.12, 0.16]} rotation={[0.08, 0, Math.PI / 2]} />}} />
              </Stage3D>
              <Provenance />
            </Grade>
          );
        }}
      </Shot>
      <Slam text="THE IRONY" at={A.irony + 2} to={A.stole - 2} y={110} size={130} />

      {/* E2. He believed it belonged somewhere else: alone with the panel in his room */}
      <Shot from={A.stole - 2} to={A.obsessed - 2}>
        {(t, d) => (
          <Grade era="night">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.9, 1.5, 1.9], look: [-0.3, 1.1, -0.6], fov: 36}, {t: d, pos: [0.6, 1.45, 1.3], look: [-0.3, 1.15, -0.6], fov: 32}])} bg="#06080e" exposure={1.5}>
              <HotelRoom light={1.0} daylight={false} />
              <MonaPanel position={[-0.45, 1.15, -0.55]} rotation={[-0.05, 0.35, 0]} />
              <pointLight position={[0.2, 1.4, 0.4]} intensity={1.3} distance={4} color="#ffbf78" />
              <Person3D look={CAST3D.peruggiaCivil} pose={overPose(idle(t, 2), {lSh: [-0.9, 0.15, 0.1], lEl: [-0.9, 0, 0], rSh: [-0.9, -0.15, -0.1], rEl: [-0.9, 0, 0], head: [0.1, 0, 0]})} position={[0.45, 0, -0.45]} rotY={-Math.PI / 2 - 0.15} expr={{gazeY: 0.1}} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      <InfoCard from={A.stole + 10} to={A.obsessed - 4} kicker="HIS BELIEF" title="IT BELONGED IN ITALY" x={110} y={130} w={600} />

      {/* F. The world became obsessed: the front pages */}
      <Shot from={A.obsessed - 2} to={A.famous - 2}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 4, 5], look: [0, 1.5, -7], fov: 46}, {t: d, pos: [0, 3.6, 4], look: [0, 1.5, -7], fov: 44}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={MONA_SPOT} panel={false} />
            </Stage3D>
            <AbsoluteFill style={{background: 'rgba(0,0,0,0.55)'}} />
          </Grade>
        )}
      </Shot>
      <Archival file="excelsior-peruggia.jpg" caption="Excelsior, 14 December 1913" from={A.obsessed} to={A.famous - 2} x={640} y={420} w={480} h={560} rot={-5} fit="contain" />
      <Archival file="excelsior-1914.jpg" caption="Excelsior, 1 January 1914" from={A.obsessed + 20} to={A.famous - 2} x={1280} y={430} w={480} h={560} rot={4} fit="contain" />
      {fr >= A.obsessed && fr < A.famous - 2 && <ArchiveTag />}

      {/* G1. More famous than ever: the 1914 crowd... */}
      <Shot from={A.famous - 2} to={famousMid + 10} fadeOut={14}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 2.0, 1.5], look: [0, 1.5, -7.4], fov: 38}, {t: d, pos: [0, 1.95, 0.6], look: [0, 1.55, -7.4], fov: 36}])} bg="#0c0a09">
              <SalonCarre mode="day" />
              <MonaLisa position={MONA_SPOT} />
              <OldCrowd n={14} seed={3} t={t} />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>
      {/* G2. ...dissolves into today's */}
      <Shot from={famousMid} to={A.history - 2} fadeIn={14}>
        {(t, d) => (
          <Grade era="modern">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0, 2.1, 8.5], look: [0, 1.6, -6], fov: 38}, {t: d, pos: [0, 2.0, 7.4], look: [0, 1.65, -6], fov: 36}])} bg="#0e1218">
              <ModernGallery10 />
              <ModernCrowd n={26} seed={4} t={t} />
            </Stage3D>
          </Grade>
        )}
      </Shot>
      <Slam text="MORE FAMOUS THAN EVER" at={A.famous + 4} to={A.history - 2} y={110} size={104} />

      {/* H. Vincenzo Peruggia wanted to make history. He did, just not the way he expected. */}
      <Shot from={A.history - 2} to={A.biggest - 2}>
        {(t, d) => (
          <Grade era="night">
            <Stage3D cam={camAt(t, [{t: 0, pos: [1.2, 1.3, 2.4], look: [-0.6, 0.5, -0.4], fov: 40}, {t: d, pos: [0.6, 1.1, 1.6], look: [-0.6, 0.45, -0.4], fov: 36}])} bg="#06080e" exposure={1.4}>
              <HotelRoom light={0.8} daylight={false} />
            </Stage3D>
            <AbsoluteFill style={{background: 'rgba(0,0,0,0.5)'}} />
          </Grade>
        )}
      </Shot>
      <Archival file="peruggia.jpg" caption="Vincenzo Peruggia, police record photograph" from={A.history} to={A.biggest - 2} x={560} y={420} w={480} h={580} rot={-2} />
      <InfoCard
        from={A.history + 8}
        to={A.biggest - 2}
        kicker="1881 – 1925"
        title="VINCENZO PERUGGIA"
        x={110}
        y={170}
        w={720}
        align="right"
        lines={[
          {text: 'Wanted to make history', at: A.history + 20},
          {text: 'He did', at: A.did},
          {text: 'Just not the way he expected', at: A.notWay + 4},
        ]}
      />
      {fr >= A.history && fr < A.biggest - 2 && <ArchiveTag />}

      {/* I1. The biggest story isn't the masterpiece: the painting alone, at night, a slow push */}
      <Shot from={A.biggest - 2} to={A.extraordinary - 2}>
        {(t, d) => (
          <Grade era="night">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.0, 1.62, -3.4], look: [0, 1.62, -7.44], fov: 32}, {t: d, pos: [0.0, 1.62, -5.4], look: [0, 1.62, -7.44], fov: 30, ease: 'smooth'}])} bg="#05070c">
              <SalonCarre mode="night" />
              <MonaLisa position={MONA_SPOT} />
              <pointLight position={[0.4, 2.1, -6.4]} intensity={0.9} distance={3} color="#ffd9a0" />
            </Stage3D>
          </Grade>
        )}
      </Shot>

      {/* I2. It's about the extraordinary events around it: the empty wall, four iron hooks */}
      <Shot from={A.extraordinary - 2} to={A.sometimes - 2}>
        {(t, d) => (
          <Grade era="film">
            <Stage3D cam={camAt(t, [{t: 0, pos: [0.0, 1.62, -4.6], look: [0, 1.62, -7.44], fov: 32}, {t: d, pos: [0.0, 1.62, -5.6], look: [0, 1.62, -7.44], fov: 30}])} bg="#0c0a09" exposure={1.6}>
              <SalonCarre mode="dawn" hooks />
              <pointLight position={[0.6, 2.4, -5.6]} intensity={2.2} distance={5} color="#ffd8a8" />
            </Stage3D>
            <Provenance />
          </Grade>
        )}
      </Shot>

      {/* J. And sometimes... all it takes is for somebody to steal it: the last pull-back from her case */}
      <Shot from={A.sometimes - 2} to={A.end} fadeOut={0}>
        {(t, d) => {
          const k = smooth(prog(t, 0, d));
          return (
            <Grade era="modern">
              <Stage3D cam={camAt(t, [{t: 0, pos: [0, 1.76, -4.2], look: [0, 1.75, -6], fov: 30}, {t: d * 0.75, pos: [0, 2.6, 6.5], look: [0, 1.7, -6], fov: 34, ease: 'smooth'}, {t: d, pos: [0, 2.8, 8], look: [0, 1.7, -6], fov: 34}])} bg="#0e1218" exposure={lerp(1.25, 1.05, k)}>
                <ModernGallery10 light={lerp(1, 0.6, k)} />
              </Stage3D>
            </Grade>
          );
        }}
      </Shot>
      <AbsoluteFill style={{background: '#000', opacity: interpolate(fr, [titleAt - 30, titleAt + 10], [0, 0.72], clamp)}} />
      <TitleCard title="THE WORLD DIDN'T KNOW HOW FAMOUS SHE WAS…" sub="…until she disappeared." from={titleAt} to={A.end + 14} y={300} size={72} />
      <AbsoluteFill style={{background: '#000', opacity: interpolate(fr, [A.end - 45, A.end - 2], [0, 1], clamp)}} />
    </AbsoluteFill>
  );
};

