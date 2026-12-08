#!/usr/bin/env node
// blog-engine/export-iro-motion.mjs — bakes Iro 4.0 character animation for the website.
//
// The app draws Iro live from a vector rig (data/iroMascotRig.ts) and plays authored performances
// on it (components/mascot/iroV2/). Nothing here redraws the mascot or re-authors a move: this
// script loads the app's OWN rig data and acting functions, samples them at 30 fps, and writes
//   assets/iro/motion/<pack>.json    one file per website placement: the rig as an SVG whose groups
//                                    are tagged, plus the baked tracks of the clips that placement plays
// The player (assets/iro/motion/iro-motion.js) puts the SVG where the static picture was and sets
// the same group transforms and layer opacities the app would.
//
//   node blog-engine/export-iro-motion.mjs <Kiro-App checkout>            write every pack
//   node blog-engine/export-iro-motion.mjs <Kiro-App checkout> --check    build in memory, print sizes
//   node blog-engine/export-iro-motion.mjs <Kiro-App checkout> --list     every performance in the app
//   node blog-engine/export-iro-motion.mjs <Kiro-App checkout> --only hero,academy
//   node blog-engine/export-iro-motion.mjs <Kiro-App checkout> --config FILE --out DIR
//                                    another pack list, written somewhere else (to try a performance out)
//   node blog-engine/export-iro-motion.mjs <Kiro-App checkout> --frames DIR
//                                    also dump reference frames (the app's own renderer) for
//                                    blog-engine/tools/check-iro-motion.mjs
//
// What goes in which pack is blog-engine/iro-motion.json. The app's renderer needs `typescript`
// 5.x: run `npm ci` in the app checkout, or put a folder that has it on NODE_PATH.
// The app repo is only read. Full notes: blog-engine/IRO-MOTION.md.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const SITE = path.resolve(HERE, '..');
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n) => (flag(n) ? args[args.indexOf(n) + 1] : null);
const OUT = opt('--out') ? path.resolve(opt('--out')) : path.join(SITE, 'assets/iro/motion');
const appArg = args.find((a, i) => !a.startsWith('--') && !['--only', '--frames', '--config', '--out'].includes(args[i - 1]));
if (!appArg) { console.error('usage: node blog-engine/export-iro-motion.mjs <Kiro-App checkout> [--check] [--list] [--only a,b] [--config FILE] [--out DIR] [--frames DIR]'); process.exit(2); }
const APP = path.resolve(appArg);
if (!fs.existsSync(path.join(APP, 'scripts/render-iro-v2.js'))) { console.error(`${APP} is not a Kiro-App checkout (scripts/render-iro-v2.js is missing)`); process.exit(2); }

const require = createRequire(import.meta.url);
let R, M;
try {
  R = require(path.join(APP, 'scripts/render-iro-v2.js'));
  M = require(path.join(APP, 'scripts/render-motion-lab.js'));
} catch (e) {
  console.error(`could not load the app's renderer: ${e.message}\nIt needs typescript 5.x: run \`npm ci\` in the app checkout or set NODE_PATH to a folder that has it.`);
  process.exit(2);
}
const { RIG, POSE, RANKS, POSES, EYES } = R;
const { LAB, CORE } = M;
const WALK = R.loadTs('components/mascot/iroV2/train/iroWalk.ts');
const ASC = R.loadTs('components/mascot/iroV2/motion/iroRankAscension.ts');
const LASC = R.loadTs('lib/rankAscension.ts');
const PERF = Object.fromEntries(LAB.LAB_PERFORMANCES.map((d) => [d.id, d]));

// ── the format (keep in step with assets/iro/motion/iro-motion.js) ───────
const FORMAT = 1;
const FPS = 30;
const XF = ['tx', 'ty', 'rot', 'sx', 'sy'];
const XF_Q = [10, 10, 100, 10000, 10000];      // quantisation per transform field
const XF_REST = [0, 0, 0, 1, 1];
const OP_Q = 200;
const FX_Q = [2, 2, 2000, 2000, 10, 200];      // x, y, sx, sy, rot, opacity
const REST = POSE.iroFrame(0, 0, 0, 0, 0, 0, 0, 0);
const GROUPS = Object.keys(REST.g);
const OPS = Object.keys(REST.op);
const TIERS = ['bronze', 'silver', 'gold', 'platinum', 'diamond', 'iridescent'];
const IDLE_MS = POSE.IRO_IDLE_MS;
// The frame the app's share stills use (scripts/render-iro-v2.js SHARE_FRAME): the website's static
// pictures are those stills, so an SVG with this viewBox sits exactly where its picture was.
const SHARE = { bottom: 1199, top: 16, topIridescent: -64 };
function shareViewBox(tall) {
  const top = tall ? SHARE.topIridescent : SHARE.top;
  const side = SHARE.bottom - top;
  return [620 - side / 2, top, side, side];
}

// ── the rig as a tagged SVG ──────────────────────────────────────────────
// The same composition as the app's QA renderer (rigSvg), with every group and every
// opacity-driven layer kept and tagged instead of baked for one frame. check-iro-motion.mjs
// compares the two pixel by pixel.
function shapeSvg(sh, pal, uid) {
  const paint = (p) => {
    const v = RIG.resolvePaint(p, pal);
    return v && v.startsWith('url(#') ? v.replace('url(#', `url(#${uid}-`) : v;
  };
  const op = sh.op != null ? ` opacity="${sh.op}"` : '';
  const fill = sh.fill ? ` fill="${paint(sh.fill)}"` : '';
  if (sh.k === 'path') {
    const st = sh.stroke ? ` stroke="${paint(sh.stroke)}" stroke-width="${sh.sw}" stroke-linecap="${sh.cap || 'butt'}"` : '';
    return `<path d="${sh.d}"${fill}${st}${op}/>`;
  }
  if (sh.k === 'circle') return `<circle cx="${sh.cx}" cy="${sh.cy}" r="${sh.r}"${fill}${op}/>`;
  return `<ellipse cx="${sh.cx}" cy="${sh.cy}" rx="${sh.rx}" ry="${sh.ry}"${fill}${op}/>`;
}
function gradBody(pal, g) {
  const stops = g.stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${RIG.resolvePaint(c, pal)}" stop-opacity="${a}"/>`).join('');
  const gt = g.transform ? ` gradientTransform="${g.transform}"` : '';
  return g.kind === 'radial'
    ? ['radialGradient', ` cx="${g.cx}" cy="${g.cy}" r="${g.r}" fx="${g.fx ?? g.cx}" fy="${g.fy ?? g.cy}"${g.user ? ' gradientUnits="userSpaceOnUse"' : ''}${gt}>${stops}`]
    : ['linearGradient', ` x1="${g.x1}" y1="${g.y1}" x2="${g.x2}" y2="${g.y2}"${g.user ? ' gradientUnits="userSpaceOnUse"' : ''}${gt}>${stops}`];
}
function gradients(pal, extra) {
  const out = {
    coreHalo: ['radialGradient', `><stop stop-color="${pal.coreHalo}" stop-opacity=".35"/><stop offset="1" stop-color="${pal.coreHalo}" stop-opacity="0"/>`],
    coreFlash: ['radialGradient', `><stop stop-color="${pal.coreLight}" stop-opacity=".55"/><stop offset=".45" stop-color="${pal.coreHalo}" stop-opacity=".28"/><stop offset="1" stop-color="${pal.coreHalo}" stop-opacity="0"/>`],
  };
  for (const g of [...RIG.IRO_LIT_GRADIENTS, ...extra]) out[g.id] = gradBody(pal, g);
  return out;
}
/** `ranks`: one tier, or all six. With six, the layers that change with the rank are drawn once
 *  per rank (the app's own list of them, IRO_RANK_RUNS) and the body once: one mascot, six sets
 *  of headgear and chest core, as in the app's rank ascension. `show` is the rank seen at rest. */
const RUN_OF = new Map();
for (const run of RANKS.IRO_RANK_RUNS) for (const id of run.layers) RUN_OF.set(id, run);
function composeRig(ranks, tall, show = 0) {
  const eyeArt = EYES.iroEyeLayers(null);
  const looks = ranks.map((rank, i) => {
    const look = RANKS.resolveIroRank(rank, { decor: true });
    let pal = RIG.applyIroBodyPalette(look.palette, RIG.IRO_PREFERRED_BODY_PALETTE);
    pal = { ...pal, ...POSES.iroEmblemPaint(pal, look.layers) };
    return { rank, look, pal, uid: `IROUID${i}`, grads: gradients(pal, look.gradients) };
  });
  const layerOf = (id, L) => (eyeArt && eyeArt[id]) || L.look.layers[id] || RIG.IRO_LAYERS[id];
  const layerSvg = (id, L) => {
    const layer = layerOf(id, L);
    if (!layer || !layer.shapes.length) return '';
    const inner = layer.shapes.map((s) => shapeSvg(s, L.pal, L.uid)).join('');
    return layer.transform ? `<g transform="${layer.transform}">${inner}</g>` : inner;
  };
  // Two ranks draw a layer the same way when the markup matches once each gradient reference is
  // replaced by that gradient's own definition.
  const flat = (svg, L) => svg.replace(/url\(#IROUID\d+-([\w-]+)\)/g, (m, id) => `url(${(L.grads[id] || ['?', id]).join('')})`);
  const walk = (node) => {
    if ('id' in node) {
      const id = node.id;
      const vs = looks.map((L) => layerSvg(id, L));
      if (vs.every((v) => !v)) return '';
      const same = vs.every((v, i) => flat(v, looks[i]) === flat(vs[0], looks[0]));
      const run = RUN_OF.get(id);
      if (!same && !run) throw new Error(`layer ${id} changes with the rank but is in no IRO_RANK_RUNS run`);
      const body = looks.length === 1 || !run ? vs[0]
        : vs.map((v, i) => (v ? `<g data-r="${i}" data-ro="${run.origin.join(' ')}" data-ra="${run.amp}"${i === show ? '' : ' opacity="0"'}>${v}</g>` : '')).join('');
      if (!OPS.includes(id) && POSE.IRO_REST_OPACITY[id] == null) return body;
      const rest = POSE.IRO_REST_OPACITY[id] ?? 1;
      return `<g data-o="${id}"${rest < 1 ? ` opacity="${rest}"` : ''}>${body}</g>`;
    }
    const rest = RIG.IRO_REST_GROUP_OPACITY[node.group] ?? 1;
    return `<g data-g="${node.group}"${rest <= 0 ? ' display="none"' : ''}>${node.children.map(walk).join('')}</g>`;
  };
  const tree = walk(RIG.IRO_TREE);
  const used = new Set([...tree.matchAll(/url\(#(IROUID\d+-[\w-]+)\)/g)].map((m) => m[1]));
  const defs = looks.map((L) => Object.entries(L.grads)
    .filter(([id]) => used.has(`${L.uid}-${id}`))
    .map(([id, [tag, rest]]) => `<${tag} id="${L.uid}-${id}"${rest}</${tag}>`).join('')).join('');
  const vb = shareViewBox(tall);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}" overflow="visible"><defs>${defs}</defs><g data-fx="back"></g><g data-stage="">${tree}</g><g data-fx="front"></g></svg>`;
  return {
    svg, ranks, show, groups: GROUPS, pivots: GROUPS.map((g) => RIG.IRO_PIVOTS[g] || [0, 0]), ops: OPS,
    opRest: OPS.map((k) => REST.op[k] ?? POSE.IRO_REST_OPACITY[k] ?? RIG.IRO_REST_GROUP_OPACITY[k] ?? 1),
    stagePivot: CORE.LAB_STAGE_PIVOT, idleMs: IDLE_MS,
  };
}

// ── sampling ─────────────────────────────────────────────────────────────
// One sampled frame = { f: IroFrame, stage?, fx?, mix? }.
const drive = (c, idleW = 1, gaze = 1) => ({ c, idleW, gaze, pW: -1 });
const fromChannels = (c) => ({ f: POSE.iroFrameFromChannels(c) });
const ZERO = POSE.IRO_ZERO_CHANNELS;

/** A finite walk through an action's own timeline: [[from, to], ...] in ms of action time. */
function pathTimes(pathSpec, ms) {
  const segs = pathSpec || [[0, ms]];
  const total = segs.reduce((s, [a, b]) => s + (b - a), 0);
  const at = (t) => {
    let left = t;
    for (const [a, b] of segs) { if (left <= b - a) return a + left; left -= b - a; }
    return segs[segs.length - 1][1];
  };
  return { total, at };
}

/** Every clip a spec makes: [{ name, kind, ms?, n, fps?, frames, fx?, ... }]. */
function sampleClip(name, spec, packRanks) {
  const every = (ms) => { const n = Math.max(1, Math.round((ms / 1000) * FPS)); return { n, ts: Array.from({ length: n }, (_, i) => (i * 1000) / FPS) }; };
  if (spec.type === 'idle') {
    const { n, ts } = every(IDLE_MS);
    return [{ name, kind: 'loop', ms: IDLE_MS, n, frames: ts.map((t) => ({ f: POSE.iroFrame(t, 1, 0, 0, 0, 0, 0, 0) })), src: 'iroPose idle' }];
  }
  if (spec.type === 'action') {
    const kind = POSE.IRO_KIND[spec.action];
    if (!kind) throw new Error(`${name}: the rig has no action "${spec.action}"`);
    const P = pathTimes(spec.path, POSE.IRO_ACTION_MS[spec.action]);
    const { n, ts } = every(P.total);
    // the idle runs underneath on its own clock, as in the app: the clip ends on the idle at `total`
    return [{ name, kind: 'shot', ms: P.total, n, frames: ts.map((t) => ({ f: POSE.iroFrame(t % IDLE_MS, 1, kind, P.at(t), 1, 0, 0, 0) })), src: `iroPose action ${spec.action}` }];
  }
  if (spec.type === 'pose') {
    const kind = spec.action ? POSE.IRO_KIND[spec.action] : 0;
    return [{ name, kind: 'pose', n: 1, frames: [{ f: POSE.iroFrame(0, 0, kind, spec.t || 0, kind ? 1 : 0, 0, 0, 0) }], src: spec.action ? `iroPose ${spec.action} at ${spec.t} ms` : 'the master' }];
  }
  if (spec.type === 'lab') {
    const def = PERF[spec.id];
    if (!def) throw new Error(`${name}: the app has no performance "${spec.id}" (see --list)`);
    if (def.pose || def.prop) throw new Error(`${name}: "${spec.id}" holds a prop (${def.pose || def.prop}); props are not exported yet`);
    const perf = (t, release) => {
      const o = LAB.labPerform(def.n, t, release);
      const f = POSE.iroFrame(t % IDLE_MS, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, { c: o.c, idleW: o.idleW, gaze: o.gaze, pW: o.pW, bendLim: o.bendLim });
      return { f, stage: o.stage, fx: Array.from(o.fx || []) };
    };
    const fx = (def.fx || []).map((s) => ({ k: s.k, c: s.color, w: s.w, front: s.front ? 1 : 0 }));
    const room = def.room || null;
    if (def.kind === 'held') {
      // an opening, then a hold that repeats until the host releases it, then an exit
      // def.ms is the opening plus the first pass of the hold (the app's own takeOf). The hold
      // repeats on its own period while the idle keeps its own underneath, so it is exported as
      // what it ADDS to the idle: the player loops that over the running idle with no seam.
      const openMs = def.ms - def.holdMs;
      const open = every(openMs), hold = every(def.holdMs);
      const idleAt = (t) => ({ f: POSE.iroFrame(t % IDLE_MS, 1, 0, 0, 0, 0, 0, 0) });
      return [
        { name, kind: 'shot', ms: openMs, n: open.n, fx, room, frames: open.ts.map((t) => perf(t, -1)), src: `lab ${spec.id} (opening)` },
        { name: `${name}.hold`, kind: 'delta', cyclic: 1, ms: def.holdMs, n: hold.n, fx, room, frames: hold.ts.map((t) => perf(openMs + t, -1)), minusEach: hold.ts.map((t) => idleAt(openMs + t)), src: `lab ${spec.id} (hold, over the idle)` },
      ];
    }
    const ms = spec.ms || (def.kind === 'loop' ? Math.min(def.ms, IDLE_MS) : def.ms);
    const { n, ts } = every(ms);
    return [{ name, kind: def.kind === 'loop' ? 'loop' : 'shot', ms, n, fx, room, frames: ts.map((t) => perf(t, -1)), src: `lab ${spec.id}` }];
  }
  if (spec.type === 'walk') {
    // The stride is a pure function of its phase; the host turns distance walked into phase.
    const N = 32;
    const at = (ph, dx, dy) => fromChannels(WALK.iroWalkChannels(ph, 1, dx, dy));
    return [
      { name, kind: 'delta', cyclic: 1, n: N, frames: Array.from({ length: N }, (_, i) => at((i / N) * 2 * Math.PI, 0, 0)), src: 'iroWalk stride' },
      { name: `${name}.right`, kind: 'delta', n: 1, frames: [at(0, 1, 0)], minus: at(0, 0, 0), src: 'iroWalk heading right' },
      { name: `${name}.down`, kind: 'delta', n: 1, frames: [at(0, 0, 1)], minus: at(0, 0, 0), src: 'iroWalk heading toward the viewer' },
      { name: `${name}.up`, kind: 'delta', n: 1, frames: [at(0, 0, -1)], minus: at(0, 0, 0), src: 'iroWalk heading away' },
    ];
  }
  if (spec.type === 'arrive') {
    const { n, ts } = every(WALK.IRO_ARRIVE.ms);
    return [1, -1].map((side) => ({ name: `${name}.${side > 0 ? 'right' : 'left'}`, kind: 'delta', ms: WALK.IRO_ARRIVE.ms, n, frames: ts.map((t) => fromChannels(WALK.iroArriveChannels(t, side))), src: `iroWalk arrival, station on the ${side > 0 ? 'right' : 'left'}` }));
  }
  if (spec.type === 'facing') {
    const at = (s, u) => fromChannels(WALK.iroFacingChannels(s, u, 1));
    return [
      { name: `${name}.side`, kind: 'delta', n: 1, frames: [at(1, 0)], minus: at(0, 0), src: 'iroWalk facing right' },
      { name: `${name}.up`, kind: 'delta', n: 1, frames: [at(0, 1)], minus: at(0, 0), src: 'iroWalk facing up' },
      { name: `${name}.smile`, kind: 'delta', n: 1, frames: [at(0, 0)], src: 'iroWalk facing smile' },
    ];
  }
  if (spec.type === 'ascension') {
    // lib/rankAscension: the ladder's own timings; iroRankAscension: what his body does on them
    const v = LASC.ascensionN(spec.variant || LASC.ASCENSION_LOCKED.preferred);
    const final = TIERS.indexOf(spec.final || 'iridescent');
    if (packRanks.length !== TIERS.length) throw new Error(`${name}: an ascension needs a pack with "ranks": "all"`);
    const ms = LASC.ASCENSION_BY_N[v].endMs ?? LASC.ascensionSettledMs(spec.variant || LASC.ASCENSION_LOCKED.preferred);
    const { n, ts } = every(ms);
    const fx = (ASC.IRO_ASCENSION_FX || []).map((s) => ({ k: s.k, c: s.color, w: s.w, front: s.front ? 1 : 0 }));
    return [{ name, kind: 'shot', ms, n, fx, frames: ts.map((t) => {
      const o = ASC.iroRankAscension(v, t, final);
      const f = POSE.iroFrame(t % IDLE_MS, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, { c: o.c, idleW: o.idleW, gaze: o.gaze, pW: o.pW, bendLim: o.bendLim });
      return { f, stage: o.stage, fx: Array.from(o.fx || []), mix: LASC.ascensionMix(v, t, final) };
    }), src: `rank ascension ${spec.variant || LASC.ASCENSION_LOCKED.preferred}, settling on ${TIERS[final]}` }];
  }
  throw new Error(`${name}: unknown clip type "${spec.type}"`);
}

// ── packing ──────────────────────────────────────────────────────────────
// Channel numbering: groups x 5, then the opacities, then the stage (5), the rank mix (6), then
// the effect slots (6 each). A clip stores only the channels that leave their rest value.
const NG = GROUPS.length * 5, NO = OPS.length;
const NMIX = TIERS.length * 2;   // per rank: its layers' opacity, and the pop of its accessories
const CH_STAGE = NG + NO, CH_MIX = CH_STAGE + 5, CH_FX = CH_MIX + NMIX;
const STAGE_KEYS = ['x', 'y', 'rot', 'sx', 'sy'];
function vector(fr, nfx) {
  const v = new Array(CH_FX + nfx * 6);
  GROUPS.forEach((g, i) => XF.forEach((k, j) => { v[i * 5 + j] = fr.f.g[g][k]; }));
  OPS.forEach((k, i) => { v[NG + i] = fr.f.op[k] ?? POSE.IRO_REST_OPACITY[k] ?? RIG.IRO_REST_GROUP_OPACITY[k] ?? 1; });
  STAGE_KEYS.forEach((k, j) => { v[CH_STAGE + j] = fr.stage ? fr.stage[k] : XF_REST[j]; });
  for (let j = 0; j < NMIX; j++) v[CH_MIX + j] = fr.mix ? fr.mix[j] : j % 2 ? 0 : -1;
  for (let i = 0; i < nfx * 6; i++) v[CH_FX + i] = fr.fx ? fr.fx[i] ?? 0 : 0;
  return v;
}
const quantum = (ch) => (ch < NG ? XF_Q[ch % 5] : ch < CH_STAGE ? OP_Q : ch < CH_MIX ? XF_Q[ch - CH_STAGE] : ch < CH_FX ? 1000 : FX_Q[(ch - CH_FX) % 6]);
const restOf = (ch) => (ch < NG ? XF_REST[ch % 5] : ch < CH_STAGE ? null : ch < CH_MIX ? XF_REST[ch - CH_STAGE] : ch < CH_FX ? ((ch - CH_MIX) % 2 ? 0 : -1) : 0);
const REST_VEC = vector({ f: REST }, 0);
function packClip(clip) {
  const nfx = clip.fx ? clip.fx.length : 0;
  const rows = clip.frames.map((fr) => vector(fr, nfx));
  const minus = clip.kind === 'delta' ? vector(clip.minus || { f: REST }, nfx) : null;
  const minusEach = clip.minusEach ? clip.minusEach.map((fr) => vector(fr, nfx)) : null;
  const c = {};
  for (let ch = 0; ch < rows[0].length; ch++) {
    const q = quantum(ch);
    let vals = rows.map((r) => r[ch]);
    // the stage, the rank mix and the effects are not part of the idle: nothing to take away
    if (minusEach) vals = vals.map((x, i) => (ch < CH_STAGE ? x - minusEach[i][ch] : ch < CH_FX && ch >= CH_MIX ? 0 : ch < CH_MIX ? x - XF_REST[ch - CH_STAGE] : x));
    else if (minus) vals = vals.map((x) => x - minus[ch]);
    const ints = vals.map((x) => Math.round(x * q));
    const rest = minus ? 0 : Math.round((ch < CH_STAGE && ch >= NG ? REST_VEC[ch] : restOf(ch)) * q);
    if (ints.every((x) => x === rest)) continue;
    // first value, then differences: small numbers that compress well
    c[ch] = ints.map((x, i) => (i ? x - ints[i - 1] : x));
  }
  const out = { k: clip.kind, n: clip.n, c };
  if (clip.ms) out.ms = clip.ms;
  if (clip.cyclic) out.cyclic = 1;
  if (nfx) out.fx = clip.fx;
  if (clip.kind === 'shot') {
    // a take that ends as a state (proud, charged) and not back on the idle: the player eases out of it
    const end = vector(clip.frames[clip.frames.length - 1], 0), idle = vector({ f: POSE.iroFrame(clip.ms % IDLE_MS, 1, 0, 0, 0, 0, 0, 0) }, 0);
    let far = 0;
    for (let ch = 0; ch < CH_STAGE; ch++) far = Math.max(far, Math.abs(end[ch] - idle[ch]) * (ch < NG ? [1, 1, 1, 100, 100][ch % 5] : 20));
    if (far > 4 && !clip.settles) out.out = 520;
  }
  return out;
}

function build() {
  const cfg = JSON.parse(fs.readFileSync(opt('--config') ? path.resolve(opt('--config')) : path.join(HERE, 'iro-motion.json'), 'utf8'));
  const only = opt('--only') ? opt('--only').split(',') : null;
  const packs = {};
  for (const [id, p] of Object.entries(cfg.packs)) {
    if (only && !only.includes(id)) continue;
    const ranks = p.ranks === 'all' ? TIERS : [p.rank || 'bronze'];
    const show = p.show ? TIERS.indexOf(p.show) : 0;
    const rig = composeRig(ranks, p.frame ? p.frame === 'tall' : (ranks.length === 1 ? ranks[0] : TIERS[show]) === 'iridescent', ranks.length > 1 ? show : 0);
    const clips = {}, raw = [];
    for (const [name, spec] of Object.entries(p.clips)) {
      for (const cl of sampleClip(name, spec, ranks)) { clips[cl.name] = packClip(cl); raw.push(cl); }
    }
    packs[id] = { json: { v: FORMAT, fps: FPS, rig, clips }, raw, ranks };
  }
  return packs;
}

const kb = (n) => (n / 1024).toFixed(1).padStart(5) + ' KB';
function sizes(id, pack) {
  const text = JSON.stringify(pack.json);
  const gz = (s) => zlib.gzipSync(Buffer.from(s), { level: 9 }).length;
  const br = (s) => zlib.brotliCompressSync(Buffer.from(s)).length;
  console.log(`\n${id}.json  ${kb(text.length)} raw  ${kb(gz(text))} gzip  ${kb(br(text))} brotli   rig: ${pack.ranks.join(', ')}`);
  console.log(`  rig svg            ${kb(pack.json.rig.svg.length)} raw  ${kb(gz(pack.json.rig.svg))} gzip`);
  for (const cl of pack.raw) {
    const t = JSON.stringify(pack.json.clips[cl.name]);
    console.log(`  ${cl.name.padEnd(18)} ${kb(t.length)} raw  ${kb(gz(t))} gzip  ${String(cl.kind).padEnd(5)} ${String(cl.n).padStart(3)} fr ${cl.ms ? String(Math.round(cl.ms)).padStart(5) + ' ms' : '        '}  ${cl.src}`);
  }
}

if (flag('--list')) {
  console.log('id                  kind      ms       exportable  title');
  for (const d of LAB.LAB_PERFORMANCES) console.log(`${d.id.padEnd(19)} ${d.kind.padEnd(8)} ${String(d.ms).padStart(6)}   ${(d.pose || d.prop ? `no (prop: ${d.pose || d.prop})` : 'yes').padEnd(22)} ${d.title || d.label || ''}`);
  console.log(`\nbase actions (type "action"): ${Object.keys(POSE.IRO_ACTION_MS).join(', ')}`);
  console.log('also: "idle", "pose", "walk", "arrive", "facing", "ascension"');
  process.exit(0);
}

const packs = build();
for (const [id, pack] of Object.entries(packs)) sizes(id, pack);
if (!flag('--check')) {
  fs.mkdirSync(OUT, { recursive: true });
  for (const [id, pack] of Object.entries(packs)) fs.writeFileSync(path.join(OUT, `${id}.json`), JSON.stringify(pack.json));
  console.log(`\nwrote ${Object.keys(packs).length} pack(s) to ${path.relative(SITE, OUT) || OUT}/`);
}

// Reference frames for the parity check: the app's own renderer, frame by frame.
//   full clips       every eighth frame, with the stage and the effects where the clip has them
//   a rank ascension the frames where exactly one rank is showing
//   layered clips    (walk, arrival, facing, a held state) as the app composes them over the idle,
//                    against the player's own sum of the same layers
if (opt('--frames')) {
  const dir = path.resolve(opt('--frames'));
  fs.mkdirSync(dir, { recursive: true });
  const [spx, spy] = CORE.LAB_STAGE_PIVOT;
  const body = (f, rank) => R.rigSvg(f, { lit: true, rank, body: RIG.IRO_PREFERRED_BODY_PALETTE, uid: 'q', headroom: true })
    .replace(/^<svg[^>]*>/, '<g>').replace(/<\/svg>\s*$/, '</g>');
  const appSvg = (fr, rank, vb, fxDefs) => {
    const st = fr.stage;
    const staged = st ? `<g transform="translate(${st.x} ${st.y}) translate(${spx} ${spy}) rotate(${st.rot}) scale(${st.sx} ${st.sy}) translate(${-spx} ${-spy})">${body(fr.f, rank)}</g>` : body(fr.f, rank);
    const fx = (front) => (fxDefs || []).map((sl, i) => (!!sl.front === front ? M.fxSvg({ k: sl.k, color: sl.c, w: sl.w }, (fr.fx || []).slice(i * 6, i * 6 + 6).concat([0, 0, 0, 0, 0, 0]).slice(0, 6), 'q', i) : '')).join('');
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb.join(' ')}">${fx(false)}${staged}${fx(true)}</svg>`;
  };
  const driven = (t, c, idleW, gaze) => ({ f: POSE.iroFrame(t % IDLE_MS, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, { c, idleW, gaze, pW: -1 }) });
  const ref = {};
  for (const [id, pack] of Object.entries(packs)) {
    const out = ref[id] = {};
    const vb = pack.json.rig.svg.match(/viewBox="([^"]*)"/)[1].split(' ').map(Number);
    const rest = pack.ranks[pack.json.rig.show] || pack.ranks[0];
    const has = (n) => pack.raw.some((c) => c.name === n);
    for (const cl of pack.raw) {
      if (cl.kind === 'delta') continue;
      const step = Math.max(1, Math.floor(cl.n / 8));
      const list = [];
      for (let i = 0; i < cl.n; i += cl.frames[0].mix ? 1 : step) {
        const fr = cl.frames[i];
        let rank = rest;
        if (fr.mix) {
          // only the frames where one rank stands alone can be drawn by the app's one-rank renderer
          const on = TIERS.map((_, r) => Math.round(fr.mix[r * 2] * 1000)), pop = TIERS.map((_, r) => Math.round(fr.mix[r * 2 + 1] * 1000));
          const solo = on.findIndex((x) => x === 1000);
          if (solo < 0 || on.some((x, r) => r !== solo && x > 0) || pop[solo] !== 0) continue;
          rank = TIERS[solo];
        }
        list.push({ i, svg: appSvg(fr, rank, vb, cl.fx) });
      }
      if (list.length) out[cl.name] = list;
    }
    const idleAt = (j) => ((j % (IDLE_MS * FPS / 1000)) + IDLE_MS * FPS / 1000) % (IDLE_MS * FPS / 1000);
    if (has('idle') && has('walk')) {
      // the app at full stride: IroTrainFigure's own drive (idle damped to .45, glances off)
      const dirs = { right: [1, 0], left: [-1, 0], down: [0, 1], up: [0, -1], diagonal: [Math.SQRT1_2, Math.SQRT1_2] };
      for (const [name, [dx, dy]] of Object.entries(dirs)) {
        out[`walk ${name} (layered)`] = [0, 8, 16, 24].map((i, k) => {
          const j = idleAt(13 + k * 61), t = (j * 1000) / FPS;
          return { i, svg: appSvg(driven(t, WALK.iroWalkChannels((i / 32) * 2 * Math.PI, 1, dx, dy), 0.45, 0), rest, vb),
            seek: [['idle', j, 1, 0.45], ['walk', i, 1], ['walk.right', 0, dx], ['walk.down', 0, Math.max(0, dy)], ['walk.up', 0, Math.max(0, -dy)]] };
        });
      }
    }
    if (has('idle') && has('arrive.right')) {
      for (const side of [1, -1]) {
        const clip = `arrive.${side > 0 ? 'right' : 'left'}`;
        out[`${clip} (layered)`] = [3, 9, 15, 21].map((i, k) => {
          const j = idleAt(40 + k * 53), t = (j * 1000) / FPS;
          return { i, svg: appSvg(driven(t, WALK.iroArriveChannels((i * 1000) / FPS, side), 1, 1), rest, vb), seek: [['idle', j], [clip, i, 1]] };
        });
      }
    }
    if (has('idle') && has('look.side')) {
      out['look (layered)'] = [[1, 0], [-1, 0], [0, 1], [0.6, 0.6], [-0.5, -0.8]].map(([sd, up], k) => {
        const j = idleAt(20 + k * 47), t = (j * 1000) / FPS;
        return { i: k, svg: appSvg(driven(t, WALK.iroFacingChannels(sd, up, 1), 1, 1), rest, vb), seek: [['idle', j], ['look.side', 0, sd], ['look.up', 0, up], ['look.smile', 0, 1]] };
      });
    }
    for (const cl of pack.raw) {
      if (cl.kind !== 'delta' || !cl.minusEach) continue;
      // a held state: the app's own frame of the hold, against the idle plus the baked difference
      const opening = pack.raw.find((c) => c.name === cl.name.replace(/\.hold$/, ''));
      const j0 = Math.round((opening.ms * FPS) / 1000), step = Math.max(1, Math.floor(cl.n / 8));
      out[`${cl.name} (layered)`] = [];
      for (let i = 0; i < cl.n; i += step) out[`${cl.name} (layered)`].push({ i, svg: appSvg(cl.frames[i], rest, vb, cl.fx), seek: [['idle', idleAt(j0 + i)], [cl.name, i, 1]] });
    }
  }
  fs.writeFileSync(path.join(dir, 'reference.json'), JSON.stringify(ref));
  console.log(`reference frames written to ${dir}/reference.json`);
}
