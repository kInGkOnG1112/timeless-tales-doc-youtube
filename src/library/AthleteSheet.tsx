import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT} from '../engine/theme';
import {Athlete, AthleteFront, type Expression, type Look, standing} from './Athlete';
import {BarEndOn, BarFace, jumpPose, LandingPit, planJump, runPose, type JumpKind} from './HighJump';
import {centerOfMass} from './Athlete';

const Label: React.FC<{x: number; y: number; children: React.ReactNode; size?: number}> = ({x, y, children, size = 22}) => (
  <div style={{position: 'absolute', left: x - 200, top: y, width: 400, textAlign: 'center', fontFamily: FONT.caption, fontWeight: 700, fontSize: size, letterSpacing: '0.12em', color: '#d9cdb6', textTransform: 'uppercase'}}>{children}</div>
);

/** Character turnaround (front, three-quarter, side, back) + expressions for one look. 1920x1080 reference still. */
export const AthleteSheet: React.FC<{look: Look; name: string; note?: string}> = ({look, name, note}) => {
  const exprs: Expression[] = ['neutral', 'determined', 'frustrated', 'curious', 'confident', 'joy', 'focused', 'surprised'];
  return (
    <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 40%, #2b2722, #0c0b0a 75%)'}}>
      <div style={{position: 'absolute', top: 34, width: '100%', textAlign: 'center', fontFamily: FONT.headline, fontWeight: 700, fontSize: 52, color: '#f3e6d2', letterSpacing: '0.08em'}}>{name}</div>
      {note && <div style={{position: 'absolute', top: 104, width: '100%', textAlign: 'center', fontFamily: FONT.caption, fontSize: 22, color: '#bfae96', letterSpacing: '0.06em'}}>{note}</div>}
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        <line x1={80} x2={1840} y1={700} y2={700} stroke="#4a4238" strokeWidth={2} />
        <AthleteFront look={look} pose={{x: 0}} view="front" ox={260} oy={700} s={2.6} expr="neutral" />
        <AthleteFront look={look} pose={{x: 0}} view="threeQuarter" ox={600} oy={700} s={2.6} expr="determined" />
        <Athlete look={look} pose={standing(0, 1)} ox={940} oy={700} s={2.6} expr="neutral" shadow={0.3} />
        <AthleteFront look={look} pose={{x: 0}} view="back" ox={1260} oy={700} s={2.6} />
        <Athlete look={look} pose={runPose(0.15, 0)} ox={1620} oy={700} s={2.6} expr="focused" shadow={0.3} />
        {exprs.map((e, i) => (
          <g key={e}>
            <g transform={`translate(${170 + i * 225} 880)`}>
              <AthleteFront look={look} pose={{x: 0}} view="front" ox={0} oy={460} s={2.2} expr={e} shadow={0} />
            </g>
          </g>
        ))}
        <rect x={0} y={1010} width={1920} height={70} fill="#0c0b0a" />
      </svg>
      {['front', 'three-quarter', 'side', 'back', 'run'].map((t, i) => (
        <Label key={t} x={[260, 600, 940, 1260, 1620][i]} y={716}>
          {t}
        </Label>
      ))}
      {exprs.map((e, i) => (
        <Label key={e} x={170 + i * 225} y={1030} size={18}>
          {e}
        </Label>
      ))}
    </AbsoluteFill>
  );
};

/** Filmstrip of a jump: overlaid poses with the centre-of-mass arc, for motion review. */
export const JumpStrip: React.FC<{kind: JumpKind; bar: number; look: Look}> = ({kind, bar, look}) => {
  const plan = planJump({kind, bar});
  const s = 2.2;
  const ox = 960;
  const oy = 980;
  const us = [-0.2, 0, 0.17, 0.34, 0.48, 0.64, 0.82, 1, 1.4];
  const arc = Array.from({length: 60}, (_, i) => centerOfMass(jumpPose(plan, (i / 59) * plan.T).pose));
  return (
    <AbsoluteFill style={{background: '#0b0f16'}}>
      <svg width={1920} height={1080} style={{position: 'absolute'}}>
        {Array.from({length: 13}, (_, i) => (
          <line key={i} x1={0} x2={1920} y1={oy - i * 25 * s} y2={oy - i * 25 * s} stroke="#1d2533" strokeWidth={1} />
        ))}
        {kind === 'flop' ? <LandingPit kind="foam" x0={20} x1={330} ox={ox} oy={oy} s={s} /> : <LandingPit kind="foam" x0={-200} x1={200} h={40} ox={ox} oy={oy} s={s} color="#283e5a" />}
        {kind === 'flop' || kind === 'scissors' ? <BarEndOn h={bar} ox={ox} oy={oy} s={s} /> : <BarFace h={bar} x0={-180} x1={180} ox={ox} oy={oy} s={s} />}
        <line x1={0} x2={1920} y1={oy - bar * s} y2={oy - bar * s} stroke="#ffd25c" strokeOpacity={0.5} strokeDasharray="10 8" />
        {us.map((u, i) => {
          const {pose} = jumpPose(plan, u * plan.T);
          return <Athlete key={i} look={look} pose={pose} ox={ox} oy={oy} s={s} expr="focused" ghost={i === 4 ? undefined : `hsl(${200 + i * 12} 60% 70%)`} ghostOpacity={0.35} />;
        })}
        <path d={`M ${arc.map((p) => `${ox + p[0] * s} ${oy - p[1] * s}`).join(' L ')}`} fill="none" stroke="#ff6b3d" strokeWidth={3} strokeDasharray="6 6" />
        {(() => {
          const c = centerOfMass(jumpPose(plan, 0.48 * plan.T).pose);
          return <circle cx={ox + c[0] * s} cy={oy - c[1] * s} r={9} fill="#ff6b3d" stroke="#fff" strokeWidth={2} />;
        })()}
      </svg>
      <Label x={960} y={40} size={30}>
        {kind} · bar {bar} cm · flight {plan.T.toFixed(2)} s · COM peak {(plan.peak[1] - bar).toFixed(0)} cm vs bar
      </Label>
    </AbsoluteFill>
  );
};
