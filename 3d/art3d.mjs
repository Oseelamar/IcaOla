// ICA OLA — Perspective (3D) pictures.
// Redraws a few key pictures as if seen from slightly above (one-point perspective):
// the paper bridge (books + folded paper) and the dog's stream. Characters stay flat, like Duolingo.
// Runs at build time (make3d.mjs), so the pictures are already 3D when a screen first opens.
import fs from 'fs';
const ramps = JSON.parse(fs.readFileSync(new URL('../ramps.json', import.meta.url), 'utf8')).ramps;

// Step along the brand palette ramps: shade('#E26B2F', 1) is one step darker, -1 one lighter.
export const shade = (hex, n) => {
  hex = hex.toUpperCase();
  for (const r of Object.values(ramps)) {
    const v = Object.values(r).map(x => x.toUpperCase()), i = v.indexOf(hex);
    if (i >= 0) return v[Math.max(0, Math.min(v.length - 1, i + n))];
  }
  if (hex === '#FFFFFF') return n > 0 ? ['#FFFFFF', '#F5EBE1', '#E4DBD1', '#CFC6BD'][Math.min(n, 3)] : hex;
  return hex;
};

const f = n => +n.toFixed(1);
const poly = (pts, fill, extra = ' data-n="1"') => `<path d="M${pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z" fill="${fill}"${extra}/>`;

// A camera: vanishing point (vx, vy) above the scene, depth t (0..1 of the way to it).
export const cam = (vx, vy, t) => {
  const B = (p, u = 1) => [p[0] + (vx - p[0]) * t * u, p[1] + (vy - p[1]) * t * u];
  const lerp = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  // A point on the front plane, moved back by u (0 front .. 1 back)
  const at = (x, y, u) => B([x, y], u);

  // One book: front = spine (its own colour), top = cover (lighter), inner side = page edges.
  const book = (x0, x1, y0, y1, c, inner) => {
    const xi = inner === 'r' ? x1 : x0;
    const top = [[x0, y0], [x1, y0], B([x1, y0]), B([x0, y0])];
    const s0 = [xi, y0], s1 = [xi, y1], b0 = B(s0), b1 = B(s1);
    const side = [s0, s1, b1, b0];
    const h = y1 - y0, cov = Math.max(2.5, h * .14);
    const q = (u0, u1, v0, v1) => [lerp(lerp(s0, b0, u0), lerp(s1, b1, u0), v0), lerp(lerp(s0, b0, u0), lerp(s1, b1, u0), v1), lerp(lerp(s0, b0, u1), lerp(s1, b1, u1), v1), lerp(lerp(s0, b0, u1), lerp(s1, b1, u1), v0)];
    const pg = cov / h;
    let o = poly(side, shade(c, 2)) + poly(q(.05, .97, pg, 1 - pg), '#FAF0E6');
    for (const v of [.38, .62]) o += poly(q(.05, .97, v - .012, v + .012), '#E4DBD1');
    o += poly(top, shade(c, -1)) + `<rect x="${f(x0)}" y="${f(y0)}" width="${f(x1 - x0)}" height="${f(h)}" fill="${c}" data-n="1"/>`;
    return o;
  };

  // Folded paper: each panel of the fan becomes a strip that runs back; a thin front edge shows the folds.
  const fanPanel = (x1, y1, x2, y2, fill, edge = '#B7C9E2', thick = 5) => {
    const a = [x1, y1], b = [x2, y2];
    return poly([a, b, [x2, y2 + thick], [x1, y1 + thick]], edge) + poly([a, b, B(b), B(a)], fill);
  };
  const fan = (x0, x1, yUp, yDown, n, thick, startUp = true) => {
    const w = (x1 - x0) / n; let o = '';
    for (let i = 0; i < n; i++) {
      const ya = (i % 2 === 0) === startUp ? yUp : yDown, yb = ya === yUp ? yDown : yUp;
      o += fanPanel(x0 + w * i, ya, x0 + w * (i + 1), yb, yb > ya ? '#FFFFFF' : '#C4E0FD', '#B7C9E2', thick);
    }
    return o;
  };
  // A plain block (a pile of anything, a stone, a bank): top lighter, inner side darker.
  const block = (x0, x1, y0, y1, c, inner) => {
    const xi = inner === 'r' ? x1 : x0;
    return poly([[xi, y0], [xi, y1], B([xi, y1]), B([xi, y0])], shade(c, 2)) + poly([[x0, y0], [x1, y0], B([x1, y0]), B([x0, y0])], shade(c, -1)) + `<rect x="${f(x0)}" y="${f(y0)}" width="${f(x1 - x0)}" height="${f(y1 - y0)}" fill="${c}" data-n="1"/>`;
  };
  // Table top: the floor band gets a lit top running back to the same depth as everything else.
  const table = (y, c, x0 = -1600, x1 = 2794, h = 1600) => {
    const yb = y + (vy - y) * t;
    return `<rect x="${x0}" y="${f(yb)}" width="${x1 - x0}" height="${f(y - yb)}" fill="${shade(c, -1)}" data-n="1"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="${h}" fill="${c}" data-n="1"/>`;
  };
  return { B, at, lerp, book, fan, fanPanel, block, table, poly, vx, vy, t };
};

const num = '(-?[\\d.]+)';
const ALT = ['#F6E089', '#71B2F1', '#E26B2F', '#705196', '#F08F92', '#BCCE17'];
// Move a flat sprite (character, car) from the front edge to halfway back, so it stands on the top.
const settle = (s, C, test) => s.replace(new RegExp(`transform="translate\\(${num} ${num}\\) scale\\(`, 'g'), (m, x, y) => {
  x = +x; y = +y; if (!test(x, y)) return m;
  const p = C.at(x, y, .5); return `transform="translate(${f(p[0])} ${f(p[1])}) scale(`;
});

// Turn a flat bridge scene (book piles at the edges, a fan of paper across) into the 3D one.
export const bridgeScene = (s, W, t = .1, vy = -300) => {
  const C = cam(W / 2, vy, t);
  // 1. table / floor
  let floorY = null;
  s = s.replace(new RegExp(`<rect x="-1600" y="${num}" width="(\\d+)" height="1600" fill="(#[0-9A-F]{6})"/>`), (m, y, w, c) => { floorY = +y; return C.table(+y, c, -1600, -1600 + +w); });
  // 2. books (wide rects running off the screen) + their white labels
  const books = []; let firstAt = -1;
  s = s.replace(new RegExp(`<rect x="${num}" y="${num}" width="${num}" height="${num}" fill="(#[0-9A-F]{6})"/>(<rect x="${num}" y="${num}" width="12" height="${num}" fill="#FFFFFF"/>)?`, 'g'), (m, x, y, w, h, c, lab, ...rest) => {
    x = +x; w = +w; if (w < 1000 || w > 4000 || +h > 400 || c === '#FFFFFF') return m;
    h = +h; y = +y;
    const lx = lab ? +lab.match(/x="([-\d.]+)"/)[1] : null, alt = ALT[(books.length + (x < 0 ? 0 : 3)) % ALT.length];
    const parts = h > 40 ? [[y, h / 2, c], [y + h / 2, h / 2, alt === c ? ALT[(ALT.indexOf(alt) + 1) % ALT.length] : alt]] : [[y, h, c]];
    for (const [yy, hh, cc] of parts) books.push({ x, y: yy, w, h: hh, c: cc, lab: lx === null ? '' : `<rect x="${lx}" y="${f(yy + hh * .3)}" width="10" height="${f(hh * .4)}" fill="#FFFFFF" data-n="1"/>` });
    return '\u0001';
  });
  const tops = [];
  if (books.length) {
    const side = b => b.x < 0 ? 'L' : 'R';
    const piles = { L: books.filter(b => side(b) === 'L'), R: books.filter(b => side(b) === 'R') };
    let out = '';
    for (const k of ['L', 'R']) {
      const p = piles[k].sort((a, b) => b.y - a.y); // bottom first
      for (const b of p) out += C.book(b.x, b.x + b.w, b.y, b.y + b.h, b.c, k === 'L' ? 'r' : 'l') + b.lab;
      if (p.length) tops.push({ y: Math.min(...p.map(b => b.y)), k, edge: k === 'L' ? p[p.length - 1].x + p[p.length - 1].w : p[p.length - 1].x });
    }
    let first = true;
    s = s.replace(/\u0001/g, () => first ? (first = false, out) : '');
  }
  // 3. fan panels
  s = s.replace(new RegExp(`<path d="M${num} ${num}L${num} ${num}V${num}L${num} ${num}Z" fill="(#FFFFFF|#C4E0FD)" fill-rule="evenodd"/>`, 'g'), (m, x1, y1, x2, y2, y3, x1b, y4, c) => C.fanPanel(+x1, +y1, +x2, +y2, c));
  // 4. characters and cars stand halfway back on whatever they stood on
  s = settle(s, C, (x, y) => (floorY !== null && Math.abs(y - floorY) < 5) || tops.some(tp => Math.abs(y - tp.y) < 5 && (tp.k === 'L' ? x < tp.edge + 30 : x > tp.edge - 30)) || (y < (floorY ?? 9e9) - 20 && tops.some(tp => y > tp.y - 14 && y < tp.y + 2)));
  return s;
};

// ---- the small card pictures (200 x 200) ----
const c = { or: '#E26B2F', ye: '#F6E089', bl: '#71B2F1', pu: '#705196', cr: '#FAF0E6', li: '#BCCE17', lb: '#ACCEEF', pi: '#F08F92', wh: '#FFFFFF', na: '#003F85', gr: '#2A856C' };
const svg = b => `<svg viewBox="0 0 200 200" fill="none" aria-hidden="true">${b}</svg>`;
const S = cam(100, -70, .17);
const R = (x, y, w, h, fl) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="${fl}"/>`;
const Ci = (x, y, r, fl) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fl}"/>`;
const pile = (x, inner) => S.book(x, x + 52, 152, 172, c.pi, inner) + S.book(x + 3, x + 50, 132, 152, c.bl, inner) + S.book(x - 2, x + 53, 112, 132, c.ye, inner) + S.book(x + 1, x + 54, 92, 112, c.or, inner);
const ground = S.table(172, c.li, 0, 200, 28);
const paper = S.fan(30, 170, 80, 94, 8, 3, true);
// A small toy car, flat like the characters, standing at depth u on the paper.
const car = (x, u, fl, y = 80) => {
  const p = S.at(x + 15, y, u), k = 1 - S.t * u * .9, X = p[0], Y = p[1];
  const dx = (100 - X) * .05, dy = -6, P = (pts, col) => S.poly(pts, col);
  const q = (x0, y0, x1, y1, col) => P([[x0, y0], [x1, y0], [x1 + dx, y0 + dy], [x0 + dx, y0 + dy]], col);
  const sx = dx > 0 ? 14 : -14, cx2 = dx > 0 ? 7 : -8;
  let o = Ci(-8 + dx, -3 + dy, 4, '#002049') + Ci(8 + dx, -3 + dy, 4, '#002049');
  o += P([[sx, -11], [sx, -3], [sx + dx, -3 + dy], [sx + dx, -11 + dy]], shade(fl, 2));
  o += R(-14, -11, 28, 8, fl) + q(-14, -11, 14, -11, shade(fl, -1));
  o += P([[cx2, -18], [cx2, -11], [cx2 + dx, -11 + dy], [cx2 + dx, -18 + dy]], shade(fl, 2));
  o += R(-8, -18, 15, 7, fl) + R(-6.5, -17, 12, 4.5, '#DFEFFF') + q(-8, -18, 7, -18, shade(fl, -1));
  o += Ci(-8, -3, 4, c.na) + Ci(-8, -3, 1.5, '#B7C9E2') + Ci(8, -3, 4, c.na) + Ci(8, -3, 1.5, '#B7C9E2');
  return `<g transform="translate(${f(X)} ${f(Y)}) scale(${f(k)})">${o.replace(/\/>/g, ' data-n="1"/>').replace(/data-n="1" data-n="1"/g, 'data-n="1"')}</g>`;
};
const tape = x => { const a = S.at(x - 4, 82, .08), b = S.at(x + 14, 82, .08), cc = S.at(x + 18, 82, .92), d = S.at(x, 82, .92);
  const grow = (p, q, k) => [p[0] + (p[0] - q[0]) * k, p[1] + (p[1] - q[1]) * k], mid = S.lerp(a, cc, .5);
  return S.poly([grow(a, mid, .08), grow(b, mid, .08), grow(cc, mid, .08), grow(d, mid, .08)], '#C4B164') + S.poly([a, b, [b[0], b[1] + 2], [a[0], a[1] + 2]], '#AA9850') + S.poly([a, b, cc, d], '#F6E089') + S.poly([S.lerp(a, d, .15), S.lerp(b, cc, .15), S.lerp(b, cc, .28), S.lerp(a, d, .28)], '#FDF7DE'); };
const bridgeBase = R(0, 0, 200, 200, c.lb) + ground + pile(22, 'r') + pile(126, 'l');

export const cards = {
  'act-bridge': svg(bridgeBase + paper + car(85, .5, c.or)),
  'step-2': svg(bridgeBase),
  'step-4': svg(bridgeBase + paper + tape(62) + tape(120)),
  'step-5': svg(bridgeBase + paper + car(32, .45, c.or) + car(66, .45, c.pi) + car(100, .45, c.li) + car(134, .45, c.bl)),
};

// Guess options (flat / bent / fell / folds / two / gap): pillars become blocks, paper panels become strips.
export const option = s => {
  s = s.replace(new RegExp(`<rect x="${num}" y="${num}" width="${num}" height="${num}" fill="(#[0-9A-F]{6})"/>`, 'g'), (m, x, y, w, h, fl) => {
    x = +x; w = +w; h = +h; y = +y; if (h < 40 || w > 120) return m;
    return S.block(x, x + w, y, y + h, fl, x + w / 2 < 100 ? 'r' : 'l');
  });
  return s.replace(new RegExp(`<path d="M${num} ${num}L${num} ${num}V${num}L${num} ${num}Z" fill="(#[0-9A-F]{6})" fill-rule="evenodd"/>`, 'g'), (m, x1, y1, x2, y2, y3, x1b, y4, fl) => {
    // keep the option's own paper colours: lit panels keep theirs, shaded ones theirs
    return S.fanPanel(+x1, +y1, +x2, +y2, fl, shade(fl === '#C4E0FD' ? '#71B2F1' : fl, 1), 4);
  });
};

// ---- the dog's stream ----
// Point on a cubic curve where it crosses height y (for the bank's inner cliff at the water line).
const cubicAtY = (p0, p1, p2, p3, y) => {
  let best = p0, bd = 1e9;
  for (let i = 0; i <= 200; i++) {
    const s = i / 200, a = (1 - s) ** 3, b = 3 * (1 - s) ** 2 * s, cc = 3 * (1 - s) * s * s, d = s ** 3;
    const p = [a * p0[0] + b * p1[0] + cc * p2[0] + d * p3[0], a * p0[1] + b * p1[1] + cc * p2[1] + d * p3[1]];
    if (Math.abs(p[1] - y) < bd) { bd = Math.abs(p[1] - y); best = p; }
  }
  return best;
};
// Scale a group about the vanishing point so it sits at depth u (0 front, 1 back).
const deep = (C, u, inner) => { const k = 1 - C.t * u; return `<g transform="translate(${f(C.vx)} ${f(C.vy)}) scale(${f(k * 1000) / 1000}) translate(${f(-C.vx)} ${f(-C.vy)})">${inner}</g>`; };

export const streamScene = (s, W, t = .1, vy = -300) => {
  const C = cam(W / 2, vy, t);
  // water line: the first wave, or a full-width water rectangle
  let yw = null;
  const wave = s.match(/<path d="M-1600 ([\d.]+)q/);
  if (wave) yw = +wave[1];
  else {
    const r = s.match(new RegExp(`<rect x="0" y="${num}" width="${W}" height="${num}" fill="#71B2F1"/>`));
    if (r) yw = +r[1];
  }
  if (yw === null) return s;
  const surf = yw + (vy - yw) * t;
  // the water's surface, running back to the far bank
  const ripples = [.3, .62].map((u, i) => { const y = yw + (vy - yw) * t * u; const w = W * .09; return `<rect x="${f(W / 2 - w / 2 + (i ? W * .05 : -W * .06))}" y="${f(y - 2)}" width="${f(w)}" height="${f(Math.max(2, W / 300))}" rx="2" fill="#FFFFFF" opacity=".7"/>`; }).join('');
  const water = `<rect x="-1600" y="${f(surf)}" width="${W + 3200}" height="${f(yw - surf + 2)}" fill="#C4E0FD"/>` + ripples;
  if (wave) s = s.replace(/<path d="M-1600 [\d.]+q/, m => water + m);
  else s = s.replace(new RegExp(`<rect x="0" y="${yw}" width="${W}"`), m => water.replace('x="-1600"', 'x="0"').replace(`width="${W + 3200}"`, `width="${W}"`) + m);
  // banks: lit grass on top, an earth cliff down to the water on the inner side
  const tops = [];
  s = s.replace(new RegExp(`<path d="M${num} ${num}H${num}C${num} ${num} ${num} ${num} ${num} ${num}H${num}Z" fill="#BCCE17"( fill-rule="evenodd")?/>`, 'g'), (m, xo, y, xi, a, b, cc, d, e, g, xo2) => {
    xo = +xo; y = +y; xi = +xi;
    const left = xo < W / 2, w0 = cubicAtY([xi, y], [+a, +b], [+cc, +d], [+e, +g], yw);
    tops.push({ y, xi, left });
    const cliff = C.poly([[xi, y], C.B([xi, y]), C.B(w0), w0], '#94A302') + C.poly([w0, C.B(w0), C.lerp(C.B(w0), C.B([xi, y]), .16), C.lerp(w0, [xi, y], .16)], '#7A8604');
    const top = C.poly([[xo, y], [xi, y], C.B([xi, y]), C.B([xo, y])], '#D8E595');
    return cliff + top + m;
  });
  // stones in the water: a ring of water at the base, a lit top
  s = s.replace(new RegExp(`<path d="M${num} ${num}C${num} ${num} ${num} ${num} ${num} ${num}S${num} ${num} ${num} ${num}Z" fill="(#[0-9A-F]{6})"( fill-rule="evenodd")?/>`, 'g'), (m, x0, yb, a, ytop, b, cc, xm, ytop2, d, e, x1, yb2, fl) => {
    x0 = +x0; x1 = +x1; yb = +yb; const top = Math.min(+ytop, +ytop2), w = x1 - x0, cx = (x0 + x1) / 2;
    return `<ellipse cx="${f(cx)}" cy="${f(yb)}" rx="${f(w / 2 + w * .14)}" ry="${f(w * .16)}" fill="#E5EEF9"/>` + m + `<ellipse cx="${f(cx)}" cy="${f(top + (yb - top) * .2)}" rx="${f(w * .22)}" ry="${f((yb - top) * .08)}" fill="${shade(fl, -1)}"/>`;
  });
  // raft and planks: give each piece a lit top, then set the crossing midway across the stream
  s = s.replace(/<g class="(i[12])">((?:<(?:path|rect)[^>]*\/>)+)<\/g>/g, (m, cl, inner) => {
    let topF = '';
    inner.replace(new RegExp(`<path d="M${num} ${num}H${num}L[^"]*" fill="(#[0-9A-F]{6})"`), (q, x0, y, x1, fl) => { topF += C.poly([[+x0, +y], [+x1, +y], C.at(+x1, +y, .5), C.at(+x0, +y, .5)], '#FFFFFF'); });
    inner.replace(new RegExp(`<rect x="${num}" y="${num}" width="${num}" height="${num}" fill="(#[0-9A-F]{6})" rx="10"/>`, 'g'), (q, x, y, w, h, fl) => { x = +x; y = +y; w = +w; topF += C.poly([[x + 4, y + 6], [x + w - 4, y + 6], C.at(x + w - 4, y + 6, .5), C.at(x + 4, y + 6, .5)], shade(fl, -1)); });
    return `<g class="${cl}">${deep(C, .5, topF + inner)}</g>`;
  });
  s = s.replace(/<g class="i0">((?:<(?:path|ellipse)[^>]*\/>)+)<\/g>/, (m, inner) => `<g class="i0">${deep(C, .5, inner)}</g>`);
  // trees, flowers and characters stand halfway back on the bank (or on the crossing)
  s = settle(s, C, (x, y) => tops.some(tp => Math.abs(y - tp.y) < 12 && (tp.left ? x < tp.xi + 20 : x > tp.xi - 20)) || (tops.length && Math.abs(y - tops[0].y) < 14));
  return s;
};

// ---- clean two-tone shading (Duolingo-style) for icons and scenery ----
// Every big enough shape keeps its exact outline and gets: a darker side on the bottom-right
// and a thin lighter rim on the top-left. Crisp edges, no blur, no gradients.
const pathBox = d => {
  const tk = d.match(/[a-zA-Z]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/g) || [];
  let i = 0, cmd = '', x = 0, y = 0, sx = 0, sy = 0; const xs = [], ys = [];
  const n = () => +tk[i++], add = (a, b) => { xs.push(a); ys.push(b); };
  while (i < tk.length) {
    if (/[a-zA-Z]/.test(tk[i])) cmd = tk[i++];
    const rel = cmd === cmd.toLowerCase(), C = cmd.toUpperCase();
    if (C === 'Z') { x = sx; y = sy; continue; }
    if (C === 'M' || C === 'L' || C === 'T') { let a = n(), b = n(); if (rel) { a += x; b += y; } x = a; y = b; add(x, y); if (C === 'M') { sx = x; sy = y; cmd = rel ? 'l' : 'L'; } }
    else if (C === 'H') { let a = n(); x = rel ? x + a : a; add(x, y); }
    else if (C === 'V') { let b = n(); y = rel ? y + b : b; add(x, y); }
    else if (C === 'C' || C === 'S' || C === 'Q') { const k = C === 'C' ? 3 : 2; for (let j = 0; j < k; j++) { let a = n(), b = n(); if (rel) { a += x; b += y; } add(a, b); if (j === k - 1) { x = a; y = b; } } }
    else if (C === 'A') { const rx = n(), ry = n(); n(); n(); n(); let a = n(), b = n(); if (rel) { a += x; b += y; } add(x - rx, y - ry); add(x + rx, y + ry); x = a; y = b; add(x, y); }
    else i++;
  }
  if (!xs.length) return null;
  return { x0: Math.min(...xs), y0: Math.min(...ys), x1: Math.max(...xs), y1: Math.max(...ys) };
};
const scaleOf = tr => { let k = 1; (tr.match(/scale\(([-\d.e]+)/g) || []).forEach(m => k *= Math.abs(+m.slice(6))); return k; };
// apply "translate(a b) scale(k) ..." chains (rotations ignored) to a point
const applyTr = (tr, p) => {
  const ops = [...tr.matchAll(/(translate|scale)\(([^)]*)\)/g)].map(m => [m[1], m[2].trim().split(/[ ,]+/).map(Number)]);
  for (let j = ops.length - 1; j >= 0; j--) { const [o, v] = ops[j]; if (o === 'translate') p = [p[0] + v[0], p[1] + (v[1] || 0)]; else p = [p[0] * v[0], p[1] * (v[1] ?? v[0])]; }
  return p;
};

let uid = 0;
const NOSHADOW = /\b(drift|tw|sp|bal|hab|puff|burst|beams|c1|c2|up|bobb2)\b/;
export const cel = (s, { min = 16, key = 'a', bg = null, groundY = null, sprites = false } = {}) => {
  const stack = []; let out = '', last = 0;
  const all = { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 };
  let spr = null; const marks = [];
  const re = /<g\b([^>]*)>|<\/g>|<(path|rect|circle|ellipse)\b([^>]*?)\/>/g; let m;
  while ((m = re.exec(s))) {
    out += s.slice(last, m.index); last = re.lastIndex;
    if (m[0].startsWith('</g')) {
      const top = stack.pop(); out += m[0];
      if (spr && top === spr.entry) {
        const b = spr.b; spr = null;
        if (b.x1 > b.x0 && b.y1 - b.y0 > 24 && !top.noShadow) marks.push([b, top.at]);
      }
      continue;
    }
    if (m[1] !== undefined) {
      const t = (m[1].match(/transform="([^"]*)"/) || [])[1] || '', cl = (m[1].match(/class="([^"]*)"/) || [])[1] || '';
      const entry = { t, cl, noShadow: NOSHADOW.test(cl) || stack.some(e => e.noShadow) };
      if (sprites && !spr && /scale\(/.test(t) && !stack.some(e => /scale\(/.test(e.t))) {
        entry.at = out.length + 1e-9; out += '\u0003' + marks.length + '\u0003'; entry.at = marks.length;
        spr = { entry, b: { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 } }; marks.push(null);
      }
      stack.push(entry); out += m[0]; continue;
    }
    const tag = m[2], at = m[3]; out += m[0];
    const fill = (at.match(/fill="(#[0-9A-Fa-f]{6})"/) || [])[1];
    if (!fill || /stroke=|opacity=|transform=|data-n=/.test(at)) continue;
    const g = k => +((at.match(new RegExp(` ${k}="([-\\d.]+)"`)) || [])[1] || 0);
    let d;
    if (tag === 'path') d = (at.match(/ d="([^"]+)"/) || [])[1];
    else if (tag === 'rect') { if (/ rx=/.test(at)) continue; const x = g('x'), y = g('y'), w = g('width'), h = g('height'); d = `M${x} ${y}H${x + w}V${y + h}H${x}Z`; }
    else if (tag === 'circle') { const cx = g('cx'), cy = g('cy'), r = g('r'); d = `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`; }
    else { const cx = g('cx'), cy = g('cy'), rx = g('rx'), ry = g('ry'); d = `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`; }
    if (!d) continue;
    const b = pathBox(d); if (!b) continue;
    const tr = stack.map(e => e.t).join(' '), k = scaleOf(tr), w = b.x1 - b.x0, h = b.y1 - b.y0, sz = Math.min(w, h) * k;
    const p0 = applyTr(tr, [b.x0, b.y0]), p1 = applyTr(tr, [b.x1, b.y1]);
    const big = w * k > 900 || (w * k >= 180 && h * k >= 180) || (p0[0] <= 0 && p1[0] >= 199 && tag === 'rect');
    if (!big) for (const B of [all, ...(spr ? [spr.b] : [])]) { B.x0 = Math.min(B.x0, p0[0], p1[0]); B.x1 = Math.max(B.x1, p0[0], p1[0]); B.y0 = Math.min(B.y0, p0[1], p1[1]); B.y1 = Math.max(B.y1, p0[1], p1[1]); }
    if (sz < min || (w * k >= 180 && h * k >= 180 && w * k < 900)) continue;
    const up = fill.toUpperCase(), dark = up === '#FFFFFF' ? '#E4DBD1' : shade(up, 1), lite = shade(up, -1);
    const off = Math.min(w, h) * .17, rim = Math.min(w, h) * .05, fr = /evenodd/.test(at) ? ' fill-rule="evenodd"' : '';
    const id = `s${key}${uid++}`;
    const mk = (nm, dx, dy) => `<mask id="${nm}" maskUnits="userSpaceOnUse" x="${f(b.x0 - w)}" y="${f(b.y0 - h)}" width="${f(w * 3)}" height="${f(h * 3)}"><path d="${d}" fill="#fff"${fr}/><path d="${d}" transform="translate(${f(dx)} ${f(dy)})" fill="#000"${fr}/></mask>`;
    if (w * k > 900) { if (lite !== up) out += mk(id + 'l', 0, 9 / k) + `<path d="${d}" fill="${lite}"${fr} mask="url(#${id}l)"/>`; continue; }
    out += mk(id + 'd', -off, -off) + `<path d="${d}" fill="${dark}"${fr} mask="url(#${id}d)"/>`;
    if (lite !== up) out += mk(id + 'l', rim, rim) + `<path d="${d}" fill="${lite}"${fr} mask="url(#${id}l)"/>`;
  }
  out += s.slice(last);
  // characters and props: a crisp ground shadow under their feet
  out = out.replace(/\u0003(\d+)\u0003/g, (q, n) => {
    const v = marks.find(x => x && x[1] === +n); if (!v) return '';
    const b = v[0], w = b.x1 - b.x0, cx = (b.x0 + b.x1) / 2;
    return `<ellipse cx="${f(cx)}" cy="${f(b.y1)}" rx="${f(w * .36)}" ry="${f(Math.max(3, w * .07))}" fill="#231F20" opacity=".12"/>`;
  });
  // one ground shadow under the whole picture
  if (bg && all.x1 > all.x0) {
    const cx = (all.x0 + all.x1) / 2, rx = (all.x1 - all.x0) * .42, cy = groundY !== null ? Math.min(all.y1, groundY) - 3 : all.y1;
    const el = `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(Math.max(5, rx * .16))}" fill="${shade(bg.toUpperCase(), 1)}" data-n="1"/>`;
    const fullBg = out.match(/^(<svg[^>]*>)(<rect x="0" y="0" width="200" height="200" fill="[^"]+"\/>)?((?:<rect x="0" y="[\d.]+" width="200"[^>]*\/>)*)/);
    out = out.replace(fullBg[0], fullBg[0] + el);
  }
  return out;
};

// Any 200 x 200 card picture: the ground becomes a table top, blocks get tops and sides,
// sticks and tubes get thickness, every shape gets the two-tone shading and a ground shadow.
export const card3d = (svgStr, key) => svgStr.replace(/^(<svg[^>]*>)(.*)<\/svg>$/s, (all, open, body) => {
  let bgc = (body.match(/^<rect x="0" y="0" width="200" height="200" fill="(#[0-9A-F]{6})"\/>/i) || [])[1] || null, groundY = null, gc = null;
  body = body.replace(new RegExp(`<rect x="0" y="${num}" width="200" height="${num}" fill="(#[0-9A-F]{6})"/>`, 'g'), (m, y, h, col) => {
    y = +y; if (y < 90) return m; if (groundY === null) { groundY = y; gc = col; }
    const yb = y + (S.vy - y) * S.t, top = col === '#71B2F1' ? '#C4E0FD' : shade(col, -1);
    return `<rect x="0" y="${f(yb)}" width="200" height="${f(y - yb)}" fill="${top}" data-n="1"/><rect x="0" y="${y}" width="200" height="${h}" fill="${col}" data-n="1"/>`;
  });
  // blocks (plain rectangles) stand up with a lit top and a shaded side
  let depth = 0;
  body = body.replace(/<g\b[^>]*>|<\/g>|<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)" fill="(#[0-9A-Fa-f]{6})"\/>/g, (m, x, y, w, h, col) => {
    if (m.startsWith('<g')) { depth++; return m; } if (m === '</g>') { depth--; return m; }
    if (depth) return m; x = +x; y = +y; w = +w; h = +h;
    if (w >= 199 || w < 8 || h < 8 || (x === 0 && y === 0)) return m;
    const mini = cam(100, -70, .1);
    return mini.block(x, x + w, y, y + h, col, x + w / 2 < 100 ? 'r' : 'l');
  });
  // sticks, tubes, strings: a darker copy underneath gives them thickness
  body = body.replace(/<path d="([^"]+)" stroke="(#[0-9A-Fa-f]{6})"([^>]*?)\/>/g, (m, d, st, rest) => {
    if (/fill="#/.test(rest)) return m;
    return `<path d="${d}" stroke="${shade(st.toUpperCase(), 2)}"${rest} transform="translate(0 4)"/>` + m;
  });
  return cel(open + body + '</svg>', { key, bg: groundY !== null ? gc : bgc, groundY, min: 12, sprites: true });
});

// shared pieces of the paper bridge card pictures, for bridge3d.mjs
export const bits = { S, pile, ground, R, c, svg, tape, paper, bridgeBase };
