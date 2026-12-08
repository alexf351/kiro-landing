/* Iro motion player. Plays the packs written by blog-engine/export-iro-motion.mjs: the app's own
   Iro 4.0 rig as an SVG, and animation baked from the app's own acting code. Nothing is drawn or
   animated by hand here: this file only sets the group transforms and layer opacities the app would.

   A static picture stays the first paint. The player replaces it with the rig (same box, same
   classes, so nothing moves) once the pack has loaded, and never under reduced motion or
   Save-Data. Figures off screen or in a hidden tab do not run, and only the figure nearest the
   middle of the screen acts at any moment.

   Markup:  <img data-iro="hero" data-iro-enter="wave" data-iro-look="look" ...>   (every attribute: IRO-MOTION.md)
   Script:  IroMotion.ready(img).then(function (fig) { fig.play('cheer'); })
   Notes:   blog-engine/IRO-MOTION.md */
(function () {
  'use strict';
  if (window.IroMotion) return;
  var FORMAT = 1;
  var XF_Q = [10, 10, 100, 10000, 10000], OP_Q = 200, MIX_Q = 1000, FX_Q = [2, 2, 2000, 2000, 10, 200];
  var XF_REST = [0, 0, 0, 1, 1], NMIX = 12, FADE_MS = 240;
  var script = document.currentScript;
  var BASE = script && script.src ? script.src.replace(/[^/]*$/, '') : '/assets/iro/motion/';
  var reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var saver = !!(navigator.connection && navigator.connection.saveData);
  var still = function () { return reduceMq.matches || saver; };
  var SVGNS = 'http://www.w3.org/2000/svg';
  var uid = 0, packs = {}, figures = [], waiting = [], focus = null, raf = null, last = 0;

  /* ---------- packs ---------- */
  function decode(p) {
    if (p.v !== FORMAT) throw new Error('iro-motion: pack format ' + p.v);
    var r = p.rig, NG = r.groups.length * 5, NO = r.ops.length;
    var L = p.L = { NG: NG, NO: NO, CS: NG + NO, CM: NG + NO + 5, CF: NG + NO + 5 + NMIX };
    var q = function (ch) {
      return ch < NG ? XF_Q[ch % 5] : ch < L.CS ? OP_Q : ch < L.CM ? XF_Q[ch - L.CS] : ch < L.CF ? MIX_Q : FX_Q[(ch - L.CF) % 6];
    };
    p.rest = function (len) {
      var a = new Float32Array(len), i;
      for (i = 0; i < NG; i++) a[i] = XF_REST[i % 5];
      for (i = 0; i < NO; i++) a[NG + i] = r.opRest[i];
      for (i = 0; i < 5; i++) a[L.CS + i] = XF_REST[i];
      for (i = 0; i < NMIX; i++) a[L.CM + i] = i % 2 ? 0 : -1;
      return a;
    };
    // an opacity that is also a group is a hard switch (the bent flipper's segments): never blended
    p.step = {};
    r.ops.forEach(function (k, i) { if (r.groups.indexOf(k) >= 0) p.step[NG + i] = 1; });
    Object.keys(p.clips).forEach(function (name) {
      var c = p.clips[name], t = [];
      Object.keys(c.c).forEach(function (key) {
        var ch = +key, src = c.c[key], a = new Float32Array(c.n), acc = 0, k = q(ch);
        for (var i = 0; i < c.n; i++) { acc += src[i]; a[i] = acc / k; }
        t.push({ ch: ch, a: a, step: !!p.step[ch] });
      });
      c.t = t; c.name = name; c.nfx = c.fx ? c.fx.length : 0; c.c = null;
    });
    return p;
  }
  function loadPack(name) {
    var url = /\.json$/.test(name) ? name : BASE + name + '.json';
    if (!packs[url]) {
      packs[url] = fetch(url, { credentials: 'omit' }).then(function (res) {
        if (!res.ok) throw new Error('iro-motion: ' + url + ' ' + res.status);
        return res.json();
      }).then(decode);
    }
    return packs[url];
  }

  /* ---------- sampling ---------- */
  // Writes a clip at frame position `pos` into `out` (channels a clip does not carry keep the
  // value already there). `gain` scales a delta clip.
  function sample(clip, pos, out, wrap, gain) {
    var n = clip.n, i0 = Math.floor(pos), f = pos - i0, i1, t = clip.t, add = clip.k === 'delta';
    if (wrap) { i0 = ((i0 % n) + n) % n; i1 = (i0 + 1) % n; } else { if (i0 >= n - 1) { i0 = n - 1; f = 0; } if (i0 < 0) { i0 = 0; f = 0; } i1 = Math.min(n - 1, i0 + 1); }
    for (var k = 0; k < t.length; k++) {
      var tr = t[k], v = tr.step ? tr.a[i0] : tr.a[i0] + (tr.a[i1] - tr.a[i0]) * f;
      if (add) out[tr.ch] += v * gain; else out[tr.ch] = v;
    }
  }
  var ease = function (x) { return x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x); };

  /* ---------- a figure ---------- */
  function Figure(img, pack, opts) {
    var r = pack.rig, self = this, tmp = document.createElement('div');
    this.pack = pack; this.img = img; this.opts = opts || {};
    this.id = 'iro' + (++uid);
    tmp.innerHTML = r.svg.replace(/IROUID/g, this.id + 'r');
    var svg = this.el = tmp.firstChild;
    svg.setAttribute('class', (img.getAttribute('class') || '') + ' iro-live');
    if (img.getAttribute('style')) svg.setAttribute('style', img.getAttribute('style'));
    ['width', 'height'].forEach(function (a) { if (img.getAttribute(a)) svg.setAttribute(a, img.getAttribute(a)); });
    var alt = img.getAttribute('alt');
    if (alt) { svg.setAttribute('role', 'img'); svg.setAttribute('aria-label', alt); } else svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    this.groups = r.groups.map(function (g) { return svg.querySelector('[data-g="' + g + '"]'); });
    this.layers = r.ops.map(function (o) { return svg.querySelector('[data-o="' + o + '"]'); });
    this.switches = r.ops.map(function (o) { var i = r.groups.indexOf(o); return i < 0 ? null : self.groups[i]; });
    this.switches.forEach(function (g) { if (g) { g.removeAttribute('display'); } });
    this.stage = svg.querySelector('[data-stage]');
    this.fxBack = svg.querySelector('[data-fx="back"]'); this.fxFront = svg.querySelector('[data-fx="front"]');
    this.ranks = (r.ranks || []).map(function (_, i) {
      return [].slice.call(svg.querySelectorAll('[data-r="' + i + '"]')).map(function (el) {
        var o = el.getAttribute('data-ro').split(' ');
        return { el: el, ox: +o[0], oy: +o[1], amp: +el.getAttribute('data-ra') };
      });
    });
    var maxFx = 0;
    Object.keys(pack.clips).forEach(function (k) { maxFx = Math.max(maxFx, pack.clips[k].nfx); });
    this.len = pack.L.CF + maxFx * 6;
    this.R = pack.rest(this.len); this.F = pack.rest(this.len); this.O = pack.rest(this.len); this.snap = pack.rest(this.len);
    this.hooks = [];                       // per-frame callbacks (dt) -> true while they still move
    this.shown = new Float32Array(this.len); this.shown.fill(NaN);
    this.base = null; this.baseT = 0;      // the loop underneath (the idle)
    this.shot = null; this.shotT = 0;      // a one-shot over it
    this.fade = 0; this.fadeMs = FADE_MS;  // crossfade from `snap`
    this.deltas = {};                      // name -> { clip, w, pos, run }
    this.baseW = 1;                        // how much of the idle shows through (he breathes less mid-stride)
    this.fx = null; this.fxEls = [];
    this.visible = false; this.dirty = true;
    this._done = null;
    // whatever the page does to the picture's classes (a scroll reveal, a state) reaches the rig
    if (window.MutationObserver) {
      this.mo = new MutationObserver(function () { svg.setAttribute('class', (img.getAttribute('class') || '') + ' iro-live'); });
      this.mo.observe(img, { attributes: true, attributeFilter: ['class'] });
    }
  }
  var P = Figure.prototype;
  P.clip = function (name) { var c = this.pack.clips[name]; if (!c) throw new Error('iro-motion: no clip "' + name + '"'); return c; };
  P.has = function (name) { return !!this.pack.clips[name]; };
  /** The loop that runs underneath everything (normally the idle). */
  P.setBase = function (name, opts) {
    var c = this.clip(name);
    if (this.base === c) return this;
    this._snap((opts && opts.fade) != null ? opts.fade : FADE_MS);
    if (!(opts && opts.keepTime)) this.baseT = 0;
    this.base = c; this.dirty = true; wake();
    return this;
  };
  /** A one-shot. Resolves when it has finished (or was replaced). `then` names the loop to settle into. */
  P.play = function (name, opts) {
    var c = this.clip(name), self = this; opts = opts || {};
    if (this._done) { var d = this._done; this._done = null; d(false); }
    this._snap(opts.fade != null ? opts.fade : (this.started ? FADE_MS : 0));
    this.shot = c; this.shotT = opts.from || 0; this.then = opts.then || null; this.dirty = true; this.started = true; this.hold = false;
    wake();
    return new Promise(function (res) { self._done = res; });
  };
  P.playing = function () { return this.shot ? this.shot.name : null; };
  /** How much of the idle shows under the layers, 0..1. The app quietens it to .45 at full stride. */
  P.idleWeight = function (w) { if (w !== this.baseW) { this.baseW = w; this.dirty = true; wake(); } return this; };
  /** A weighted layer on top: a pose (one frame), a cycle (`phase` 0..1) or a one-shot delta (`fire`). */
  P.layer = function (name, w, phase) {
    var d = this.deltas[name] || (this.deltas[name] = { clip: this.clip(name), w: 0, pos: 0, run: false });
    var same = d.w === w && (phase == null || d.pos === phase * d.clip.n);
    d.w = w; if (phase != null) d.pos = phase * d.clip.n;
    if (!same) { this.dirty = true; wake(); }
    return this;
  };
  P.fire = function (name) {
    var d = this.deltas[name] || (this.deltas[name] = { clip: this.clip(name), w: 0, pos: 0, run: false });
    d.w = 1; d.pos = 0; d.run = true; this.dirty = true; wake();
    return this;
  };
  /** A delta that repeats on its own clock over the idle (a settled glow, a held state). */
  P.loop = function (name, w) {
    var d = this.deltas[name] || (this.deltas[name] = { clip: this.clip(name), w: 0, pos: 0, run: false });
    d.w = w == null ? 1 : w; d.run = d.w ? 'loop' : false; if (!d.w) d.pos = 0;
    this.dirty = true; wake();
    return this;
  };
  P._snap = function (ms) { this.snap.set(this.F); this.fade = ms > 0 ? 1 : 0; this.fadeMs = ms || 1; };
  P._fx = function (clip) {
    if (this.fx === clip) return;
    this.fx = clip;
    this.fxEls.forEach(function (e) { if (e.parentNode) e.parentNode.removeChild(e); });
    this.fxEls = [];
    if (!clip || !clip.fx) return;
    var self = this;
    clip.fx.forEach(function (s, i) {
      var el, w = s.w;
      if (s.k === 'ring') { w = w == null ? 10 : w; el = make('ellipse', { rx: 100 - w / 2, ry: 100 - w / 2, fill: 'none', stroke: s.c, 'stroke-width': w }); }
      else if (s.k === 'glow') {
        var id = self.id + 'fx' + i, g = make('radialGradient', { id: id });
        [[0, .9], [.45, .32], [1, 0]].forEach(function (st) { g.appendChild(make('stop', { offset: st[0], 'stop-color': s.c, 'stop-opacity': st[1] })); });
        self.el.querySelector('defs').appendChild(g); self.fxEls.push(g);
        el = make('circle', { r: 100, fill: 'url(#' + id + ')' });
      }
      else if (s.k === 'spark') el = make('path', { d: 'M0 -100 C8 -22 22 -8 100 0 C22 8 8 22 0 100 C-8 22 -22 8 -100 0 C-22 -8 -8 -22 0 -100 Z', fill: s.c });
      else if (s.k === 'arc') el = make('path', { d: 'M81.9 -57.4 A100 100 0 0 1 81.9 57.4', fill: 'none', stroke: s.c, 'stroke-width': w == null ? 13 : w, 'stroke-linecap': 'round' });
      else if (s.k === 'streak') el = make('path', { d: 'M0 -100 C7 -40 7 40 0 100 C-7 40 -7 -40 0 -100 Z', fill: s.c });
      else if (s.k === 'badge') { el = make('g', {}); el.appendChild(make('circle', { r: 92, fill: s.c, stroke: '#FFFFFF', 'stroke-width': 16 })); el.appendChild(make('path', { d: 'M-16 -30 L8 -52 L24 -52 L24 54 L-4 54 L-4 -20 L-16 -10 Z', fill: '#FFFFFF' })); }
      else el = make('circle', { r: 100, fill: s.c });
      el.setAttribute('display', 'none');
      (s.front ? self.fxFront : self.fxBack).appendChild(el);
      self.fxEls.push(el); el._slot = i;
    });
  };
  function make(tag, attrs) { var e = document.createElementNS(SVGNS, tag); for (var k in attrs) e.setAttribute(k, attrs[k]); return e; }

  /** Advance by dt ms and paint. Returns false when nothing is moving any more. */
  P.tick = function (dt) {
    var F = this.F, O = this.O, pack = this.pack, fps = pack.fps, L = pack.L, i, self = this;
    var moving = false;
    if (this.fade > 0) { this.fade -= dt / this.fadeMs; if (this.fade < 0) this.fade = 0; moving = true; }
    if (this.shot && this.shot.ms != null && !this.hold) {   // a pose, or a held first frame, just stands
      this.shotT += dt; moving = true;
      if (this.shotT >= this.shot.ms) {
        // the clip was baked over the idle running from 0: hand back to the idle where it left off
        var ended = this.shot, done = this._done, then = this.then;
        if (ended.out) this._snap(ended.out);       // it ends as a state: ease back to the idle
        this.shot = null; this._done = null; this.then = null;
        if (then) { this.base = this.clip(then); this.baseT = 0; }
        else if (this.base && this.base.ms === pack.rig.idleMs) this.baseT = ended.ms % this.base.ms;
        if (done) done(true);
      }
    }
    if (!this.shot && this.base) { this.baseT = (this.baseT + dt) % this.base.ms; moving = true; }
    F.set(this.R);
    var cur = this.shot || this.base;
    if (this.shot) sample(this.shot, this.shotT * fps / 1000, F, false, 1);
    else if (this.base) {
      sample(this.base, this.baseT * fps / 1000, F, true, 1);
      if (this.baseW !== 1) { var R = this.R, bw = this.baseW; for (i = 0; i < L.CS; i++) if (!pack.step[i]) F[i] = R[i] + (F[i] - R[i]) * bw; }
    }
    if (this.fade > 0) {
      // the effects belong to their own clip and are never blended across a cut
      var k = ease(this.fade), s = this.snap, show = pack.rig.show;
      for (i = 0; i < L.CM; i++) F[i] = F[i] + (s[i] - F[i]) * k;
      // the rank stack: a rank no clip drives stands at the rig's rest rank, so a cut from rest
      // into an ascension (or out of one) dissolves from one set of headgear to the other
      for (i = 0; i < this.ranks.length; i++) {
        var m = L.CM + i * 2, was = s[m] >= 0, now = F[m] >= 0;
        if (!was && !now) continue;
        var from = was ? s[m] : (i === show ? 1 : 0), to = now ? F[m] : (i === show ? 1 : 0);
        F[m] = to + (from - to) * k;
        F[m + 1] = (now ? F[m + 1] : 0) + ((was ? s[m + 1] : 0) - (now ? F[m + 1] : 0)) * k;
      }
    }
    O.set(F);
    for (i = 0; i < this.hooks.length; i++) if (this.hooks[i](dt)) moving = true;
    for (var name in this.deltas) {
      var d = this.deltas[name];
      if (d.run) {
        d.pos += dt * fps / 1000; moving = true;
        if (d.run === 'loop') { d.pos %= d.clip.n; if (d.clip.nfx) cur = d.clip; }
        else if (d.pos >= d.clip.n - 1) { d.run = false; d.w = 0; d.pos = 0; }
      }
      if (d.w) sample(d.clip, d.pos, O, !!d.clip.cyclic, d.w);
    }
    this._fx(cur && cur.nfx ? cur : null);
    this.paint();
    this.dirty = false;
    return moving;
  };
  P.paint = function () {
    var O = this.O, S = this.shown, r = this.pack.rig, L = this.pack.L, i, j, b, el;
    for (i = 0; i < this.groups.length; i++) {
      b = i * 5;
      if (O[b] === S[b] && O[b + 1] === S[b + 1] && O[b + 2] === S[b + 2] && O[b + 3] === S[b + 3] && O[b + 4] === S[b + 4]) continue;
      for (j = 0; j < 5; j++) S[b + j] = O[b + j];
      if ((el = this.groups[i])) el.setAttribute('transform', matrix(O[b], O[b + 1], O[b + 2], O[b + 3], O[b + 4], r.pivots[i]));
    }
    for (i = 0; i < L.NO; i++) {
      b = L.NG + i;
      if (O[b] === S[b]) continue;
      S[b] = O[b];
      var v = O[b] < 0 ? 0 : O[b] > 1 ? 1 : O[b];
      if ((el = this.layers[i])) el.setAttribute('opacity', v.toFixed(3));
      if ((el = this.switches[i])) el.style.display = v <= 0 ? 'none' : '';
    }
    b = L.CS;
    if (O[b] !== S[b] || O[b + 1] !== S[b + 1] || O[b + 2] !== S[b + 2] || O[b + 3] !== S[b + 3] || O[b + 4] !== S[b + 4]) {
      for (j = 0; j < 5; j++) S[b + j] = O[b + j];
      this.stage.setAttribute('transform', matrix(O[b], O[b + 1], O[b + 2], O[b + 3], O[b + 4], r.stagePivot));
    }
    // the rank stack: each rank's accessories at their own opacity, sprouting from their own origin
    for (i = 0; i < this.ranks.length; i++) {
      b = L.CM + i * 2;
      if (O[b] === S[b] && O[b + 1] === S[b + 1]) continue;
      S[b] = O[b]; S[b + 1] = O[b + 1];
      var driven = O[b] >= 0, ro = driven ? O[b] : (i === r.show ? 1 : 0), rs = driven ? Math.max(0.05, 1) : 1;
      for (j = 0; j < this.ranks[i].length; j++) {
        var rk = this.ranks[i][j];
        rk.el.setAttribute('opacity', ro.toFixed(3));
        rs = driven ? Math.max(0.05, 1 + rk.amp * O[b + 1]) : 1;
        if (rs === 1) rk.el.removeAttribute('transform');
        else rk.el.setAttribute('transform', 'translate(' + rk.ox + ' ' + rk.oy + ') scale(' + rs.toFixed(4) + ') translate(' + (-rk.ox) + ' ' + (-rk.oy) + ')');
      }
    }
    for (i = 0; i < this.fxEls.length; i++) {
      el = this.fxEls[i]; if (el._slot == null) continue;
      b = L.CF + el._slot * 6;
      var op = O[b + 5];
      if (op <= 0.003 || O[b + 2] === 0) { if (el._on !== 0) { el.setAttribute('display', 'none'); el._on = 0; } continue; }
      if (el._on !== 1) { el.removeAttribute('display'); el._on = 1; }
      el.setAttribute('transform', 'translate(' + O[b].toFixed(1) + ' ' + O[b + 1].toFixed(1) + ') rotate(' + O[b + 4].toFixed(1) + ') scale(' + O[b + 2].toFixed(3) + ' ' + O[b + 3].toFixed(3) + ')');
      el.setAttribute('opacity', op.toFixed(3));
    }
  };
  function matrix(tx, ty, rot, sx, sy, p) {
    var a = rot * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    var A = c * sx, B = s * sx, C = -s * sy, D = c * sy;
    return 'matrix(' + A.toFixed(5) + ' ' + B.toFixed(5) + ' ' + C.toFixed(5) + ' ' + D.toFixed(5) + ' ' +
      (tx + p[0] - A * p[0] - C * p[1]).toFixed(2) + ' ' + (ty + p[1] - B * p[0] - D * p[1]).toFixed(2) + ')';
  }
  /** Hold one baked frame of a clip, or a sum of layers: seek([[clip, frame, weight, baseGain], ...]).
   *  Used by blog-engine/tools/check-iro-motion.mjs. */
  P.seek = function (name, i) {
    var list = typeof name === 'string' ? [[name, i]] : name, self = this, fxc = null, F = this.F, R = this.R, L = this.pack.L;
    F.set(R);
    list.forEach(function (s) {
      var c = self.clip(s[0]);
      sample(c, s[1] || 0, F, !!c.cyclic, s[2] == null ? 1 : s[2]);
      if (s[3] != null && c.k !== 'delta') for (var n = 0; n < L.CS; n++) if (!self.pack.step[n]) F[n] = R[n] + (F[n] - R[n]) * s[3];
      if (c.nfx) fxc = c;
    });
    this.O.set(F); this._fx(fxc); this.paint();
    return this;
  };
  /** Take the stage now (the visitor just did something with this figure). The next scroll re-picks. */
  P.claim = function () {
    if (focus !== this && this.visible) { focus = this; }
    wake();
    return this;
  };
  /** Put the rig where the picture was. The picture stays in the page, hidden. */
  P.show = function () {
    var img = this.img;
    if (this.on) return;
    this.tick(0);
    img.parentNode.insertBefore(this.el, img.nextSibling);
    img.style.display = 'none'; img.setAttribute('data-iro-static', '');
    this.on = true;
    img.dispatchEvent(new CustomEvent('iro:live', { bubbles: true, detail: this }));
  };
  /** Back to the static picture (reduced motion switched on, or the page asked). */
  P.destroy = function () {
    if (this.mo) this.mo.disconnect();
    if (this.el.parentNode) this.el.parentNode.removeChild(this.el);
    this.img.style.display = ''; this.img.removeAttribute('data-iro-static');
    this.on = false; this.dead = true;
    if (this._done) { this._done(false); this._done = null; }
    figures.splice(figures.indexOf(this), 1);
    this.img._iro = null;
  };

  /* ---------- one clock for every figure ---------- */
  function pickFocus() {
    var best = null, bd = 1e9, mid = window.innerHeight / 2;
    figures.forEach(function (f) {
      if (!f.visible) return;
      var r = f.el.getBoundingClientRect(), d = Math.abs((r.top + r.bottom) / 2 - mid);
      if (d < bd) { bd = d; best = f; }
    });
    if (best !== focus) {
      var was = focus; focus = best;
      if (was) was.el.dispatchEvent(new CustomEvent('iro:blur', { bubbles: true, detail: was }));
      if (best) best.el.dispatchEvent(new CustomEvent('iro:focus', { bubbles: true, detail: best }));
    }
  }
  var inFrame = false, again = false;
  function frame(now) {
    raf = null;
    var dt = last ? Math.min(64, now - last) : 16; last = now;
    if (document.hidden || still() || !focus) { last = 0; return; }
    inFrame = true; again = false;
    var moving = focus.tick(dt);
    inFrame = false;
    if (moving || again) raf = requestAnimationFrame(frame); else last = 0;
  }
  // Asked for from inside a frame (a hook setting a layer), it only marks that another is wanted:
  // scheduling there as well would double the callbacks every frame.
  function wake() {
    if (inFrame) { again = true; return; }
    if (raf == null && focus && !document.hidden && !still()) raf = requestAnimationFrame(frame);
  }
  var scrollT = null;
  function onScroll() { if (scrollT == null) scrollT = setTimeout(function () { scrollT = null; pickFocus(); wake(); }, 120); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  document.addEventListener('visibilitychange', function () { last = 0; wake(); });
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      var f = e.target._iroFig; if (!f) return;
      f.visible = e.isIntersecting;
      if (e.intersectionRatio >= 0.6 && f.onseen) { var go = f.onseen; f.onseen = null; setTimeout(function () { if (!f.dead) go(); }, f.seenDelay || 0); }
    });
    pickFocus(); wake();
  }, { threshold: [0.01, 0.6] }) : null;
  var onReduce = function () { if (still()) figures.slice().forEach(function (f) { f.destroy(); }); };
  if (reduceMq.addEventListener) reduceMq.addEventListener('change', onReduce); else if (reduceMq.addListener) reduceMq.addListener(onReduce);


  /* ---------- behaviours a picture can ask for in its markup ---------- */
  var finePointer = window.matchMedia('(hover:hover) and (pointer:fine)');
  // data-iro-look="look": his eyes and a hint of his head follow the mouse (the app's own
  // "facing" pose, weighted). Mouse only. He lets go when the mouse has been still for a while.
  function lookAt(fig, name) {
    if (!finePointer.matches || !fig.has(name + '.side')) return;
    var tx = 0, ty = 0, cx = 0, cy = 0, seen = 0, REACH = 420, REST_MS = 3500, GAIN = 0.85;
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || focus !== fig) return;
      var r = fig.el.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.right) / 2) / REACH));
      ty = Math.max(-1, Math.min(1, ((r.top + r.height * 0.35) - e.clientY) / REACH));
      seen = performance.now(); wake();
    }, { passive: true });
    fig.hooks.push(function (dt) {
      var away = performance.now() - seen > REST_MS, ax = away ? 0 : tx, ay = away ? 0 : ty;
      var k = Math.min(1, dt / (away ? 520 : 170));
      cx += (ax - cx) * k; cy += (ay - cy) * k;
      if (Math.abs(cx) < 0.002 && Math.abs(cy) < 0.002 && away) { cx = 0; cy = 0; }
      fig.layer(name + '.side', cx * GAIN).layer(name + '.up', cy * GAIN);
      return Math.abs(ax - cx) + Math.abs(ay - cy) > 0.004;
    });
  }
  // data-iro-react="cheer" data-iro-react-on=".btn-primary": a short reaction when the mouse or
  // the keyboard reaches one of those elements, never more often than the cooldown.
  function reactOn(fig, name, selector, cooldown) {
    var lastAt = -1e9;
    var hit = function (e) {
      if (e.pointerType === 'touch' || fig.dead || fig.playing() || !fig.visible) return;
      var now = performance.now();
      if (now - lastAt < cooldown) return;
      lastAt = now; fig.play(name);
    };
    [].forEach.call(document.querySelectorAll(selector), function (el) {
      el.addEventListener('pointerenter', hit, { passive: true });
      el.addEventListener('focus', hit, { passive: true });
    });
  }
  function behaviours(fig) {
    var img = fig.img, look = img.getAttribute('data-iro-look'), react = img.getAttribute('data-iro-react');
    if (look) lookAt(fig, look);
    if (react && img.getAttribute('data-iro-react-on')) reactOn(fig, react, img.getAttribute('data-iro-react-on'), +(img.getAttribute('data-iro-cooldown') || 6000));
  }

  /* ---------- mounting ---------- */
  /** Replace a static picture with the rig. Resolves with the figure, or rejects and leaves the picture. */
  function mount(img, opts) {
    opts = opts || {};
    if (img._iro) return img._iro;
    if (still()) return (img._iro = Promise.reject(new Error('iro-motion: motion is off')));
    var name = opts.pack || img.getAttribute('data-iro');
    img._iro = loadPack(name).then(function (pack) {
      if (still()) throw new Error('iro-motion: motion is off');
      var fig = new Figure(img, pack, opts);
      var idle = opts.idle || img.getAttribute('data-iro-idle') || (pack.clips.idle ? 'idle' : null);
      var enter = opts.enter || img.getAttribute('data-iro-enter');
      var pose = opts.pose || img.getAttribute('data-iro-pose');
      var after = opts.after || img.getAttribute('data-iro-after');
      if (idle) { fig.base = fig.clip(idle); }
      // He stands exactly as the still he replaces until he has been seen, then makes his entrance
      // once: from a named pose (data-iro-pose), or from the entrance's own first frame.
      var fadeIn = img.getAttribute('data-iro-fade');
      if (pose) { fig.shot = fig.clip(pose); fig.shotT = 0; fig.started = true; }
      else if (enter) { fig.shot = fig.clip(enter); fig.shotT = 0; fig.started = true; fig.hold = true; }
      if (enter) {
        fig.seenDelay = +(img.getAttribute('data-iro-delay') || 0);
        fig.onseen = function () {
          var then = function (ok) { if (ok && after && !fig.dead) fig.loop(after); };
          fig.claim();
          if (pose) fig.play(enter, { fade: fadeIn != null ? +fadeIn : 280 }).then(then);
          else { fig.hold = false; new Promise(function (res) { fig._done = res; }).then(then); wake(); }
        };
      }
      var go = function () {
        fig.show();
        fig.el._iroFig = fig; figures.push(fig);
        if (io) io.observe(fig.el); else { fig.visible = true; pickFocus(); if (fig.onseen) { fig.onseen(); fig.onseen = null; } }
        behaviours(fig);
        if (opts.onlive) opts.onlive(fig);
        wake();
        return fig;
      };
      // never swap a picture the browser has not painted yet: the rig would pop in before it
      if (img.complete || !img.decode) return go();
      return img.decode().then(go, go);
    });
    img._iro.catch(function () { img.classList.add('iro-static'); });
    return img._iro;
  }
  /** The figure for a picture, once it is live. */
  function ready(img) { return img._iro || new Promise(function (res, rej) { waiting.push([img, res, rej]); }); }
  /** Mount every [data-iro] picture when it comes near the screen. */
  function auto(root) {
    if (still()) return;
    // data-iro-defer: the page mounts that one itself, when its own entrance has played
    var imgs = [].slice.call((root || document).querySelectorAll('img[data-iro]:not([data-iro-defer])'));
    var start = function (img) {
      var p = mount(img);
      waiting = waiting.filter(function (w) { if (w[0] !== img) return true; p.then(w[1], w[2]); return false; });
    };
    if (!('IntersectionObserver' in window)) { imgs.forEach(start); return; }
    var near = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { near.unobserve(e.target); start(e.target); } });
    }, { rootMargin: '500px 0px' });
    imgs.forEach(function (img) { near.observe(img); });
  }

  window.IroMotion = { mount: mount, ready: ready, auto: auto, loadPack: loadPack, still: still, figures: figures, FADE_MS: FADE_MS };
  auto();
  document.dispatchEvent(new CustomEvent('iro:ready'));
})();
