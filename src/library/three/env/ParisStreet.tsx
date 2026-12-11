/**
 * A Paris boulevard, 1911 (reconstruction): Haussmann stone façades with iron balconies and zinc mansards,
 * cobbled roadway, raised pavements, gas lamps, a Morris advertising column and an early automobile.
 * The street runs along z (from +10 toward -70); the roadway is x in [-6, 6].
 */
import React from 'react';
import {Box, Cyl, KeyLight, mat, Plane, rng, useCanvasTex, type V3} from '../core';
import {useCobbles, useStone, useZinc} from '../textures';
import {useTexMat} from './Louvre';

const Facade: React.FC<{z: number; side: 1 | -1; seed: number; stoneM: import('three').Material; zincM: import('three').Material; night?: boolean}> = ({z, side, seed, stoneM, zincM, night}) => {
  const r = rng('facade' + seed);
  const W = 11.6;
  const H = 16 + Math.floor(r() * 3);
  const win = mat(night ? '#3a2a14' : '#22262a', 0.3, 0.2, night ? '#ffb860' : undefined, night ? 0.6 : 1);
  const frame = mat('#d8ccb0', 0.7);
  const iron = mat('#141414', 0.5, 0.6);
  const awning = mat(['#7a2a24', '#2a4a3a', '#3a3a5a', '#8a6a2a'][Math.floor(r() * 4)], 0.8);
  const x0 = side * 6;
  return (
    <group position={[x0 + side * 5.5, 0, z]}>
      <Box s={[11, H, W]} position={[0, H / 2, 0]} m={stoneM} />
      {/* mansard roof */}
      <Box s={[9, 3, W - 0.4]} position={[side * 0.6, H + 1.5, 0]} m={zincM} />
      {Array.from({length: 4}, (_, i) => (
        <Box key={i} s={[1.2, 1.6, 1.0]} position={[-side * 4.6, H + 1.4, -W / 2 + 1.6 + i * 2.8]} m={stoneM} />
      ))}
      {/* shopfronts */}
      {Array.from({length: 3}, (_, i) => {
        const zz = -W / 2 + 2 + i * 3.8;
        return (
          <group key={i} position={[-side * 5.52, 0, zz]}>
            <Box s={[0.1, 3.2, 3.0]} position={[0, 1.8, 0]} m={mat('#1a1410', 0.4, 0, night ? '#ffa850' : undefined, night ? 0.35 : 1)} />
            <Box s={[1.2, 0.08, 3.2]} position={[-side * 0.6, 3.6, 0]} rotation={[0, 0, side * 0.35]} m={awning} />
          </group>
        );
      })}
      {/* windows by floor, balconies on the 2nd and 5th floors */}
      {Array.from({length: 5}, (_, fl) => {
        const y = 5.2 + fl * 2.6;
        return (
          <group key={fl}>
            {Array.from({length: 4}, (_, i) => {
              const zz = -W / 2 + 1.6 + i * 2.8;
              const lit = night && r() < 0.45;
              return (
                <group key={i} position={[-side * 5.52, y, zz]}>
                  <Box s={[0.12, 1.85, 1.05]} m={frame} />
                  <Box s={[0.12, 1.6, 0.85]} position={[-side * 0.02, 0, 0]} m={lit ? mat('#5a3a10', 0.3, 0, '#ffc070', 1.4) : win} />
                </group>
              );
            })}
            {(fl === 0 || fl === 3) && (
              <group position={[-side * 5.9, y - 1.0, 0]}>
                <Box s={[0.8, 0.12, W - 0.6]} m={stoneM} />
                <Box s={[0.04, 0.9, W - 0.6]} position={[-side * 0.38, 0.5, 0]} m={iron} />
              </group>
            )}
          </group>
        );
      })}
      {/* cornice */}
      <Box s={[11.4, 0.4, W]} position={[-side * 0.2, H - 0.2, 0]} m={stoneM} />
    </group>
  );
};

/** Gas street lamp. */
export const GasLamp: React.FC<{position: V3; lit?: boolean}> = ({position, lit}) => {
  const iron = mat('#1c2220', 0.5, 0.6);
  return (
    <group position={position}>
      <Cyl r={0.12} r2={0.07} h={0.6} m={iron} position={[0, 0.3, 0]} />
      <Cyl r={0.05} h={3.4} m={iron} position={[0, 2.2, 0]} />
      <Cyl r={0.22} r2={0.12} h={0.45} m={mat('#f0dcb0', 0.3, 0, '#ffcf80', lit ? 2.2 : 0.15)} position={[0, 4.1, 0]} />
      <Cyl r={0.04} r2={0.26} h={0.15} m={iron} position={[0, 4.4, 0]} />
      {lit && <pointLight position={[0, 4.0, 0]} intensity={3} distance={12} decay={1.6} color="#ffc880" />}
    </group>
  );
};

/** Morris advertising column with posters. */
export const MorrisColumn: React.FC<{position: V3}> = ({position}) => {
  const poster = useCanvasTex('posters', 512, 256, (g, w, h) => {
    const r = rng('posters');
    g.fillStyle = '#e8dcc0';
    g.fillRect(0, 0, w, h);
    const cols = ['#b8352a', '#2a4a7a', '#e8b85a', '#2a6a4a', '#1a1a1a'];
    for (let i = 0; i < 8; i++) {
      g.fillStyle = cols[i % cols.length];
      g.fillRect(i * 64 + 4, 10 + r() * 20, 56, 150 + r() * 60);
      g.fillStyle = '#f4ecd8';
      g.fillRect(i * 64 + 10, 40, 44, 14);
    }
  });
  const m = useTexMat(poster, '#ffffff', 0.85);
  const green = mat('#24402e', 0.6, 0.3);
  return (
    <group position={position}>
      <Cyl r={0.62} h={0.3} m={green} position={[0, 0.15, 0]} />
      <mesh position={[0, 1.9, 0]} material={m} castShadow receiveShadow>
        <cylinderGeometry args={[0.55, 0.55, 3.0, 32]} />
      </mesh>
      <Cyl r={0.68} h={0.18} m={green} position={[0, 3.45, 0]} />
      <mesh position={[0, 3.7, 0]} material={green} castShadow>
        <sphereGeometry args={[0.6, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </mesh>
    </group>
  );
};

/** Early automobile (c. 1910): open tourer with spoked wheels that turn with `roll` (radians). */
export const Automobile: React.FC<{position?: V3; rotY?: number; roll?: number; color?: string}> = ({position, rotY = 0, roll = 0, color = '#1f3a2c'}) => {
  const body = mat(color, 0.35, 0.4);
  const black = mat('#0e0e0e', 0.5, 0.3);
  const brass = mat('#b08a46', 0.3, 0.9);
  const seat = mat('#3a1e14', 0.7);
  const wheel = (x: number, z: number) => (
    <group position={[x, 0.42, z]} rotation={[roll, 0, 0]}>
      <mesh rotation={[0, Math.PI / 2, 0]} material={black} castShadow>
        <torusGeometry args={[0.38, 0.05, 8, 28]} />
      </mesh>
      {Array.from({length: 6}, (_, i) => (
        <Box key={i} s={[0.03, 0.74, 0.03]} rotation={[(i / 6) * Math.PI, 0, 0]} m={mat('#c8b890', 0.6)} cast={false} />
      ))}
    </group>
  );
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {wheel(0.75, 1.2)}
      {wheel(-0.75, 1.2)}
      {wheel(0.75, -1.2)}
      {wheel(-0.75, -1.2)}
      <Box s={[1.3, 0.12, 3.4]} position={[0, 0.55, 0]} m={black} />
      {/* bonnet and brass radiator */}
      <Box s={[0.9, 0.5, 1.1]} position={[0, 0.86, 1.25]} m={body} />
      <Box s={[0.85, 0.6, 0.08]} position={[0, 0.88, 1.84]} m={brass} />
      {[-1, 1].map((s) => (
        <Cyl key={s} r={0.11} h={0.14} m={brass} rotation={[Math.PI / 2, 0, 0]} position={[s * 0.5, 1.02, 1.9]} />
      ))}
      {/* tub body with seats */}
      <Box s={[1.25, 0.62, 2.0]} position={[0, 0.92, -0.4]} m={body} />
      <Box s={[1.1, 0.5, 0.5]} position={[0, 1.3, -0.15]} m={seat} />
      <Box s={[1.1, 0.55, 0.5]} position={[0, 1.33, -1.15]} m={seat} />
      {/* steering column */}
      <Cyl r={0.025} h={0.7} m={black} rotation={[0.6, 0, 0]} position={[0.3, 1.35, 0.45]} />
      <mesh position={[0.3, 1.66, 0.25]} rotation={[0.97, 0, 0]} material={black}>
        <torusGeometry args={[0.18, 0.02, 6, 20]} />
      </mesh>
      {/* mudguards */}
      {[-1, 1].map((s) => (
        <Box key={s} s={[0.32, 0.05, 3.2]} position={[s * 0.75, 0.86, 0]} m={black} />
      ))}
    </group>
  );
};

export const ParisStreet: React.FC<{night?: boolean; len?: number}> = ({night = false, len = 70}) => {
  const cobble = useCobbles([12, 70]);
  const stone = useStone('#cdbf9f', [3, 5], 'haussmann');
  const pave = useStone('#a49a88', [2, 30], 'pave');
  const zinc = useZinc([4, 6]);
  const roadM = useTexMat(cobble, '#ffffff', 0.85);
  const stoneM = useTexMat(stone, '#ffffff', 0.85);
  const paveM = useTexMat(pave, '#ffffff', 0.9);
  const zincM = useTexMat(zinc, '#ffffff', 0.5, 0.3);
  const n = Math.ceil(len / 12);
  return (
    <group>
      {night ? (
        <>
          <hemisphereLight args={['#3a4a6a', '#0a0a10', 0.5]} />
          <KeyLight pos={[-10, 30, 10]} target={[0, 0, -20]} color="#8aa0d0" intensity={0.5} size={30} />
        </>
      ) : (
        <>
          <hemisphereLight args={['#dfe8f0', '#4a4034', 1.1]} />
          <KeyLight pos={[-14, 26, 8]} target={[0, 0, -18]} color="#fff0d8" intensity={3.0} size={30} />
        </>
      )}
      <Plane w={12} h={len + 10} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -len / 2 + 5]} m={roadM} />
      {[-1, 1].map((s) => (
        <Box key={s} s={[2.2, 0.16, len + 10]} position={[s * 7.1, 0.08, -len / 2 + 5]} m={paveM} />
      ))}
      {Array.from({length: n}, (_, i) =>
        ([-1, 1] as const).map((s) => <Facade key={`${i}${s}`} z={6 - i * 12} side={s} seed={i * 2 + (s > 0 ? 1 : 0)} stoneM={stoneM} zincM={zincM} night={night} />),
      )}
      {Array.from({length: n}, (_, i) => (
        <React.Fragment key={'l' + i}>
          <GasLamp position={[-6.4, 0.16, 2 - i * 12]} lit={night} />
          <GasLamp position={[6.4, 0.16, -4 - i * 12]} lit={night} />
        </React.Fragment>
      ))}
      <MorrisColumn position={[6.9, 0.16, -10]} />
    </group>
  );
};
