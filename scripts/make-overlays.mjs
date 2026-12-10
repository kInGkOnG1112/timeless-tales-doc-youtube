// Shared, not per story: regenerates public/shared/overlays/{grain,paper}.png (deterministic, no dependencies).
// Usage: node scripts/make-overlays.mjs
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import {ROOT} from './lib.mjs';

const OUT = path.join(ROOT, 'public/shared');
fs.mkdirSync(path.join(OUT, 'overlays'), {recursive: true});

const crcTable = Array.from({length: 256}, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};
function png(w, h, pixel) {
  // RGBA
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) {
    raw[y * (w * 4 + 1)] = 0;
    for (let x = 0; x < w; x++) {
      const [r, g, b, a] = pixel(x, y);
      const o = y * (w * 4 + 1) + 1 + x * 4;
      raw[o] = r;
      raw[o + 1] = g;
      raw[o + 2] = b;
      raw[o + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(w, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', zlib.deflateSync(raw, {level: 9})),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
let seed = 1337;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);

// Film grain: mid-grey noise with alpha, used with overlay/soft-light blend
fs.writeFileSync(
  path.join(OUT, 'overlays/grain.png'),
  png(384, 384, () => {
    const v = Math.round(128 + (rnd() + rnd() + rnd() - 1.5) * 150);
    const c = Math.max(0, Math.min(255, v));
    return [c, c, c, 255];
  }),
);

// Aged paper texture (warm, blotchy) for notes/illustration plates
const W = 512;
const blot = Array.from({length: 40}, () => [rnd() * W, rnd() * W, 30 + rnd() * 120, rnd() * 0.12]);
fs.writeFileSync(
  path.join(OUT, 'overlays/paper.png'),
  png(W, W, (x, y) => {
    let d = 0;
    for (const [bx, by, r, s] of blot) {
      const dx = Math.min(Math.abs(x - bx), W - Math.abs(x - bx));
      const dy = Math.min(Math.abs(y - by), W - Math.abs(y - by));
      d += s * Math.max(0, 1 - Math.hypot(dx, dy) / r);
    }
    const n = (rnd() - 0.5) * 14;
    return [Math.round(226 - d * 160 + n), Math.round(208 - d * 170 + n), Math.round(168 - d * 170 + n), 255];
  }),
);
console.log('overlays written');
