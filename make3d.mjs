// Builds 3d/index.html: the flat prototype (index.html) with the Perspective (3D) layer from 3d/3d.css and 3d/3d.js.
// Run after build.mjs:  node make3d.mjs
import fs from 'fs';
const D = new URL('./', import.meta.url);
let s = fs.readFileSync(new URL('index.html', D), 'utf8');
s = s.replace('<title>ICA OLA tablet app</title>', '<title>ICA OLA tablet app, with perspective</title>')
  .replace(/<meta name="claude:search" content="[^"]*">/, '<meta name="claude:search" content="Clickable prototype of the ICA OLA kids tablet app with a 3D, toy-like look: chunky buttons, rounded clay-style art and perspective tilt.">')
  .replace('</head>', '<link rel="stylesheet" href="3d.css"></head>')
  .replace(/<\/body>(?![\s\S]*<\/body>)/, '<script src="3d.js"></script></body>');
fs.mkdirSync(new URL('3d/', D), { recursive: true });
fs.writeFileSync(new URL('3d/index.html', D), s);
console.log('3d/index.html', s.length);
