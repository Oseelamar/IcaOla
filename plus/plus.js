// ICA OLA, improved 3D version. Runs on top of the 3D app:
// - living backgrounds and a meadow scene behind home and the six places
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
    if (/\bsix\b/.test(k) && !route().startsWith('col:')) { const el = document.createElement('div'); el.className = 'live'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = h; w.prepend(el); return; }
    if (/\bdesk\b/.test(k)) {
      h += '<i class="ray" style="left:8%"></i><i class="ray" style="left:30%;animation-delay:-4s;width:8vw"></i>' + '';
    } else if (w.classList.contains('pic')) {
      h += birds(15, 30, 6) + seeds(6);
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
  // ---------- the brand's own characters stay; the dog is rigged (dog.js) and moves with real joints ----------
  const DOG = 'translate(-461.42 -177.16)';
  const wrap = (parent, els, cls, tf) => { const g = document.createElementNS(NS, 'g'); if (cls) g.setAttribute('class', cls); if (tf) g.setAttribute('transform', tf);
    parent.insertBefore(g, els[0] || null); els.forEach(e => g.appendChild(e)); return g; };
  const dogs = new Set(); let walker = null;
  const addDog = (g, opts) => {
    if (g.__dog) return g.__dog;
    const r = ICA_DOG.rig(g); if (!r) return null;
    const p = ICA_DOG.player(r, opts); g.__dog = p; dogs.add(p);
    g.style.cursor = 'pointer'; g.addEventListener('pointerdown', () => p.set('tap'));
    p.frame(performance.now()); return p;
  };
  // the meadow path slides as far as the paws step, so the dog moves forward, never backwards
  const slideFor = g => u => { const m = g.getScreenCTM(); if (!m) return;
    const s = Math.max(innerWidth / ICA_SCENE.W, innerHeight / ICA_SCENE.H); window.ICA_SLIDE(u * Math.hypot(m.a, m.b) / s); };
  const tidyStage = () => {
    app.querySelectorAll('g.crawl').forEach(g => g.style.display = 'none');
    app.querySelectorAll('.pal svg').forEach(sv => sv.style.overflow = 'visible');
    if (walker && !walker.r.root.isConnected) walker = null;
    const palDog = app.querySelector('.world.meadow+.pal g[transform$="' + DOG + '"]');
    app.querySelectorAll('g[transform$="' + DOG + '"]').forEach(g => {
      if (g.closest('.lart') || !g.getBBox().width) return; // hidden drawings (the tall layout) are rigged when shown
      const p = addDog(g, g === palDog ? { walk: slideFor(g) } : {}); if (p && g === palDog) walker = p;
    });
    tidyFriends();
  };
  // ---------- the other brand friends, rigged the same way (people.js); only their pose and gesture change ----------
  const KINDS = Object.entries(ICA_PEOPLE.SPECS).map(([k, S]) => [k, S.anchor]);
  const kindOf = g => { const m = /translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*\)\s*$/.exec(g.getAttribute('transform') || ''); if (!m) return null;
    const x = -m[1], y = -m[2]; const hit = KINDS.find(([, [ax, ay]]) => Math.abs(ax - x) < .06 && Math.abs(ay - y) < .06); return hit ? hit[0] : null; };
  // a gentle, friendly move now and then; the sitting dog does dog things, never human ones
  const NOW_AND_THEN = { person: ['wave', 'look', 'cheer', 'dance', 'bend'], bo: ['jump', 'dance', 'bow'], dog: ['beg', 'sniff', 'ears', 'wiggle', 'shake'] };
  const friends = new Set();
  const addFriend = (g, kind) => {
    if (g.__friend) return g.__friend;
    const r = ICA_PEOPLE.rig(g, kind); if (!r) return null; r.phase = Math.random() * 5;
    const p = ICA_PEOPLE.player(r); p.pool = NOW_AND_THEN[kind === 'tok' ? 'dog' : kind === 'bo' ? 'bo' : 'person'];
    p.next = performance.now() + 2500 + Math.random() * 6000; g.__friend = p; friends.add(p);
    g.style.cursor = 'pointer'; g.addEventListener('pointerdown', () => p.set('tap'));
    p.frame(performance.now()); return p;
  };
  const tidyFriends = () => app.querySelectorAll('g[transform]').forEach(g => {
    if (g.__friend || g.closest('.lart')) return; const k = kindOf(g); if (!k || !g.getBBox().width) return; addFriend(g, k);
  });
  addEventListener('resize', () => requestAnimationFrame(tidyStage)); // friends drawn only in the other layout get rigged when it shows
  let nextWalk = performance.now() + 2500;
  const tick = now => {
    requestAnimationFrame(tick);
    for (const p of dogs) { if (!p.r.root.isConnected) { dogs.delete(p); continue; } p.frame(now); }
    for (const p of friends) { if (!p.r.root.isConnected) { friends.delete(p); continue; }
      if (now > p.next) { if (p.move === 'idle') p.set(p.pool[Math.floor(Math.random() * p.pool.length)]); p.next = now + 7000 + Math.random() * 6000; }
      p.frame(now); }
    if (walker && now > nextWalk && meadow && meadow.sv.isConnected) { // only where the ground can slide under the paws
      const w = walker; w.set('walk'); nextWalk = now + 8000 + Math.random() * 3000;
      setTimeout(() => { if (w.move === 'walk') w.set('idle'); }, 2600); }
  };
  if (!still) requestAnimationFrame(tick);

  // ---------- step screens: a clean table in perspective, nothing else on it ----------
  const onTable = () => {
    const sh = (x, y, rx, ry) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="#8A4A22" fill-opacity=".16"/>';
    // paper: three sheets, slightly turned, each with a thin edge
    let p = sh(250, 752, 150, 22);
    [[0, '#E9E2DA'], [-7, '#F3EEE8'], [-14, '#FFFFFF']].forEach(([d, c], i) => { const o = i * 6 - 6;
      p += '<path d="M' + (150 + o) + ' ' + (722 + d) + 'L' + (330 + o) + ' ' + (712 + d) + 'L' + (360 + o) + ' ' + (752 + d) + 'L' + (168 + o) + ' ' + (764 + d) + 'Z" fill="' + c + '"/>'
        + '<path d="M' + (168 + o) + ' ' + (764 + d) + 'L' + (360 + o) + ' ' + (752 + d) + 'L' + (360 + o) + ' ' + (757 + d) + 'L' + (168 + o) + ' ' + (769 + d) + 'Z" fill="#D8CFC4"/>'; });
    // tape: a roll lying flat, the table showing through the middle
    const tx = 905, ty = 700;
    p += sh(tx + 8, ty + 36, 70, 16)
      + '<path d="M' + (tx - 58) + ' ' + ty + 'V' + (ty + 24) + 'A58 22 0 0 0 ' + (tx + 58) + ' ' + (ty + 24) + 'V' + ty + 'Z" fill="#D9862F"/>'
      + '<ellipse cx="' + tx + '" cy="' + ty + '" rx="58" ry="22" fill="#F5A442"/><ellipse cx="' + (tx - 10) + '" cy="' + (ty - 5) + '" rx="34" ry="11" fill="#F8BE6E" opacity=".6"/>'
      + '<ellipse cx="' + tx + '" cy="' + (ty + 1) + '" rx="27" ry="10" fill="#E3AE8A"/><path d="M' + (tx - 27) + ' ' + (ty + 1) + 'A27 10 0 0 1 ' + (tx + 27) + ' ' + (ty + 1) + 'V' + (ty + 7) + 'A27 10 0 0 0 ' + (tx - 27) + ' ' + (ty + 7) + 'Z" fill="#C98E68"/>';
    // ruler: lying on the table, lit on top with a darker edge and little marks
    const R = [[790, 772], [1100, 742], [1112, 764], [800, 796]];
    p += sh(950, 786, 170, 18) + '<path d="M' + R[3][0] + ' ' + R[3][1] + 'L' + R[2][0] + ' ' + R[2][1] + 'V' + (R[2][1] + 8) + 'L' + R[3][0] + ' ' + (R[3][1] + 8) + 'Z" fill="#D8B93A"/>'
      + '<path d="M' + R.map(q => q.join(' ')).join('L') + 'Z" fill="#F6E089"/>';
    for (let i = 1; i < 15; i++) { const t = i / 15, x = 790 + 310 * t, y = 772 - 30 * t, L = i % 5 ? 8 : 14;
      p += '<path d="M' + (x + 2).toFixed(1) + ' ' + y.toFixed(1) + 'l' + (L * .4).toFixed(1) + ' ' + L + '" stroke="#003F85" stroke-opacity=".55" stroke-width="2.5" stroke-linecap="round"/>'; }
    return p;
  };
  const table = w => {
    if (!w.classList.contains('desk') || w.querySelector(':scope>.tbl')) return;
    w.insertAdjacentHTML('beforeend', '<svg class="tbl" viewBox="0 0 1194 834" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>'
      + '<linearGradient id="tt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7DDCB"/><stop offset="1" stop-color="#EDB894"/></linearGradient>'
      + '<linearGradient id="tl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".28"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>'
      + '<path d="M150 640H1044L1394 834H-200Z" fill="url(#tt)"/>'
      + [-3, -2, -1, 0, 1, 2, 3].map(i => '<path d="M' + (597 + i * 128) + ' 640L' + (597 + i * 300) + ' 834" stroke="#fff" stroke-opacity=".16" stroke-width="2"/>').join('')
      + '<path d="M420 640H640L700 834H300Z" fill="url(#tl)"/>'
      + '<path d="M150 640H1044" stroke="#fff" stroke-width="4" stroke-opacity=".8"/><path d="M150 643H1044" stroke="#D99B76" stroke-width="2" stroke-opacity=".5"/>' + onTable() + '</svg>');
  };

  // ---------- Hooray: a little floating meadow stage, the dog and friends celebrating ----------
  const hooray = () => {
    const art = app.querySelector('.lart svg'); if (!art || art.__hooray) return; art.__hooray = 1;
    const S = ICA_SCENE, C = S.C;
    const keep = art.querySelector(':scope>defs'), dog = art.querySelector('g[transform$="' + DOG + '"]');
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
    if (keep) art.prepend(keep);
    const st = art.querySelector('.stage');
    if (dog) { dog.setAttribute('transform', 'translate(597 412) scale(5.2) ' + DOG); st.appendChild(dog); addDog(dog, { rest: 'happy' }); }
  };

  // ---------- cards and choices pop in, one after another, when a screen opens (not when it redraws after a tap) ----------
  const POP = '.places>.pick, .kids>.pick, .who .pick, .acts>.act, .opts>.op, .nums>.n, .need .it, .it, .set>.no, .pills>.pl';
  let popped = null;
  const popIn = () => {
    const key = typeof cur === 'string' ? cur : ''; if (still || key === popped) return; popped = key;
    const cards = [...new Set(app.querySelectorAll(POP))].filter(e => e.getBoundingClientRect().width);
    const step = cards.length > 8 ? .045 : .085; let last = 0;
    cards.forEach((e, i) => { const d = .12 + Math.min(i, 12) * step; last = Math.max(last, d); e.style.setProperty('--pd', d.toFixed(3) + 's'); e.classList.remove('popin'); void e.offsetWidth; e.classList.add('popin');
      e.addEventListener('animationend', ev => { if (ev.animationName === 'popin') e.classList.remove('popin'); }, { once: false }); });
    // a chip under a card ("Don't have it?") arrives with its own card
    const its = cards.filter(e => e.matches('.it'));
    app.querySelectorAll('.sw').forEach((b, i) => { const c = its[i]; if (!c) return; b.style.setProperty('--pd', (parseFloat(c.style.getPropertyValue('--pd')) + .1).toFixed(3) + 's');
      b.classList.remove('popin'); void b.offsetWidth; b.classList.add('popin'); b.addEventListener('animationend', ev => { if (ev.animationName === 'popin') b.classList.remove('popin'); }); });
    // the main button lands last, so the eye goes cards first, then "what to do"
    app.querySelectorAll('.pill:not(.q)').forEach(b => { if (!b.getBoundingClientRect().width) return; b.style.setProperty('--pd', (cards.length ? last + .22 : .25).toFixed(3) + 's');
      b.classList.remove('popin'); void b.offsetWidth; b.classList.add('popin'); b.addEventListener('animationend', ev => { if (ev.animationName === 'popin') b.classList.remove('popin'); }); });
  };

  // ---------- scenery along the bottom, drawn from the brand's shapes in the depth style (scenery.js) ----------
  // the rest of the screen stays its own plain colour, so nothing ever sits behind a word, a button or a profile
  const PIC = { F6E089: 'yellow', BCCE17: 'lime', D8E595: 'lime', C4E0FD: 'blue', A0CCF8: 'blue', FED1BE: 'peach', FECFCF: 'peach',
    E0D8EC: 'lilac', '705196': 'purple', '2A856C': 'teal' };
  const hexOf = c => { const m = c.match(/\d+/g); return m ? m.slice(0, 3).map(n => (+n).toString(16).padStart(2, '0')).join('').toUpperCase() : ''; };
  const SC = window.ICA_SCENERY;
  const toNodes = inner => { const d = new DOMParser().parseFromString(SC.svg(inner), 'image/svg+xml').documentElement;
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'scenery'); [...d.childNodes].forEach(c => g.appendChild(document.importNode(c, true))); return g; };
  // the brand characters, found by the centre of their original drawing (every pose of each one)
  const XA = [552.995, 553, 553.3, 723.64, 633.24, 461.42, 367.72, 792.55, 792.02];
  const isChar = g => { const m = /translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*\)\s*$/.exec(g.getAttribute('transform') || ''); return !!m && XA.some(a => Math.abs(a + +m[1]) < .6); };
  const charsIn = sv => { const all = [...sv.querySelectorAll('g[transform]')].filter(isChar); return all.filter(g => !all.some(o => o !== g && o.contains(g))); };
  const SKIP = /^(defs|mask|clipPath|linearGradient|radialGradient|style)$/;
  const hideRest = (node, keep, vb) => [...node.children].forEach(c => {
    if (SKIP.test(c.tagName) || keep.includes(c)) return;
    if (keep.some(k => c.contains(k))) return hideRest(c, keep, vb);
    if (vb && c.tagName === 'rect' && +c.getAttribute('width') >= vb.width * .9 && +c.getAttribute('height') >= vb.height * .6 && !+c.getAttribute('y')) return; // the sky
    c.style.display = 'none'; });
  // characters step down (or up) onto the new ground, with a soft shadow under their feet
  const standOn = (ref, chars, feet, layer) => { const m = ref.getScreenCTM(); if (!m) return; const ty = feet * m.d + m.f;
    chars.forEach(g => { const r = g.getBoundingClientRect(); if (!r.height) return; const pm = g.parentNode.getScreenCTM(); if (!pm) return;
      const w = document.createElementNS(NS, 'g'); w.setAttribute('transform', 'translate(0 ' + ((ty - r.bottom) / pm.d).toFixed(1) + ')'); g.parentNode.insertBefore(w, g); w.appendChild(g);
      const e = document.createElementNS(NS, 'ellipse'); const cx = ((r.left + r.right) / 2 - m.e) / m.a, rx = r.width / m.a * .38;
      e.setAttribute('cx', cx.toFixed(1)); e.setAttribute('cy', feet); e.setAttribute('rx', rx.toFixed(1)); e.setAttribute('ry', (rx * .22).toFixed(1));
      e.setAttribute('fill', '#0B2747'); e.setAttribute('fill-opacity', '.13'); layer.appendChild(e); }); };
  const kindOfX = g => { const m = /translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*\)\s*$/.exec(g.getAttribute('transform') || ''); if (!m) return null;
    const hit = BK.find(([x]) => Math.abs(x + +m[1]) < 1); return hit ? hit[1] : null; };
  // every other pose of a friend gives way to the worked-on drawing, at the same place and scale; it then moves with its rig
  const BK = [[553, 'girl'], [723.6, 'sprout'], [633.2, 'posy'], [367.7, 'dew'], [792.3, 'bo']];
  const swapPoses = root => root.querySelectorAll('g[transform]').forEach(g => {
    if (!g.isConnected || g.__swapped) return;
    const m = /^(.*?)scale\(([-\d.e]+)(?:[ ,]+[-\d.e]+)?\)\s*translate\(\s*(-?[\d.]+)[ ,]+(-?[\d.]+)\s*\)\s*$/.exec(g.getAttribute('transform') || ''); if (!m) return;
    const kind = kindOfX(g); if (!kind || !window.ICA_BASES || !ICA_BASES[kind]) return;
    const A = ICA_PEOPLE.SPECS[kind].anchor; if (Math.abs(A[0] + +m[3]) < .06 && Math.abs(A[1] + +m[4]) < .06) return; // already the worked-on one
    const d = new DOMParser().parseFromString('<svg xmlns="' + NS + '">' + ICA_BASES[kind] + '</svg>', 'image/svg+xml').documentElement.firstElementChild;
    const b = document.importNode(d, true); b.setAttribute('transform', m[1] + 'scale(' + m[2] + ') translate(' + (-A[0]) + ' ' + (-A[1]) + ')'); b.__swapped = true;
    g.parentNode.replaceChild(b, g); });
  const stageCol = (w, key) => {
    const C = SC.COL[key]; if (!C || w.__staged) return; w.__staged = true;
    const P = SC.FAM[C.fam]; const feet = C.feet || SC.FEET;
    const st = [...app.querySelectorAll('svg.st')].find(s => s.getBoundingClientRect().width);
    const band = w.querySelector(':scope>svg.band');
    const host = band ? null : st; let layer, ref;
    if (host && C.only) { // one friend only, standing behind the lab bench: just the top half shows
      host.style.overflow = 'visible';
      const all = charsIn(host), one = all.find(g => kindOfX(g) === C.only); hideRest(host, one ? [one] : [], host.viewBox.baseVal);
      all.forEach(g => { if (g !== one) g.style.display = 'none'; });
      layer = toNodes(C.draw()); const sky = [...host.children].find(c => c.tagName === 'rect' && c.style.display !== 'none');
      host.insertBefore(layer, sky ? sky.nextSibling : host.firstChild);
      let top = one; while (top && top.parentNode !== host) top = top.parentNode;
      const front = toNodes(C.front()); host.insertBefore(front, top ? top.nextSibling : null);
      if (one && C.grow) one.setAttribute('transform', one.getAttribute('transform').replace(/scale\(([-\d.e]+)(?:[ ,]+([-\d.e]+))?\)/, (q, k) => 'scale(' + (k * C.grow) + ')'));
      if (one) { const m = host.getScreenCTM(), r = one.getBoundingClientRect(), pm = one.parentNode.getScreenCTM();
        if (m && pm && r.height) { const h = r.height / m.d, want = C.behindBench + h * .42; // the bench edge hides its lower part
          const dx = (597 * m.a + m.e - (r.left + r.right) / 2) / pm.a, dy = (want * m.d + m.f - r.bottom) / pm.d;
          const w2 = document.createElementNS(NS, 'g'); w2.setAttribute('transform', 'translate(' + dx.toFixed(1) + ' ' + dy.toFixed(1) + ')'); one.parentNode.insertBefore(w2, one); w2.appendChild(one); } }
      return;
    }
    if (host) { // the scene is drawn inside the collection's own picture, behind its characters
      host.style.overflow = 'visible';
      const keep = C.noFriends ? [] : charsIn(host); hideRest(host, keep, host.viewBox.baseVal);
      layer = toNodes(C.draw(P)); const sky = [...host.children].find(c => c.tagName === 'rect' && c.style.display !== 'none');
      host.insertBefore(layer, sky ? sky.nextSibling : host.firstChild); ref = host;
      if (C.noFriends) charsIn(host).forEach(g => g.style.display = 'none'); else standOn(ref, keep, feet, layer);
    } else if (band) { // Build: its yard picture gives way to the new one; its friend stays
      const keep = charsIn(band); hideRest(band, keep); w.querySelectorAll(':scope>.c1,:scope>.c2').forEach(c => c.style.display = 'none');
      const sv = toNodes(''); const outer = document.createElementNS(NS, 'svg');
      outer.setAttribute('class', 'strip'); outer.setAttribute('viewBox', '0 0 1194 834'); outer.setAttribute('preserveAspectRatio', 'xMidYMax slice'); outer.setAttribute('aria-hidden', 'true');
      layer = toNodes(C.draw(P)); outer.appendChild(layer); w.insertBefore(outer, band); band.classList.add('over'); standOn(outer, keep, feet, layer);
    }
  };
  // the painted strips (Figma) keep everything as approved; only their trees are the brand's own,
  // drawn on top where the painted ones stood: the ring tree and the pine with the hole
  const LIME = '#BCCE17', TEAL = '#2A856C';
  const TREES = { // strip height in its own pixels, then each tree: kind, x, ground y, size
    green: [329, [['ring', 100, 140, 1], ['pine', 1530, 152, 1], ['ring', 1470, 312, .75]]],
    yellow: [320, [['ring', 82, 172, 1.15], ['pine', 1490, 230, 1.4]]],
    blue: [305, [['ring', 72, 210, 1.3], ['pine', 1505, 226, 1.45]]],
    peach: [363, [['ring', 62, 236, 1.5], ['pine', 1515, 236, 1.5]]],
    lilac: [335, [['ring', 112, 214, 1.4], ['pine', 1462, 214, 1.4]]],
    purple: [304, [['ring', 90, 168, 1.1], ['pine', 1500, 168, 1.1]]],
    teal: [330, [['ring', 115, 240, 1.45], ['pine', 1460, 240, 1.5]]],
    lime: [342, [['ring', 100, 194, 1.25], ['pine', 1485, 194, 1.25]]],
  };
  const treesFor = name => { const [h, list] = TREES[name];
    const ring = name === 'lime' ? TEAL : LIME, pine = name === 'teal' ? LIME : TEAL;
    return '<svg class="trees" viewBox="0 0 1584 ' + h + '" xmlns="http://www.w3.org/2000/svg">' + list.map(([k, x, y, z]) => k === 'ring'
      ? ICA_SCENE.ringTree(x, y, z, ring, ring === LIME ? TEAL : '#1D735C') : ICA_SCENE.holePine(x, y, z, pine)).join('') + '</svg>'; };
  const picFor = w => {
    if (w.classList.contains('pic')) return;
    const [a, b] = route().split(':');
    if (a === 'col' && SC.COL[b]) { w.classList.add('pic', 'pic-col'); stageCol(w, b); return; }
    let name = null;
    if (w.classList.contains('six')) { if (route() !== 'badge') return; name = PIC[hexOf(getComputedStyle(w).backgroundColor)]; } // activity screens keep only their own picture; the badge screen keeps its ground
    else if (!w.className.replace(/\b(world|meadow)\b/g, '').trim() || w.classList.contains('trail')) name = 'green';
    if (!name) return;
    w.classList.add('pic', 'pic-' + name); if (name === 'green') w.classList.add('meadow'); // keeps the dog standing on the ground
    const strip = document.createElement('i'); strip.className = 'strip'; strip.setAttribute('aria-hidden', 'true');
    strip.style.backgroundImage = 'url(bg/s-' + name + '.png?v=3)'; strip.innerHTML = treesFor(name); w.prepend(strip);
  };

  const binder = () => {
    const pin = app.querySelector('.step .pin'); if (!pin || pin.classList.contains('binder')) return;
    const n = (route().match(/act:(\d+)/) || [])[1] || '1';
    pin.classList.add('binder');
    pin.insertAdjacentHTML('afterbegin', '<span class="rings" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span><span class="bh"><b>Step ' + n + '</b></span>');
  };
  const findThings = () => {
    if (route() !== 'need') return; const box = app.querySelector('.sx [data-have]')?.closest('.in'); if (!box || box.__find) return; box.__find = 1;
    const h = box.querySelector('h1'); if (h) { h.textContent = 'Can you find these?'; h.insertAdjacentHTML('afterend', '<p class="need-hint">Tap each one when you have it.</p>'); }
    const go = box.querySelector('.pill[data-go]'); if (!go) return;
    const label = [...go.childNodes].find(n => n.nodeType === 3);
    const must = () => [...box.querySelectorAll('.it[data-have]:not(.nice)')];
    const update = () => { const left = must().filter(b => b.getAttribute('aria-pressed') !== 'true').length;
      go.classList.toggle('wait', left > 0); go.classList.toggle('ready', !left);
      if (label) label.nodeValue = left ? (left === 1 ? 'Find 1 more' : 'Find ' + left + ' more') : 'I found them!'; };
    box.addEventListener('click', e => { if (e.target.closest('.it')) setTimeout(update, 0); });
    go.addEventListener('click', e => { if (!go.classList.contains('wait')) return; e.preventDefault(); e.stopImmediatePropagation();
      must().filter(b => b.getAttribute('aria-pressed') !== 'true').forEach(b => { b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge'); }); }, true);
    update();
  };

  // ---------- run after every screen change ----------
  const onScreen = () => {
    const w = app.querySelector(':scope>.world');
    if (w) { swapPoses(app); picFor(w); if (!w.classList.contains('pic')) meadowFor(w); table(w); if (!still) live(w); }
    placePal(); binder(); findThings();
    popIn();
    requestAnimationFrame(() => { tidyStage(); hooray(); });
  };
  new MutationObserver(onScreen).observe(app, { childList: true });
  onScreen();
})();
