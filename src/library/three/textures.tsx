/**
 * Procedural surface textures painted on canvas (deterministic; cached by key).
 * Each hook returns a THREE.Texture (or null for the instant before it is ready) for use as a map.
 */
import * as THREE from 'three';
import {rng, useCanvasTex} from './core';

type Rep = [number, number];

/** Strip parquet (oak boards), the Louvre gallery floors. */
export const useParquet = (repeat: Rep = [6, 6], tone = 0) =>
  useCanvasTex(
    'parquet' + tone,
    512,
    512,
    (g, w, h) => {
      const r = rng('parquet' + tone);
      const rows = 8;
      const bh = h / rows;
      for (let j = 0; j < rows; j++) {
        let x = -r() * 200;
        while (x < w) {
          const bw = 140 + r() * 160;
          const l = 52 + r() * 16 - tone * 18;
          g.fillStyle = `hsl(${30 + r() * 6}, ${38 + r() * 10}%, ${l * 0.62}%)`;
          g.fillRect(x, j * bh, bw, bh);
          for (let k = 0; k < 6; k++) {
            g.strokeStyle = `rgba(40,22,10,${0.08 + r() * 0.1})`;
            g.lineWidth = 1;
            g.beginPath();
            const yy = j * bh + r() * bh;
            g.moveTo(x, yy);
            g.bezierCurveTo(x + bw * 0.3, yy + 3, x + bw * 0.6, yy - 3, x + bw, yy + r() * 4);
            g.stroke();
          }
          g.fillStyle = 'rgba(20,10,4,0.55)';
          g.fillRect(x, j * bh, 2, bh);
          x += bw;
        }
        g.fillStyle = 'rgba(20,10,4,0.6)';
        g.fillRect(0, j * bh, w, 2);
      }
    },
    {repeat},
  );

/** Silk damask wall covering (Louvre red, or any colour). */
export const useDamask = (base = '#5a1a16', repeat: Rep = [8, 4]) =>
  useCanvasTex(
    'damask' + base,
    256,
    256,
    (g, w, h) => {
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      const c = new THREE.Color(base);
      const hi = `rgba(${Math.round(c.r * 255 + 40)},${Math.round(c.g * 255 + 22)},${Math.round(c.b * 255 + 16)},0.35)`;
      g.strokeStyle = hi;
      g.fillStyle = hi;
      g.lineWidth = 3;
      const motif = (cx: number, cy: number, s: number) => {
        g.beginPath();
        g.moveTo(cx, cy - 46 * s);
        g.bezierCurveTo(cx + 34 * s, cy - 30 * s, cx + 30 * s, cy + 10 * s, cx, cy + 46 * s);
        g.bezierCurveTo(cx - 30 * s, cy + 10 * s, cx - 34 * s, cy - 30 * s, cx, cy - 46 * s);
        g.stroke();
        g.beginPath();
        g.arc(cx, cy, 9 * s, 0, Math.PI * 2);
        g.fill();
        for (const sx of [-1, 1]) {
          g.beginPath();
          g.moveTo(cx, cy + 10 * s);
          g.quadraticCurveTo(cx + sx * 40 * s, cy + 8 * s, cx + sx * 26 * s, cy - 20 * s);
          g.stroke();
        }
      };
      motif(w / 2, h / 2, 1);
      motif(0, 0, 1);
      motif(w, 0, 1);
      motif(0, h, 1);
      motif(w, h, 1);
      const r = rng('damask');
      for (let i = 0; i < 1200; i++) {
        g.fillStyle = `rgba(0,0,0,${r() * 0.08})`;
        g.fillRect(r() * w, r() * h, 1, 2);
      }
    },
    {repeat},
  );

/** Dark varnished wood with grain (wainscot, furniture, frames). */
export const useWood = (base = '#3a2414', repeat: Rep = [2, 2], key = '') =>
  useCanvasTex(
    'wood' + base + key,
    256,
    256,
    (g, w, h) => {
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      const r = rng('wood' + base + key);
      for (let i = 0; i < 70; i++) {
        const y = r() * h;
        g.strokeStyle = r() < 0.5 ? `rgba(0,0,0,${0.08 + r() * 0.14})` : `rgba(255,210,160,${0.03 + r() * 0.06})`;
        g.lineWidth = 1 + r() * 2;
        g.beginPath();
        g.moveTo(0, y);
        g.bezierCurveTo(w * 0.33, y + (r() - 0.5) * 16, w * 0.66, y + (r() - 0.5) * 16, w, y + (r() - 0.5) * 6);
        g.stroke();
      }
    },
    {repeat},
  );

/** Plaster / painted wall with soft mottling. */
export const usePlaster = (base = '#cfc2a8', repeat: Rep = [3, 3], key = '') =>
  useCanvasTex(
    'plaster' + base + key,
    256,
    256,
    (g, w, h) => {
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      const r = rng('plaster' + base + key);
      for (let i = 0; i < 60; i++) {
        const gr = g.createRadialGradient(r() * w, r() * h, 0, r() * w, r() * h, 20 + r() * 60);
        const d = r() < 0.5;
        gr.addColorStop(0, d ? `rgba(60,40,20,${r() * 0.08})` : `rgba(255,250,235,${r() * 0.08})`);
        gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, w, h);
      }
    },
    {repeat},
  );

/** Ashlar limestone blocks (Louvre and Florence façades). */
export const useStone = (base = '#cbbd9e', repeat: Rep = [4, 4], key = '') =>
  useCanvasTex(
    'stone' + base + key,
    512,
    512,
    (g, w, h) => {
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      const r = rng('stone' + base + key);
      const rows = 6;
      const bh = h / rows;
      for (let j = 0; j < rows; j++) {
        const off = j % 2 ? 0.5 : 0;
        for (let i = -1; i < 4; i++) {
          const x = (i + off) * (w / 3);
          const c = new THREE.Color(base).offsetHSL(0, 0, (r() - 0.5) * 0.06);
          g.fillStyle = '#' + c.getHexString();
          g.fillRect(x + 2, j * bh + 2, w / 3 - 4, bh - 4);
        }
        g.fillStyle = 'rgba(60,50,40,0.45)';
        g.fillRect(0, j * bh, w, 3);
      }
      for (let i = 0; i < 4000; i++) {
        g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,255,255'},${r() * 0.06})`;
        g.fillRect(r() * w, r() * h, 2, 2);
      }
    },
    {repeat},
  );

/** Cobblestones (Paris and Florence streets). */
export const useCobbles = (repeat: Rep = [10, 10], base = '#6c665c') =>
  useCanvasTex(
    'cobble' + base,
    512,
    512,
    (g, w, h) => {
      g.fillStyle = '#2c2a26';
      g.fillRect(0, 0, w, h);
      const r = rng('cobble' + base);
      const n = 12;
      const s = w / n;
      for (let j = 0; j < n; j++)
        for (let i = 0; i < n + 1; i++) {
          const x = (i + (j % 2) * 0.5) * s;
          const y = j * s;
          const c = new THREE.Color(base).offsetHSL(0, 0, (r() - 0.5) * 0.12);
          g.fillStyle = '#' + c.getHexString();
          g.beginPath();
          g.roundRect(x + 3, y + 3, s - 6, s - 6, 10);
          g.fill();
          g.fillStyle = 'rgba(255,255,255,0.06)';
          g.beginPath();
          g.roundRect(x + 6, y + 5, s - 16, (s - 10) * 0.4, 8);
          g.fill();
        }
    },
    {repeat},
  );

/** Faded floral wallpaper (Peruggia's room). */
export const useWallpaper = (base = '#7a6a4c', repeat: Rep = [6, 3]) =>
  useCanvasTex(
    'wallpaper' + base,
    256,
    256,
    (g, w, h) => {
      g.fillStyle = base;
      g.fillRect(0, 0, w, h);
      const r = rng('wp' + base);
      // vertical stripes
      for (let i = 0; i < 8; i++) {
        g.fillStyle = `rgba(255,240,200,${i % 2 ? 0.05 : 0.02})`;
        g.fillRect(i * 32, 0, 16, h);
      }
      for (let k = 0; k < 10; k++) {
        const x = ((k % 3) * w) / 3 + 40 + (k > 5 ? 20 : 0);
        const y = Math.floor(k / 3) * (h / 3) + 40;
        g.fillStyle = 'rgba(120,40,30,0.25)';
        for (let p = 0; p < 5; p++) {
          g.beginPath();
          g.ellipse(x + Math.cos((p / 5) * Math.PI * 2) * 9, y + Math.sin((p / 5) * Math.PI * 2) * 9, 7, 4, (p / 5) * Math.PI * 2, 0, Math.PI * 2);
          g.fill();
        }
        g.fillStyle = 'rgba(60,80,40,0.25)';
        g.beginPath();
        g.ellipse(x + 14, y + 14, 10, 4, 0.8, 0, Math.PI * 2);
        g.fill();
      }
      for (let i = 0; i < 1500; i++) {
        g.fillStyle = `rgba(40,30,10,${r() * 0.07})`;
        g.fillRect(r() * w, r() * h, 2, 2);
      }
    },
    {repeat},
  );

/** Roof slate / zinc (Paris mansards). */
export const useZinc = (repeat: Rep = [6, 2]) =>
  useCanvasTex(
    'zinc',
    128,
    128,
    (g, w, h) => {
      g.fillStyle = '#5e6670';
      g.fillRect(0, 0, w, h);
      for (let i = 0; i < 8; i++) {
        g.fillStyle = i % 2 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.12)';
        g.fillRect(i * 16, 0, 3, h);
      }
    },
    {repeat},
  );

/** Terracotta tiles (Florence roofs). */
export const useTerracotta = (repeat: Rep = [8, 4]) =>
  useCanvasTex(
    'terracotta',
    128,
    128,
    (g, w, h) => {
      g.fillStyle = '#9a4a2a';
      g.fillRect(0, 0, w, h);
      for (let j = 0; j < 8; j++)
        for (let i = 0; i < 8; i++) {
          g.fillStyle = `rgba(${(i * 37 + j * 11) % 2 ? '255,180,120' : '60,20,10'},0.15)`;
          g.fillRect(i * 16 + (j % 2) * 8, j * 16, 14, 14);
        }
    },
    {repeat},
  );
