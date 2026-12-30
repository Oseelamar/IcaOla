// ICA OLA, improved 3D version. Built from 3d/index.html, which stays as it is.
// Adds living backgrounds, characters that move part by part, glassy CTA buttons,
// a small activity progress bar and clearer words. Run: node plus/make.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const V = Date.now().toString(36); // new on every build, so browsers fetch fresh files
let s = fs.readFileSync(path.join(here, '../3d/index.html'), 'utf8');

// clearer words for 5-year-olds (each old line must exist exactly as written)
const words = [
  ['Can it hold your toy cars?', 'Can paper hold your toy cars? Let’s find out!'],
  ["Got them'", "I found them!'"],
  ['What did you see?', 'What happened to your bridge?'],
  ['Why it worked', 'Why did it work?'],
  ['Flat paper bends. Folded paper is strong.', 'Folds make paper strong. Flat paper bends.'],
  ['What could you change?', 'Try a new way'],
  ['What will you change?', 'Pick one thing to change.'],
  ['You earned a new badge!', 'You got a new badge!'],
  ['We saved your place.', 'We will keep your place.'],
];
for (const [a, b] of words) {
  const n = s.split(a).length - 1;
  if (!n) throw new Error('wording not found: ' + a);
  s = s.split(a).join(b);
}
s = s.replace('href="3d.css"', 'href="../3d/3d.css"><link rel="stylesheet" href="plus.css?v=' + V + '"')
  .replace('<title>', '<title>')
  .replace(/<\/body>/, '<script src="scene.js?v=' + V + '"></script><script src="dog.js?v=' + V + '"></script><script src="people.js?v=' + V + '"></script><script src="scenery.js?v=' + V + '"></script><script src="plus.js?v=' + V + '"></script></body>');
fs.writeFileSync(path.join(here, 'index.html'), s);
console.log('plus/index.html', Math.round(s.length / 1024), 'KB');
