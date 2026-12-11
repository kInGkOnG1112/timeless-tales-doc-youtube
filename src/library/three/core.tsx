/**
 * 3D foundation for Remotion + React Three Fiber.
 *
 * Every visible state is a pure function of the Remotion frame:
 *  - <Stage3D> wraps @remotion/three's <ThreeCanvas> (which advances R3F once per Remotion frame while rendering),
 *  - the camera is set from a keyed path (camAt) in a layout effect, never from a clock,
 *  - randomness comes from rng(seed) (mulberry32), never Math.random,
 *  - textures load through useTex()/useCanvasTex(), which hold the render with delayRender until ready.
 */
import React, {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {ThreeCanvas} from '@remotion/three';
import {continueRender, delayRender, staticFile} from 'remotion';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {useCanvas} from '../../engine/canvas';

export type V3 = [number, number, number];

/* ------------------------------------------------------------------ math */

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (t: number) => Math.max(0, Math.min(1, t));
export const smooth = (t: number) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
export const smoother = (t: number) => {
  const x = clamp01(t);
  return x * x * x * (x * (x * 6 - 15) + 10);
};
export const lerp3 = (a: V3, b: V3, t: number): V3 => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
/** progress of t through [a,b], clamped */
export const prog = (t: number, a: number, b: number) => clamp01((t - a) / Math.max(1e-6, b - a));

/** Deterministic PRNG (mulberry32). rng('crowd')() → same sequence on every render. */
export const rng = (seed: number | string) => {
  let s = typeof seed === 'number' ? seed : [...seed].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 2654435761) >>> 0, 1779033703);
  return () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
/** smooth value noise in [-1,1], deterministic */
export const wobble = (t: number, seed = 0) => Math.sin(t * 1.3 + seed * 3.1) * 0.6 + Math.sin(t * 2.7 + seed * 1.7) * 0.3 + Math.sin(t * 5.1 + seed * 0.7) * 0.1;

/* ---------------------------------------------------------------- camera */

export type Cam = {pos: V3; look: V3; fov?: number; roll?: number};
export type CamKey = Cam & {t: number; ease?: 'linear' | 'smooth' | 'in' | 'out'};

const easeFns = {
  linear: (x: number) => x,
  smooth: smoother,
  in: (x: number) => x * x * x,
  out: (x: number) => 1 - Math.pow(1 - x, 3),
};

/** Camera state at frame t along keyed waypoints (each key's `ease` shapes the segment that ENDS at it). */
export const camAt = (t: number, keys: CamKey[]): Cam => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 1; i < keys.length; i++) {
    const b = keys[i];
    if (t <= b.t) {
      const a = keys[i - 1];
      const k = easeFns[b.ease ?? 'smooth']((t - a.t) / Math.max(1e-6, b.t - a.t));
      return {pos: lerp3(a.pos, b.pos, k), look: lerp3(a.look, b.look, k), fov: lerp(a.fov ?? 35, b.fov ?? 35, k), roll: lerp(a.roll ?? 0, b.roll ?? 0, k)};
    }
  }
  return keys[keys.length - 1];
};

/** Hand-held micro shake (deterministic). amp in metres. */
export const handheld = (c: Cam, t: number, amp = 0.006, seed = 1): Cam => ({
  ...c,
  pos: [c.pos[0] + wobble(t * 0.05, seed) * amp, c.pos[1] + wobble(t * 0.043, seed + 2) * amp, c.pos[2]],
  look: [c.look[0] + wobble(t * 0.037, seed + 4) * amp * 1.4, c.look[1] + wobble(t * 0.051, seed + 6) * amp * 1.4, c.look[2]],
});

const CamSet: React.FC<{cam: Cam}> = ({cam}) => {
  const camera = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  useLayoutEffect(() => {
    camera.position.set(...cam.pos);
    camera.up.set(Math.sin(cam.roll ?? 0), Math.cos(cam.roll ?? 0), 0);
    camera.lookAt(...cam.look);
    camera.fov = cam.fov ?? 35;
    camera.near = 0.05;
    camera.far = 400;
    camera.updateProjectionMatrix();
  });
  return null;
};

const SceneSet: React.FC<{bg: string; fog?: [string, number, number]; exposure: number}> = ({bg, fog, exposure}) => {
  const {scene, gl} = useThree();
  useLayoutEffect(() => {
    scene.background = new THREE.Color(bg);
    scene.fog = fog ? new THREE.Fog(fog[0], fog[1], fog[2]) : null;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = exposure;
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.shadowMap.enabled = true;
    gl.shadowMap.type = THREE.PCFSoftShadowMap;
  });
  return null;
};

/**
 * A full-frame 3D layer. `cam` is the camera for this frame (compute it with camAt()).
 * `bg` and `fog` colour the void; `exposure` is the filmic tone-mapping exposure.
 */
export const Stage3D: React.FC<{
  cam: Cam;
  children: React.ReactNode;
  bg?: string;
  fog?: [string, number, number];
  exposure?: number;
  style?: React.CSSProperties;
}> = ({cam, children, bg = '#050403', fog, exposure = 1.25, style}) => {
  const {W, H} = useCanvas();
  return (
    <ThreeCanvas
      width={W}
      height={H}
      style={{position: 'absolute', inset: 0, ...style}}
      camera={{fov: cam.fov ?? 35, position: cam.pos, near: 0.05, far: 400}}
      gl={{antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance'}}
      dpr={1}
      shadows
    >
      <SceneSet bg={bg} fog={fog} exposure={exposure} />
      <CamSet cam={cam} />
      {children}
    </ThreeCanvas>
  );
};

/* -------------------------------------------------------------- textures */

const texCache = new Map<string, THREE.Texture>();
const texWait = new Map<string, Promise<THREE.Texture>>();

/**
 * While rendering, R3F only draws when the Remotion frame changes. A texture that arrives later is committed
 * to the scene graph but not drawn, so after it lands we draw once more (advance) and only then release the
 * delayRender hold.
 */
const useRedrawThenRelease = (ready: boolean, handle: React.MutableRefObject<number | null>) => {
  const advance = useThree((s) => s.advance);
  useLayoutEffect(() => {
    if (ready && handle.current !== null) {
      advance(performance.now());
      const h = handle.current;
      handle.current = null;
      requestAnimationFrame(() => {
        advance(performance.now());
        continueRender(h);
      });
    }
  }, [ready]);
};

/** Load an image from public/ as a colour texture; the render waits until it is ready and drawn. */
export const useTex = (publicPath: string, opts: {repeat?: [number, number]; srgb?: boolean} = {}): THREE.Texture | null => {
  const key = publicPath + '|' + (opts.repeat?.join('x') ?? '') + (opts.srgb === false ? 'lin' : '');
  const [tex, setTex] = useState<THREE.Texture | null>(() => texCache.get(key) ?? null);
  const hold = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (tex) return;
    hold.current = delayRender('texture ' + publicPath, {timeoutInMilliseconds: 60000});
    let p = texWait.get(key);
    if (!p) {
      p = new THREE.TextureLoader().loadAsync(staticFile(publicPath)).then((t) => {
        if (opts.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        if (opts.repeat) {
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          t.repeat.set(...opts.repeat);
        }
        texCache.set(key, t);
        return t;
      });
      texWait.set(key, p);
    }
    p.then((t) => setTex(t)).catch((e) => {
      console.error(e);
      if (hold.current !== null) continueRender(hold.current);
      hold.current = null;
    });
  }, [key]);
  useRedrawThenRelease(!!tex, hold);
  return tex;
};

const canvasCache = new Map<string, THREE.CanvasTexture>();
/**
 * Procedural texture painted on a 2D canvas (deterministic: paint() must only use rng()).
 * Waits for web fonts first, so text painted on it uses the loaded faces.
 */
export const useCanvasTex = (
  key: string,
  w: number,
  h: number,
  paint: (g: CanvasRenderingContext2D, w: number, h: number) => void,
  opts: {repeat?: [number, number]; srgb?: boolean} = {},
): THREE.CanvasTexture | null => {
  const k = `${key}|${w}x${h}|${opts.repeat?.join('x') ?? ''}`;
  const [tex, setTex] = useState<THREE.CanvasTexture | null>(() => canvasCache.get(k) ?? null);
  const hold = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (tex) return;
    hold.current = delayRender('canvas texture ' + key);
    document.fonts.ready.then(() => {
      let t = canvasCache.get(k);
      if (!t) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        paint(c.getContext('2d')!, w, h);
        t = new THREE.CanvasTexture(c);
        if (opts.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 8;
        if (opts.repeat) {
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          t.repeat.set(...opts.repeat);
        }
        canvasCache.set(k, t);
      }
      setTex(t);
    });
  }, [k]);
  useRedrawThenRelease(!!tex, hold);
  return tex;
};

/* -------------------------------------------------------------- materials */

export type MatSpec = {color: string; rough?: number; metal?: number; emissive?: string; emissiveIntensity?: number};
const matCache = new Map<string, THREE.MeshStandardMaterial>();
/** Shared standard material per colour/roughness/metalness (reused across every character and set). */
export const mat = (color: string, rough = 0.8, metal = 0, emissive?: string, emissiveIntensity = 1) => {
  const k = `${color}|${rough}|${metal}|${emissive ?? ''}|${emissiveIntensity}`;
  let m = matCache.get(k);
  if (!m) {
    m = new THREE.MeshStandardMaterial({color, roughness: rough, metalness: metal});
    if (emissive) {
      m.emissive = new THREE.Color(emissive);
      m.emissiveIntensity = emissiveIntensity;
    }
    matCache.set(k, m);
  }
  return m;
};

/** Memoised geometry factory keyed by a string. */
const geoCache = new Map<string, THREE.BufferGeometry>();
export const geo = <G extends THREE.BufferGeometry>(key: string, make: () => G): G => {
  let g = geoCache.get(key);
  if (!g) {
    g = make();
    geoCache.set(key, g);
  }
  return g as G;
};

/* ----------------------------------------------------------- primitives */

type MeshProps = {position?: V3; rotation?: V3; scale?: V3 | number; m: THREE.Material; cast?: boolean; receive?: boolean; visible?: boolean};

export const Box: React.FC<MeshProps & {s: V3}> = ({s, m, cast = true, receive = true, ...p}) => (
  <mesh {...p} geometry={geo('box', () => new THREE.BoxGeometry(1, 1, 1))} scale={s} material={m} castShadow={cast} receiveShadow={receive} />
);
export const Ball: React.FC<MeshProps & {r: number; seg?: number}> = ({r, seg = 24, m, cast = true, receive = true, scale, ...p}) => (
  <mesh
    {...p}
    geometry={geo('sph' + seg, () => new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)))}
    scale={typeof scale === 'number' ? r * scale : scale ? [r * scale[0], r * scale[1], r * scale[2]] : r}
    material={m}
    castShadow={cast}
    receiveShadow={receive}
  />
);
export const Cyl: React.FC<MeshProps & {r: number; r2?: number; h: number; seg?: number; open?: boolean}> = ({r, r2, h, seg = 20, open, m, cast = true, receive = true, ...p}) => (
  <mesh
    {...p}
    geometry={geo(`cyl${r}|${r2 ?? r}|${seg}|${open ? 1 : 0}`, () => new THREE.CylinderGeometry(r2 ?? r, r, 1, seg, 1, !!open))}
    scale={[1, h, 1]}
    material={m}
    castShadow={cast}
    receiveShadow={receive}
  />
);
/** Capsule from the origin pointing DOWN (-Y) with length L (joint-friendly: hang limbs from their pivot). */
export const Limb: React.FC<MeshProps & {r: number; L: number; r2?: number}> = ({r, L, r2, m, cast = true, ...p}) => {
  const g = geo(`limb${r}|${L}|${r2 ?? r}`, () => {
    const rb = r2 ?? r;
    const n = 10;
    // bottom cap (radius rb) then straight taper to top cap (radius r)
    const out: THREE.Vector2[] = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * Math.PI * 0.5;
      out.push(new THREE.Vector2(Math.sin(a) * rb, -L + rb - Math.cos(a) * rb));
    }
    for (let i = n; i >= 0; i--) {
      const a = (i / n) * Math.PI * 0.5;
      out.push(new THREE.Vector2(Math.sin(a) * r, -r + Math.cos(a) * r));
    }
    return new THREE.LatheGeometry(out, 18);
  });
  return <mesh {...p} geometry={g} material={m} castShadow={cast} receiveShadow />;
};

/** Lathe solid from (radius, y) pairs. */
export const Lathe: React.FC<MeshProps & {k: string; pts: [number, number][]; seg?: number; phi?: [number, number]}> = ({k, pts, seg = 24, phi, m, cast = true, receive = true, scale, ...p}) => (
  <mesh
    {...p}
    scale={typeof scale === 'number' ? [scale, scale, scale] : scale}
    geometry={geo('lathe' + k, () => {
      // LatheGeometry faces outward only when the profile runs bottom → top
      const ordered = pts[0][1] > pts[pts.length - 1][1] ? [...pts].reverse() : pts;
      return new THREE.LatheGeometry(ordered.map(([r, y]) => new THREE.Vector2(Math.max(0.0005, r), y)), seg, phi?.[0] ?? 0, phi?.[1] ?? Math.PI * 2);
    })}
    material={m}
    castShadow={cast}
    receiveShadow={receive}
  />
);

/** Plane with a material (receives shadows). */
export const Plane: React.FC<MeshProps & {w: number; h: number}> = ({w, h, m, cast = false, receive = true, ...p}) => (
  <mesh {...p} geometry={geo('plane', () => new THREE.PlaneGeometry(1, 1))} scale={[w, h, 1]} material={m} castShadow={cast} receiveShadow={receive} />
);

/* ------------------------------------------------------------- lighting */

/** Soft volumetric-looking light shaft: an additive cone with a lengthwise falloff. */
export const LightShaft: React.FC<{from: V3; to: V3; r0?: number; r1?: number; color?: string; opacity?: number}> = ({from, to, r0 = 0.3, r1 = 1.4, color = '#ffe2b0', opacity = 0.08}) => {
  const alpha = useCanvasTex('shaft-alpha', 4, 128, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h);
    gr.addColorStop(0, '#fff');
    gr.addColorStop(0.55, '#888');
    gr.addColorStop(1, '#000');
    g.fillStyle = gr;
    g.fillRect(0, 0, w, h);
  }, {srgb: false});
  const {pos, quat, len} = useMemo(() => {
    const a = new THREE.Vector3(...from);
    const b = new THREE.Vector3(...to);
    const d = b.clone().sub(a);
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), d.clone().normalize());
    return {pos: a.clone().add(d.clone().multiplyScalar(0.5)), quat: q, len: d.length()};
  }, [from.join(), to.join()]);
  const m = useMemo(
    () => new THREE.MeshBasicMaterial({color, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, alphaMap: alpha ?? undefined, fog: false}),
    [color, opacity, alpha],
  );
  return (
    <mesh position={pos} quaternion={quat} material={m}>
      <cylinderGeometry args={[r0, r1, len, 32, 1, true]} />
    </mesh>
  );
};

/** Shadow-casting key light with sensible shadow camera bounds. */
export const KeyLight: React.FC<{pos: V3; target?: V3; color?: string; intensity?: number; size?: number; shadow?: boolean}> = ({
  pos,
  target = [0, 0, 0],
  color = '#ffe0b8',
  intensity = 2.2,
  size = 8,
  shadow = true,
}) => {
  const light = useMemo(() => new THREE.DirectionalLight(color, intensity), []);
  useLayoutEffect(() => {
    light.color.set(color);
    light.intensity = intensity;
    light.position.set(...pos);
    light.target.position.set(...target);
    light.target.updateMatrixWorld();
    light.castShadow = shadow;
    light.shadow.mapSize.set(2048, 2048);
    light.shadow.bias = -0.0004;
    light.shadow.normalBias = 0.02;
    const c = light.shadow.camera;
    c.left = -size;
    c.right = size;
    c.top = size;
    c.bottom = -size;
    c.near = 0.5;
    c.far = 60;
    c.updateProjectionMatrix();
  });
  return (
    <>
      <primitive object={light} />
      <primitive object={light.target} />
    </>
  );
};
