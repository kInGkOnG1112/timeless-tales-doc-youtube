import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../../../src/engine/theme';
import {Figure, LISTEN, STAND} from '../../../src/library/Figure';
import {GlobeInhaler, OpTable, Patient} from './theater';
import {Clinician, ModernPatient} from './modern';
import {P} from './look';
import {OFFER, WORK} from '../scenes/shared';

const Name: React.FC<{x: number; y: number; title: string; note: string}> = ({x, y, title, note}) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fill={P.goldHot} fontFamily={FONT.caption} fontSize={26} fontWeight={800} letterSpacing="0.12em">
      {title}
    </text>
    <text x={x} y={y + 34} textAnchor="middle" fill="#bfae96" fontFamily={FONT.caption} fontSize={19} fontWeight={700}>
      {note}
    </text>
  </g>
);

/** Reference sheet for the 1846 cast: every recurring character, always anonymous and rim-lit. */
export const Cast1846Sheet: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a2018, #0a0807 75%)'}}>
    <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontSize: 60, fontWeight: 700, color: '#f3e6d2', letterSpacing: '0.08em'}}>
      CAST · OPERATING THEATRE, 1846
    </div>
    <div style={{position: 'absolute', top: 146, left: 80, right: 80, textAlign: 'center', fontFamily: FONT.caption, fontSize: 24, color: '#bfae96', letterSpacing: '0.06em'}}>
      Anonymous rim-lit silhouettes · no faces, no likeness of real people · period dress: frock coats, waistcoats, high collars · gold rim = candle / skylight, blue rim = the dentist
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <Figure who="inventor" x={220} y={900} s={0.5} pose={WORK} id="cs-surgeon" rim={P.candle} />
      <Name x={240} y={950} title="SURGEON" note="frock coat · works at the table" />
      <Figure who="inventor" x={600} y={900} s={0.5} pose={OFFER} id="cs-dentist" rim={P.blueHot} prop={<GlobeInhaler x={0} y={20} s={0.36} id="cs-inh" />} />
      <Name x={620} y={950} title="DENTIST" note="glass inhaler · blue rim" />
      <Figure who="listener" x={900} y={900} s={0.5} pose={LISTEN} id="cs-assist" rim={P.candle} />
      <Name x={920} y={950} title="ASSISTANT" note="rolled sleeves" />
      <OpTable x={330} y={1420} s={0.8} back={0.35} />
      <Patient x={330} y={1420} s={0.8} back={0.35} lift={1} />
      <Name x={340} y={1470} title="PATIENT · AWAKE" note="linen shirt · head raised (Scene 1)" />
      <OpTable x={790} y={1420} s={0.8} back={0.7} />
      <Patient x={790} y={1420} s={0.8} back={0.7} />
      <Name x={800} y={1470} title="PATIENT · ASLEEP" note="reclined chair-table (1846)" />
      <Figure who="inventor" x={520} y={1840} s={0.3} pose={STAND} id="cs-lect" rim={P.goldHot} />
      <Name x={760} y={1700} title="LECTURER (1840s HALL)" note="same rig, gold rim, holds a flask" />
    </svg>
  </AbsoluteFill>
);

/** Reference sheet for the modern theatre: clinicians and patient. */
export const ModernCastSheet: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #1c3040, #05080c 75%)'}}>
    <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontSize: 60, fontWeight: 700, color: '#e8f4ff', letterSpacing: '0.08em'}}>
      CAST · MODERN OPERATING THEATRE
    </div>
    <div style={{position: 'absolute', top: 146, left: 80, right: 80, textAlign: 'center', fontFamily: FONT.caption, fontSize: 24, color: '#9fc0d8', letterSpacing: '0.06em'}}>
      Teal scrubs, caps and masks · cool rim light · patient under a blue drape, breathing through a mask · calm, nothing graphic
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <Clinician x={260} y={1000} s={0.9} t={0} seed={1} />
      <Name x={260} y={1050} title="CLINICIAN A" note="standing" />
      <Clinician x={780} y={1000} s={0.9} t={0} lean={0.5} reach={0.7} flip seed={2} rim="#e0f2ff" />
      <Name x={780} y={1050} title="ANESTHESIOLOGIST" note="leaning in, hand at the mask" />
      <ModernPatient x={480} y={1600} s={0.95} t={0} />
      <Name x={540} y={1660} title="PATIENT" note="draped, masked, asleep" />
    </svg>
  </AbsoluteFill>
);
