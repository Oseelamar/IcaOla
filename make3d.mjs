// Builds 3d/index.html, the Perspective (3D) version, from the flat prototype (index.html).
// The 3D pictures are drawn here, at build time, so every screen opens already in 3D.
// Run after build.mjs:  node make3d.mjs
import fs from 'fs';
import { bridgeScene, streamScene, cards, option, cel } from './3d/art3d.mjs';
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

// The paper bridge: books with covers, spines and page edges; paper you can see is folded.
for (const k of ['meet', 'guess', 'result']) {
  A.stage[k].wide = bridgeScene(A.stage[k].wide, 1194, .1, -250);
  A.stage[k].tall = bridgeScene(A.stage[k].tall, 640, .07, -250);
}
Object.assign(A.obj, cards);
for (const k of ['flat', 'bent', 'fell', 'folds', 'two', 'gap']) A.opt[k] = option(A.opt[k]);
// The dog's stream: grassy banks with a cliff down to water that runs back.
for (const k of ['mstory', 'mres']) {
  A.stage[k].wide = streamScene(A.stage[k].wide, 1194);
  A.stage[k].tall = streamScene(A.stage[k].tall, 640, .08);
}
A.obj['act-stream'] = inner(A.obj['act-stream'], b => streamScene(b, 200, .17, -70));
for (const k of ['stones', 'raft', 'plank']) A.opt[k] = inner(A.opt[k], b => streamScene(b, 200, .17, -70));

// The pictures in the round buttons (Home, Explorers) and the scenery: clean two-tone shading, a ground shadow.
for (const k of ['explorers', 'discover', 'create', 'stories', 'club', 'roam', 'science', 'build', 'math', 'world', 'nature', 'body'])
  A.obj[k] = cel(A.obj[k], { key: k, bg: ['create', 'roam', 'build', 'world', 'nature'].includes(k) ? A.bg[k] : null });
for (const k of ['left', 'right', 'cloud', 'cloudW', 'trail', 'yard', 'desk', 'balloon'])
  if (A.scene[k]) A.scene[k] = cel(A.scene[k], { key: 'sc' + k, min: 10 });

s = s.slice(0, i) + JSON.stringify(A) + s.slice(j);
s = s.replace('<title>ICA OLA tablet app</title>', '<title>ICA OLA tablet app, with perspective</title>')
  .replace(/<meta name="claude:search" content="[^"]*">/, '<meta name="claude:search" content="Clickable prototype of the ICA OLA kids tablet app with depth: key pictures drawn in perspective, raised buttons.">')
  .replace('</head>', '<link rel="stylesheet" href="3d.css"></head>');
fs.mkdirSync(new URL('3d/', D), { recursive: true });
fs.writeFileSync(new URL('3d/index.html', D), s);
console.log('3d/index.html', (s.length / 1024).toFixed(0) + ' KB');
