// ICA OLA: the brand dog, rigged. The drawing is the client's own; only its pose and movement are added.
// ICA_DOG.rig(g)  takes the dog group (the one with transform ending "translate(-461.42 -177.16)")
// ICA_DOG.player(rig, {walk, rest})  plays moves: idle, walk, hop, happy, paw, look, tap
(() => {
const NS = 'http://www.w3.org/2000/svg';
const FOOT = [461.42, 176.6];
// ---- rig: split the brand drawing into its own parts, add hidden leg tops, set real joints ----
function rig(root) {
  const keyOf = el => { const b = el.getBBox(); return (b.x | 0) + ',' + (b.y | 0); };
  const parts = {};
  [...root.children].filter(e => e.tagName === 'path').forEach(e => { (parts[keyOf(e)] = parts[keyOf(e)] || []).push(e); });
  const P = { earTop: '456,138', tail: '437,146', lb1: '449,167', lb2: '455,167', lf1: '475,149', lf2: '474,153', body: '446,138', nose: '479,138', earHang: '466,142' };
  if (Object.values(P).some(k => !parts[k])) return null; // not this dog drawing: leave it as it is
  const g = (cls, kids, parent) => { const n = document.createElementNS(NS, 'g'); n.setAttribute('class', cls); (kids || []).forEach(k => n.appendChild(k)); if (parent) parent.appendChild(n); return n; };
  const all = g('all', [], root);
  const back = g('back', [], all), backHead = g('head', [], back);
  const earTop = g('earTop', parts[P.earTop], backHead), tail = g('tail', parts[P.tail], back);
  const legs = {};
  const legCol = parts[P.lb1][0].getAttribute('fill');
  // each leg: a hidden top drawn up into the body, so no gap ever shows when the leg swings
  [['lb1', 450.6, 167.2, 0], ['lb2', 457, 167.2, 0], ['lf1', 475, 151, 90], ['lf2', 475, 151, 90]].forEach(([k, px, py, base]) => {
    const outer = g('leg ' + k, [], all), inner = g('swing', parts[P[k]], outer);
    // measure the leg tube where it meets the body, and continue it up by the same width
    const lp = parts[P[k]][0], b = lp.getBBox(), q = lp.ownerSVGElement.createSVGPoint(), hit = [];
    if (base) { q.x = b.x + .6; for (let y = b.y; y <= b.y + b.height; y += .1) { q.y = y; if (lp.isPointInFill(q)) hit.push(y); } }
    else { q.y = b.y + .6; for (let x = b.x; x <= b.x + b.width; x += .1) { q.x = x; if (lp.isPointInFill(q)) hit.push(x); } }
    const lo = Math.min(...hit), hi = Math.max(...hit), th = hi - lo, ext = base ? 8 : 4.5;
    const top = document.createElementNS(NS, 'rect');
    if (base) { top.setAttribute('x', b.x - ext); top.setAttribute('y', lo); top.setAttribute('width', ext + 1); top.setAttribute('height', th); }
    else { top.setAttribute('x', lo); top.setAttribute('y', b.y - ext); top.setAttribute('width', th); top.setAttribute('height', ext + 1); }
    top.setAttribute('rx', Math.min(1.2, th / 2)); top.setAttribute('fill', legCol); inner.insertBefore(top, inner.firstChild);
    legs[k] = { outer, inner, px, py, base };
  });
  const front = g('front', parts[P.body], all), frontHead = g('head', [], front);
  g('nose', parts[P.nose], frontHead); const earHang = g('earHang', parts[P.earHang], frontHead);
  [...root.children].filter(e => e.tagName === 'mask').forEach(m => root.insertBefore(m, all));
  return { root, all, back, front, heads: [backHead, frontHead], earTop, earHang, tail, legs };
}
// front legs sit under the chest after the body is levelled
const FRONT_AT = [[3, 15], [2, 15]];
const LEVEL = 10; // the brand pose rears up; this brings the front down so all four paws stand
function pose(r, s) {
  const f = (n) => n.toFixed(2);
  const [fx, fy] = FOOT;
  r.all.setAttribute('transform', `translate(${f(s.x)} ${f(-s.lift)}) translate(${fx} ${fy}) scale(${f(s.sx)} ${f(s.sy)}) translate(${-fx} ${-fy})`);
  const body = `rotate(${f(LEVEL + s.tilt)} 452 168)`;
  r.back.setAttribute('transform', body); r.front.setAttribute('transform', body);
  r.heads.forEach(h => h.setAttribute('transform', `rotate(${f(s.head)} 474 147)`));
  r.earTop.setAttribute('transform', `rotate(${f(s.earT)} 468.5 140.5)`);
  r.earHang.setAttribute('transform', `rotate(${f(s.earH)} 469.5 143.5)`);
  r.tail.setAttribute('transform', `rotate(${f(s.tail)} 446.5 158)`);
  // back legs hang from the hips; when the body tilts, the hips move with it
  for (const k of ['lb1', 'lb2']) { const L = r.legs[k]; L.inner.setAttribute('transform', `rotate(${f(s[k])} ${L.px} ${L.py})`); }
  r.legs.lf1.outer.setAttribute('transform', `translate(${FRONT_AT[0][0]} ${FRONT_AT[0][1]})`);
  r.legs.lf2.outer.setAttribute('transform', `translate(${FRONT_AT[1][0]} ${FRONT_AT[1][1]})`);
  for (const k of ['lf1', 'lf2']) { const L = r.legs[k]; L.inner.setAttribute('transform', `rotate(${f(90 + s[k])} ${L.px} ${L.py})`); }
}
// ---- motion ----
const ease = { io: t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, out: t => 1 - (1 - t) ** 3, back: t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2 };
const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const lerp = (a, b, t) => a + (b - a) * t;
const S = Math.sin, TAU = Math.PI * 2;
const base = () => ({ x: 0, lift: 0, sx: 1, sy: 1, tilt: 0, head: 0, earT: 0, earH: 0, tail: 0, lb1: 0, lb2: 0, lf1: 0, lf2: 0 });
const MOVES = {
  idle(t, s, ctx) { const b = S(t * TAU / 2.6); s.sy = 1 + .018 * b; s.sx = 1 - .01 * b; s.tail = 10 * S(t * TAU / 1.4); s.earH = 3 * S(t * TAU / 2.6 + 1); s.earT = 2 * S(t * TAU / 2.6 + .6);
    const c = t % 6; if (c > 3.4 && c < 5.2) { const k = ease.io(seg(c, 3.4, 3.8)) * (1 - ease.io(seg(c, 4.8, 5.2))); s.head = 9 * k; s.earH += 6 * k; } return true; },
  walk(t, s, ctx) { const p = t * TAU / .56; s.lb1 = s.lf2 = 24 * S(p); s.lb2 = s.lf1 = -24 * S(p);
    s.lift = .9 * (1 - Math.cos(2 * p)) / 2; s.tilt = 1.6 * S(2 * p + .4); s.earT = 7 * S(2 * p - 1.1); s.earH = 10 * S(2 * p - 1.3); s.tail = 16 * S(2 * p); s.head = 2 * S(2 * p - .6);
    if (ctx && ctx.walk) ctx.walk(26 * ctx.dt); return true; },
  hop(t, s, ctx) { const T = 1.15; if (t > T) return false; const u = t / T;
    const a = seg(u, 0, .2), air = seg(u, .2, .62), land = seg(u, .62, 1);
    if (u < .2) { const k = ease.io(a); s.sy = 1 - .12 * k; s.sx = 1 + .08 * k; s.tilt = 3 * k; s.earH = -6 * k; s.lb1 = s.lb2 = 6 * k; s.lf1 = s.lf2 = -6 * k; }
    else if (u < .62) { const h = S(Math.PI * air); s.lift = 13 * h; const st = 1 - air; s.sy = 1 + .08 * st; s.sx = 1 - .05 * st; s.tilt = -7 * S(Math.PI * air);
      s.lb1 = s.lb2 = 34 * h; s.lf1 = s.lf2 = -32 * h; s.earH = lerp(-14, 22, air); s.earT = lerp(-10, 16, air); s.tail = -10 + 20 * air; }
    else { const k = 1 - ease.out(land), sq = S(Math.PI * Math.min(1, land * 2.2)) * (1 - land); s.sy = 1 - .11 * sq; s.sx = 1 + .07 * sq; s.earH = 22 * k * Math.cos(land * 9); s.earT = 16 * k * Math.cos(land * 8); s.tail = 18 * S(land * 14) * k; }
    return true; },
  happy(t, s, ctx) { const T = .5, i = Math.floor(t / T); if (i >= 4) return false; const u = (t % T) / T;
    const h = u < .25 ? 0 : S(Math.PI * seg(u, .25, .8)); s.lift = 6 * h; const sq = u < .25 ? S(Math.PI * u / .25) : (u > .8 ? S(Math.PI * seg(u, .8, 1)) : 0);
    s.sy = 1 - .08 * sq + .04 * h; s.sx = 1 + .06 * sq - .03 * h; s.lb1 = s.lb2 = 18 * h; s.lf1 = s.lf2 = -18 * h; s.tail = 26 * S(t * TAU / .18);
    s.earH = 14 * S(u * TAU - 1) ; s.earT = 10 * S(u * TAU - .8); s.head = (i % 2 ? -1 : 1) * 6 * S(Math.PI * u); return true; },
  paw(t, s, ctx) { const T = 2.6; if (t > T) return false; const up = ease.back(seg(t, 0, .45)), down = ease.io(seg(t, 2.1, T)), k = up * (1 - down);
    s.tilt = -2 * k; s.head = 8 * k; s.lb1 = s.lb2 = 4 * k; s.lf2 = -6 * k;
    const wave = t > .45 && t < 2.1 ? 14 * S((t - .45) * TAU / .5) : 0; s.lf1 = -105 * k + wave * k; s.tail = 12 + 14 * S(t * TAU / .35); s.earH = 6 * k + 4 * S(t * TAU / .5); return true; },
  look(t, s, ctx) { const T = 2.4; if (t > T) return false; const k = ease.back(seg(t, 0, .4)) * (1 - ease.io(seg(t, 1.9, T)));
    s.tilt = -3 * k; s.head = -12 * k; s.lb1 = s.lb2 = 3 * k; s.earH = -8 * k + 3 * S(t * 9) * k; s.earT = -6 * k; s.tail = 14 * S(t * TAU / .3) * k; s.sy = 1 + .03 * k; return true; },
  tap(t, s, ctx) { const T = .7; if (t > T) return false; const u = t / T, sq = S(Math.PI * seg(u, 0, .3)), k = 1 - ease.out(u);
    s.sy = 1 - .14 * sq; s.sx = 1 + .1 * sq; s.lift = 5 * S(Math.PI * seg(u, .3, .75)); s.head = 10 * S(u * 14) * k; s.earH = 20 * S(u * 12) * k; s.earT = 14 * S(u * 11) * k; s.tail = 28 * S(u * 30) * k; return true; }
};
function player(r, opts = {}) { const rest = opts.rest || 'idle'; let mv = rest, t0 = performance.now(), prev = base(), from = null, blendT = 0, last = 0;
  const ctx = { walk: opts.walk, dt: 0 };
  return { r, set(m) { from = prev; blendT = performance.now(); mv = m; t0 = performance.now(); },
    frame(now) { ctx.dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      const s = base(); MOVES.idle(now / 1000, s, ctx);
      if (mv !== 'idle') { const m = base(); const live = MOVES[mv]((now - t0) / 1000, m, ctx); if (!live) { this.set(rest); return this.frame(now); } Object.assign(s, m); }
      const b = Math.min(1, (now - blendT) / 180); if (from && b < 1) for (const k in s) s[k] = lerp(from[k], s[k], ease.io(b)); if (b >= 1) from = null;
      pose(r, s); prev = s; return s; }, get move() { return mv; } };
}
window.ICA_DOG = { rig, player, pose, MOVES, base };
})();
