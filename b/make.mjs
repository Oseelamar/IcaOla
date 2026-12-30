// ICA OLA — Style B, "Clay world". Builds b/index.html from the client's own art in ../index.html.
// Run: node b/make.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const src = fs.readFileSync(path.join(here, '../index.html'), 'utf8');
const i = src.indexOf('const A=') + 8; let d = 0, j = i;
for (; j < src.length; j++) { if (src[j] === '{') d++; else if (src[j] === '}') { d--; if (!d) break; } }
const A = JSON.parse(src.slice(i, j + 1));

const art = {
  face: A.face, fbg: A.fbg,
  dog: A.scene.dog, baby: A.scene.baby, rascal: A.scene.rascal, carry: A.scene.carry, group: A.scene.group,
  paper: A.items.paper, books: A.items.books, tape: A.items.tape, cars: A.items.cars,
  step2: A.obj['step-2'], step3: A.obj['step-3'], step4: A.obj['step-4'], step5: A.obj['step-5'],
  bridge: A.obj['act-bridge'],
  places: Object.fromEntries(['explorers', 'discover', 'create', 'stories', 'club', 'roam'].map(k => [k, A.obj[k]])),
};
const tpl = fs.readFileSync(path.join(here, 'app.html'), 'utf8');
fs.writeFileSync(path.join(here, 'index.html'), tpl.replace('/*ART*/{}', JSON.stringify(art)));
console.log('b/index.html', Math.round(fs.statSync(path.join(here, 'index.html')).size / 1024), 'KB');
