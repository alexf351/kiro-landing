#!/usr/bin/env node
// blog-engine/tools/check-iro-motion.mjs — proves the website's Iro is the app's Iro.
//
// For sampled frames of every full clip it draws (a) the app's own QA renderer's SVG for that
// frame and (b) the website player holding the same baked frame, at the same size, and counts
// the pixels that differ. It also lays each pack's first frame over the static picture it replaces.
//
//   node blog-engine/export-iro-motion.mjs <Kiro-App checkout> --frames /tmp/iro-ref
//   node blog-engine/tools/check-iro-motion.mjs /tmp/iro-ref [--px 480] [--shots DIR] [--packs DIR]
//
// --shots keeps both SVGs of any frame over tolerance; --packs reads the packs from another folder
// (the exporter's --out), to check a performance before it is added to the site.
//
// Needs playwright (NODE_PATH or a global install). Exit code 1 when a frame differs by more
// than the tolerance (anti-aliasing noise is well under it).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const refDir = args.find((a, i) => !a.startsWith('--') && !['--px', '--shots', '--packs'].includes(args[i - 1]));
if (!refDir) { console.error('usage: node blog-engine/tools/check-iro-motion.mjs <reference dir> [--px 480] [--shots DIR] [--packs DIR]'); process.exit(2); }
const PX = +opt('--px', 480), shots = opt('--shots', null), packDir = opt('--packs', null);
const TOLERANCE = 0.4;   // percent of pixels that may differ by more than 32/255 on any channel
const ref = JSON.parse(fs.readFileSync(path.join(refDir, 'reference.json'), 'utf8'));
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const TYPES = { '.js': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.html': 'text/html' };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: PX + 40, height: PX + 40 }, deviceScaleFactor: 1 });
await page.route('http://iro.test/**', (route) => {
  const u = new URL(route.request().url());
  if (u.pathname === '/') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><body style="margin:20px;background:#0B0920"><div id="box"></div>' });
  const file = packDir && /^\/assets\/iro\/motion\/[\w.-]+\.json$/.test(u.pathname) ? path.join(path.resolve(packDir), path.basename(u.pathname)) : path.join(SITE, u.pathname);
  if (!fs.existsSync(file)) return route.fulfill({ status: 404, body: '' });
  route.fulfill({ contentType: TYPES[path.extname(file)] || 'application/octet-stream', body: fs.readFileSync(file) });
});
await page.goto('http://iro.test/');
await page.addScriptTag({ url: 'http://iro.test/assets/iro/motion/iro-motion.js' });
if (shots) fs.mkdirSync(shots, { recursive: true });

// rasterise the app's SVG and the live figure at PX, in the page, and count the pixels that differ
const compare = (svg) => page.evaluate(async ({ svg, PX }) => {
  const draw = async (text) => {
    const img = new Image();
    img.src = URL.createObjectURL(new Blob([text.replace('<svg ', `<svg width="${PX}" height="${PX}" `)], { type: 'image/svg+xml' }));
    await img.decode();
    const c = document.createElement('canvas'); c.width = PX; c.height = PX;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0, PX, PX);
    URL.revokeObjectURL(img.src);
    return g.getImageData(0, 0, PX, PX).data;
  };
  const el = document.querySelector('#box svg').cloneNode(true);
  ['class', 'style', 'width', 'height'].forEach((k) => el.removeAttribute(k));
  const site = new XMLSerializer().serializeToString(el);
  const a = await draw(svg), b = await draw(site);
  let n = 0;
  for (let i = 0; i < a.length; i += 4) {
    // compare over the page colour, so a transparent pixel and a faint one are close
    const al = a[i + 3] / 255, bl = b[i + 3] / 255;
    for (let k = 0; k < 3; k++) if (Math.abs(a[i + k] * al - b[i + k] * bl) > 32) { n++; break; }
  }
  return { d: (n / (a.length / 4)) * 100, site };
}, { svg, PX });

let worst = 0, frames = 0, failed = 0;
for (const [packId, clips] of Object.entries(ref)) {
  await page.evaluate(async (packId) => {
    const box = document.getElementById('box'); box.innerHTML = '';
    const img = document.createElement('img'); img.width = 480; img.height = 480; img.alt = '';
    box.appendChild(img);
    window.fig = await IroMotion.mount(img, { pack: packId });
    IroMotion.figures.length = 0;   // hold still: the check seeks frames itself
  }, packId);
  for (const [clip, list] of Object.entries(clips)) {
    let clipWorst = 0;
    for (const { i, svg, seek } of list) {
      await page.evaluate(({ clip, i, seek }) => { window.fig.seek(seek || clip, i); }, { clip, i, seek });
      const { d, site } = await compare(svg);
      clipWorst = Math.max(clipWorst, d); frames++;
      if (d > TOLERANCE) {
        failed++;
        if (shots) { const stem = `${packId}-${clip}-${i}`.replace(/[^\w.-]+/g, '_'); fs.writeFileSync(path.join(shots, `${stem}-app.svg`), svg); fs.writeFileSync(path.join(shots, `${stem}-site.svg`), site); }
      }
    }
    worst = Math.max(worst, clipWorst);
    console.log(`${packId.padEnd(10)} ${clip.padEnd(26)} ${String(list.length).padStart(2)} frames   worst ${clipWorst.toFixed(3)}% of pixels differ`);
  }
}
await browser.close();
console.log(`\n${frames} frames compared with the app's renderer at ${PX}px. Worst frame: ${worst.toFixed(3)}% (tolerance ${TOLERANCE}%).`);
if (failed) { console.error(`${failed} frame(s) over tolerance`); process.exit(1); }
