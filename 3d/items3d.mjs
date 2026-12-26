// ICA OLA — "Get these things" and "Before you start" pictures, seen from above as if on a table.
import { scene, toyCar } from './view3d.mjs';
const svg = b => `<svg viewBox="0 0 200 200" fill="none" aria-hidden="true">${b}</svg>`;
const c = { or: '#E26B2F', ye: '#F6E089', bl: '#71B2F1', pu: '#705196', li: '#BCCE17', pi: '#F08F92', wh: '#FFFFFF', na: '#003F85', gr: '#2A856C', lb: '#C4E0FD' };
const inner = s => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');

// a book: cover on top, spine at the front with a label, cream pages on the other sides
const book = (S, y, h, w, d, col, at, a) => {
  S.box(-w / 2, w / 2, y, y + h, -d / 2, d / 2, col, { at, a, cols: { right: '#FFFFFF', back: '#FFFFFF', left: '#FFFFFF' }, fixed: { right: true, back: true, left: true } });
  for (const v of [.33, .66]) S.box(-w / 2 - .5, -w / 2, y + h * v - .6, y + h * v + .6, -d / 2 + 3, d / 2 - 3, '#E4DBD1', { at, a, fixed: { left: true }, bias: 1 });
  S.box(-w / 2 + 12, -w / 2 + 22, y + h * .25, y + h * .75, -d / 2 - .6, -d / 2, '#FFFFFF', { at, a, fixed: { front: true }, bias: 1 });
};

export const items = {
  paper: () => { const S = scene({ cy: 128 });
    S.shadow([0, 0, 0], 56, 64, { a: 6 });
    [[0, -4, c.wh], [2.2, 3, '#F5EBE1'], [4.4, 8, c.wh], [6.6, 2, c.lb]].forEach(([y, a, col]) => S.box(-46, 46, y, y + 2, -58, 58, col, { at: [0, 0, 0], a }));
    S.flat([0, 1, 2, 3].map(i => `<rect x="70" y="${76 + i * 16}" width="${i === 3 ? 34 : 60}" height="6" rx="3" fill="#71B2F1"/>`).join(''), { at: [0, 8.7, 0], a: 2, k: 1, ox: 100, oy: 100 });
    return svg(S.draw()); },
  books: () => { const S = scene({ cy: 150, pitch: 32, yaw: -32 });
    S.shadow([0, 0, 0], 72, 48, { a: 4 });
    book(S, 0, 24, 128, 84, c.pi, [0, 0, 0], 4); book(S, 24, 24, 116, 78, c.bl, [4, 0, -2], -5); book(S, 48, 24, 122, 82, c.pu, [-3, 0, 2], 8);
    return svg(S.draw()); },
  tape: () => { const S = scene({ cy: 140, pitch: 56 });
    S.shadow([0, 0, 0], 66, 66);
    S.flat(`<path d="M0 -8H62L56 0L62 8H0Z" fill="#F6E089"/>`, { at: [40, .4, 40], a: -30, k: 1, ox: 0, oy: 0, bias: -4 });
    S.cyl([0, 0, 0], 60, 26, '#F6E089', { hole: 30, cap: '#F6E089' });
    S.cyl([0, 0, 0], 38, 26.6, '#E26B2F', { hole: 30, cap: '#E26B2F', bias: 3 });
    return svg(S.draw()); },
  cars: () => { const S = scene({ cy: 124, pitch: 48, s: 1.15 });
    toyCar(S, [-38, 0, 34], 18, c.or); toyCar(S, [44, 0, 26], -30, c.bl); toyCar(S, [0, 0, -40], 6, c.li);
    return svg(S.draw()); },
  ruler: () => { const S = scene({ cy: 120, pitch: 54 });
    S.shadow([0, 0, 0], 92, 22, { a: -18 });
    S.box(-90, 90, 0, 4, -18, 18, c.ye, { a: -18 });
    S.flat(Array.from({ length: 9 }, (_, i) => `<rect x="${-80 + i * 20}" y="-18" width="4" height="${i % 2 ? 10 : 18}" fill="#003F85"/>`).join(''), { at: [0, 4.2, 0], a: -18, k: 1, ox: 0, oy: 0 });
    return svg(S.draw()); },
};

// Flat things (clips, newspaper, foil, sticks) simply lie on the table: the drawing laid on the ground, with a little thickness.
export const lay = (orig, { k = .9, thick = 2 } = {}) => { const S = scene({ cy: 128, pitch: 52 }), b = inner(orig);
  S.shadow([0, 0, 0], 70, 60, { op: .1 });
  S.flat(b.replace(/fill="#[0-9A-Fa-f]{6}"/g, 'fill="#9F978F"').replace(/stroke="#[0-9A-Fa-f]{6}"/g, 'stroke="#9F978F"'), { k, ox: 100, oy: 110, y: 0, bias: -1 });
  S.flat(b, { k, ox: 100, oy: 110, y: thick });
  return svg(S.draw()); };

Object.assign(items, {
  boxes: () => { const S = scene({ cy: 150 });
    const cb = (x, z, w, h, d, a, y = 0) => { S.shadow([x, 0, z], w * .6, d * .6, { a }); S.box(-w / 2, w / 2, y, y + h, -d / 2, d / 2, '#E26B2F', { at: [x, 0, z], a }); S.box(-7, 7, y + h, y + h + .5, -d / 2, d / 2, '#F09870', { at: [x, 0, z], a, bias: 1, fixed: { top: true } }); };
    cb(-34, 0, 70, 46, 60, 6); cb(40, 14, 52, 32, 46, -12); cb(-30, 0, 46, 30, 40, 18, 46);
    return svg(S.draw()); },
  coins: () => { const S = scene({ cy: 140, pitch: 56 });
    S.shadow([-20, 0, 0], 40, 40); S.shadow([44, 0, 10], 30, 30);
    for (let i = 0; i < 4; i++) S.cyl([-20 + (i % 2) * 2, i * 9, 0], 34, 8, '#F6E089', { cap: '#FAEDBB', capFixed: true, bias: i * 5 });
    S.cyl([44, 0, 10], 28, 8, '#F6E089', { cap: '#FAEDBB', capFixed: true });
    S.flat('<path d="M-16 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0ZM-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0Z" fill="#DCC775" fill-rule="evenodd"/>', { at: [44, 8.2, 10], k: 1, ox: 0, oy: 0, bias: 2 });
    return svg(S.draw()); },
  tray: () => { const S = scene({ cy: 140, pitch: 56 });
    S.shadow([0, 0, 0], 86, 56);
    const w = 76, d = 50, h = 26, t = 7, o = { cols: {} };
    S.box(-w, w, 0, 4, -d, d, c.or);
    S.box(-w, w, 0, h, -d, -d + t, c.or); S.box(-w, w, 0, h, d - t, d, c.or); S.box(-w, -w + t, 0, h, -d, d, c.or); S.box(w - t, w, 0, h, -d, d, c.or);
    S.box(-w + t, w - t, 4, 18, -d + t, d - t, '#71B2F1', { cols: { top: '#A0CCF8' }, fixed: { top: true }, bias: -1 });
    return svg(S.draw()); },
});

// Before you start: "Clear a table" — a table seen from above, with a sparkle; drawn in the scene's own units.
export const table = () => { const S = scene({ cx: 0, cy: 14, s: 1, pitch: 50, yaw: -18 });
  S.shadow([0, 0, 0], 112, 52, { op: .1 });
  for (const [x, z] of [[-88, -36], [72, -36], [-88, 24], [72, 24]]) S.box(x, x + 14, 0, 58, z, z + 12, '#C5581F');
  S.box(-104, 104, 58, 70, -48, 48, '#E26B2F', { cols: { top: '#F09870' }, fixed: { top: true } });
  S.box(-60, 60, 70, 70.5, -30, 30, '#F8B699', { cols: { top: '#FED1BE' }, fixed: { top: true }, bias: 2 });
  return S.draw(); };
// "Keep toy cars away" — two toy cars in a toy box, seen from above.
export const toybox = () => { const S = scene({ cx: 0, cy: 12, s: 1, pitch: 50, yaw: -16 });
  const w = 92, d = 56, h = 46, t = 8; S.shadow([0, 0, 0], 100, 64, { op: .1 });
  S.box(-w, w, 0, 4, -d, d, '#38649F');
  S.box(-w, w, 0, h, d - t, d, '#003F85'); S.box(-w, -w + t, 0, h, -d, d, '#003F85'); S.box(w - t, w, 0, h, -d, d, '#003F85');
  toyCar(S, [-34, 4, 2], 14, '#E26B2F'); toyCar(S, [38, 4, 6], -24, '#F08F92');
  S.box(-w, w, 0, h, -d, -d + t, '#003F85', { bias: -30 });
  return S.draw(); };

// Circle pictures that read better as real solid things.
const thick = (body, col, dx = 0, dy = 7) => `<g transform="translate(${dx} ${dy})">${body.replace(/fill="#[0-9A-Fa-f]{6}"/g, `fill="${col}"`)}</g>`;
export const icons = {
  // Build: two blocks with a third on top and a roof, as real blocks seen a little from above.
  build: () => { const S = scene({ cx: 100, cy: 150, pitch: 26, yaw: -28, s: .95 });
    S.shadow([0, 0, 0], 72, 44, { op: .1 });
    S.box(-56, -2, 0, 54, -27, 27, '#E26B2F'); S.box(2, 56, 0, 54, -27, 27, '#71B2F1');
    S.box(-27, 27, 54, 108, -25, 25, '#BCCE17');
    const top = 144, b = [[-27, 108, -25], [27, 108, -25], [27, 108, 25], [-27, 108, 25]], apex = [0, top, 0];
    const rc = ['#F08F92', '#D6777A', '#F08F92', '#F6B2B4']; for (let i = 0; i < 4; i++) S.face([b[i], b[(i + 1) % 4], apex], rc[i], { bias: 400, cull: false, fixed: true });
    return svg(S.draw()); },
  // Body & Me: the hand as a thick cut-out: its own colour on top, a darker edge below, a soft shadow under it.
  body: o => { const b = inner(o);
    return svg(`<ellipse cx="102" cy="176" rx="46" ry="7" fill="#231F20" opacity=".1"/>${thick(b, '#C76F72', 0, 6)}${b}` +
      `<path d="M77 64V108" stroke="#F7B6B8" stroke-width="4" stroke-linecap="round" opacity=".9" data-n="1"/>`); },
  // Science Lab: a glass tube with a lit stripe, a liquid surface, a round cap, and depth along its side.
  science: () => svg(`<ellipse cx="104" cy="170" rx="34" ry="6" fill="#231F20" opacity=".1"/>
<g transform="rotate(-24 100 100)">
<path d="M86 48H122V138A18 18 0 0 1 86 138Z" fill="#E4DBD1"/>
<path d="M82 44H118V138A18 18 0 0 1 82 138Z" fill="#FFFFFF"/>
<path d="M82 100H118V138A18 18 0 0 1 82 138Z" fill="#BCCE17"/>
<ellipse cx="100" cy="100" rx="18" ry="4.5" fill="#D8E595"/>
<rect x="88" y="52" width="5" height="78" rx="2.5" fill="#FFFFFF" opacity=".75"/>
<rect x="74" y="36" width="52" height="12" fill="#002049"/>
<ellipse cx="100" cy="36" rx="26" ry="5" fill="#38649F"/>
<path d="M74 48a26 5 0 0 0 52 0Z" fill="#002049"/>
</g>
<path d="M132 60a10 10 0 1 0 20 0a10 10 0 1 0 -20 0ZM137 60a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z" fill="#FFFFFF" fill-rule="evenodd"/>
<path d="M146 92a6 6 0 1 0 12 0a6 6 0 1 0 -12 0Z" fill="#FFFFFF"/>`),
};

// A toy car for the big bridge scenes: drawn in the old car's place (wheels on y = 0, about 96 long),
// seen a little from above like the books and paper, turned slightly toward the middle of the screen.
export const bridgeCar = (col, yaw = 0) => { const S = scene({ cx: 0, cy: 0, s: 1.6, pitch: 22, yaw });
  toyCar(S, [0, 0, 0], 0, col); return S.draw(); };
