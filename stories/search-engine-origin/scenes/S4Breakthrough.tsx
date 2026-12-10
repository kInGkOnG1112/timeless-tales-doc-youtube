import React from 'react';
import {AbsoluteFill} from 'remotion';
import {BEATS, SCENES} from '../beats';
import {Camera, Dust, easeOut, Flash, tween} from '../../../src/engine/fx';
import {rel, Shot, Svg} from '../../../src/engine/Shot';
import {P_TYPE} from '../../../src/library/Person';
import {LinkGraph, makeWebGraph, MONO, ResultStack, SearchBox} from '../../../src/library/Web';
import {Bg, P, Provenance, Tag, Title} from '../art/look';
import {StudentsLab} from '../art/rooms';

const S = SCENES.breakthrough;

/** Pseudo-code on the students' monitors: illustrative only, not the original source. */
const CODE = [
  ['> crawl pages', '> store links', '> build graph'],
  ['> for each page:', '>   score(links in)', '> sort by score'],
];
const Terminal: React.FC<{i: number; p: number; t: number}> = ({i, p, t}) => {
  const lines = CODE[i];
  const total = lines.join('').length;
  let budget = Math.round(p * total);
  return (
    <g>
      <rect x={0} y={0} width={480} height={360} fill="#04120a" />
      {lines.map((l, k) => {
        const s = l.slice(0, Math.max(0, budget));
        budget -= l.length;
        return (
          <text key={k} x={28} y={80 + k * 70} fontFamily={MONO} fontSize={38} fontWeight={700} fill="#7dffa8" style={{filter: 'drop-shadow(0 0 6px #3dff7a)'}}>
            {s}
            {s.length < l.length && s.length > 0 && Math.floor(t / 6) % 2 === 0 ? '█' : ''}
          </text>
        );
      })}
    </g>
  );
};

export const S4Breakthrough: React.FC = () => {
  const B = rel(BEATS.breakthrough, S.from);
  // result rows ordered by the graph's own scores: the "after" order is the real ranking of 5 sample pages
  const g = makeWebGraph('b-web', 110, 1300, 1000);
  const sample = [g.order[0], g.order[1], g.order[3], g.order[7], g.order[20]];
  const scores = sample.map((i) => g.pr[i]);
  const shuffled = [3, 0, 4, 1, 2];
  const sorted = [0, 1, 2, 3, 4];
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {/* A: the system takes shape on two screens */}
      <Shot from={0} to={B.graphShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Camera zoom={tween(t, [0, dur], [1.35, 1.5])} y={1060}>
              <Svg>
                <StudentsLab t={t} id="b-lab" poses={[P_TYPE, P_TYPE]} screen={(i) => <Terminal i={i} p={tween(t, [0, dur], [0.15, 1])} t={t} />} />
              </Svg>
            </Camera>
          </AbsoluteFill>
        )}
      </Shot>

      {/* B: relationships between websites: a massive web builds */}
      <Shot from={B.graphShot} to={B.signalShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.6} cy="50%" />
            <Camera zoom={tween(t, [0, dur], [1.6, 1.05], easeOut)} y={1000} rotate={tween(t, [0, dur], [-4, 0])}>
              <Svg>
                <LinkGraph x={-110} y={500} w={1300} h={1000} seed="b-web" n={110} t={t} build={tween(t, [0, dur * 0.85], [0.35, 1])} chaos={tween(t, [0, dur], [0.5, 0.1])} />
              </Svg>
            </Camera>
            <Dust count={40} seed="b2" color={P.blueHot} opacity={0.4} speed={0.3} />
          </AbsoluteFill>
        )}
      </Shot>

      {/* C: links as signals: votes flow; the most linked-to pages swell */}
      <Shot from={B.signalShot} to={B.organizeShot}>
        {(t, dur) => (
          <AbsoluteFill>
            <Bg glow={0.7} tone="amber" cy="55%" />
            <Camera zoom={tween(t, [0, dur], [1.05, 1.15])} y={1000}>
              <Svg>
                <LinkGraph x={-110} y={500} w={1300} h={1000} seed="b-web" n={110} t={t + 90} build={1} chaos={0.1} rank={tween(t, [B.signals - B.signalShot - 10, B.signals - B.signalShot + 30], [0, 1], easeOut)} pulse={tween(t, [0, 12], [0, 1])} top={6} />
              </Svg>
            </Camera>
            <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(4,6,10,0.92) 0%, rgba(4,6,10,0.75) 24%, rgba(4,6,10,0) 36%)'}} />
          </AbsoluteFill>
        )}
      </Shot>
      <Title lines={['A BETTER WAY', 'TO RANK THE WEB.']} from={B.signalShot + 2} to={B.organizeShot - 2} y={220} size={96} variant="impact" accent={[1]} />
      <Tag text="LINKS AS ONE SIGNAL OF IMPORTANCE" from={B.signals} to={B.organizeShot - 2} y={470} />

      {/* D: chaos resolves into a clean, ranked list under a calm search box */}
      <Shot from={B.organizeShot} to={S.dur + 8} fadeOut={0}>
        {(t, dur) => {
          const o = B.organize - B.organizeShot;
          const calm = tween(t, [o, o + 24], [1, 0]);
          return (
            <AbsoluteFill>
              <Bg glow={0.8} cy="52%" />
              <Camera zoom={tween(t, [0, dur], [1.08, 1.0], easeOut)} y={1000}>
                <Svg>
                  <g opacity={tween(t, [o + 10, o + 30], [0, 1])}>
                    <SearchBox x={120} y={640} w={840} t={t} query="" caret />
                  </g>
                  <ResultStack x={120} y={740} w={840} seed="b-res" rows={5} from={shuffled} to={sorted} p={tween(t, [o, o + 34], [0, 1])} t={t} jitter={calm} scores={scores} scoreP={tween(t, [o + 6, o + 40], [0, 1])} best={0} rowH={128} />
                </Svg>
              </Camera>
              <Provenance kind="recreation" detail="ILLUSTRATIVE RANKING" opacity={tween(t, [6, 16], [0, 1])} />
              <AbsoluteFill style={{opacity: tween(t, [dur - 6, dur + 6], [0, 1]), background: '#000'}} />
            </AbsoluteFill>
          );
        }}
      </Shot>
      <Flash at={B.organize + 2} dur={10} color="#cfe0ff" peak={0.25} />
      <Title lines={['A NEW APPROACH', 'TO SEARCH.']} from={B.organize + 8} to={S.dur} y={240} size={96} variant="rise" accent={[1]} cool />
    </AbsoluteFill>
  );
};
