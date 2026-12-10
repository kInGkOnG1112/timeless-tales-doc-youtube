import React from 'react';
import {Figure, LISTEN, LEAN_DESK, mixPose, STAND, type Pose} from '../../../src/library/Figure';
import {Gallery, OpTable, Patient, TheaterFloor, TheaterShell} from '../art/theater';
import {P} from '../art/look';

/** Operating-table placement shared by every wide theatre shot (canvas px). */
export const TABLE = {x: 470, y: 1450, s: 1.1};

/** A pose for the anonymous 1840s figures: arms forward and low, working at the table. */
export const WORK: Pose = {...STAND, lean: 16, head: 20, fShoulder: 50, fElbow: 40, bShoulder: 36, bElbow: 44};
/** Arms raised toward the patient's face (holding the inhaler). */
export const OFFER: Pose = {...STAND, lean: 18, head: 14, fShoulder: 78, fElbow: 30, bShoulder: 40, bElbow: 50};

/**
 * Wide 1840s operating theatre: dome, gallery, floor, the table and its patient, plus optional people.
 * cast: which anonymous figures stand around the table.
 */
export const TheaterWide: React.FC<{
  id: string;
  t: number;
  day?: number;
  lean?: number;
  fill?: number;
  tone?: 'gold' | 'blue';
  back?: number;
  lift?: number;
  patient?: boolean;
  cast?: {surgeon?: number; assistants?: number; dentist?: number};
  work?: number;
  dentistProp?: React.ReactNode;
}> = ({id, t, day = 0.8, lean = 0, fill = 1, tone = 'gold', back = 0.35, lift = 0, patient = true, cast = {}, work = 0, dentistProp}) => {
  const rim = tone === 'blue' ? P.blueHot : P.candle;
  const pose = (k: number) => mixPose(STAND, WORK, k);
  return (
    <g>
      <TheaterShell id={`${id}-sh`} day={day} tone={tone} />
      <Gallery id={`${id}-g`} t={t} lean={lean} fill={fill} rim={rim} rimO={0.35 + 0.35 * day} />
      <TheaterFloor light={day} tone={rim} />
      {/* assistants behind the table */}
      {cast.assistants ? (
        <g opacity={cast.assistants}>
          <Figure who="listener" x={180} y={1420} s={0.6} pose={mixPose(LISTEN, WORK, work)} id={`${id}-a1`} rim={rim} />
          <Figure who="listener" x={650} y={1400} s={0.56} pose={mixPose(STAND, LEAN_DESK, work * 0.6)} id={`${id}-a2`} rim={rim} flip />
        </g>
      ) : null}
      <OpTable x={TABLE.x} y={TABLE.y} s={TABLE.s} back={back} rim={rim} />
      {patient && <Patient x={TABLE.x} y={TABLE.y} s={TABLE.s} back={back} breathe={t * 0.09} lift={lift} rim={rim} />}
      {cast.surgeon ? (
        <g opacity={cast.surgeon}>
          <Figure who="inventor" x={250} y={1500} s={0.66} pose={pose(work)} id={`${id}-sg`} rim={rim} />
        </g>
      ) : null}
      {cast.dentist ? (
        <g opacity={cast.dentist}>
          <Figure who="inventor" x={1000} y={1510} s={0.66} pose={OFFER} id={`${id}-dn`} rim={P.blueHot} flip prop={dentistProp} />
        </g>
      ) : null}
    </g>
  );
};

/** Two eyelids closing over the frame (0 open, 1 shut). */
export const Eyelids: React.FC<{k: number}> = ({k}) => {
  if (k <= 0.001) return null;
  const h = 980 * k;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <path d={`M -50 -50 L 1130 -50 L 1130 ${h - 40} Q 540 ${h + 120 * k} -50 ${h - 40} Z`} fill="#000" />
      <path d={`M -50 1970 L 1130 1970 L 1130 ${1920 - h + 40} Q 540 ${1920 - h - 120 * k} -50 ${1920 - h + 40} Z`} fill="#000" />
    </svg>
  );
};
