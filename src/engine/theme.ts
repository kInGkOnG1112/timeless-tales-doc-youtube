import {loadFont as loadOswald} from '@remotion/google-fonts/Oswald';
import {loadFont as loadCinzel} from '@remotion/google-fonts/Cinzel';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import {loadFont as loadCormorant} from '@remotion/google-fonts/CormorantGaramond';

export const FONT = {
  headline: loadOswald('normal', {weights: ['500', '700'], subsets: ['latin']}).fontFamily,
  reveal: loadCinzel('normal', {weights: ['600', '800'], subsets: ['latin']}).fontFamily,
  caption: loadInter('normal', {weights: ['700', '800', '900'], subsets: ['latin']}).fontFamily,
  hand: loadCaveat('normal', {weights: ['500', '700'], subsets: ['latin']}).fontFamily,
  serif: loadCormorant('normal', {weights: ['500', '600', '700'], subsets: ['latin']}).fontFamily,
  serifItalic: loadCormorant('italic', {weights: ['500', '600'], subsets: ['latin']}).fontFamily,
};

export const C = {
  black: '#040506',
  ink: '#07090b',
  shadow: '#0b1014',
  wall: '#1a1d1c',
  wallLit: '#3a3128',
  wood: '#3b2414',
  woodLit: '#7a4a26',
  woodDark: '#1c110a',
  amber: '#ffb35c',
  amberHot: '#ffd59a',
  tungsten: '#ffcf8a',
  cool: '#8fb4c9',
  coolDeep: '#20343f',
  glass: 'rgba(210,235,240,0.18)',
  glassEdge: 'rgba(235,250,255,0.55)',
  agar: '#c9a865',
  agarDeep: '#8a6a34',
  colony: '#f1c34f',
  colonyDeep: '#b9861f',
  mold: '#cfe6c9',
  moldCore: '#4f8a67',
  moldDeep: '#2d5a43',
  highlight: '#ffc65c',
  paper: '#e3d2a8',
  inkBlue: '#1f2a44',
  copper: '#c06a32',
  copperHot: '#ffb070',
  copperDark: '#5a2a12',
  gold: '#e8b960',
  goldHot: '#ffe3a3',
  night: '#0a1220',
  nightHaze: '#1b2a3e',
  moon: '#cfe0f0',
  signal: '#ffe7b0',
  electric: '#9fd8ff',
};
