// ICA OLA: the brand's people characters, rigged. The drawings are the client's own; only pose and movement are added.
// ICA_PEOPLE.rig(g, kind)  g = the character group whose transform ends in that character's anchor
// ICA_PEOPLE.player(rig, {rest})  plays: idle, wave, jump, bend, bow, cheer, dance, walk, look, tap
(() => {
const NS = 'http://www.w3.org/2000/svg';
// Parts of each brand drawing, found by where each piece sits in the original artwork.
const SPECS = {
  girl:   { up: 40, anchor: [552.995, 455.79], torso: ['539,428'], head: ['540,403'], armL: ['532,426'], armR: ['556,426'], legL: ['547,447'], legR: ['554,447'] },
  sprout: { up: 42, anchor: [723.645, 368.95], torso: ['710,340'], head: ['710,317'], hat: ['721,312', '724,305', '728,308', '719,307'],
            armL: ['702,343', '695,337'], armR: ['728,343', '742,337'], legL: ['715,360'], legR: ['725,360'] },
  posy:   { up: 36, anchor: [633.24, 455.79], torso: ['627,427'], head: ['617,402'], armL: ['614,430', '622,430'], armR: ['635,428', '636,430'], legL: ['626,447'], legR: ['636,447'] },
  // not a person: the dog, seen from the front, sitting up with its nose to the sky. Blue blobs = floppy ears, chest curves = front paws held up
  tok:    { type: 'dog', up: 0, anchor: [461.415, 255.9], torso: ['454,218'], nose: ['458,216'], pawL: ['455,230'], pawR: ['461,230'], earL: ['445,220'], earR: ['466,220'],
            legL: ['451,247', '451,254'], legR: ['467,247', '468,254'] },
  dew:    { up: 30, anchor: [367.72, 343.3], torso: ['356,311', '356,325'], head: ['356,288'], armL: ['352,312'], armR: ['374,312'], legL: ['359,331'], legR: ['370,331'] },
  bo:     { up: 0, anchor: [792.55, 169.89], torso: ['787,151', '792,154'], hat: ['793,145', '798,146'], tail: ['786,153', '782,152', '785,150', '781,156'],
            legL: ['785,162'], legM: ['792,164'], legR: ['798,164'], rest: { legL: -24 } },
};
const keyOf = e => { const b = e.getBBox(); return (b.x | 0) + ',' + (b.y | 0); };
const union = els => { let x1 = 1e9, y1 = 1e9, x2 = -1e9, y2 = -1e9; els.forEach(e => { const b = e.getBBox(); x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.width); y2 = Math.max(y2, b.y + b.height); }); return { x1, y1, x2, y2 }; };
// where a limb's tube crosses a line, measured on the drawing itself
function span(p, axis, at) { const q = p.ownerSVGElement.createSVGPoint(), b = p.getBBox(), hit = [];
  if (axis === 'y') { q.x = at; for (let y = b.y - .5; y <= b.y + b.height + .5; y += .08) { q.y = y; if (p.isPointInFill(q)) hit.push(y); } }
  else { q.y = at; for (let x = b.x - .5; x <= b.x + b.width + .5; x += .08) { q.x = x; if (p.isPointInFill(q)) hit.push(x); } }
  return hit.length ? [Math.min(...hit), Math.max(...hit)] : null; }

function rig(root, kind) {
  const S = SPECS[kind]; if (!S) return null;
  const paths = {}; [...root.children].filter(e => e.tagName === 'path').forEach(e => { const k = keyOf(e); (paths[k] = paths[k] || []).push(e); });
  const grab = keys => (keys || []).flatMap(k => paths[k] || []);
  const roles = ['torso', 'head', 'hat', 'tail', 'nose', 'pawL', 'pawR', 'earL', 'earR', 'armL', 'armR', 'legL', 'legM', 'legR'];
  for (const r of roles) if (S[r] && S[r].some(k => !paths[k])) return null; // not this drawing
  const all = document.createElementNS(NS, 'g'); all.setAttribute('class', 'all');
  root.insertBefore(all, root.firstChild); [...root.childNodes].filter(n => n !== all && n.tagName !== 'mask').forEach(n => all.appendChild(n));
  const G = {}, firstTorso = grab(S.torso)[0];
  for (const r of roles) { const els = grab(S[r]); if (!els.length) continue;
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', r);
    // limbs sit behind the body, so their hidden tops never show
    // limbs sit behind the body so their hidden tops never show; a character whose head is wider than its arms
    // can reach (the flower friend) carries its arms in front instead, so a raised arm is never lost behind the head
    if (r.startsWith('arm') && S.front) all.appendChild(g);
    else if (r.startsWith('arm') || r.startsWith('leg') || r.startsWith('ear')) all.insertBefore(g, all.firstChild); else all.insertBefore(g, els[0]);
    els.forEach(e => g.appendChild(e)); G[r] = { g, els, main: els[0] }; }
  const col = el => el.getAttribute('fill');
  const ext = (g, x, y, w, h, fill) => { const r = document.createElementNS(NS, 'rect'); r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', w); r.setAttribute('height', h); r.setAttribute('rx', Math.min(w, h) / 2.5); r.setAttribute('fill', fill); g.g.insertBefore(r, g.g.firstChild); };
  const P = {};
  // shoulders: the arm's inner end, continued 3.5 units into the body
  for (const [r, side] of [['armL', -1], ['armR', 1]]) { const A = G[r]; if (!A) continue; const u = union([A.main]);
    const ix = side < 0 ? u.x2 : u.x1, sp = span(A.main, 'y', side < 0 ? ix - .6 : ix + .6) || [u.y1, u.y2];
    const cy = (sp[0] + sp[1]) / 2, th = sp[1] - sp[0];
    P[r] = [ix, cy, side]; if (!S.front) ext(A, side < 0 ? ix - .8 : ix - 2.7, sp[0], 3.5, th, col(A.main)); }
  // hips: the top of each leg, continued 3.5 units up
  for (const [r, side] of [['legL', -1], ['legM', 0], ['legR', 1]]) { const L = G[r]; if (!L) continue; const u = union([L.main]);
    const sp = span(L.main, 'x', u.y1 + .6) || [u.x1, u.x2]; P[r] = [(sp[0] + sp[1]) / 2, u.y1, side || 1]; ext(L, sp[0], u.y1 - 3.5, sp[1] - sp[0], 4.2, col(L.main)); }
  const legs = ['legL', 'legM', 'legR'].filter(r => P[r]);
  const hips = [legs.reduce((a, r) => a + P[r][0], 0) / legs.length, legs.reduce((a, r) => a + P[r][1], 0) / legs.length];
  const tu = union(G.torso.els), hu = G.head ? union(G.head.els) : tu;
  P.neck = G.head ? [(hu.x1 + hu.x2) / 2, hu.y2 - 2] : [(tu.x1 + tu.x2) / 2, tu.y2];
  if (G.hat) { const h = union(G.hat.els); P.hat = [(h.x1 + h.x2) / 2, h.y2]; }
  if (G.tail) { const t = union([G.tail.main]); P.tail = [t.x2, (t.y1 + t.y2) / 2]; }
  // the sitting dog: ears hang from the top of the head, paws and nose move about their own middles
  for (const [r, side] of [['earL', -1], ['earR', 1]]) if (G[r]) { const u = union(G[r].els); P[r] = [side < 0 ? u.x2 : u.x1, u.y1 + 1.5, side]; }
  for (const r of ['pawL', 'pawR', 'nose']) if (G[r]) { const u = union(G[r].els); P[r] = [(u.x1 + u.x2) / 2, (u.y1 + u.y2) / 2]; }
  const top = Math.min(tu.y1, hu.y1, G.hat ? union(G.hat.els).y1 : 1e9);
  return { kind, S, root, all, G, P, hips, foot: S.anchor, H: S.anchor[1] - top, U: S.up, rest: S.rest || {} };
}

const f = n => (+n).toFixed(2);
function pose(r, s) {
  const [fx, fy] = r.foot, [hx, hy] = r.hips, P = r.P, G = r.G;
  r.all.setAttribute('transform', `translate(${f(s.x)} ${f(-s.lift)}) translate(${fx} ${fy}) scale(${f(s.sx)} ${f(s.sy)}) translate(${-fx} ${-fy})`);
  const T = `rotate(${f(s.lean)} ${f(hx)} ${f(hy)}) translate(0 ${f(s.dip)})`;
  G.torso.g.setAttribute('transform', T);
  const [nx, ny] = P.neck, H = T + ` rotate(${f(s.head)} ${f(nx)} ${f(ny)}) translate(0 ${f(s.nod)}) translate(${f(nx)} ${f(ny)}) scale(1 ${f(s.hs)}) translate(${f(-nx)} ${f(-ny)})`;
  if (G.head) G.head.g.setAttribute('transform', H);
  if (G.hat) G.hat.g.setAttribute('transform', (G.head ? H : T) + ` rotate(${f(s.hat)} ${f(P.hat[0])} ${f(P.hat[1])})`);
  if (G.tail) G.tail.g.setAttribute('transform', T + ` rotate(${f(s.tail)} ${f(P.tail[0])} ${f(P.tail[1])})`);
  for (const e of ['earL', 'earR']) if (G[e]) { const [x, y, side] = P[e]; G[e].g.setAttribute('transform', T + ` rotate(${f(-side * s[e])} ${f(x)} ${f(y)})`); }
  for (const [pw, side] of [['pawL', -1], ['pawR', 1]]) if (G[pw]) { const [x, y] = P[pw]; G[pw].g.setAttribute('transform', T + ` translate(0 ${f(-s[pw])}) rotate(${f(side * s.pawT)} ${f(x)} ${f(y)})`); }
  if (G.nose) { const [x, y] = P.nose; G.nose.g.setAttribute('transform', T + ` translate(${f(s.nx)} ${f(-s.ny)}) translate(${f(x)} ${f(y)}) scale(${f(s.ns)}) translate(${f(-x)} ${f(-y)})`); }
  // a raised arm also lifts and opens at the shoulder, so it clears the head the way a real shoulder does
  for (const a of ['armL', 'armR']) if (G[a]) { const [x, y, side] = P[a], up = Math.max(0, s[a]) / (r.U || 40);
    G[a].g.setAttribute('transform', T + ` translate(${f(side * 2.2 * up)} ${f(-1.2 * up)}) rotate(${f(-side * s[a])} ${f(x)} ${f(y)})`); }
  for (const l of ['legL', 'legM', 'legR']) if (G[l]) { const [x, y, side] = P[l], k = l.slice(3);
    G[l].g.setAttribute('transform', `translate(0 ${f(-s['up' + k])}) rotate(${f(-side * s[l] + (r.rest[l] || 0))} ${f(x)} ${f(y)})`); }
}

// ---- motion ----
const ease = { io: t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, out: t => 1 - (1 - t) ** 3, back: t => 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2 };
const seg = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const env = (t, a, b, c, d) => ease.io(seg(t, a, b)) * (1 - ease.io(seg(t, c, d))); // rise a→b, hold, fall c→d
const lerp = (a, b, t) => a + (b - a) * t;
const S = Math.sin, TAU = Math.PI * 2;
const base = () => ({ earL: 0, earR: 0, pawL: 0, pawR: 0, pawT: 0, nx: 0, ny: 0, ns: 1, hs: 1, x: 0, lift: 0, sx: 1, sy: 1, lean: 0, dip: 0, head: 0, nod: 0, hat: 0, tail: 0, armL: 0, armR: 0, legL: 0, legM: 0, legR: 0, upL: 0, upM: 0, upR: 0 });
// Every move works in units of the character's own height (H), so all six move alike whatever their size.
const MOVES = {
  // U = this character's own "arm up" angle; 1.0 U is arms up and out, clear of the head
  idle(t, s, H, U) { const b = S(t * TAU / 2.8); s.sy = 1 + .014 * b; s.sx = 1 - .008 * b;
    s.armL = 3 * S(t * TAU / 2.8 + .5); s.armR = 3 * S(t * TAU / 2.8 + 2); s.hat = 5 * S(t * TAU / 1.9); s.tail = 8 * S(t * TAU / 1.3);
    const c = t % 7; const k = env(c, 3.6, 4.1, 5.2, 5.7); s.head = 7 * k; s.lean = 1.5 * k; s.hat += 6 * k; return true; },
  wave(t, s, H, U) { const T = 2.6; if (t > T) return false; const k = ease.back(seg(t, 0, .45)) * (1 - ease.io(seg(t, 2.15, T)));
    const w = t > .4 && t < 2.2 ? S((t - .4) * TAU / .42) : 0;
    s.armR = (U * 1.05 + 20 * w) * k; s.armL = -8 * k; s.lean = -4 * k; s.head = -6 * k - 2 * w * k; s.lift = .012 * H * Math.abs(w) * k; s.hat = 8 * w * k; s.tail = 10 * w; return true; },
  jump(t, s, H, U) { const T = 1.25; if (t > T) return false; const u = t / T;
    if (u < .22) { const k = ease.io(seg(u, 0, .22)); s.sy = 1 - .13 * k; s.sx = 1 + .09 * k; s.armL = s.armR = -26 * k; s.dip = .03 * H * k; s.nod = .015 * H * k; s.hat = -8 * k; }
    else if (u < .64) { const a = seg(u, .22, .64), h = S(Math.PI * a); s.lift = .42 * H * h; const st = 1 - a;
      s.sy = 1 + .1 * st * h; s.sx = 1 - .06 * st * h; s.armL = s.armR = lerp(-26, U * 1.1, ease.out(Math.min(1, a * 2.2)));
      s.legL = s.legR = s.legM = 12 * h; s.upL = s.upR = .03 * H * h; s.hat = lerp(-14, 18, a); s.tail = 20 * h; }
    else { const a = seg(u, .64, 1), sq = S(Math.PI * Math.min(1, a * 2.4)) * (1 - a), k = 1 - ease.out(a);
      s.sy = 1 - .12 * sq; s.sx = 1 + .08 * sq; s.dip = .02 * H * sq; s.armL = s.armR = U * 1.1 * k * Math.cos(a * 5); s.hat = 18 * k * Math.cos(a * 9); s.tail = 18 * k * S(a * 12); }
    return true; },
  bend(t, s, H, U) { const T = 4.2; if (t > T) return false;
    const l = env(t, 0, .8, 1.5, 2.1), r = env(t, 2.1, 2.9, 3.6, 4.2);
    // a side stretch: lean one way, the other arm reaches up over
    s.lean = -18 * l + 18 * r; s.armR = U * 1.2 * l - 14 * r; s.armL = U * 1.2 * r - 14 * l;
    s.head = -6 * l + 6 * r; s.sy = 1 - .02 * (l + r); s.hat = -10 * l + 10 * r; s.tail = 12 * S(t * 3); return true; },
  bow(t, s, H, U) { const T = 2.2; if (t > T) return false; const k = ease.back(seg(t, 0, .5)) * (1 - ease.io(seg(t, 1.5, T)));
    s.sy = 1 - .08 * k; s.sx = 1 + .04 * k; s.dip = .05 * H * k; s.nod = .07 * H * k; s.hs = 1 - .1 * k; s.armL = s.armR = -16 * k; s.hat = 18 * k; s.tail = -10 * k; return true; },
  cheer(t, s, H, U) { const T = .55, i = Math.floor(t / T); if (i >= 4) return false; const u = (t % T) / T;
    const h = u < .22 ? 0 : S(Math.PI * seg(u, .22, .82)), sq = u < .22 ? S(Math.PI * u / .22) : (u > .82 ? S(Math.PI * seg(u, .82, 1)) : 0);
    const up = ease.out(Math.min(1, t / .25)) * (i === 3 ? 1 - ease.io(seg(u, .5, 1)) : 1);
    s.lift = .16 * H * h; s.sy = 1 - .09 * sq + .05 * h; s.sx = 1 + .06 * sq - .03 * h;
    s.armL = (U * 1.1 + 12 * S(t * TAU / .3)) * up; s.armR = (U * 1.1 + 12 * S(t * TAU / .3 + Math.PI)) * up;
    s.legL = s.legR = s.legM = 8 * h; s.head = (i % 2 ? -1 : 1) * 6 * S(Math.PI * u); s.hat = 14 * S(u * TAU); s.tail = 22 * S(t * TAU / .2); return true; },
  dance(t, s, H, U) { const T = 4.4; if (t > T) return false; const k = env(t, 0, .3, 4, T), p = t * TAU / 1.1;
    s.x = .05 * H * S(p) * k; s.lean = 9 * S(p) * k; s.head = -7 * S(p) * k; s.lift = .03 * H * Math.abs(S(p)) * k;
    s.armL = (U * .5 + U * .6 * S(p)) * k; s.armR = (U * .5 - U * .6 * S(p)) * k; s.upL = .04 * H * Math.max(0, S(p)) * k; s.upR = .04 * H * Math.max(0, -S(p)) * k; s.upM = s.upL;
    s.hat = 12 * S(p * 2) * k; s.tail = 20 * S(p * 2) * k; return true; },
  walk(t, s, H, U, ctx) { const p = t * TAU / .62;
    s.upL = .045 * H * Math.max(0, S(p)); s.upR = .045 * H * Math.max(0, -S(p)); s.upM = .045 * H * Math.max(0, S(p + 2));
    s.lift = .012 * H * Math.abs(S(p)); s.lean = 2.4 * S(p); s.head = -2 * S(p);
    s.armL = 14 * S(p); s.armR = -14 * S(p); s.hat = 6 * S(p * 2); s.tail = 12 * S(p * 2);
    if (ctx && ctx.walk) ctx.walk(.42 * H * ctx.dt); return true; },
  look(t, s, H, U) { const T = 3.4; if (t > T) return false; const k = ease.back(seg(t, 0, .5)) * (1 - ease.io(seg(t, 2.8, T))), sw = S(seg(t, .6, 2.6) * TAU);
    s.armR = U * .9 * k; s.head = (-5 + 9 * sw) * k; s.lean = (3 * sw) * k; s.x = .02 * H * sw * k; s.hat = 10 * sw * k; s.tail = 10 * sw; return true; },
  tap(t, s, H, U) { const T = .8; if (t > T) return false; const u = t / T, sq = S(Math.PI * seg(u, 0, .28)), k = 1 - ease.out(u), h = S(Math.PI * seg(u, .28, .72));
    s.sy = 1 - .15 * sq + .05 * h; s.sx = 1 + .1 * sq - .03 * h; s.lift = .14 * H * h; s.armL = s.armR = U * .8 * h + 12 * sq;
    s.head = 10 * S(u * 15) * k; s.hat = 22 * S(u * 13) * k; s.tail = 26 * S(u * 24) * k; return true; }
};
// ---- the sitting dog moves like a dog: ears, nose and paws do the talking, never arms ----
const SIT = {
  idle(t, s, H) { const b = S(t * TAU / 2.4); s.sy = 1 + .016 * b; s.sx = 1 - .01 * b;
    s.earL = 3 * S(t * TAU / 2.4 + .6); s.earR = 3 * S(t * TAU / 2.4 + 1.4); s.pawL = s.pawR = .006 * H * b;
    const c = t % 5; if (c > 3.4 && c < 4.1) { const k = env(c, 3.4, 3.5, 4, 4.1); s.nx = .012 * H * S(c * 50) * k; s.ns = 1 + .08 * k; } // a little sniff now and then
    const d = (t + 2) % 8, k = env(d, 5, 5.4, 6.6, 7); s.lean = 6 * k; s.earL += 8 * k; s.earR -= 4 * k; return true; },          // and a curious head tilt
  beg(t, s, H) { const T = 2.6; if (t > T) return false; const k = env(t, 0, .25, 2.3, T), p = t * TAU / .42;
    s.lift = .05 * H * Math.max(0, S(p)) * k; s.sy = 1 + .04 * k + .02 * S(p) * k; s.pawL = .09 * H * (.6 + .4 * S(p)) * k; s.pawR = .09 * H * (.6 + .4 * S(p + 1.2)) * k;
    s.pawT = 10 * S(p) * k; s.earL = (6 + 12 * S(p - 1)) * k; s.earR = (6 + 12 * S(p - 1.3)) * k; s.ny = .01 * H * k; return true; },
  sniff(t, s, H) { const T = 2.6; if (t > T) return false; const k = env(t, 0, .3, 2.3, T);
    s.nx = .02 * H * S(t * TAU * 4.5) * k; s.ny = .015 * H * k; s.ns = 1 + .07 * Math.abs(S(t * TAU * 4.5)) * k;
    s.lean = 6 * S(t * TAU / 1.3) * k; s.x = .03 * H * S(t * TAU / 1.3) * k; s.earL = s.earR = -6 * k; s.sy = 1 + .03 * k; return true; },
  ears(t, s, H) { const T = 2; if (t > T) return false; const k = ease.back(seg(t, 0, .3)) * (1 - ease.io(seg(t, 1.5, T)));
    s.earL = 34 * k + 4 * S(t * 18) * k; s.earR = 34 * k + 4 * S(t * 18 + 1) * k; s.sy = 1 + .05 * k; s.ny = .01 * H * k; s.pawL = s.pawR = .02 * H * k; return true; },
  wiggle(t, s, H) { const T = 2.4; if (t > T) return false; const k = env(t, 0, .2, 2.1, T), p = t * TAU * 2.6;
    s.lean = 8 * S(p) * k; s.x = .02 * H * S(p) * k; s.lift = .04 * H * Math.abs(S(p)) * k; s.earL = 18 * S(p - 1) * k; s.earR = -18 * S(p - 1) * k;
    s.pawL = .03 * H * Math.max(0, S(p)) * k; s.pawR = .03 * H * Math.max(0, -S(p)) * k; s.sx = 1 + .03 * Math.abs(S(p)) * k; return true; },
  shake(t, s, H) { const T = 1.5; if (t > T) return false; const d = Math.max(0, 1 - t / T), p = t * TAU * 7;
    s.lean = 11 * S(p) * d; s.x = .015 * H * S(p) * d; s.earL = 32 * S(p - 1.4) * d; s.earR = -32 * S(p - 1.4) * d; s.sx = 1 + .05 * d; s.sy = 1 - .04 * d;
    s.nx = .01 * H * S(p - .5) * d; return true; },
  hop(t, s, H) { const T = 1.1; if (t > T) return false; const u = t / T;
    if (u < .22) { const k = ease.io(seg(u, 0, .22)); s.sy = 1 - .12 * k; s.sx = 1 + .08 * k; s.earL = s.earR = -8 * k; s.pawL = s.pawR = -.01 * H * k; }
    else if (u < .64) { const a = seg(u, .22, .64), h = S(Math.PI * a); s.lift = .35 * H * h; s.sy = 1 + .08 * (1 - a) * h; s.sx = 1 - .05 * (1 - a) * h;
      s.earL = s.earR = lerp(-12, 30, a); s.pawL = s.pawR = .05 * H * h; s.legL = s.legR = 10 * h; s.ny = .01 * H * h; }
    else { const a = seg(u, .64, 1), sq = S(Math.PI * Math.min(1, a * 2.4)) * (1 - a), k = 1 - ease.out(a);
      s.sy = 1 - .11 * sq; s.sx = 1 + .07 * sq; s.earL = s.earR = 30 * k * Math.cos(a * 9); }
    return true; },
  howl(t, s, H) { const T = 2.8; if (t > T) return false; const k = ease.back(seg(t, 0, .6)) * (1 - ease.io(seg(t, 2.2, T))), v = S(t * TAU * 9) * seg(t, .6, .9);
    s.sy = 1 + .1 * k; s.sx = 1 - .04 * k; s.ny = .04 * H * k + .004 * H * v * k; s.ns = 1 + .06 * k; s.earL = s.earR = -10 * k; s.pawL = s.pawR = -.01 * H * k; s.lean = 1.5 * v * k; return true; },
  tap(t, s, H) { const T = .8; if (t > T) return false; const u = t / T, sq = S(Math.PI * seg(u, 0, .28)), k = 1 - ease.out(u), h = S(Math.PI * seg(u, .28, .7));
    s.sy = 1 - .14 * sq + .04 * h; s.sx = 1 + .09 * sq - .03 * h; s.lift = .1 * H * h; s.earL = 28 * S(u * 14) * k + 20 * h; s.earR = 28 * S(u * 14 + .8) * k + 20 * h;
    s.ns = 1 - .2 * sq + .1 * h; s.pawL = s.pawR = .03 * H * h; return true; }
};
function player(r, opts = {}) { const rest = opts.rest || 'idle'; let mv = rest, t0 = performance.now(), prev = base(), from = null, blendT = 0, last = 0;
  const ctx = { walk: opts.walk, dt: 0 };
  return { r, set(m) { from = prev; blendT = performance.now(); mv = m; t0 = performance.now(); },
    frame(now) { ctx.dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now;
      const s = base(); const M = r.S.type === 'dog' ? SIT : MOVES; M.idle(now / 1000 + (r.phase || 0), s, r.H, r.U, ctx);
      if (mv !== 'idle') { const m = base(); const live = (M[mv] || M.idle)((now - t0) / 1000, m, r.H, r.U, ctx); if (!live) { this.set(rest); return this.frame(now); } Object.assign(s, m); }
      const b = Math.min(1, (now - blendT) / 200); if (from && b < 1) for (const k in s) s[k] = lerp(from[k], s[k], ease.io(b)); if (b >= 1) from = null;
      pose(r, s); prev = s; return s; }, get move() { return mv; } };
}
window.ICA_PEOPLE = { SPECS, rig, player, pose, MOVES, SIT, base };
})();
