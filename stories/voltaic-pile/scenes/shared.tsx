import React from 'react';
import {Figure, LEAN_DESK, STAND, type Pose} from '../../../src/library/Figure';
import {Candle} from '../../../src/library/Props';
import {CoveredObject, LabRoom, LabTable, TABLE_Y} from '../art/lab';
import {P} from '../art/look';

/** Where the covered experiment sits in every wide lab shot. */
export const COVER = {x: 430, y: TABLE_Y, s: 1};

/** Studying: leaning over the table, one hand raised toward the chin. */
export const STUDY: Pose = {...LEAN_DESK, lean: 14, head: 22, fShoulder: 60, fElbow: 120, bShoulder: 30, bElbow: 40};

/**
 * The wide laboratory: stone wall, window, shelves; the anonymous scientist (a rim-lit silhouette) behind
 * the table; the covered object on it; two candles.
 */
export const LabWide: React.FC<{
  id: string;
  t: number;
  light?: number;
  moon?: number;
  glow?: number;
  lift?: number;
  figure?: number;
  pose?: Pose;
  figureX?: number;
  cover?: boolean;
}> = ({id, t, light = 1, moon = 1, glow = 0, lift = 0, figure = 0, pose = STAND, figureX = 800, cover = true}) => (
  <g>
    <LabRoom id={id} t={t} light={light} moon={moon} candles={false} table={false} />
    {figure > 0 && <Figure who="inventor" x={figureX} y={1760} s={0.95} pose={pose} id={`${id}-fig`} rim={P.candle} opacity={figure} flip />}
    <LabTable id={id} light={light} />
    {cover && <CoveredObject x={COVER.x} y={COVER.y} s={COVER.s} t={t} glow={glow} lift={lift} />}
    <Candle x={150} y={TABLE_Y} s={1} t={t} seed={1} />
    <Candle x={225} y={TABLE_Y} s={0.75} t={t} seed={2} />
  </g>
);
