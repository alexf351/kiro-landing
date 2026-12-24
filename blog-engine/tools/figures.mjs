#!/usr/bin/env node
// In-article figures: comparison cards, fact sheets and decision charts that
// sit inside a post's body (not the cover). Each figure is a small HTML
// fragment in blog-engine/figures/<name>.html, rendered with headless Chromium
// in the site's fonts and colours to assets/figures/<name>.png (+ .webp).
//
//   node blog-engine/tools/figures.mjs                 # every figure
//   node blog-engine/tools/figures.mjs skilario-facts  # one figure
//
//   node blog-engine/tools/figures.mjs --covers        # social art and hero variants
//
// Uses the same browser setup as branded-covers.mjs (COVER_DEPS or
// CHROME_PATH). Figures are 1200px wide and as tall as their content.
// Put only facts the post itself states and sources: a figure is read and
// shared on its own, so it carries no claim the text does not back up.
//
// Embed in a post section like this (alt text describes what the figure says):
//   <figure class="fig"><picture><source type="image/webp" srcset="/assets/figures/x.webp"/>
//   <img src="/assets/figures/x.png" alt="..." width="1200" height="H" loading="lazy" decoding="async"/>
//   </picture><figcaption>...</figcaption></figure>

import { covers, coverHtml } from '../artwork/covers.mjs';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENGINE = path.resolve(__dirname, '..');
const ROOT = path.resolve(ENGINE, '..');
const SRC = path.join(ENGINE, 'figures');
const FONTS = path.join(ROOT, 'assets/fonts');
const ICON = path.join(ROOT, 'assets/kiro-app-icon-512.png');

const dataURL = (file) => {
  const type = {'.webp':'image/webp', '.woff2':'font/woff2', '.jpg':'image/jpeg', '.png':'image/png', '.svg':'image/svg+xml'}[path.extname(file)];
  return 'data:' + type + ';base64,' + fs.readFileSync(file).toString('base64');
};
const font = (fam, file, w) =>
  `@font-face{font-family:'${fam}';font-weight:${w};src:url('${dataURL(path.join(FONTS, file))}') format('woff2')}`;
const FONT_CSS = [
  font('Geist', 'geist-v5-latin.woff2', '400 900'),
  font('Outfit', 'outfit-v15-latin.woff2', '400 800'),
].join('\n');

const ART = path.join(ENGINE, 'artwork');
const renderCovers = process.argv.includes('--covers');
const OUT = path.join(ROOT, renderCovers ? 'assets/og' : 'assets/figures');
const css = fs.readFileSync(path.join(ART, renderCovers ? 'covers.css' : 'figures.css'), 'utf8');
const icon = (name) => {
  if (/^(screens|iro)\//.test(name)) return dataURL(path.join(ROOT, 'assets', name));
  if (name === 'Iro') return dataURL(ICON);
  const file = ['jpg', 'png', 'svg'].map(ext => path.join(ART, 'marks', name + '.' + ext)).find(f => fs.existsSync(f));
  if (!file) throw new Error('Missing artwork for ' + name);
  return dataURL(file);
};

async function browser() {
  const base = process.env.COVER_DEPS ? path.resolve(process.env.COVER_DEPS.replace(/^~/, os.homedir())) : ROOT;
  const req = createRequire(path.join(base, 'package.json'));
  const puppeteer = req('puppeteer-core');
  let executablePath = process.env.CHROME_PATH;
  let launchArgs = ['--no-sandbox', '--font-render-hinting=none'];
  if (!executablePath) {
    const chromium = req('@sparticuz/chromium');
    executablePath = await chromium.executablePath();
    launchArgs = [...chromium.args, '--font-render-hinting=none'];
  }
  return puppeteer.launch({ executablePath, args: launchArgs, headless: true, defaultViewport: { width: 1200, height: 800, deviceScaleFactor: 1 } });
}

// Flat graphics compress well to a 256-colour palette; WebP is served first.
function compress(png, name) {
  const py = [
    'import sys',
    'from PIL import Image',
    'p = sys.argv[1]',
    'im = Image.open(p).convert("RGB")',
    'for target, width in zip(sys.argv[2::2], map(int, sys.argv[3::2])):',
    '    im.resize((width, round(width * im.height / im.width)), Image.Resampling.LANCZOS).save(target, quality=91, method=6)',
    'im.quantize(colors=256, method=Image.Quantize.MEDIANCUT, kmeans=1, dither=Image.Dither.FLOYDSTEINBERG).save(p, optimize=True)',
  ].join('\n');
  const widths = renderCovers ? [640, 1200] : [1200];
  const targets = widths.map(width => renderCovers
    ? path.join(ROOT, 'assets/hero', `${name}-${width}.webp`)
    : png.replace(/\.png$/, '.webp'));
  const args = targets.flatMap((file, i) => [file, String(widths[i])]);
  const r = spawnSync('python3', ['-c', py, png, ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr || 'Could not encode image with Pillow');
  return targets;
}

const names = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const all = renderCovers ? Object.keys(covers) : fs.readdirSync(SRC).filter((f) => f.endsWith('.html')).map((f) => f.slice(0, -5));
const todo = names.length ? names : all;
fs.mkdirSync(OUT, { recursive: true });
if (renderCovers) fs.mkdirSync(path.join(ROOT, 'assets/hero'), { recursive: true });

const b = await browser();
try {
  for (const name of todo) {
    const body = renderCovers
      ? coverHtml(covers[name], icon)
      : fs.readFileSync(path.join(SRC, name + '.html'), 'utf8')
        .replace(/{{([^}]+)}}/g, (_, mark) => `<img src="${icon(mark)}" alt="${mark}">`);
    const doc = `<!doctype html><meta charset="utf-8"><style>${FONT_CSS}
      *{box-sizing:border-box}body{margin:0;width:1200px;font-family:Outfit}
      ${css}</style><div class="fig">${body}</div>`;
    const page = await b.newPage();
    await page.setContent(doc, {waitUntil: 'load'});
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => {
      if ([...document.images].some(img => !img.naturalWidth)) throw Error('Broken mark');
      for (const line of document.querySelectorAll('.title>div')) {
        const max = line.closest('.trio') ? 621 : 590;
        const size = parseFloat(getComputedStyle(line).fontSize);
        if (line.offsetWidth > max) line.style.fontSize = Math.floor(size * max / line.offsetWidth) + 'px';
      }
    });
    const el = await page.$('.fig');
    const box = await el.boundingBox();
    const out = path.join(renderCovers && name === 'og-card' ? path.join(ROOT, 'assets') : OUT, `${name}.png`);
    await el.screenshot({ path: out, type: 'png' });
    await page.close();
    const variants = compress(out, name);
    const kb = (f) => Math.round(fs.statSync(f).size / 1024);
    console.log(`  ${name}  1200x${Math.round(box.height)}  png ${kb(out)} KB, webp ${variants.map(kb).join('/')} KB`);
  }
} finally {
  await b.close();
}
