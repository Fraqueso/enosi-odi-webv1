#!/usr/bin/env node
// Enosi Odi brutalist Lottie set. Hand-authored Lottie JSON (bodymovin 5.7 schema), generated here
// so every shape, colour and keyframe is in source. No stock assets.
//   node C:\Users\smart\enosi-odi\tools\lottie\build-lottie.mjs
// Writes site/assets/lottie/<name>.json plus site/assets/lottie/lottie-data.js (window.EO_LOTTIE),
// the inline bundle a GHL custom-code page uses because relative JSON paths do not resolve there.
import { writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(here, '../../site/assets/lottie');
mkdirSync(OUT, { recursive: true });

// ---------- palette (0..1 rgba) ----------
const hex = (h, a = 1) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255, a].map((n) => +n.toFixed(4));
const C = {
  top: hex('#ece8df'), face: hex('#c9c4b9'), side: hex('#7d776d'), deep: hex('#3a3732'),
  ink: hex('#0b0b0c'), slab: hex('#1c1b19'), acc: hex('#dc4519'), accTop: hex('#f27a4e'), accSide: hex('#8f2a0c'),
  white: hex('#ffffff'),
};

// ---------- primitives ----------
const st = (k) => ({ a: 0, k });
const ez = { i: { x: [0.22], y: [1] }, o: { x: [0.36], y: [0] } };          // expo-ish out
const back = { i: { x: [0.3], y: [1.45] }, o: { x: [0.5], y: [0] } };        // overshoot
const lin = { i: { x: [1], y: [1] }, o: { x: [0], y: [0] } };
const hold = { h: 1 };
// keys: [[t, value, easeObj?], ...]  value scalar or array
const anim = (keys) => ({
  a: 1,
  k: keys.map(([t, v, e], i) => {
    const s = Array.isArray(v) ? v : [v];
    const k = { t, s };
    if (i < keys.length - 1) Object.assign(k, e || ez);
    return k;
  }),
});
const tr = (o = {}) => ({ ty: 'tr', p: o.p || st([0, 0]), a: o.a || st([0, 0]), s: o.s || st([100, 100]), r: o.r || st(0), o: o.o || st(100), sk: st(0), sa: st(0) });
const ks = (o = {}) => ({ o: o.o || st(100), r: o.r || st(0), p: o.p || st([0, 0, 0]), a: o.a || st([0, 0, 0]), s: o.s || st([100, 100, 100]) });
const rect = (w, h, x = 0, y = 0, r = 0) => ({ ty: 'rc', d: 1, s: st([w, h]), p: st([x, y]), r: st(r) });
const ell = (w, h, x = 0, y = 0) => ({ ty: 'el', d: 1, s: st([w, h]), p: st([x, y]) });
const pathSh = (pts, closed = true) => ({ ty: 'sh', d: 1, ks: st({ i: pts.map(() => [0, 0]), o: pts.map(() => [0, 0]), v: pts, c: closed }) });
const fill = (c, o = 100) => ({ ty: 'fl', c: st(c), o: typeof o === 'number' ? st(o) : o, r: 1 });
const fillA = (colorProp, o = 100) => ({ ty: 'fl', c: colorProp, o: st(o), r: 1 });
const stroke = (c, w, o = 100) => ({ ty: 'st', c: st(c), o: typeof o === 'number' ? st(o) : o, w: st(w), lc: 2, lj: 2, ml: 4 });
const trim = (e, s = st(0), off = 0) => ({ ty: 'tm', s, e, o: st(off), m: 1 });
const gr = (items, t) => ({ ty: 'gr', it: [...items, t || tr()] });
let IND = 0;
// Lottie paints the FIRST shape on top; author bottom-up and reverse here.
const layer = (nm, shapes, k, ip, op) => ({ ddd: 0, ind: ++IND, ty: 4, nm, sr: 1, ks: k || ks(), ao: 0, shapes: shapes.filter(Boolean).reverse(), ip, op, st: 0, bm: 0 });
const comp = (nm, w, h, op, layers, fr = 30) => ({ v: '5.7.4', fr, ip: 0, op, w, h, nm, ddd: 0, assets: [], layers: layers.reverse(), markers: [] });

// oblique concrete block: anchor = bottom-centre of the front face. depth goes up-right (stark top light).
function block(w, h, dx, dy, pal) {
  const L = -w / 2, R = w / 2, T = -h;
  return [
    gr([pathSh([[R, T], [R + dx, T - dy], [R + dx, -dy], [R, 0]]), fill(pal.side)]),          // shaded side
    gr([pathSh([[L, T], [L + dx, T - dy], [R + dx, T - dy], [R, T]]), fill(pal.top)]),        // lit top
    gr([rect(w, h, 0, -h / 2), fill(pal.face)]),                                               // front face
    gr([rect(w - 2, 2, 0, -h * 0.34), fill(pal.side, 55)]),                                    // formwork board line
    gr([rect(w - 2, 2, 0, -h * 0.68), fill(pal.side, 55)]),
    gr([rect(w * 0.62, h * 0.24, -w * 0.05, -h * 0.5), fill(pal.win)]),                        // ribbon window
    ...[0.18, 0.5, 0.82].map((f) => gr([ell(5, 5, L + w * f, -h * 0.12), fill(pal.win, 70)])), // form-tie holes
  ];
}

// ======================================================================
// 1. HABITAT: seven modules drop and stack into the build (scroll-scrubbed)
// ======================================================================
function habitat() {
  IND = 0;
  const W = 520, H = 520, OP = 150, G = 452;
  const grey = { top: C.top, face: C.face, side: C.side, win: C.slab };
  const hot = { top: C.accTop, face: C.acc, side: C.accSide, win: C.ink };
  const mods = [
    [168, G, grey], [338, G, grey], [252, G - 66, grey], [150, G - 132, grey],
    [346, G - 132, grey], [236, G - 198, grey], [318, G - 264, hot],
  ];
  const layers = [];
  // ground slab + hatching
  layers.push(layer('ground', [
    gr([rect(470, 10, W / 2, G + 5), fill(C.ink)]),
    ...Array.from({ length: 16 }, (_, i) => gr([pathSh([[40 + i * 29, G + 34], [58 + i * 29, G + 10]], false), stroke(C.ink, 2.5)])),
  ], ks({ o: anim([[0, 0], [8, 100]]) }), 0, OP));
  mods.forEach(([x, y, pal], i) => {
    const t0 = 6 + i * 15;
    layers.push(layer('module-' + (i + 1), block(150, 62, 20, 14, pal), ks({
      p: anim([[0, [x, -120, 0], hold], [t0, [x, -120, 0], { i: { x: [0.55], y: [1] }, o: { x: [0.7], y: [0] } }], [t0 + 12, [x, y, 0], ez], [OP, [x, y, 0]]]),
      s: anim([[0, [100, 100, 100], hold], [t0 + 12, [100, 100, 100], ez], [t0 + 15, [106, 90, 100], back], [t0 + 22, [100, 100, 100]], [OP, [100, 100, 100]]]),
    }), 0, OP));
  });
  // vertical dimension line, draws once the stack tops out
  const dimX = 58, top = G - 264 - 62 - 14;
  layers.push(layer('dimension', [
    gr([pathSh([[dimX, G], [dimX, top]], false), stroke(C.ink, 3), trim(anim([[0, 0, hold], [112, 0], [136, 100], [OP, 100]]))]),
    gr([pathSh([[dimX - 12, G], [dimX + 12, G]], false), stroke(C.ink, 3)]),
    gr([pathSh([[dimX - 12, top], [dimX + 12, top]], false), stroke(C.ink, 3)], tr({ o: anim([[0, 0, hold], [134, 0], [138, 100], [OP, 100]]) })),
    gr([pathSh([[dimX - 9, G + 9], [dimX + 9, G - 9]], false), stroke(C.acc, 4)]),
    gr([pathSh([[dimX - 9, top + 9], [dimX + 9, top - 9]], false), stroke(C.acc, 4)], tr({ o: anim([[0, 0, hold], [134, 0], [138, 100], [OP, 100]]) })),
  ], ks({ o: anim([[0, 0, hold], [110, 0], [114, 100], [OP, 100]]) }), 0, OP));
  return comp('eo-habitat-stack', W, H, OP, layers);
}

// ======================================================================
// 2. DIAL: the pre-call countdown as a cast concrete clock (loops)
// ======================================================================
function dial() {
  IND = 0;
  const W = 420, H = 420, cx = 210, cy = 210, OP = 210;
  const marks = [42, 118, 196, 268, 326, 360]; // booking, next day, day before, morning of, minutes out, 11:00
  const layers = [];
  // body: shadow, rim, face, cast notches
  layers.push(layer('body', [
    gr([ell(360, 360, cx + 10, cy + 14), fill(C.deep)]),
    gr([ell(360, 360, cx, cy), fill(C.side)]),
    gr([ell(330, 330, cx, cy), fill(C.face)]),
    gr([ell(330, 330, cx, cy), stroke(C.ink, 4)]),
    ...Array.from({ length: 60 }, (_, i) => gr([rect(i % 5 ? 3 : 7, i % 5 ? 12 : 24, 0, -148), fill(C.ink)], tr({ p: st([cx, cy]), r: st(i * 6) }))),
    ...[0.22, 0.5, 0.78].map((f) => gr([rect(300, 2, cx, cy - 165 + 330 * f), fill(C.side, 45)])),
  ], ks(), 0, OP));
  // timing: hand ticks marker to marker with overshoot, holds, then the progress arc completes
  const times = []; let t = 14;
  marks.forEach(() => { times.push(t); t += 22; });
  const handKeys = [[0, 0, hold], [times[0] - 12, 0, back]];
  marks.forEach((a, i) => { handKeys.push([times[i], a, i === marks.length - 1 ? hold : hold]); if (i < marks.length - 1) handKeys.push([times[i + 1] - 12, a, back]); });
  handKeys.push([OP, 360]);
  // progress arc (orange) follows the hand
  const arcKeys = [[0, 0, hold], [times[0] - 12, 0, back]];
  marks.forEach((a, i) => { arcKeys.push([times[i], a / 3.6, hold]); if (i < marks.length - 1) arcKeys.push([times[i + 1] - 12, a / 3.6, back]); });
  arcKeys.push([OP, 100]);
  layers.push(layer('arc', [gr([ell(372, 372, cx, cy), stroke(C.acc, 12), trim(anim(arcKeys))])], ks(), 0, OP));
  // touchpoint studs light up orange as the hand reaches them
  marks.forEach((a, i) => {
    const tt = times[i];
    const col = { a: 1, k: [{ t: 0, s: C.ink, h: 1 }, { t: tt - 2, s: C.ink, ...ez }, { t: tt + 2, s: C.acc }] };
    layers.push(layer('stud-' + (i + 1), [
      gr([rect(i === marks.length - 1 ? 30 : 22, i === marks.length - 1 ? 30 : 22, 0, 0), fillA(col)], tr({ r: st(45) })),
    ], ks({
      p: st([cx + Math.sin(a * Math.PI / 180) * 118, cy - Math.cos(a * Math.PI / 180) * 118, 0]),
      s: anim([[0, [100, 100, 100], hold], [tt - 2, [100, 100, 100], back], [tt + 6, [150, 150, 100]], [tt + 14, [100, 100, 100]], [OP, [100, 100, 100]]]),
    }), 0, OP));
  });
  // hand: a cast slab arm with counterweight
  layers.push(layer('hand', [
    gr([rect(16, 150, 0, -66), fill(C.ink)]),
    gr([rect(26, 40, 0, 26), fill(C.ink)]),
  ], ks({ p: st([cx, cy, 0]), r: anim(handKeys) }), 0, OP));
  // hub: turns orange at the call
  const hubCol = { a: 1, k: [{ t: 0, s: C.ink, h: 1 }, { t: times[5] - 2, s: C.ink, ...ez }, { t: times[5] + 3, s: C.acc }] };
  layers.push(layer('hub', [gr([ell(46, 46), fillA(hubCol)]), gr([ell(14, 14), fill(C.white)])], ks({
    p: st([cx, cy, 0]),
    s: anim([[0, [100, 100, 100], hold], [times[5] - 2, [100, 100, 100], back], [times[5] + 8, [135, 135, 100]], [times[5] + 18, [100, 100, 100]], [OP, [100, 100, 100]]]),
  }), 0, OP));
  return comp('eo-countdown-dial', W, H, OP, layers);
}

// ======================================================================
// 3. STAMP: "SHOWED" slams onto the timeline (plays on reveal)
// ======================================================================
const GLYPH = { // monoline caps on a 34 x 50 box, square caps
  S: [[[34, 0], [0, 0], [0, 25], [34, 25], [34, 50], [0, 50]]],
  H: [[[0, 0], [0, 50]], [[34, 0], [34, 50]], [[0, 25], [34, 25]]],
  O: [[[0, 0], [34, 0], [34, 50], [0, 50], [0, 0]]],
  W: [[[0, 0], [0, 50], [17, 30], [34, 50], [34, 0]]],
  E: [[[34, 0], [0, 0], [0, 50], [34, 50]], [[0, 25], [26, 25]]],
  D: [[[0, 0], [22, 0], [34, 12], [34, 38], [22, 50], [0, 50], [0, 0]]],
};
function stamp() {
  IND = 0;
  const W = 420, H = 220, OP = 120;
  const word = 'SHOWED', gw = 34, gap = 14, total = word.length * gw + (word.length - 1) * gap;
  const ox = W / 2 - total / 2 + 24, oy = H / 2 - 25;
  const letters = [];
  [...word].forEach((ch, i) => GLYPH[ch].forEach((pts) => letters.push(gr([pathSh(pts.map(([x, y]) => [ox + i * (gw + gap) + x, oy + y]), false), stroke(C.acc, 9)]))));
  const check = gr([pathSh([[ox - 58, oy + 26], [ox - 44, oy + 40], [ox - 20, oy + 10]], false), stroke(C.acc, 9), trim(anim([[0, 0, hold], [9, 0], [20, 100], [OP, 100]]))]);
  const frame = [
    gr([rect(total + 104, 104, W / 2 - 4, H / 2), stroke(C.acc, 7)]),
    gr([rect(total + 84, 84, W / 2 - 4, H / 2), stroke(C.acc, 3)]),
  ];
  const layers = [];
  // impact dust: eight short strokes thrown outward
  layers.push(layer('dust', Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2, r0 = 120, r1 = 170;
    return gr([pathSh([[Math.cos(a) * r0, Math.sin(a) * r0 * 0.55], [Math.cos(a) * r1, Math.sin(a) * r1 * 0.55]], false), stroke(C.ink, 4),
      trim(anim([[0, 0, hold], [7, 0], [13, 100], [OP, 100]]), anim([[0, 0, hold], [10, 0], [20, 100], [OP, 100]]))]);
  }), ks({ p: st([W / 2, H / 2, 0]) }), 0, OP));
  layers.push(layer('stamp', [...frame, ...letters, check], ks({
    a: st([W / 2, H / 2, 0]), p: st([W / 2, H / 2, 0]),
    o: anim([[0, 0, hold], [2, 0, lin], [5, 100], [OP, 100]]),
    s: anim([[0, [220, 220, 100], hold], [2, [220, 220, 100], { i: { x: [0.4], y: [1] }, o: { x: [0.9], y: [0] } }], [8, [92, 92, 100], back], [14, [100, 100, 100]], [OP, [100, 100, 100]]]),
    r: anim([[0, -16, hold], [2, -16], [8, -6], [OP, -6]]),
  }), 0, OP));
  return comp('eo-showed-stamp', W, H, OP, layers);
}

// ======================================================================
// 4. DOORWAY: a cantilevered canopy slides in, the door light stutters on and the spill breathes
// ======================================================================
function doorway() {
  IND = 0;
  const W = 520, H = 560, OP = 180, dx = 260, dw = 150, dh = 300, floor = 440;
  const layers = [];
  const onOff = anim([[0, 0, hold], [24, 0, hold], [26, 100, hold], [29, 15, hold], [33, 100, hold], [36, 30, hold], [40, 100, hold], [OP, 100]]);
  // no wall layer: the page's own board-formed concrete is the wall
  // light spill on the floor
  layers.push(layer('spill', [
    gr([pathSh([[dx - dw / 2, floor], [dx + dw / 2, floor], [dx + dw / 2 + 120, floor + 110], [dx - dw / 2 - 120, floor + 110]]), fill(C.acc, 38)]),
    gr([pathSh([[dx - dw / 2, floor], [dx + dw / 2, floor], [dx + dw / 2 + 50, floor + 70], [dx - dw / 2 - 50, floor + 70]]), fill(C.acc, 45)]),
  ], ks({
    o: onOff, a: st([dx, floor, 0]), p: st([dx, floor, 0]),
    s: anim([[0, [100, 100, 100], hold], [40, [100, 100, 100], { i: { x: [0.45], y: [1] }, o: { x: [0.55], y: [0] } }], [110, [104, 112, 100], { i: { x: [0.45], y: [1] }, o: { x: [0.55], y: [0] } }], [OP, [100, 100, 100]]]),
  }), 0, OP));
  // floor slab
  layers.push(layer('floor', [gr([rect(500, 12, dx, floor + 6), fill(C.face)])], ks(), 0, OP));
  // the opening: deep reveal + lit void
  layers.push(layer('door-dark', [gr([rect(dw + 20, dh + 10, dx, floor - dh / 2 - 5), fill(C.ink)])], ks(), 0, OP));
  layers.push(layer('door-light', [
    gr([rect(dw, dh, dx, floor - dh / 2), fill(C.acc)]),
    gr([rect(14, dh, dx - dw / 2 + 7, floor - dh / 2), fill(C.accSide, 70)]),
  ], ks({ o: onOff }), 0, OP));
  // cantilevered canopy slab, slides in from the left wall
  layers.push(layer('canopy', block(250, 34, 18, 12, { top: C.top, face: C.face, side: C.side, win: C.face }), ks({
    p: anim([[0, [-160, floor - dh - 12, 0], hold], [2, [-160, floor - dh - 12, 0], { i: { x: [0.16], y: [1] }, o: { x: [0.3], y: [0] } }], [24, [dx + 30, floor - dh - 12, 0]], [OP, [dx + 30, floor - dh - 12, 0]]]),
  }), 0, OP));
  return comp('eo-lit-doorway', W, H, OP, layers);
}

const set = { habitat: habitat(), dial: dial(), stamp: stamp(), doorway: doorway() };
const bundle = {};
for (const [name, data] of Object.entries(set)) {
  // strip any null shapes produced by conditional helpers
  data.layers.forEach((l) => { l.shapes = l.shapes.filter(Boolean); });
  const json = JSON.stringify(data);
  writeFileSync(path.join(OUT, name + '.json'), json);
  bundle[name] = data;
  console.log(path.join(OUT, name + '.json'), (json.length / 1024).toFixed(1) + ' KB');
}
writeFileSync(path.join(OUT, 'lottie-data.js'), '/* Generated by tools/lottie/build-lottie.mjs. Inline Lottie bundle for GHL custom code. */\nwindow.EO_LOTTIE=' + JSON.stringify(bundle) + ';\n');
console.log(path.join(OUT, 'lottie-data.js'));
