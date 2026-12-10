import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {FONT} from '../../../src/engine/theme';
import {Figure, LISTEN, STAND} from '../../../src/library/Figure';
import {VoltaicPile} from '../../../src/library/Energy';
import {T} from '../timing';
import {CoveredObject, Hand} from './lab';
import {P} from './look';
import {STUDY} from '../scenes/shared';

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

/** Cast: the anonymous scientist and assistant (silhouettes, never a likeness), and Volta (archival image only). */
export const CastSheet: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a2018, #0a0807 75%)'}}>
    <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontSize: 60, fontWeight: 700, color: '#f3e6d2', letterSpacing: '0.08em'}}>
      CAST · LABORATORY, 1790s
    </div>
    <div style={{position: 'absolute', top: 146, left: 80, right: 80, textAlign: 'center', fontFamily: FONT.caption, fontSize: 24, color: '#bfae96', letterSpacing: '0.06em'}}>
      Anonymous candle-rim-lit silhouettes until the reveal · no faces · late-18th-century coats, lace cuffs · Volta appears only as an archival engraving
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <Figure who="inventor" x={260} y={980} s={0.55} pose={STUDY} id="cs-sci" rim={P.candle} flip />
      <Name x={260} y={1030} title="THE SCIENTIST" note="unnamed until Scene 5 · gold rim" />
      <Figure who="listener" x={560} y={980} s={0.52} pose={LISTEN} id="cs-asst" rim={P.candle} />
      <Name x={560} y={1030} title="ASSISTANT" note="background only" />
      <Figure who="inventor" x={820} y={980} s={0.5} pose={STAND} id="cs-std" rim={P.blueHot} />
      <Name x={830} y={1030} title="SCIENTIST · NIGHT" note="blue window rim" />
      <Hand x={260} y={1300} s={0.5} />
      <Name x={300} y={1420} title="HANDS" note="lace cuff · anonymous" />
    </svg>
    <div style={{position: 'absolute', left: 620, top: 1180, width: 300, height: 435, overflow: 'hidden', border: `6px solid ${P.gold}`}}>
      <Img src={staticFile(T.ASSET + 'historical-photos/volta-bonatti-1837.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'sepia(0.5)'}} />
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <Name x={770} y={1665} title="ALESSANDRO VOLTA" note="archival engraving only (Bonatti, 1837)" />
    </svg>
  </AbsoluteFill>
);

/** Props: the covered object (Scenes 1–4) and the pile reconstruction (Scenes 5–6). */
export const PropsSheet: React.FC = () => (
  <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a2018, #0a0807 75%)'}}>
    <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontSize: 60, fontWeight: 700, color: '#f3e6d2', letterSpacing: '0.08em'}}>
      PROPS · THE EXPERIMENT
    </div>
    <div style={{position: 'absolute', top: 146, left: 80, right: 80, textAlign: 'center', fontFamily: FONT.caption, fontSize: 24, color: '#bfae96', letterSpacing: '0.06em'}}>
      Before the reveal it is only ever seen under linen · after: copper / zinc / brine-soaked cloth, repeated, held between rods (reconstruction)
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <CoveredObject x={300} y={800} s={0.9} t={0} />
      <Name x={300} y={860} title="COVERED" note="Scenes 1–4" />
      <CoveredObject x={780} y={800} s={0.9} t={0} glow={1} lift={0.4} />
      <Name x={780} y={860} title="COVERED · GLOW" note="Scene 4 & thumbnail" />
      <VoltaicPile x={620} y={1620} s={1.25} orbit={0.4} labels={1} flow={0.8} t={40} glow={0.4} id="ps-pile" />
      <Name x={620} y={1700} title="VOLTAIC PILE (RECONSTRUCTION)" note="Scene 5 · orbit + current flow" />
    </svg>
  </AbsoluteFill>
);
