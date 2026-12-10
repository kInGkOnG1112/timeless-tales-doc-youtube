import type {StoryEntry} from '../../src/engine/story';
import {Reel} from './Reel';
import {Thumbnail} from './Thumbnail';
import {T} from './timing';
import story from './story.json';
import {AthleteSheet, JumpStrip} from '../../src/library/AthleteSheet';
import {CAST} from '../../src/library/Athlete';

export const entry: StoryEntry = {
  slug: T.slug,
  title: story.title,
  durationInFrames: T.TOTAL_FRAMES,
  Reel,
  Thumbnail,
  stills: [
    {id: 'SheetFosbury', component: AthleteSheet, props: {look: CAST.fosbury, name: 'DICK FOSBURY · MEXICO CITY 1968', note: '21 · 193 cm · lean · fair · short dark-brown side-parted hair · USA kit'}},
    {id: 'SheetFosburyTeen', component: AthleteSheet, props: {look: CAST.fosburyTeen, name: 'DICK FOSBURY · MEDFORD HIGH SCHOOL', note: 'teenage Fosbury · school kit'}},
    {id: 'SheetFosburyOSU', component: AthleteSheet, props: {look: CAST.fosburyOSU, name: 'DICK FOSBURY · OREGON STATE', note: 'college kit'}},
    {id: 'SheetCaruthers', component: AthleteSheet, props: {look: CAST.caruthers, name: 'ED CARUTHERS · USA'}},
    {id: 'SheetGavrilov', component: AthleteSheet, props: {look: CAST.gavrilov, name: 'VALENTIN GAVRILOV · USSR'}},
    {id: 'SheetCoachHS', component: AthleteSheet, props: {look: CAST.coachHS, name: 'HIGH-SCHOOL COACH'}},
    {id: 'SheetCoachCollege', component: AthleteSheet, props: {look: CAST.coachCollege, name: 'COLLEGE COACH'}},
    {id: 'SheetOfficial', component: AthleteSheet, props: {look: CAST.official, name: 'OFFICIAL / JUDGE'}},
    {id: 'SheetPress', component: AthleteSheet, props: {look: CAST.press, name: 'JOURNALIST'}},
    {id: 'StripFlop', component: JumpStrip, props: {kind: 'flop', bar: 224, look: CAST.fosbury}},
    {id: 'StripStraddle', component: JumpStrip, props: {kind: 'straddle', bar: 200, look: CAST.rival}},
    {id: 'StripScissors', component: JumpStrip, props: {kind: 'scissors', bar: 170, look: CAST.rival}},
  ],
};
