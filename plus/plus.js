// ICA OLA, improved 3D version. Runs on top of the 3D app:
// - living backgrounds and a meadow scene behind home and the six places
// - the new cast (cast.js) in place of the old characters, on every screen
// - a clean table in perspective on the step screens, a festive Hooray screen
(() => {
  const app = document.getElementById('app');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const route = () => { try { return cur || '' } catch (e) { return '' } };
  const NS = 'http://www.w3.org/2000/svg';

  // ---------- living backgrounds ----------
  const rgb = c => (c.match(/\d+/g) || [250, 240, 230]).slice(0, 3).map(Number);
  const mix = (c, k) => 'rgb(' + rgb(c).map(v => Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)).join(',') + ')';
  const cloud = (top, w, dur, delay, op) => '<i class="cl" style="top:' + top + 'vh;width:' + w + 'vw;opacity:' + op + ';animation-duration:' + dur + 's;animation-delay:-' + delay + 's">' + A.scene.cloud + '</i>';
  const birds = (top, dur, delay) => '<svg class="birds" style="width:70px;height:34px;top:' + top + 'vh;animation-duration:' + dur + 's;animation-delay:-' + delay + 's" width="70" height="34" viewBox="0 0 70 34">'
    + [[0, 10, 1], [26, 0, .8], [44, 18, .7]].map(([x, y, s]) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 8Q6 0 12 8Q18 0 24 8" stroke="#003F85" stroke-opacity=".45" stroke-width="3" stroke-linecap="round" fill="none"/></g>').join('') + '</svg>';
  const seeds = n => Array.from({ length: n }, (_, k) => { const r = x => { const v = Math.sin((k + 1) * x) * 43758.5; return v - Math.floor(v); };
    const s = 4 + r(3.1) * 7; return '<i class="seed" style="left:' + (r(7.7) * 100).toFixed(1) + '%;width:' + s.toFixed(1) + 'px;height:' + s.toFixed(1) + 'px;animation-duration:' + (14 + r(5.3) * 14).toFixed(1) + 's;animation-delay:-' + (r(9.9) * 28).toFixed(1) + 's"></i>'; }).join('');
  const hills = c => '<i class="hz a"><svg viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 170C140 120 260 140 380 160C520 110 660 105 800 150C930 115 1080 120 1200 150V300H0Z" fill="' + mix(c, -.05) + '"/></svg></i>'
    + '<i class="hz b"><svg viewBox="0 0 1200 300" preserveAspectRatio="none"><path d="M0 220C180 185 330 200 470 215C640 185 820 180 980 210C1080 195 1150 198 1200 205V300H0Z" fill="' + mix(c, -.09) + '"/></svg></i>';
  const plane = '<svg class="plane" style="height:34px" viewBox="0 0 64 34"><path d="M2 18L62 2L26 22Z" fill="#fff"/><path d="M26 22L62 2L34 32Z" fill="#E5EEF9"/><path d="M26 22L30 28L34 32Z" fill="#C4E0FD"/></svg>';
  const live = w => {
    if (w.querySelector(':scope>.live') || w.classList.contains('leap')) return;
    const c = getComputedStyle(w).backgroundColor, k = w.className;
    let h = '<i class="sheen"></i>';
    if (/\bdesk\b/.test(k)) {
      h += '<i class="ray" style="left:8%"></i><i class="ray" style="left:30%;animation-delay:-4s;width:8vw"></i>' + '';
    } else {
      const own = w.querySelector(':scope>.c1');
      h += '<i class="sun"></i>' + (own ? cloud(14, 7, 120, 40, .55) : cloud(8, 12, 95, 10, .9) + cloud(22, 8, 130, 70, .65) + cloud(4, 6, 160, 120, .5))
        + birds(own ? 10 : 15, 34, 6) + seeds(8) + (/\bsix\b/.test(k) ? hills(c) : '');
    }
    const el = document.createElement('div'); el.className = 'live'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = h;
    w.prepend(el);
  };

  // ---------- meadow scene behind home and the six places ----------
  // Hills, trees and the place's landmark stay still. Only the path, grass and flowers slide,
  // when the dog trots, so nothing ever passes behind a word.
  let meadow = null;
  const textRects = () => {
    const out = [], w = document.createTreeWalker(app, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode; if (!n.nodeValue.trim() || n.parentElement.closest('.world,svg')) continue;
      const r = document.createRange(); r.selectNodeContents(n); for (const b of r.getClientRects()) out.push(b); }
    return out;
  };
  const clearText = sv => {
    const T = textRects(), pad = 14;
    sv.querySelectorAll('.midl>g, .midl>g>g').forEach(e => {
      const b = e.getBoundingClientRect(); if (!b.width) return;
      if (T.some(t => b.left < t.right + pad && b.right > t.left - pad && b.top < t.bottom + pad && b.bottom > t.top - pad)) e.style.display = 'none';
    });
  };
  const meadowFor = w => {
    if (w.querySelector(':scope>.mdw')) return;
    const k = w.className.replace('world', '').trim();
    if (k && k !== 'trail') return;
    const [a, b] = route().split(':'), place = a === 'home' ? 'home' : a === 'place' ? b : a === 'col' ? 'explorers' : '';
    w.classList.add('meadow');
    w.insertAdjacentHTML('afterbegin', ICA_SCENE.build(place));
    const sv = w.querySelector(':scope>.mdw');
    meadow = { sv, slide: sv.querySelector('[data-slide]'), x: 0 };
    requestAnimationFrame(() => clearText(sv));
  };
  window.ICA_SLIDE = dx => { if (!meadow || !meadow.sv.isConnected) return; meadow.x = (meadow.x + dx) % ICA_SCENE.P;
    meadow.slide.setAttribute('transform', 'translate(' + (-meadow.x).toFixed(1) + ' 0)'); };
  const placePal = () => {
    const p = app.querySelector('.world.meadow+.pal'); if (!p) return;
    const s = Math.max(innerWidth / ICA_SCENE.W, innerHeight / ICA_SCENE.H);
    p.style.bottom = ((ICA_SCENE.H - ICA_SCENE.feetY) * s).toFixed(0) + 'px';
  };
  addEventListener('resize', placePal);
  ICA_CAST.onStep = (c, n) => {
    const r = c.root.getBoundingClientRect(); if (!r.width) return;
    for (let i = 0; i < n; i++) { const d = document.createElement('i'); d.className = 'dust';
      d.style.left = (r.left + r.width * (.25 + Math.random() * .5)) + 'px'; d.style.top = (r.bottom - 6) + 'px';
      d.style.setProperty('--dx', ((Math.random() - .5) * 40 - 24).toFixed(0) + 'px'); document.body.appendChild(d); setTimeout(() => d.remove(), 700); }
  };

  // ---------- the new cast replaces the old characters, in the same spots ----------
  const FAM = { '#705196': 'p', '#563B76': 'p', '#896FAA': 'p', '#71B2F1': 'b', '#619DD8': 'b', '#A0CCF8': 'b', '#E26B2F': 'o', '#C5581F': 'o', '#F09870': 'o',
    '#BCCE17': 'g', '#ACBD05': 'g', '#D8E595': 'g', '#2A856C': 'g', '#1D735C': 'g', '#6BA693': 'g', '#F08F92': 'k', '#D47B7E': 'k', '#F9B2B3': 'k' };
  const classify = el => {
    const area = {}; let tot = 0;
    el.querySelectorAll('[fill]').forEach(e => { const c = (e.getAttribute('fill') || '').toUpperCase(), fm = FAM[c]; if (!fm) return;
      let b; try { b = e.getBBox(); } catch (x) { return; } const a = b.width * b.height; area[fm] = (area[fm] || 0) + a; area[c] = (area[c] || 0) + a; tot += a; });
    const fam = ['p', 'b', 'o', 'g', 'k'].sort((x, y) => (area[y] || 0) - (area[x] || 0))[0], fr = c => (area[c] || 0) / (tot || 1);
    const bb = el.getBBox();
    if (fam === 'p') return fr('#BCCE17') > .08 ? 'posy' : bb.height > bb.width * 1.5 ? 'tok' : 'dog';
    if (fam === 'b') return fr('#F08F92') > .05 ? 'dew' : 'bo';
    if (fam === 'o') return 'ola';
    if (fam === 'g') return 'sprout';
    return 'dew';
  };
  const swapStage = () => {
    app.querySelectorAll('g.crawl').forEach(g => g.style.display = 'none');
    app.querySelectorAll('g.bobb').forEach(old => {
      if (old.__swapped) return;
      const r = old.getBoundingClientRect(); if (!r.width) return;
      const sh = [...old.children].find(e => e.tagName === 'ellipse' && e.getAttribute('fill') === '#231F20'); if (!sh) return;
      old.__swapped = 1;
      const kind = classify(old), c = ICA_CAST.make(kind), b = old.getBBox();
      const fx = +sh.getAttribute('cx'), fy = +sh.getAttribute('cy'), oh = fy - b.y;
      let s = oh / c.h * 1.2; if (c.dog) s = Math.min(s * 1.1, b.width / c.w * 1.15);
      const sv = old.ownerSVGElement, vbw = sv && sv.viewBox.baseVal ? sv.viewBox.baseVal.width : 1194;
      const flip = c.dog && fx > vbw * .55 ? -1 : 1;
      const w = document.createElementNS(NS, 'g');
      w.setAttribute('transform', (old.getAttribute('transform') || '') + ' translate(' + fx + ' ' + fy + ') scale(' + (s * flip).toFixed(3) + ' ' + s.toFixed(3) + ')');
      w.appendChild(c.root); old.parentNode.insertBefore(w, old); old.style.display = 'none';
    });
    app.querySelectorAll('.pal svg').forEach(sv => {
      if (sv.__swapped) return; sv.__swapped = 1;
      const kind = classify(sv), c = ICA_CAST.make(kind);
      const pad = 16, vw = c.w + pad * 2, vh = c.h + pad * 2;
      sv.innerHTML = ''; sv.setAttribute('viewBox', (-vw / 2) + ' ' + (-c.h - pad) + ' ' + vw + ' ' + vh); sv.style.overflow = 'visible';
      sv.appendChild(c.root);
      c.walker = c.dog && !!app.querySelector('.world.meadow+.pal');
    });
  };

  // ---------- step screens: a clean table in perspective, nothing else on it ----------
  const table = w => {
    if (!w.classList.contains('desk') || w.querySelector(':scope>.tbl')) return;
    w.insertAdjacentHTML('beforeend', '<svg class="tbl" viewBox="0 0 1194 834" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>'
      + '<linearGradient id="tt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7DDCB"/><stop offset="1" stop-color="#EDB894"/></linearGradient>'
      + '<linearGradient id="tl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'
      + '<path d="M150 640H1044L1394 834H-200Z" fill="url(#tt)"/>'
      + [-3, -2, -1, 0, 1, 2, 3].map(i => '<path d="M' + (597 + i * 128) + ' 640L' + (597 + i * 300) + ' 834" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>').join('')
      + '<path d="M420 640H640L700 834H300Z" fill="url(#tl)"/>'
      + '<path d="M150 640H1044" stroke="#fff" stroke-width="4" stroke-opacity=".8"/><path d="M150 643H1044" stroke="#D99B76" stroke-width="2" stroke-opacity=".5"/></svg>');
  };

  // ---------- Hooray: a little floating meadow stage, the dog and friends celebrating ----------
  const hooray = () => {
    const art = app.querySelector('.lart svg'); if (!art || art.__hooray) return; art.__hooray = 1;
    const S = ICA_SCENE, C = S.C;
    const balloon = (x, y, c, d) => '<g class="bln" style="animation-delay:-' + d + 's"><path d="M' + x + ' ' + (y + 46) + 'q-8 40 4 80" stroke="#003F85" stroke-opacity=".4" stroke-width="2" fill="none"/><ellipse cx="' + x + '" cy="' + y + '" rx="34" ry="42" fill="' + c + '"/><ellipse cx="' + (x - 12) + '" cy="' + (y - 16) + '" rx="8" ry="12" fill="#fff" opacity=".45"/><path d="M' + (x - 6) + ' ' + (y + 44) + 'h12l-6 8z" fill="' + c + '"/></g>';
    const flags = (x1, x2, y, sag) => '<g class="gar"><path d="M' + x1 + ' ' + y + 'Q' + (x1 + x2) / 2 + ' ' + (y + sag) + ' ' + x2 + ' ' + y + '" stroke="#003F85" stroke-width="2.5" fill="none"/>'
      + Array.from({ length: 9 }, (_, i) => { const t = (i + .5) / 9, x = x1 + (x2 - x1) * t, yy = y + sag * 4 * t * (1 - t) * .98 + (1 - t) * 0;
        return '<path d="M' + (x - 15) + ' ' + yy + 'h30l-15 30z" fill="' + [C.orange, C.yellow, C.blue, C.pink, C.lime, C.purple][i % 6] + '"/>'; }).join('') + '</g>';
    const cloud = (x, y, s) => '<g class="hcl" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 40a30 30 0 0 1 30-34a40 40 0 0 1 72 8a26 26 0 0 1 24 26z" fill="#fff"/></g>';
    let top = '';
    for (let i = 0; i < 9; i++) top += S.tuft(400 + i * 50 + (i % 2) * 14, 402 + (i % 3) * 6, 1, i % 2 ? C.lime : '#ACBD05');
    art.innerHTML = '<defs><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE3F8"/><stop offset=".7" stop-color="#EAF2FB"/><stop offset="1" stop-color="#FAF0E6"/></linearGradient>'
      + '<radialGradient id="hg" cx=".5" cy=".42" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>'
      + '<linearGradient id="pt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3EDA6"/><stop offset="1" stop-color="#BCCE17"/></linearGradient>'
      + '<linearGradient id="pr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F5A442"/><stop offset="1" stop-color="#E26B2F"/></linearGradient></defs>'
      + '<rect width="1194" height="834" fill="url(#hs)"/><ellipse cx="597" cy="330" rx="520" ry="330" fill="url(#hg)"/>'
      + cloud(80, 120, 1.2) + cloud(930, 70, 1) + cloud(760, 220, .7) + cloud(240, 250, .6)
      + '<path d="M-20 560C120 470 260 470 360 520C460 560 520 560 597 560C700 560 760 540 860 510C980 470 1100 480 1214 540V834H-20Z" fill="#D8E595" opacity=".6"/>'
      + S.tree(110, 560, 1.2, 'pine') + S.tree(220, 566, .9, 'round') + S.tree(1080, 560, 1.1, 'lime') + S.tree(980, 566, .8, 'pine')
      + flags(-10, 600, 40, 70) + flags(594, 1204, 40, 70)
      + balloon(250, 300, C.orange, 0) + balloon(330, 250, C.blue, 1.4) + balloon(880, 270, C.pink, .7) + balloon(955, 320, C.yellow, 2)
      + '<ellipse cx="597" cy="470" rx="270" ry="40" fill="#003F85" opacity=".08"/>'
      + '<path d="M327 404A270 58 0 0 0 867 404V432A270 58 0 0 1 327 432Z" fill="url(#pr)"/>'
      + '<ellipse cx="597" cy="404" rx="270" ry="58" fill="url(#pt)"/><ellipse cx="597" cy="398" rx="250" ry="48" fill="#E8EFB8" opacity=".55"/>'
      + top + S.flower(370, 418, .9, C.pink, 0) + S.flower(820, 414, .9, C.yellow, 1) + S.flower(760, 436, .8, '#fff', 2) + S.flower(440, 440, .8, C.purple, 1.5)
      + '<g class="stage"></g>';
    const st = art.querySelector('.stage');
    [['dog', 597, 420, 1.55], ['ola', 430, 430, .85], ['bo', 770, 430, .85]].forEach(([k, x, y, s]) => {
      const c = ICA_CAST.make(k); c.party = true; c.next = performance.now() + (k === 'dog' ? 100 : 500 + Math.random() * 600);
      const w = document.createElementNS(NS, 'g'); w.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + s + ')'); w.appendChild(c.root); st.appendChild(w);
    });
  };

  // ---------- run after every screen change ----------
  const onScreen = () => {
    const w = app.querySelector(':scope>.world');
    if (w) { meadowFor(w); table(w); if (!still) live(w); }
    placePal();
    requestAnimationFrame(() => { swapStage(); hooray(); });
  };
  new MutationObserver(onScreen).observe(app, { childList: true });
  onScreen();
})();
