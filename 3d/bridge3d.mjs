// ICA OLA — every small Paper bridge picture drawn the same way: the same piles of books on the same table,
// the same folded paper, and the same 3D toy cars as the big bridge screens.
import { bits, shade } from './art3d.mjs';
import { bridgeCar } from './items3d.mjs';
import { scene } from './view3d.mjs';
const { S, pile, ground, R, c, svg, tape } = bits;
const f = n => +(+n).toFixed(1);

const base = (l = 22, r = 126, bg = c.lb) => R(0, 0, 200, 200, bg) + ground + pile(l, 'r') + pile(r, 'l');
// a toy car standing on the paper at (x, y), depth u; turned a little toward the middle like the big screens
const car = (x, y, col, { u = .45, k = .3, rot = 0 } = {}) => {
  const p = S.at(x, y, u), kk = k * (1 - S.t * u * .9), yaw = Math.max(-16, Math.min(16, (x / 200 - .5) * -40));
  return `<g transform="translate(${f(p[0])} ${f(p[1])}) rotate(${rot}) scale(${f(kk * 1000) / 1000})">${bridgeCar(col, yaw)}</g>`;
};
// folded paper through any line of points: ys[i] is the height of fold i (alternating up / down)
const fanLine = (x0, x1, ys, { thick = 3, lit = '#FFFFFF', dim = '#C4E0FD', edge = '#B7C9E2' } = {}) => {
  const n = ys.length - 1, w = (x1 - x0) / n; let o = '';
  for (let i = 0; i < n; i++) o += S.fanPanel(x0 + w * i, ys[i], x0 + w * (i + 1), ys[i + 1], ys[i + 1] > ys[i] ? lit : dim, edge, thick);
  return o;
};
const zig = (n, up, down, sag = () => 0) => Array.from({ length: n + 1 }, (_, i) => (i % 2 ? down : up) + sag(i / n));
const flatFan = zig(8, 80, 94);

export const bridgeOpts = {
  // It stayed flat: the folded paper holds the car up
  flat: () => svg(base() + fanLine(30, 170, flatFan) + car(100, 81, c.or)),
  // It bent: the paper sags in the middle, the car sits in the dip
  bent: () => svg(base() + fanLine(30, 170, zig(8, 80, 94, t => Math.sin(Math.PI * t) * 30)) + car(100, 109, c.or)),
  // It fell: both halves drop into the gap, the car has tipped onto the table
  fell: () => svg(base()
    + fanLine(30, 170, zig(12, 80, 94, t => Math.max(0, Math.min(1, Math.min(t - .3, .7 - t) / .17)) * 66))
    + car(100, 166, c.or, { u: .2, rot: 14, k: .34 })),
  // Smaller folds
  folds: () => svg(base() + fanLine(30, 170, zig(16, 82, 90))),
  // Two sheets: an orange sheet folded under the blue one
  two: () => svg(base() + fanLine(30, 170, zig(8, 88, 102), { lit: '#FED1BE', dim: '#F8B699', edge: '#E26B2F' }) + fanLine(30, 170, flatFan)),
  // Books further apart: the piles move out, an arrow on the table shows the wider gap
  gap: () => svg(base(6, 142) + fanLine(16, 184, zig(10, 80, 94))
    + `<g transform="translate(100 150) scale(1 .62) translate(-100 -150)"><path d="M70 150H130M80 140L70 150L80 160M120 140L130 150L120 160" stroke="#003F85" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/></g>`),
  // The photo of a finished bridge
  bridgephoto: () => svg(base() + fanLine(30, 170, flatFan) + car(66, 81, c.or) + car(100, 81, c.bl) + car(134, 81, c.li)),
};

// the step and activity cards, now with the same 3D toy cars
export const bridgeCards = {
  'act-bridge': () => svg(base() + fanLine(30, 170, flatFan) + car(100, 81, c.or)),
  'step-5': () => svg(base() + fanLine(30, 170, flatFan) + car(47, 81, c.or) + car(81, 81, c.pi) + car(115, 81, c.li) + car(149, 81, c.bl)),
};

// Step 2 of 4: fold one sheet like a fan. The sheet lies on the table: one end still flat, the rest folded up and down.
bridgeCards['step-3'] = () => { const V = scene({ cx: 100, cy: 150, s: 1, pitch: 42, yaw: -14 });
  V.shadow([4, 0, 0], 84, 40, { op: .1 });
  V.box(-80, -14, 0, 1.2, -36, 36, '#FFFFFF', { cols: { top: '#FFFFFF' }, fixed: { top: true } });
  const xs = [-14, -2, 10, 22, 34, 46, 58, 70, 82], h = 14;
  xs.slice(0, -1).forEach((x, i) => { const y0 = i % 2 ? h : 0, y1 = i % 2 ? 0 : h;
    V.face([[x, y0, -36], [xs[i + 1], y1, -36], [xs[i + 1], y1, 36], [x, y0, 36]], i % 2 ? '#C4E0FD' : '#FFFFFF', { fixed: true, cull: false, bias: i * .01 });
    V.face([[x, y0, -36], [xs[i + 1], y1, -36], [xs[i + 1], y1 - 1.2, -36], [x, y0 - 1.2, -36]], '#B7C9E2', { fixed: true, cull: false, bias: 3 }); });
  return svg(R(0, 0, 200, 200, c.lb) + ground + V.draw()); };

// "Why it worked": the plain blue pillars become the same piles of books, the folded paper runs back,
// and the flat sheet that bends gets a visible thickness.
import { cam } from './art3d.mjs';
const BOOKS = ['#E26B2F', '#F6E089', '#71B2F1', '#F08F92'];
export const whyScene = (s, W) => {
  const X = W > 900 ? [322, 872] : [164, 476];
  const camFor = x => cam(Math.abs(x - X[0]) < Math.abs(x - X[1]) ? X[0] : X[1], -200, .035);
  s = s.replace(/<rect x="([\d.]+)" y="([\d.]+)" width="(56|42)" height="(116|96)" fill="#71B2F1"\/>/g, (m, x, y, w, h) => {
    x = +x; y = +y; w = +w; h = +h; const C = camFor(x + w / 2), cx = Math.abs(x - X[0]) < Math.abs(x - X[1]) ? X[0] : X[1];
    const inner = x + w / 2 < cx ? 'r' : 'l', n = 4, bh = h / n; let o = '';
    for (let i = n - 1; i >= 0; i--) { const j = [0, 2, -1, 1][i]; o += C.book(x - 4 + j, x + w + 4 + j, y + i * bh, y + (i + 1) * bh, BOOKS[i], inner); }
    return o;
  });
  s = s.replace(/<path d="M([\d.]+) ([\d.]+)L([\d.]+) ([\d.]+)V([\d.]+)L[\d.]+ ([\d.]+)Z" fill="(#[0-9A-F]{6})" fill-rule="evenodd"\/>/g, (m, x1, y1, x2, y2, y3, y4, fl) => {
    const C = camFor(+x1); return C.fanPanel(+x1, +y1, +x2, +y2, fl, '#B7C9E2', 6); });
  s = s.replace(/<path d="(M[\d.]+ [\d.]+Q[^"]+)" stroke="#FFFFFF" stroke-width="(\d+)"([^>]*)\/>/g, (m, d, sw, rest) =>
    `<path d="${d}" stroke="#B7C9E2" stroke-width="${sw}" transform="translate(0 6)"${rest} data-n="1"/>` + m.replace('/>', ' data-n="1"/>'));
  return s;
};

// The printed sheet's little bridge picture: the same books and folded paper.
export const printScene = s => {
  const C = cam(0, -160, .06);
  s = s.replace(/<rect x="(-150|106)" y="-6" width="44" height="50" fill="#[0-9A-F]{6}"\/>/g, (m, x) => {
    x = +x; const inner = x < 0 ? 'r' : 'l'; let o = '';
    for (let i = 3; i >= 0; i--) { const j = [0, 2, -1, 1][i]; o += C.book(x - 2 + j, x + 46 + j, -6 + i * 12.5, -6 + (i + 1) * 12.5, BOOKS[i], inner); }
    return o;
  });
  return s.replace(/<path d="M([-\d.]+) ([-\d.]+)L([-\d.]+) ([-\d.]+)V([-\d.]+)L[-\d.]+ ([-\d.]+)Z" fill="(#[0-9A-F]{6})"( fill-rule="evenodd")?\/>/g, (m, x1, y1, x2, y2, y3, y4, fl) =>
    C.fanPanel(+x1, +y1, +x2, +y2, fl, '#B7C9E2', 5));
};
