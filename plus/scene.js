// ICA OLA, improved 3D version: the meadow scene behind home and the six places.
// Flat illustrated layers (far hills, trees, ground, a walking path, flowers) in brand colours.
// Each layer can slide sideways at its own speed, so when the friend walks the world moves past.
window.ICA_SCENE = (() => {
  const W = 1194, H = 834, L = -420, R = W + 420; // drawn wider than the screen so it can slide
  const rnd = s => { let x = s; return () => { x = (x * 9301 + 49297) % 233280; return x / 233280; }; };
  const C = { cream: '#FAF0E6', sky: '#ACCEEF', lime: '#BCCE17', limeL: '#D8E595', limeLL: '#E8EFB8', green: '#2A856C', greenL: '#6BA693',
    orange: '#E26B2F', yellow: '#F6E089', pink: '#F08F92', purple: '#705196', navy: '#003F85', blue: '#71B2F1', amber: '#F5A442' };

  // ---------- small pieces ----------
  // the brand's two trees, given depth: lit on the top left, shaded on the bottom right, a soft shadow on the ground.
  // Both keep their see-through hole.
  const hx = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mixc = (a, b, t) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const dkc = (c, t = .22) => mixc(c, '#0B2747', t), ltc = (c, t = .3) => mixc(c, '#FFFFFF', t);
  let tid = 0; const n1 = v => +v.toFixed(1);
  const circ = (cx, cy, r) => 'M' + n1(cx - r) + ' ' + n1(cy) + 'a' + n1(r) + ' ' + n1(r) + ' 0 1 0 ' + n1(2 * r) + ' 0a' + n1(r) + ' ' + n1(r) + ' 0 1 0 ' + n1(-2 * r) + ' 0Z';
  const groundShadow = (x, y, rx) => '<ellipse cx="' + n1(x) + '" cy="' + n1(y) + '" rx="' + n1(rx) + '" ry="' + n1(rx * .2) + '" fill="#0B2747" fill-opacity=".13"/>';
  // ring tree: a round crown with a big round hole, on a straight trunk
  const ringTree = (x, y, s, crown, trunk) => { const R = 46 * s, cy = y - 96 * s, r = R * .38, k = 'tr' + (++tid), tw = R * .3;
    const d = circ(x, cy, R) + circ(x, cy, r);
    return groundShadow(x + R * .25, y, R * 1.05)
      + '<rect x="' + n1(x - tw / 2) + '" y="' + n1(cy + R * .7) + '" width="' + n1(tw) + '" height="' + n1(y - cy - R * .7) + '" fill="' + trunk + '"/>'
      + '<rect x="' + n1(x + tw * .05) + '" y="' + n1(cy + R * .7) + '" width="' + n1(tw * .45) + '" height="' + n1(y - cy - R * .7) + '" fill="' + dkc(trunk) + '"/>'
      + '<clipPath id="' + k + '"><path d="' + d + '" clip-rule="evenodd"/></clipPath>'
      + '<path d="' + d + '" fill-rule="evenodd" fill="' + dkc(crown) + '"/>'
      + '<g clip-path="url(#' + k + ')"><path d="' + d + '" fill-rule="evenodd" fill="' + crown + '" transform="translate(' + n1(-R * .13) + ' ' + n1(-R * .15) + ')"/>'
      + '<circle cx="' + n1(x - R * .5) + '" cy="' + n1(cy - R * .5) + '" r="' + n1(R * .13) + '" fill="' + ltc(crown, .4) + '"/></g>'; };
  // pine: a round top over three widening layers, with a round hole near the top
  const holePine = (x, y, s, col) => { const u = 150 * s / 262, X = v => n1(x + (v - 128) * u), Y = v => n1(y - (337 - v) * u), k = 'tp' + (++tid);
    const out = 'M' + X(43) + ' ' + Y(337) + 'L' + X(73) + ' ' + Y(270) + 'H' + X(43) + 'L' + X(73) + ' ' + Y(203) + 'H' + X(43) + 'L' + X(77) + ' ' + Y(116)
      + 'A' + n1(54 * u) + ' ' + n1(54 * u) + ' 0 0 1 ' + X(179) + ' ' + Y(116) + 'L' + X(213) + ' ' + Y(203) + 'H' + X(183) + 'L' + X(213) + ' ' + Y(270) + 'H' + X(183) + 'L' + X(213) + ' ' + Y(337) + 'Z';
    const d = out + circ(x, y - (337 - 142) * u, 37 * u);
    return groundShadow(x + 20 * u, y, 100 * u)
      + '<clipPath id="' + k + '"><path d="' + d + '" clip-rule="evenodd"/></clipPath><path d="' + d + '" fill-rule="evenodd" fill="' + col + '"/>'
      + '<g clip-path="url(#' + k + ')"><rect x="' + n1(x + 6 * u) + '" y="' + n1(y - 300 * u) + '" width="' + n1(120 * u) + '" height="' + n1(300 * u) + '" fill="' + dkc(col) + '"/>'
      + [203, 270].map(v => '<rect x="' + X(30) + '" y="' + Y(v) + '" width="' + n1(200 * u) + '" height="' + n1(9 * u) + '" fill="#0B2747" fill-opacity=".14"/>').join('')
      + '<circle cx="' + n1(x - 10 * u) + '" cy="' + n1(y - (337 - 142) * u) + '" r="' + n1(37 * u) + '" fill="none" stroke="#0B2747" stroke-opacity=".16" stroke-width="' + n1(9 * u) + '" transform="translate(' + n1(-6 * u) + ' ' + n1(-7 * u) + ')"/>'
      + '<circle cx="' + X(98) + '" cy="' + Y(96) + '" r="' + n1(9 * u) + '" fill="' + ltc(col, .35) + '"/></g>'; };
  const tree = (x, y, s, kind) => '<g class="sw" style="transform-origin:' + x + 'px ' + y + 'px;animation-duration:' + (4.5 + s) + 's">'
    + (kind === 'pine' ? holePine(x, y, s, C.green) : kind === 'lime' ? ringTree(x, y, s, C.lime, C.green) : ringTree(x, y, s, C.green, '#1D735C')) + '</g>';
  const bush = (x, y, s, fl) => '<g><circle cx="' + (x - 26 * s) + '" cy="' + (y - 16 * s) + '" r="' + 22 * s + '" fill="' + C.greenL + '"/><circle cx="' + (x + 24 * s) + '" cy="' + (y - 14 * s) + '" r="' + 20 * s + '" fill="' + C.greenL + '"/>'
    + '<circle cx="' + x + '" cy="' + (y - 28 * s) + '" r="' + 28 * s + '" fill="#86B6A4"/><rect x="' + (x - 46 * s) + '" y="' + (y - 14 * s) + '" width="' + 92 * s + '" height="' + 14 * s + '" fill="#86B6A4"/>'
    + (fl ? [[-20, -30], [8, -40], [26, -20], [-34, -12]].map(([dx, dy], i) => '<circle cx="' + (x + dx * s) + '" cy="' + (y + dy * s) + '" r="' + 5 * s + '" fill="' + [C.pink, C.yellow, '#fff', C.pink][i] + '"/>').join('') : '') + '</g>';
  const flower = (x, y, s, col, d) => '<g class="fl" style="transform-origin:' + x + 'px ' + y + 'px;animation-delay:-' + d + 's">'
    + '<path d="M' + x + ' ' + y + 'q' + 3 * s + ' ' + -14 * s + ' 0 ' + -26 * s + '" stroke="' + C.green + '" stroke-width="' + 3 * s + '" stroke-linecap="round" fill="none"/>'
    + '<path d="M' + x + ' ' + (y - 10 * s) + 'q' + 10 * s + ' ' + -8 * s + ' ' + 12 * s + ' ' + -2 * s + 'q' + -6 * s + ' ' + 6 * s + ' ' + -12 * s + ' ' + 2 * s + 'z" fill="' + C.greenL + '"/>'
    + [0, 72, 144, 216, 288].map(a => '<circle cx="' + (x + Math.sin(a * Math.PI / 180) * 7 * s).toFixed(1) + '" cy="' + (y - 26 * s - Math.cos(a * Math.PI / 180) * 7 * s).toFixed(1) + '" r="' + 5.5 * s + '" fill="' + col + '"/>').join('')
    + '<circle cx="' + x + '" cy="' + (y - 26 * s) + '" r="' + 4.5 * s + '" fill="' + (col === C.yellow ? C.orange : C.yellow) + '"/></g>';
  const tuft = (x, y, s, col) => '<path d="M' + (x - 9 * s) + ' ' + y + 'q' + 2 * s + ' ' + -9 * s + ' ' + -3 * s + ' ' + -15 * s + 'q' + 7 * s + ' ' + 4 * s + ' ' + 8 * s + ' ' + 11 * s + 'q' + 1 * s + ' ' + -10 * s + ' ' + 6 * s + ' ' + -16 * s + 'q' + 2 * s + ' ' + 9 * s + ' ' + 0 + ' ' + 15 * s + 'q' + 4 * s + ' ' + -6 * s + ' ' + 10 * s + ' ' + -8 * s + 'q' + -3 * s + ' ' + 6 * s + ' ' + -2 * s + ' ' + 13 * s + 'z" fill="' + col + '"/>';

  // ---------- a signature for each place, so every place feels like its own spot ----------
  const props = {
    home: (x, y) => '<g><rect x="' + (x - 40) + '" y="' + (y - 58) + '" width="80" height="58" rx="6" fill="#fff"/><path d="M' + (x - 52) + ' ' + (y - 54) + 'L' + x + ' ' + (y - 98) + 'L' + (x + 52) + ' ' + (y - 54) + 'Z" fill="' + C.orange + '"/>'
      + '<rect x="' + (x + 18) + '" y="' + (y - 100) + '" width="13" height="26" fill="' + C.orange + '"/><rect x="' + (x - 10) + '" y="' + (y - 34) + '" width="20" height="34" rx="10" fill="' + C.navy + '"/>'
      + '<circle cx="' + (x - 26) + '" cy="' + (y - 34) + '" r="8" fill="' + C.yellow + '"/><circle cx="' + (x + 26) + '" cy="' + (y - 34) + '" r="8" fill="' + C.yellow + '"/>'
      + [0, 1, 2].map(i => '<circle class="smoke" cx="' + (x + 24) + '" cy="' + (y - 108) + '" r="' + (7 + i * 2) + '" fill="#fff" style="animation-delay:-' + i * 1.2 + 's"/>').join('') + '</g>',
    explorers: (x, y) => '<g><path d="M' + (x - 58) + ' ' + y + 'L' + x + ' ' + (y - 86) + 'L' + (x + 58) + ' ' + y + 'Z" fill="' + C.orange + '"/><path d="M' + x + ' ' + (y - 86) + 'L' + (x + 58) + ' ' + y + 'H' + x + 'Z" fill="#C5581F"/>'
      + '<path d="M' + (x - 14) + ' ' + y + 'L' + x + ' ' + (y - 40) + 'L' + (x + 14) + ' ' + y + 'Z" fill="' + C.navy + '"/>'
      + '<rect x="' + (x + 90) + '" y="' + (y - 130) + '" width="5" height="130" rx="2" fill="' + C.navy + '"/><path class="flg" style="transform-origin:' + (x + 95) + 'px ' + (y - 128) + 'px" d="M' + (x + 95) + ' ' + (y - 128) + 'h46l-12 16l12 16h-46z" fill="' + C.pink + '"/></g>',
    discover: (x, y) => '<g><ellipse cx="' + x + '" cy="' + (y - 6) + '" rx="96" ry="22" fill="' + C.blue + '"/><ellipse cx="' + (x - 14) + '" cy="' + (y - 10) + '" rx="58" ry="10" fill="' + C.sky + '"/>'
      + '<ellipse class="rip" cx="' + (x + 30) + '" cy="' + (y - 4) + '" rx="14" ry="3" stroke="#fff" stroke-width="2" fill="none"/>'
      + [-80, -70, 74, 84].map((d, i) => '<path class="fl" style="transform-origin:' + (x + d) + 'px ' + y + 'px;animation-delay:-' + i + 's" d="M' + (x + d) + ' ' + y + 'v-' + (40 + i * 6) + '" stroke="' + C.green + '" stroke-width="4" stroke-linecap="round"/><rect x="' + (x + d - 4) + '" y="' + (y - 52 - i * 6) + '" width="8" height="18" rx="4" fill="#A2541D"/>').join('') + '</g>',
    create: (x, y) => '<g><path d="M' + (x - 34) + ' ' + y + 'L' + (x - 8) + ' ' + (y - 112) + 'M' + (x + 34) + ' ' + y + 'L' + (x + 8) + ' ' + (y - 112) + 'M' + x + ' ' + (y - 100) + 'V' + (y - 8) + '" stroke="' + C.orange + '" stroke-width="6" stroke-linecap="round"/>'
      + '<rect x="' + (x - 44) + '" y="' + (y - 104) + '" width="88" height="66" rx="6" fill="#fff"/><circle cx="' + (x - 18) + '" cy="' + (y - 80) + '" r="10" fill="' + C.pink + '"/><circle cx="' + (x + 10) + '" cy="' + (y - 64) + '" r="13" fill="' + C.blue + '"/><circle cx="' + (x + 22) + '" cy="' + (y - 88) + '" r="7" fill="' + C.yellow + '"/></g>',
    stories: (x, y) => '<g>' + tree(x, y, 1.15, 'round') + '<path d="M' + (x + 30) + ' ' + (y - 112) + 'V' + (y - 44) + 'M' + (x + 62) + ' ' + (y - 104) + 'V' + (y - 44) + '" stroke="' + C.navy + '" stroke-width="2.5"/>'
      + '<g class="swg" style="transform-origin:' + (x + 46) + 'px ' + (y - 108) + 'px"><path d="M' + (x + 30) + ' ' + (y - 108) + 'V' + (y - 42) + 'M' + (x + 62) + ' ' + (y - 108) + 'V' + (y - 42) + '" stroke="' + C.navy + '" stroke-width="2.5"/><rect x="' + (x + 24) + '" y="' + (y - 44) + '" width="44" height="8" rx="4" fill="' + C.orange + '"/></g></g>',
    club: (x, y) => '<g><rect x="' + (x - 120) + '" y="' + (y - 120) + '" width="6" height="120" rx="3" fill="' + C.navy + '"/><rect x="' + (x + 114) + '" y="' + (y - 120) + '" width="6" height="120" rx="3" fill="' + C.navy + '"/>'
      + '<g class="bnt" style="transform-origin:' + x + 'px ' + (y - 118) + 'px"><path d="M' + (x - 117) + ' ' + (y - 118) + 'Q' + x + ' ' + (y - 70) + ' ' + (x + 117) + ' ' + (y - 118) + '" stroke="' + C.navy + '" stroke-width="2" fill="none"/>'
      + [-90, -54, -18, 18, 54, 90].map((d, i) => { const yy = y - 118 + 48 * (1 - (d / 117) ** 2) * .98; return '<path d="M' + (x + d - 12) + ' ' + (yy - 2) + 'h24l-12 22z" fill="' + [C.orange, C.yellow, C.blue, C.pink, C.lime, C.purple][i] + '"/>'; }).join('') + '</g></g>',
    roam: (x, y) => '<g><rect x="' + (x - 4) + '" y="' + (y - 120) + '" width="8" height="120" rx="3" fill="#A2541D"/><path d="M' + (x - 2) + ' ' + (y - 112) + 'h62l14 14l-14 14h-62z" fill="' + C.amber + '"/><path d="M' + (x + 2) + ' ' + (y - 74) + 'h-58l-14 13l14 13h58z" fill="' + C.blue + '"/></g>',
  };

  // ---------- the whole scene ----------
  const build = (place) => {
    const r = rnd(place.length * 97 + 13);
    // far: soft blue hills, high at the sides, low in the middle
    let far = '<path d="M' + L + ' 700V560C-200 520 -60 500 60 540C150 570 230 600 330 625C450 650 560 668 640 660C760 650 860 618 960 586C1060 556 1160 520 1260 532C1400 548 1500 520 ' + R + ' 540V700Z" fill="' + C.sky + '" opacity=".55"/>'
      + '<path d="M' + L + ' 710V600C-160 580 -20 570 110 610C220 642 330 660 470 670C600 678 700 676 820 664C930 650 1040 622 1150 608C1280 592 1420 600 ' + R + ' 590V710Z" fill="' + C.limeL + '" opacity=".7"/>';
    // mid: hill line with brand trees at the sides, a few small trees far away, bushes
    let mid = '<path d="M' + L + ' 834V640C-180 620 -40 620 80 646C220 676 380 690 600 690C820 690 980 672 1110 648C1240 626 1420 622 ' + R + ' 634V834Z" fill="' + C.limeLL + '"/>';
    mid += [[-130, 676, .7, 'round'], [-40, 664, .9, 'pine'], [70, 690, 1.05, 'lime'], [1110, 690, 1.05, 'pine'], [1200, 672, .8, 'round'], [1310, 680, .7, 'lime']].map(t => tree(...t)).join('');
    mid += [[330, 694, .38, 'round'], [372, 694, .3, 'lime'], [860, 692, .36, 'pine'], [900, 692, .3, 'round']].map(t => tree(...t)).join('');
    mid += bush(200, 712, .9, 1) + bush(1000, 712, .85, 1) + bush(-260, 706, .9, 0) + bush(1420, 706, .9, 1);
    const pk = props[place];
    if (pk) { const px = place === 'home' ? 440 : place === 'explorers' ? 1010 : place === 'club' ? 175 : 250, py = place === 'discover' || place === 'home' ? 694 : 674, sc = place === 'home' ? .72 : 1;
      mid += '<g transform="translate(' + px + ' ' + py + ') scale(' + sc + ') translate(' + -px + ' ' + -py + ')">' + pk(px, py) + '</g>'; }
    // ground: the meadow and the path the friend walks on
    const ground = '<path d="M' + L + ' 834V728C-100 716 200 708 600 710C1000 712 1300 718 ' + R + ' 726V834Z" fill="url(#gm)"/>'
      + '<path d="M' + L + ' 834V780C-60 766 260 758 600 758C940 758 1260 766 ' + R + ' 780V834Z" fill="#F7E7B4"/>'
      + '<path d="M' + L + ' 780C-60 766 260 758 600 758C940 758 1260 766 ' + R + ' 780" stroke="#fff" stroke-width="4" opacity=".7" fill="none"/>';
    // the path details, grass and flowers repeat every P pixels, so they can slide past forever
    const P = W; let det = '';
    for (let x = 30; x < P; x += 110 + r() * 50) det += '<ellipse cx="' + x.toFixed(0) + '" cy="' + (790 + r() * 26).toFixed(0) + '" rx="' + (10 + r() * 8).toFixed(0) + '" ry="4" fill="#EAD48C"/>';
    for (let x = 20; x < P; x += 70 + r() * 70) det += tuft(x, 742 + r() * 12, .8 + r() * .5, r() > .5 ? C.lime : '#ACBD05');
    const fc = [C.pink, C.yellow, '#fff', C.purple];
    for (let x = 40; x < P; x += 150 + r() * 120) det += flower(x, 748 + r() * 10, .8 + r() * .35, fc[Math.floor(r() * 4)], (r() * 3).toFixed(1));
    const slideL = '<g data-slide="1">' + [-P, 0, P].map(o => '<g transform="translate(' + o + ' 0)">' + det + '</g>').join('') + '</g>';
    const bf = '<g class="bfly"><g class="bw"><path d="M0 0c-10-14-22-8-16 2c-8 6 0 14 16-2z" fill="' + C.orange + '"/><path d="M0 0c10-14 22-8 16 2c8 6 0 14-16-2z" fill="' + C.amber + '"/></g></g>';
    return '<svg class="mdw" viewBox="0 0 ' + W + ' ' + H + '" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'
      + '<defs><linearGradient id="gm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3ECA9"/><stop offset="1" stop-color="' + C.limeL + '"/></linearGradient>'
      + '<linearGradient id="hz" x1="0" y1="0" x2="0" y2="1"><stop offset=".45" stop-color="' + C.sky + '" stop-opacity="0"/><stop offset=".8" stop-color="' + C.sky + '" stop-opacity=".35"/></linearGradient></defs>'
      + '<rect width="' + W + '" height="' + H + '" fill="url(#hz)"/>'
      + '<g transform="translate(0 70)">' + far + '</g><g class="midl" transform="translate(0 40)">' + mid + '</g>' + ground + slideL + bf + '</svg>';
  };
  return { build, feetY: 800, W, H, P: W, tree, ringTree, holePine, bush, flower, tuft, C };
})();
