// Builds 3d/index.html, the Perspective (3D) version, from the flat prototype (index.html).
// The 3D pictures are drawn here, at build time, so every screen opens already in 3D.
// Run after build.mjs:  node make3d.mjs
import fs from 'fs';
import { bridgeScene, streamScene, cards, option, cel, card3d } from './3d/art3d.mjs';
import { bridgeOpts, bridgeCards, whyScene, printScene } from './3d/bridge3d.mjs';
import { items as items3d, lay, table, toybox, icons, bridgeCar } from './3d/items3d.mjs';
const D = new URL('./', import.meta.url);
let s = fs.readFileSync(new URL('index.html', D), 'utf8');

// Pull out the prototype's picture data (const A={...};)
const i = s.indexOf('const A=') + 8;
let d = 0, j = i, str = false, esc = false;
for (; j < s.length; j++) {
  const ch = s[j];
  if (str) { if (esc) esc = false; else if (ch === '\\') esc = true; else if (ch === '"') str = false; continue; }
  if (ch === '"') str = true; else if (ch === '{') d++; else if (ch === '}' && !--d) { j++; break; }
}
const A = JSON.parse(s.slice(i, j));
const inner = (svg, fn) => svg.replace(/>(.*)<\/svg>/s, (m, b) => '>' + fn(b) + '</svg>');

// every flat toy car in every scene becomes a real 3D toy car
for (const k of Object.keys(A.stage)) {
  for (const [v, W] of [['wide', 1194], ['tall', 640]]) A.stage[k][v] = A.stage[k][v].replace(/(<g transform="translate\(([-\d.]+) [-\d.]+\) scale\([\d.]+\)">)<path d="M-26 -40A26 26 0 0 1 26 -40Z" fill="(#[0-9A-Fa-f]{6})"[\s\S]*?<\/g>/g,
    (m, open, x, col) => open + bridgeCar(col, Math.max(-16, Math.min(16, (x / W - .5) * -40))) + '</g>');
}
A.stage.print.wide = printScene(A.stage.print.wide); A.stage.print.tall = printScene(A.stage.print.tall);
A.stage.why.wide = whyScene(A.stage.why.wide, 1194); A.stage.why.tall = whyScene(A.stage.why.tall, 640);
// The paper bridge: books with covers, spines and page edges; paper you can see is folded.
for (const k of ['meet', 'guess', 'result']) {
A.stage[k].wide = bridgeScene(A.stage[k].wide, 1194, .1, -250);
  A.stage[k].tall = bridgeScene(A.stage[k].tall, 640, .07, -250);
}
Object.assign(A.obj, cards);
// The dog's stream: grassy banks with a cliff down to water that runs back.
for (const k of ['mstory', 'mres']) {
  A.stage[k].wide = streamScene(A.stage[k].wide, 1194);
  A.stage[k].tall = streamScene(A.stage[k].tall, 640, .08);
}
A.obj['act-stream'] = inner(A.obj['act-stream'], b => streamScene(b, 200, .17, -70));
for (const k of ['stones', 'raft', 'plank']) A.opt[k] = inner(A.opt[k], b => streamScene(b, 200, .17, -70));

// The pictures in the round buttons (Home, Explorers) and the scenery: clean two-tone shading, a ground shadow.
for (const k of ['explorers', 'discover', 'create', 'stories', 'club', 'roam', 'science', 'build', 'math', 'world', 'nature', 'body'])
  A.obj[k] = icons[k] ? icons[k](A.obj[k]) : cel(A.obj[k], { key: k, bg: ['create', 'roam', 'build', 'world', 'nature'].includes(k) ? A.bg[k] : null });
// Every other activity picture gets the same depth as the paper bridge one.
for (const k of Object.keys(A.obj)) if (/^(act-|step-)/.test(k) && !(k in cards) && k !== 'act-stream') A.obj[k] = card3d(A.obj[k], k);
// Scenery, characters, profile faces, things-you-need pictures and every scene: two-tone shading,
// characters and props get a ground shadow.
for (const k of Object.keys(A.scene)) A.scene[k] = cel(A.scene[k], { key: 'sc' + k, min: 10, sprites: !/^(cloud|cloudW|rays|raysW|raysO|beams|spark|star5|bunting|rb_)/.test(k) });
for (const k of Object.keys(A.face)) A.face[k] = cel(A.face[k], { key: 'f' + k });
const TOP = new Set();
for (const k in items3d) if (A.items[k]) { A.items[k] = items3d[k](); TOP.add(k); }
for (const k of ['clips', 'news', 'foil', 'sticks']) if (A.items[k]) { A.items[k] = lay(A.items[k]); TOP.add(k); }
for (const k of Object.keys(A.items)) if (!TOP.has(k)) A.items[k] = cel(A.items[k], { key: 'it' + k, min: 12 });
// Paper bridge small pictures: one look everywhere (drawn last so nothing else touches them)
for (const k in bridgeOpts) A.opt[k] = bridgeOpts[k]();
for (const k in bridgeCards) A.obj[k] = bridgeCards[k]();
// Before you start: the table and the toy box, seen from above
for (const v of ['wide', 'tall']) { let r = A.stage.ready && A.stage.ready[v]; if (typeof r !== 'string') continue;
  r = r.replace(/(<g class="dt"><g transform="[^"]*">)<rect x="-104"[^>]*\/><rect x="-88"[^>]*\/><rect x="72"[^>]*\/>/, (m, a) => a + table());
  r = r.replace(/(<g class="db"><g transform="[^"]*">)[\s\S]*?rx="16" stroke="#003F85" stroke-width="12" fill="none"\/>/, (m, a) => a + toybox());
  A.stage.ready[v] = r; }
for (const k of Object.keys(A.opt)) A.opt[k] = cel(A.opt[k], { key: 'o' + k, min: 12, sprites: true });
for (const k of Object.keys(A.stage)) for (const v of ['wide', 'tall']) if (typeof A.stage[k][v] === 'string') A.stage[k][v] = cel(A.stage[k][v], { key: 'st' + k + v[0], min: 18, sprites: true });
for (const k of ['leap', 'bridge', 'star', 'swap']) if (typeof A[k] === 'string') A[k] = cel(A[k], { key: k, min: 12, sprites: true });

s = s.slice(0, i) + JSON.stringify(A) + s.slice(j);
s = s.replace('<title>ICA OLA tablet app</title>', '<title>ICA OLA tablet app, with perspective</title>')
  .replace(/<meta name="claude:search" content="[^"]*">/, '<meta name="claude:search" content="Clickable prototype of the ICA OLA kids tablet app with depth: key pictures drawn in perspective, raised buttons.">')
  .replace('</head>', '<link rel="stylesheet" href="3d.css"></head>');
fs.mkdirSync(new URL('3d/', D), { recursive: true });
fs.writeFileSync(new URL('3d/index.html', D), s);
console.log('3d/index.html', (s.length / 1024).toFixed(0) + ' KB');
