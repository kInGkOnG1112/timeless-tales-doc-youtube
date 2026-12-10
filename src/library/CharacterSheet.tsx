import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Character, Figure, POSES} from './Figure';
import {FONT} from '../engine/theme';
import {type Outfit, Person, PERSON_POSES} from './Person';

/** Character reference sheet: one rig, every pose, two lighting setups. Rendered to out/reference/.
 *  Composed at 1080x1920: register it with `format: 'portrait'` in a story's stills. */
export const CharacterSheet: React.FC<{who: Character}> = ({who}) => {
  const entries = Object.entries(POSES);
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2a2420, #0a0908 75%)'}}>
      <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontSize: 64, fontWeight: 700, color: '#f3e6d2', letterSpacing: '0.08em'}}>
        {who === 'inventor' ? 'CHARACTER A · THE INVENTOR' : 'CHARACTER B · THE LISTENER'}
      </div>
      <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: FONT.caption, fontSize: 26, color: '#bfae96', letterSpacing: '0.1em'}}>
        {who === 'inventor'
          ? 'Frock coat to the knee · waistcoat · high collar & bow tie · wavy hair · full beard · rim-lit silhouette only'
          : 'Rolled shirt sleeves · waistcoat · no coat · short hair · moustache · rim-lit silhouette only'}
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {entries.map(([name, pose], i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 200 + col * 340;
          const y = 700 + row * 540;
          return (
            <g key={name}>
              <Figure who={who} x={x - 20} y={y} s={0.46} pose={pose} id={`cs-${who}-${name}`} rim={row % 2 ? '#9fd8ff' : '#ffc27a'} />
              <text x={x} y={y + 50} textAnchor="middle" fill="#d9c7ab" fontFamily={FONT.caption} fontSize={26} fontWeight={800} letterSpacing="0.12em">
                {name}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Reference sheet for the modern-era Person rig (one outfit, every pose, two rim colours). */
export const PersonSheet: React.FC<{outfit: Outfit; title?: string; note?: string; rims?: [string, string]; bg?: string}> = ({outfit, title, note, rims, bg = 'radial-gradient(ellipse at 50% 40%, #1a2340, #05070c 75%)'}) => {
  const entries = Object.entries(PERSON_POSES);
  return (
    <AbsoluteFill style={{background: bg}}>
      <div style={{position: 'absolute', top: 60, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontSize: 60, fontWeight: 700, color: '#e8f0ff', letterSpacing: '0.08em'}}>
        {title ?? (outfit === 'researcher' ? 'CHARACTER · 1950s RESEARCHER' : 'CHARACTER · MODERN USER')}
      </div>
      <div style={{position: 'absolute', top: 150, left: 80, right: 80, textAlign: 'center', fontFamily: FONT.caption, fontSize: 26, color: '#9fb4d8', letterSpacing: '0.06em'}}>
        {note ?? (outfit === 'researcher'
          ? 'Short side-parted hair · glasses · shirt, narrow tie, belt · anonymous rim-lit silhouette, no face'
          : 'Loose hair · hoodie with bunched hood · anonymous rim-lit silhouette, no face')}
      </div>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        {entries.map(([name, pose], i) => {
          const col = i % 3;
          const row = Math.floor(i / 3);
          const x = 200 + col * 340;
          const y = 820 + row * 760;
          return (
            <g key={name}>
              <Person outfit={outfit} x={x - 20} y={y} s={0.42} pose={pose} id={`ps-${outfit}-${name}`} rim={rims ? rims[row % 2] : row % 2 ? '#8b6cff' : outfit === 'researcher' ? '#ffcf7a' : '#5cc8ff'} />
              <text x={x} y={y + 260} textAnchor="middle" fill="#c9d6f0" fontFamily={FONT.caption} fontSize={26} fontWeight={800} letterSpacing="0.12em">
                {name}
              </text>
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
