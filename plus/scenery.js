// Scenery in the new depth style, drawn as vectors from the brand's own shapes:
// round-crown trees, pines, five-petal flowers, flasks, blocks, a crane, an abacus.
// Light comes from the top left: each shape has a lit side, a shaded side and a soft shadow on the ground.
// Everything sits along the bottom of the screen (1194 x 834 units), so nothing goes behind words or buttons.
(() => {
  const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const dk = (c, t = .22) => mix(c, '#0B2747', t), lt = (c, t = .3) => mix(c, '#FFFFFF', t);
  let n = 0; const uid = () => 'sc' + (++n);
  const f = v => +v.toFixed(1);
  const poly = (pts, c) => '<path d="M' + pts.map(p => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z" fill="' + c + '"/>';
  const shadow = (x, y, rx, ry) => '<ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(ry || rx * .2) + '" fill="#0B2747" fill-opacity=".13"/>';

  // a round shape: dark base, lit circle pulled to the top left, small highlight
  const ball = (x, y, r, c) => { const k = uid();
    return '<clipPath id="' + k + '"><circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '"/></clipPath>'
      + '<circle cx="' + f(x) + '" cy="' + f(y) + '" r="' + f(r) + '" fill="' + dk(c) + '"/>'
      + '<g clip-path="url(#' + k + ')"><circle cx="' + f(x - r * .17) + '" cy="' + f(y - r * .19) + '" r="' + f(r * .93) + '" fill="' + c + '"/>'
      + '<circle cx="' + f(x - r * .42) + '" cy="' + f(y - r * .44) + '" r="' + f(r * .19) + '" fill="' + lt(c, .38) + '"/></g>'; };
  // an upright box shape, lit on the left, shaded on the right
  const post = (x, y, w, h, c) => '<rect x="' + f(x - w / 2) + '" y="' + f(y - h) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(Math.min(w, h) * .2) + '" fill="' + c + '"/>'
    + '<rect x="' + f(x + w * .1) + '" y="' + f(y - h) + '" width="' + f(w * .4) + '" height="' + f(h) + '" rx="' + f(Math.min(w, h) * .2) + '" fill="' + dk(c) + '"/>';

  // ---------- brand shapes ----------
  const TRUNK = '#B4562A';
  const tree = (x, y, r, c) => { const th = r * .95;
    return shadow(x + r * .25, y, r * 1.05) + post(x, y, r * .3, th + r * .4, TRUNK) + ball(x, y - th - r * .72, r, c); };
  const pine = (x, y, h, c) => { let s = shadow(x + h * .08, y, h * .34) + post(x, y, h * .09, h * .22, TRUNK);
    [[.16, .62, .30], [.38, .5, .32], [.58, .36, .42]].forEach(([b, w, t]) => { const by = y - h * b, ty = by - h * t, hw = h * w / 2;
      s += poly([[x, ty], [x - hw, by], [x + hw * .12, by + h * .03]], c) + poly([[x, ty], [x + hw * .12, by + h * .03], [x + hw, by - h * .01]], dk(c)); });
    return s; };
  const bush = (x, y, r, c) => shadow(x + r * .2, y, r * 1.1) + ball(x - r * .55, y - r * .45, r * .62, c) + ball(x + r * .45, y - r * .42, r * .58, c) + ball(x, y - r * .7, r * .72, c);
  const leaf = (x, y, dx, dy, c) => { const m = [x + dx / 2, y + dy / 2], nx = -dy * .32, ny = dx * .32;
    return '<path d="M' + f(x) + ' ' + f(y) + 'Q' + f(m[0] + nx) + ' ' + f(m[1] + ny) + ' ' + f(x + dx) + ' ' + f(y + dy) + 'Z" fill="' + c + '"/>'
      + '<path d="M' + f(x) + ' ' + f(y) + 'Q' + f(m[0] - nx) + ' ' + f(m[1] - ny) + ' ' + f(x + dx) + ' ' + f(y + dy) + 'Z" fill="' + dk(c) + '"/>'; };
  const flower = (x, y, h, c, mid = '#FAF0E6') => { const R = h * .2, hy = y - h; let s = shadow(x + R * .3, y, R * 1.2) + post(x, y, h * .045, h, '#2A856C')
    + leaf(x, y - h * .32, -h * .3, -h * .16, '#2A856C') + leaf(x, y - h * .5, h * .28, -h * .14, '#2A856C');
    const P = [0, 1, 2, 3, 4].map(i => { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; return [x + Math.cos(a) * R * .62, hy + Math.sin(a) * R * .62]; });
    s += P.map(([px, py]) => '<circle cx="' + f(px) + '" cy="' + f(py) + '" r="' + f(R * .5) + '" fill="' + dk(c) + '"/>').join('')
      + P.map(([px, py]) => '<circle cx="' + f(px - R * .07) + '" cy="' + f(py - R * .08) + '" r="' + f(R * .44) + '" fill="' + c + '"/>').join('');
    return s + ball(x, hy, R * .36, mid); };
  // blocks: a real box with a front, a lit top and a shaded side
  const cube = (x, y, s, c) => { const d = s * .3, h = d * .75, L = x - s / 2, R = x + s / 2;
    return shadow(x + s * .3, y, s * .75) + '<rect x="' + f(L) + '" y="' + f(y - s) + '" width="' + f(s) + '" height="' + f(s) + '" fill="' + c + '"/>'
      + poly([[L, y - s], [L + d, y - s - h], [R + d, y - s - h], [R, y - s]], lt(c, .3)) + poly([[R, y], [R, y - s], [R + d, y - s - h], [R + d, y - h]], dk(c)); };
  const stack = (x, y, s, cs) => cs.map((c, i) => cube(x + (i % 2 ? s * .06 : 0), y - i * s, s, c).replace(/<ellipse[^>]*>/, i ? '' : '$&')).join('');
  const pyramid = (x, y, w, h, c) => shadow(x + w * .2, y, w * .6) + poly([[x, y - h], [x - w / 2, y], [x + w * .14, y + w * .05]], c) + poly([[x, y - h], [x + w * .14, y + w * .05], [x + w / 2, y - w * .03]], dk(c));
  const cone = (x, y, h) => pyramid(x, y, h * .7, h, '#E26B2F') + poly([[x - h * .22, y - h * .32], [x + h * .2, y - h * .3], [x + h * .14, y - h * .48], [x - h * .14, y - h * .5]], '#FAF0E6');
  const house = (x, y, s, wall, roof) => cube(x, y, s, wall) + poly([[x - s * .6, y - s], [x + s * .05, y - s * 1.75], [x + s * .62, y - s]], roof)
    + poly([[x + s * .05, y - s * 1.75], [x + s * .62, y - s], [x + s * .86, y - s * 1.2], [x + s * .3, y - s * 1.9]], dk(roof))
    + '<rect x="' + f(x - s * .14) + '" y="' + f(y - s * .5) + '" width="' + f(s * .28) + '" height="' + f(s * .5) + '" rx="' + f(s * .14) + '" fill="' + dk(wall, .45) + '"/>';
  const heart = (x, y, s, c) => { const k = uid(), d = 'M' + f(x) + ' ' + f(y) + 'C' + f(x - s * .9) + ' ' + f(y - s * .45) + ' ' + f(x - s * .6) + ' ' + f(y - s * 1.15) + ' ' + f(x) + ' ' + f(y - s * .8)
    + 'C' + f(x + s * .6) + ' ' + f(y - s * 1.15) + ' ' + f(x + s * .9) + ' ' + f(y - s * .45) + ' ' + f(x) + ' ' + f(y) + 'Z';
    return '<clipPath id="' + k + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="' + dk(c) + '"/><g clip-path="url(#' + k + ')"><path d="' + d + '" fill="' + c + '" transform="translate(' + f(-s * .09) + ' ' + f(-s * .1) + ')"/></g>'; };
  const fruit = (x, y, r, c) => shadow(x + r * .2, y, r * .9) + ball(x, y - r, r, c) + post(x + r * .05, y - r * 1.9, r * .12, r * .3, TRUNK) + leaf(x + r * .08, y - r * 2.05, r * .6, -r * .2, '#2A856C');
  // lab glass
  const GLASS = '#E3F0FC';
  const flask = (x, y, h, c) => { const k = uid(), nw = h * .2, bw = h * .78, ny = y - h * .58, r = h * .07;
    const d = 'M' + f(x - nw / 2) + ' ' + f(y - h) + 'V' + f(ny) + 'L' + f(x - bw / 2) + ' ' + f(y - r) + 'Q' + f(x - bw / 2) + ' ' + f(y) + ' ' + f(x - bw / 2 + r * 1.4) + ' ' + f(y)
      + 'H' + f(x + bw / 2 - r * 1.4) + 'Q' + f(x + bw / 2) + ' ' + f(y) + ' ' + f(x + bw / 2) + ' ' + f(y - r) + 'L' + f(x + nw / 2) + ' ' + f(ny) + 'V' + f(y - h) + 'Z';
    return shadow(x + h * .1, y, bw * .62) + '<clipPath id="' + k + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="' + GLASS + '"/>'
      + '<g clip-path="url(#' + k + ')"><rect x="' + f(x - bw) + '" y="' + f(y - h * .4) + '" width="' + f(bw * 2) + '" height="' + f(h) + '" fill="' + c + '"/>'
      + '<rect x="' + f(x - bw) + '" y="' + f(y - h * .4) + '" width="' + f(bw * 2) + '" height="' + f(h * .05) + '" fill="' + lt(c, .35) + '"/>'
      + '<rect x="' + f(x + bw * .12) + '" y="' + f(y - h) + '" width="' + f(bw) + '" height="' + f(h) + '" fill="#0B2747" fill-opacity=".14"/>'
      + '<rect x="' + f(x - bw * .3) + '" y="' + f(y - h * .52) + '" width="' + f(h * .05) + '" height="' + f(h * .4) + '" rx="' + f(h * .025) + '" fill="#fff" fill-opacity=".7" transform="rotate(24 ' + f(x - bw * .3) + ' ' + f(y - h * .4) + ')"/></g>'
      + post(x, y - h + h * .06, nw * 1.35, h * .07, lt('#ACCEEF', .2)) + ball(x - bw * .12, y - h * .26, h * .04, lt(c, .5)) + ball(x + bw * .08, y - h * .14, h * .028, lt(c, .5)); };
  const tube = (x, y, h, c) => { const w = h * .2, k = uid(), d = 'M' + f(x - w / 2) + ' ' + f(y - h) + 'V' + f(y - w / 2) + 'A' + f(w / 2) + ' ' + f(w / 2) + ' 0 0 0 ' + f(x + w / 2) + ' ' + f(y - w / 2) + 'V' + f(y - h) + 'Z';
    return '<clipPath id="' + k + '"><path d="' + d + '"/></clipPath><path d="' + d + '" fill="' + GLASS + '"/><g clip-path="url(#' + k + ')">'
      + '<rect x="' + f(x - w) + '" y="' + f(y - h * .5) + '" width="' + f(w * 2) + '" height="' + f(h) + '" fill="' + c + '"/>'
      + '<rect x="' + f(x + w * .1) + '" y="' + f(y - h) + '" width="' + f(w) + '" height="' + f(h) + '" fill="#0B2747" fill-opacity=".15"/></g>'
      + post(x, y - h + h * .04, w * 1.3, h * .06, lt('#ACCEEF', .2)); };
  const rack = (x, y, cs) => { const h = 120, gap = 34, w0 = (cs.length - 1) * gap; let s = shadow(x + 20, y, w0 / 2 + 50);
    s += post(x - w0 / 2 - 22, y, 10, h * .55, '#E26B2F') + post(x + w0 / 2 + 22, y, 10, h * .55, '#E26B2F');
    cs.forEach((c, i) => { s += tube(x - w0 / 2 + i * gap, y - 10, h, c); });
    return s + beam(x, y - h * .38, w0 + 64, 14, '#F5A442') + beam(x, y, w0 + 64, 12, '#F5A442'); };
  // a lying bar: lit on top, shaded underneath
  const beam = (x, y, w, h, c) => '<rect x="' + f(x - w / 2) + '" y="' + f(y - h) + '" width="' + f(w) + '" height="' + f(h) + '" rx="' + f(h * .25) + '" fill="' + dk(c) + '"/>'
    + '<rect x="' + f(x - w / 2) + '" y="' + f(y - h) + '" width="' + f(w) + '" height="' + f(h * .55) + '" rx="' + f(h * .25) + '" fill="' + c + '"/>';
  // a building crane: lattice mast, jib, and a block on the hook
  const crane = (x, y, h, jib) => { const C = '#F5A442', top = y - h; let s = shadow(x + 30, y, 70) + cube(x, y, 46, '#003F85').replace(/<ellipse[^>]*>/, '');
    s += post(x - 14, y - 40, 8, h - 40, C) + post(x + 14, y - 40, 8, h - 40, dk(C, .15));
    for (let yy = y - 52; yy > top + 14; yy -= 26) s += '<path d="M' + f(x - 14) + ' ' + f(yy) + 'L' + f(x + 14) + ' ' + f(yy - 22) + '" stroke="' + dk(C, .1) + '" stroke-width="5" stroke-linecap="round"/>';
    s += beam(x + jib * .42, top + 8, jib + 70, 18, C) + cube(x - 52, top + 30, 26, '#003F85').replace(/<ellipse[^>]*>/, '');
    const hx2 = x + jib * .78; s += '<path d="M' + f(hx2) + ' ' + f(top + 6) + 'V' + f(top + 50) + '" stroke="#003F85" stroke-width="3"/>' + cube(hx2, top + 86, 34, '#F08F92').replace(/<ellipse[^>]*>/, '');
    return s; };
  const abacus = (x, y, w, h) => { let s = shadow(x + 20, y, w * .6) + post(x - w / 2, y, 14, h, '#E26B2F') + post(x + w / 2, y, 14, h, '#E26B2F');
    const C = ['#E26B2F', '#71B2F1', '#BCCE17', '#F6E089'];
    [0, 1, 2, 3].forEach(i => { const ry = y - h * .22 - i * h * .2; s += '<rect x="' + f(x - w / 2) + '" y="' + f(ry - 2) + '" width="' + f(w) + '" height="4" fill="#003F85" fill-opacity=".5"/>';
      for (let j = 0; j < 4; j++) s += ball(x - w / 2 + 22 + j * 21 + (i % 2) * w * .35, ry, 10, C[i]); });
    return s + beam(x, y - h + 6, w + 30, 16, '#003F85') + beam(x, y, w + 30, 16, '#003F85'); };
  const tuft = (x, y, c) => poly([[x - 9, y], [x - 6, y - 14], [x - 2, y]], c) + poly([[x - 3, y], [x + 1, y - 20], [x + 4, y]], dk(c, .12)) + poly([[x + 3, y], [x + 9, y - 13], [x + 10, y]], c);
  const stone = (x, y, rx, c = '#FAF0E6') => '<ellipse cx="' + f(x) + '" cy="' + f(y + 3) + '" rx="' + f(rx) + '" ry="' + f(rx * .32) + '" fill="' + dk(c, .25) + '"/><ellipse cx="' + f(x) + '" cy="' + f(y) + '" rx="' + f(rx) + '" ry="' + f(rx * .3) + '" fill="' + c + '"/>';

  // ---------- the ground: low terraces with a lit top and a shaded front edge ----------
  const W = 1194, B = 834;
  const edge = (y0, a, ph) => { const p = []; for (let x = 0; x <= W; x += 22) p.push([x, y0 + a * Math.sin(x / 170 + ph) + a * .5 * Math.sin(x / 61 + ph * 2)]); return p; };
  const band = (top, bot, c) => poly(top.concat(bot.slice().reverse()), c);
  const down = (p, d) => p.map(([x, y]) => [x, y + d]);
  const FEET = 770; // where characters stand
  const land = P => { const e1 = edge(704, 4, 0), e2 = edge(728, 5, 1.7), e3 = edge(786, 5, 3.1);
    const far = [[0, 682]].concat(edge(670, 10, .6).slice(1, -1)).concat([[W, 676]]);
    return band(far, [[0, B], [W, B]], lt(P.hill, .45))
      + band(e1, down(e2, 0), lt(P.top, .14)) + band(e2, down(e2, 14), dk(P.top, .2))
      + band(down(e2, 14), e3, P.top) + band(e3, down(e3, 15), dk(P.top, .24))
      + band(down(e3, 15), [[0, B], [W, B]], dk(P.top, .06))
      + [[250, 0], [520, 1], [700, 0], [960, 1], [380, 2], [840, 2]].map(([x, r]) => { const yy = [e1, e2, e3][r][Math.round(x / 22)][1] + [10, 24, 26][r]; return tuft(x, yy, P.side); }).join(''); };
  const bench = () => { const T = '#FAF0E6', F = '#71B2F1';
    return poly([[0, 712], [W, 712], [W, 744], [0, 744]], T) + poly([[0, 744], [W, 744], [W, 756], [0, 756]], dk(T, .12))
      + poly([[0, 756], [W, 756], [W, B], [0, B]], F) + poly([[0, 756], [W, 756], [W, 766], [0, 766]], dk(F, .18))
      + [150, 450, 750, 1050].map(x => '<rect x="' + (x - 130) + '" y="780" width="260" height="70" rx="10" fill="' + lt(F, .12) + '"/>' + ball(x, 806, 7, '#F6E089')).join(''); };
  const BENCH = 742;

  // colour families: the ground and trees for each screen colour
  const FAM = {
    green: { top: '#BCCE17', side: '#2A856C', hill: '#ACCEEF', a: '#2A856C', b: '#2A856C', c: '#E26B2F' },
    yellow: { top: '#F5A442', side: '#E26B2F', hill: '#F5A442', a: '#E26B2F', b: '#2A856C', c: '#BCCE17' },
    lime: { top: '#2A856C', side: dk('#2A856C', .35), hill: '#2A856C', a: '#F5A442', b: dk('#2A856C', .25), c: '#E26B2F' },
    blue: { top: '#BCCE17', side: '#2A856C', hill: '#71B2F1', a: '#2A856C', b: '#2A856C', c: '#F6E089' },
    peach: { top: '#F08F92', side: dk('#F08F92', .25), hill: '#F08F92', a: '#E26B2F', b: '#2A856C', c: '#F6E089' },
    lilac: { top: lt('#705196', .45), side: '#705196', hill: '#705196', a: '#705196', b: '#2A856C', c: '#F08F92' },
    purple: { top: dk('#705196', .2), side: dk('#705196', .45), hill: lt('#705196', .2), a: lt('#705196', .3), b: dk('#2A856C', .2), c: '#F6E089' },
    teal: { top: dk('#2A856C', .15), side: dk('#2A856C', .4), hill: lt('#2A856C', .25), a: '#BCCE17', b: dk('#2A856C', .35), c: '#F5A442' },
  };
  // the everyday strip: ground, a round tree in the bottom-left corner, a pine and a small tree in the bottom-right
  const strip = name => { const P = FAM[name] || FAM.green;
    return land(P) + bush(165, 744, 30, dk(P.top === P.a ? P.b : P.top, .12)) + tree(62, 746, 52, P.a) + tree(1052, 748, 34, P.c) + pine(1130, 750, 150, P.b) + stone(560, 812, 26) + stone(626, 822, 20); };

  // each collection keeps its own idea, redrawn simply
  const COL = {
    science: { feet: BENCH, draw: () => bench() + flask(105, 744, 190, '#BCCE17') + rack(250, 744, ['#F08F92', '#F6E089']) + rack(950, 744, ['#705196', '#71B2F1']) + flask(1092, 744, 175, '#E26B2F') },
    build: { fam: 'yellow', draw: P => land(P) + crane(96, 768, 128, 240) + stack(470, 786, 34, ['#BCCE17', '#71B2F1']) + stack(1010, 766, 50, ['#71B2F1', '#F08F92']) + cube(1080, 768, 40, '#BCCE17') + cone(1150, 790, 46) },
    math: { fam: 'peach', noFriends: true, draw: P => land(P) + abacus(120, 762, 170, 170) + ball(760, 744, 26, '#71B2F1') + shadow(766, 770, 26) + pyramid(880, 770, 110, 100, '#2A856C') + stack(1030, 772, 54, ['#F6E089', '#705196']) + cube(1120, 786, 40, '#E26B2F') },
    nature: { fam: 'lime', draw: P => land(P) + flower(60, 762, 200, '#E26B2F') + flower(150, 770, 130, '#F08F92') + bush(250, 770, 26, '#BCCE17') + flower(1040, 770, 125, '#FAF0E6', '#F6E089') + flower(1128, 762, 190, '#705196') },
    world: { fam: 'yellow', draw: P => land(P) + tree(60, 750, 50, '#E26B2F') + house(170, 768, 62, '#E26B2F', '#705196') + pine(270, 760, 110, '#2A856C') + pyramid(930, 768, 120, 100, '#E26B2F') + flower(1050, 772, 110, '#F08F92') + tree(1140, 752, 40, '#F5A442') },
    body: { fam: 'peach', draw: P => land(P) + tree(60, 750, 50, '#F08F92') + heart(150, 772, 70, '#E26B2F') + shadow(160, 772, 50) + fruit(1060, 772, 34, '#BCCE17') + tree(1140, 752, 44, '#E26B2F') },
  };
  window.ICA_SCENERY = { strip, COL, FAM, FEET, svg: inner => '<svg class="strip" aria-hidden="true" viewBox="0 0 1194 834" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">' + inner + '</svg>' };
})();
