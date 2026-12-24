// ICA OLA — Perspective (3D) layer. Adds depth to the flat prototype without changing its art, layout or colours.
// 1. Every piece of art gets clay-style light and shade (a lit top edge, a shaded lower edge) and a thick edge of its own colour.
// 2. Every button and card gets a lip in a darker shade of its own colour (see 3d.css).
// 3. Things tilt in perspective toward the pointer.
{
const NS = 'http://www.w3.org/2000/svg';

// Shared filters. "clay" rounds each flat shape; it keeps the shape's own colour and only adds light and shade inside it.
document.body.insertAdjacentHTML('afterbegin', `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<filter id="clay" primitiveUnits="objectBoundingBox" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">
  <feGaussianBlur in="SourceAlpha" stdDeviation="0.035" result="b"/>
  <feOffset in="b" dx="-0.025" dy="-0.09" result="up"/>
  <feComposite in="SourceAlpha" in2="up" operator="out" result="low"/>
  <feFlood flood-color="#231F20" flood-opacity=".22"/><feComposite in2="low" operator="in" result="shade"/>
  <feOffset in="b" dx="0.03" dy="0.08" result="dn"/>
  <feComposite in="SourceAlpha" in2="dn" operator="out" result="top"/>
  <feFlood flood-color="#FFFFFF" flood-opacity=".38"/><feComposite in2="top" operator="in" result="lit"/>
  <feMerge result="m"><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="lit"/></feMerge>
  <feComposite in="m" in2="SourceAlpha" operator="in"/>
</filter>
</defs></svg>`);

// A darker shade of a colour, used for the thick edge under each shape and button.
const rgb = s => {
  s = (s || '').trim();
  if (s[0] === '#') { if (s.length === 4) s = '#' + [...s.slice(1)].map(c => c + c).join(''); const n = parseInt(s.slice(1, 7), 16); return [n >> 16, n >> 8 & 255, n & 255]; }
  const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null;
  const p = m[1].split(/[ ,/]+/).map(Number); if (p.length > 3 && p[3] === 0) return null; return p.slice(0, 3);
};
const hex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const darker = s => {
  const c = rgb(s); if (!c) return null;
  const light = (c[0] + c[1] + c[2]) / 765;
  // whites and creams get a warm grey edge; colours get their own deeper tone
  if (light > .9) return hex(c.map((v, i) => v * [.9, .87, .83][i]));
  return hex(c.map(v => v * .74));
};

// Buttons and cards: give each a lip in a darker shade of its own background.
const LIPPED = '.disc,.round,.go,.listen,.act,.next,.did,.lbtn,.sheet,.go .play,.step .big,.sx .pill,.sx .fact,.orb .coin,.tick,.chip,.vers';
const lip = root => [...root.querySelectorAll(LIPPED), ...root.querySelectorAll('button')].forEach(el => {
  if (el.dataset.lip) return;
  if (!el.matches(LIPPED)) { if (!rgb(getComputedStyle(el).backgroundColor)) return; el.classList.add('lp3'); }
  el.dataset.lip = 1;
  // highlights need a positioned parent; never change one that is already placed by the prototype
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  let bg = getComputedStyle(el).backgroundColor;
  if (!rgb(bg)) bg = getComputedStyle(el.parentElement).backgroundColor;
  el.style.setProperty('--lc', darker(rgb(bg) ? bg : '#ffffff') || '#E4D5C5');
});

// Art: give each flat shape volume, and the whole piece a thick edge of its own colours.
const SHAPES = 'path,rect,circle,ellipse,polygon';
const ART = '.disc svg,.pic svg,.step .big svg,.one .big svg,.pal svg,.wl svg,.wr svg,.lart svg,.medal svg,.orb .badge svg,.podbox svg,.award svg,.sheet2 .grp svg,.sheet2 .ballr svg,.world>svg.band,.sx .st,.sx .it svg';
const solid = el => { const f = el.getAttribute('fill') || el.style.fill || getComputedStyle(el).fill; return f && f !== 'none' && !/url\(/.test(f); };
const shape = (svg, depth) => {
  if (svg.dataset.d3) return;
  // wait until the picture is actually on screen (hidden or not yet laid out: try again later)
  const box = svg.getBoundingClientRect(); if (!box.width || !box.height) return;
  svg.dataset.d3 = 1;
  const vb = svg.viewBox && svg.viewBox.baseVal; if (!vb || !vb.width) return;
  const W = vb.width, H = vb.height, isScene = W / H > 1.4 || W > 700;
  const leaves = [...svg.querySelectorAll(SHAPES)];
  const keep = [];
  for (const el of leaves) {
    if (el.closest('defs,clipPath,mask,pattern') || !solid(el)) continue;
    let b; try { b = el.getBBox(); } catch (e) { continue; }
    if (!b.width || !b.height) continue;
    // a shape's size on the artwork, in viewBox units (approximate: includes its own scale)
    // (uses the drawing's own transform attributes, so entrance animations don't fool it)
    let k = 1;
    for (let p = el; p && p !== svg; p = p.parentNode) {
      const t = p.transform && p.transform.baseVal && p.transform.baseVal.consolidate();
      if (t) k *= Math.hypot(t.matrix.a, t.matrix.b);
    }
    const w = b.width * k, h = b.height * k;
    // skip full backgrounds and hair-thin pieces
    if (w > W * .92 && h > H * .92) continue;
    if (Math.min(w, h) < Math.min(W, H) * (isScene ? .012 : .035)) continue;
    keep.push(el);
  }
  // Thick edge: a copy of the art in deeper tones, set just below it (objects only, not whole scenes).
  if (depth && !isScene) {
    const t = H * depth, g = document.createElementNS(NS, 'g');
    g.setAttribute('transform', `translate(0 ${t})`); g.setAttribute('aria-hidden', 'true'); g.classList.add('edge3d');
    for (const n of [...svg.childNodes]) {
      if (n.nodeType !== 1 || /^(defs|title|desc|style)$/i.test(n.tagName)) continue;
      const c = n.cloneNode(true);
      // drop background rectangles from the copy
      const list = [c, ...c.querySelectorAll('*')];
      for (const e of list) {
        if (!e.getAttribute) continue;
        if (e.tagName === 'rect' && +e.getAttribute('width') >= W * .92 && +e.getAttribute('height') >= H * .92) { e.remove(); continue; }
        for (const a of ['fill', 'stroke']) { const v = e.getAttribute(a); if (v && v !== 'none' && !/url/.test(v)) { const d = darker(v); if (d) e.setAttribute(a, d); } }
        e.removeAttribute('class'); e.removeAttribute('id');
      }
      g.appendChild(c);
    }
    svg.insertBefore(g, svg.firstChild);
  }
  for (const el of keep) el.setAttribute('filter', 'url(#clay)');
};
// Small icons inside buttons stay crisp and flat.
const ICON = '.round svg,.play svg,.next svg,.did svg,.lbtn svg,.pill svg,.fact svg,.tick svg,.chip svg,.listen svg,.ck svg,.lp3 svg,.dots svg,.logo svg,.warn svg';
const art = root => root.querySelectorAll('#app svg').forEach(svg => {
  if (svg.matches(ICON) || svg.closest('defs')) return;
  if (svg.querySelectorAll(SHAPES).length < 2 && !svg.matches(ART)) return;
  const inDisc = svg.closest('.disc,.pal,.wl,.wr,.medal,.award,.grp,.ballr,.badge');
  shape(svg, inDisc ? .035 : 0);
});

// Tilt in perspective toward the pointer.
const TILT = '.pick .disc,.act,.step .big';
let tilted = null;
addEventListener('pointermove', e => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const t = e.target.closest && e.target.closest('.pick,.act,.step .pin');
  const el = t && (t.matches('.pick') ? t.querySelector('.disc') : t.matches('.pin') ? t.querySelector('.big') : t);
  if (tilted && tilted !== el) { tilted.style.removeProperty('--rx'); tilted.style.removeProperty('--ry'); tilted.classList.remove('tilt'); }
  tilted = el || null; if (!el) return;
  const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  el.classList.add('tilt'); el.style.setProperty('--ry', (x * 18).toFixed(1) + 'deg'); el.style.setProperty('--rx', (-y * 18).toFixed(1) + 'deg');
}, { passive: true });

// Apply to whatever the prototype draws, now and on every new screen.
const app = document.getElementById('app') || document.body;
let queued = false;
const run = () => {
  queued = false; lip(document); art(document);
  document.querySelectorAll('.pick').forEach(p => { if (!p.dataset.pos) { p.dataset.pos = 1; if (getComputedStyle(p).position === 'static') p.style.position = 'relative'; } });
};
new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(run); } }).observe(document.body, { childList: true, subtree: true });
run(); setInterval(run, 1200);
}
