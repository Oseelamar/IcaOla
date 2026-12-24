// ICA OLA — a tiny 3D renderer for objects seen from above (things you need, the table, the toy box).
// Orthographic camera looking down at `pitch` degrees, turned by `yaw`. Faces are shaded in steps
// along the brand palette ramps (lit, base, shaded), so edges stay crisp.
import { shade } from './art3d.mjs';
const f = n => +n.toFixed(1);
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const sub = (a, b) => a.map((x, i) => x - b[i]);
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const L = norm([-.45, .85, -.35]); // light from the top left, a little in front

export const scene = ({ cx = 100, cy = 130, s = 1, pitch = 52, yaw = -24 } = {}) => {
  const th = pitch * Math.PI / 180, ph = yaw * Math.PI / 180, cp = Math.cos(ph), sp = Math.sin(ph), ct = Math.cos(th), st = Math.sin(th);
  const P = ([x, y, z]) => { const X = x * cp - z * sp, Z = x * sp + z * cp; return [cx + X * s, cy - (y * ct + Z * st) * s, Z * ct - y * st]; };
  const V = [-ct * sp, st, -ct * cp];
  const items = []; // {depth, svg}
  const tone = (col, n) => { const b = dot(n, L); return b > .62 ? col : b > .2 ? shade(col, 1) : shade(col, 2); };
  // a polygon face; colour picked from its normal unless `fixed`
  const face = (pts, col, { fixed = false, bias = 0, cull = true } = {}) => {
    const n = norm(cross(sub(pts[1], pts[0]), sub(pts[2], pts[0])));
    if (cull && dot(n, V) <= 0) return;
    const pr = pts.map(P), depth = pr.reduce((a, p) => a + p[2], 0) / pr.length - bias;
    items.push({ depth, svg: `<path d="M${pr.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z" fill="${fixed ? col : tone(col, n)}" data-n="1"/>` });
  };
  // local frame: position + yaw of the object
  const frame = (o = [0, 0, 0], a = 0) => { const c = Math.cos(a * Math.PI / 180), si = Math.sin(a * Math.PI / 180); return ([x, y, z]) => [o[0] + x * c - z * si, o[1] + y, o[2] + x * si + z * c]; };
  // a box; `cols` can set top / front / back / left / right / bottom colours
  const box = (x0, x1, y0, y1, z0, z1, col, { at = [0, 0, 0], a = 0, cols = {}, fixed = {}, bias = 0 } = {}) => {
    const T = frame(at, a), p = (x, y, z) => T([x, y, z]);
    const F = { top: [p(x0, y1, z0), p(x1, y1, z0), p(x1, y1, z1), p(x0, y1, z1)], bottom: [p(x0, y0, z0), p(x0, y0, z1), p(x1, y0, z1), p(x1, y0, z0)],
      front: [p(x0, y0, z0), p(x1, y0, z0), p(x1, y1, z0), p(x0, y1, z0)], back: [p(x1, y0, z1), p(x0, y0, z1), p(x0, y1, z1), p(x1, y1, z1)],
      left: [p(x0, y0, z1), p(x0, y0, z0), p(x0, y1, z0), p(x0, y1, z1)], right: [p(x1, y0, z0), p(x1, y0, z1), p(x1, y1, z1), p(x1, y1, z0)] };
    for (const k in F) face(F[k].slice().reverse(), cols[k] || col, { fixed: !!fixed[k], bias });
  };
  // a cylinder along a local axis ('y' standing, 'z' rolling), optional hole
  const cyl = (c, r, len, col, { axis = 'y', at = [0, 0, 0], a = 0, hole = 0, n = 44, cap = null, capFixed = false, bias = 0 } = {}) => {
    const T = frame(at, a);
    const pt = (ang, rr, t) => { const u = Math.cos(ang) * rr, v = Math.sin(ang) * rr; return axis === 'y' ? T([c[0] + u, c[1] + t, c[2] + v]) : axis === 'z' ? T([c[0] + u, c[1] + v, c[2] + t]) : T([c[0] + t, c[1] + u, c[2] + v]); };
    for (let i = 0; i < n; i++) {
      const a0 = i / n * Math.PI * 2, a1 = (i + 1) / n * Math.PI * 2;
      face(axis === 'y' ? [pt(a0, r, 0), pt(a0, r, len), pt(a1, r, len), pt(a1, r, 0)] : [pt(a0, r, 0), pt(a1, r, 0), pt(a1, r, len), pt(a0, r, len)], col, { bias });
      if (hole) face(axis === 'y' ? [pt(a1, hole, 0), pt(a1, hole, len), pt(a0, hole, len), pt(a0, hole, 0)] : [pt(a1, hole, 0), pt(a0, hole, 0), pt(a0, hole, len), pt(a1, hole, len)], shade(col, 1), { bias: bias - 2 });
    }
    // end caps
    for (const t of [0, len]) {
      const ring = r => Array.from({ length: n }, (_, i) => pt(i / n * Math.PI * 2, r, t));
      const outer = ring(r), nn = norm(cross(sub(outer[1], outer[0]), sub(outer[2], outer[0])));
      const facing = dot(nn, V) * (t === 0 ? -1 : 1) * (axis === 'y' ? -1 : 1);
      if (facing <= 0) continue;
      const pr = outer.map(P); let d = `M${pr.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z`;
      if (hole) d += `M${ring(hole).map(P).map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z`;
      const depth = pr.reduce((q, p) => q + p[2], 0) / pr.length - bias - 1;
      const capCol = cap || col;
      items.push({ depth, svg: `<path d="${d}" fill="${capFixed ? capCol : tone(capCol, t === 0 ? (axis === 'y' ? [0, -1, 0] : nn.map(x => -x)) : (axis === 'y' ? [0, 1, 0] : nn))}" fill-rule="evenodd" data-n="1"/>` });
    }
  };
  // a flat 2D drawing laid on a horizontal plane at height y (its own x right, y towards the viewer)
  const flat = (svgInner, { at = [0, 0, 0], a = 0, k = 1, ox = 100, oy = 100, y = 0, bias = 0 } = {}) => {
    const T = frame([at[0], at[1] + y, at[2]], a), map = (u, v) => P(T([(u - ox) * k, 0, -(v - oy) * k]));
    const o = map(0, 0), ux = map(1, 0), vy = map(0, 1), mid = map(ox, oy);
    items.push({ depth: mid[2] - bias - 3, svg: `<g transform="matrix(${f(ux[0] - o[0] + 0) === 0 ? (ux[0] - o[0]).toFixed(4) : (ux[0] - o[0]).toFixed(4)} ${(ux[1] - o[1]).toFixed(4)} ${(vy[0] - o[0]).toFixed(4)} ${(vy[1] - o[1]).toFixed(4)} ${o[0].toFixed(2)} ${o[1].toFixed(2)})">${svgInner}</g>` });
  };
  // a crisp contact shadow on the ground
  const shadow = (c, rx, rz, { a = 0, op = .12 } = {}) => {
    const T = frame([c[0], 0, c[2]], a), pts = Array.from({ length: 40 }, (_, i) => P(T([Math.cos(i / 40 * Math.PI * 2) * rx, 0, Math.sin(i / 40 * Math.PI * 2) * rz])));
    items.push({ depth: 1e6, svg: `<path d="M${pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L')}Z" fill="#231F20" opacity="${op}"/>` });
  };
  const draw = () => items.sort((p, q) => q.depth - p.depth).map(i => i.svg).join('');
  return { P, face, box, cyl, flat, shadow, draw, frame };
};

// A toy car, about 64 long, standing at `at`, facing yaw `a`.
export const toyCar = (S, at, a, col) => {
  S.shadow([at[0], 0, at[2]], 36, 18, { a });
  const o = { at, a };
  S.box(-30, 30, 5, 18, -14, 14, col, o);
  S.box(-14, 14, 18, 30, -12, 12, col, { ...o, cols: { front: '#DFEFFF', back: '#DFEFFF', left: '#DFEFFF', right: '#DFEFFF' }, fixed: { front: true, back: true, left: true, right: true } });
  S.box(-13, 13, 29.9, 31, -11, 11, col, { ...o, bias: 1 });
  for (const [x, z] of [[-18, -17], [18, -17], [-18, 12], [18, 12]]) S.cyl([x, 8, z], 8, 5, '#003F85', { axis: 'z', at, a, n: 24, cap: '#38649F' });
};
