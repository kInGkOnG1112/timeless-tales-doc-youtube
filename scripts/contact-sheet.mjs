// Usage: npm run sheet -- <slug>
// Writes out/<slug>/stills/index.html: every still in a grid with its frame, time, scene and the line
// being spoken. Open it in a browser to review a cut in one glance (no image tools needed).
import fs from 'node:fs';
import path from 'node:path';
import {FPS, story} from './lib.mjs';

const S = story(process.argv[2]);
const dir = path.join(S.out, 'stills');
const tl = S.tl();
const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /^f\d+\.jpg$/.test(f)).sort() : [];
if (!files.length) {
  console.error(`No stills in ${dir} — run: npm run stills -- ${S.slug}`);
  process.exit(1);
}
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'})[c]);
const cards = files.map((file) => {
  const frame = Number(file.slice(1, -4));
  const t = frame / FPS;
  const sc = tl.scenes.find((s) => t >= s.start && t < s.end) ?? tl.scenes.at(-1);
  const ph = tl.phrases.find((p) => t >= p.start - 0.1 && t <= p.end + 0.3);
  return `<figure><img src="${file}" loading="lazy"><figcaption><b>f${frame}</b> · ${t.toFixed(2)}s · ${esc(sc.id)}<br><span>${ph ? esc(ph.text) : '—'}</span></figcaption></figure>`;
});
const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${esc(S.slug)} stills</title><style>
body{margin:0;padding:24px;background:#111;color:#ddd;font:13px/1.4 system-ui,sans-serif}
h1{font-size:18px;margin:0 0 16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(380px,1fr));gap:16px}
figure{margin:0;background:#1b1b1b;border-radius:6px;overflow:hidden}
img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;background:#000}
figcaption{padding:8px 10px}span{color:#999}
</style></head><body><h1>${esc(S.slug)} · ${files.length} stills · ${tl.duration.toFixed(2)}s · timeline mode: ${esc(tl.mode)}</h1>
<div class="grid">${cards.join('\n')}</div></body></html>`;
fs.writeFileSync(path.join(dir, 'index.html'), html);
console.log('Contact sheet:', path.join(dir, 'index.html'));
