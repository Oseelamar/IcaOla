// ICA OLA, improved 3D version: living backgrounds, characters that move part by part,
// and a small progress bar across the top of an activity. Runs on top of the 3D app.
(() => {
  const app = document.getElementById('app');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const route = () => { try { return cur || '' } catch (e) { return '' } };
  const activity = () => { try { return doing || '' } catch (e) { return '' } };

  // ---------- the small progress bar ----------
  const ic = {
    find: '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6" stroke="currentColor" stroke-width="3.4" fill="none"/><path d="M15 15l6 6" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/></svg>',
    guess: '<svg viewBox="0 0 24 24"><path d="M8 8.5C8 5.5 9.8 4 12 4s4 1.6 4 4c0 3.5-4 3.5-4 7" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" fill="none"/><circle cx="12" cy="20.5" r="2.2" fill="currentColor"/></svg>',
    build: '<svg viewBox="0 0 24 24"><rect x="3" y="13" width="8" height="8" rx="2" fill="currentColor"/><rect x="13" y="13" width="8" height="8" rx="2" fill="currentColor"/><path d="M12 2l8 9H4z" fill="currentColor"/></svg>',
    test: '<svg viewBox="0 0 24 24"><path d="M2 16v-4l4-1 3-4h6l3 4 4 1v4z" fill="currentColor"/><circle cx="7" cy="17" r="3" fill="currentColor" stroke="#fff" stroke-width="1.5"/><circle cx="17" cy="17" r="3" fill="currentColor" stroke="#fff" stroke-width="1.5"/></svg>',
    yay: '<svg viewBox="0 0 24 24"><path d="M12 2l3 6.3 6.9.9-5 4.7 1.3 6.8L12 17.4 5.8 20.7 7.1 13.9 2.1 9.2 9 8.3z" fill="currentColor"/></svg>',
    story: '<svg viewBox="0 0 24 24"><path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z" fill="currentColor"/></svg>',
    idea: '<svg viewBox="0 0 24 24"><circle cx="12" cy="10" r="7" fill="currentColor"/><rect x="9" y="17" width="6" height="5" rx="1.5" fill="currentColor"/></svg>',
    leaf: '<svg viewBox="0 0 24 24"><path d="M4 20C4 9 10 4 21 3c0 11-5 17-15 17z" fill="currentColor"/></svg>',
    walk: '<svg viewBox="0 0 24 24"><circle cx="13" cy="4" r="2.6" fill="currentColor"/><path d="M12 8l-3 6 3 2-1 6M12 8l4 5 4 1M9 14l-4 3" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    look: '<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" fill="currentColor"/><circle cx="12" cy="12" r="3.4" fill="#fff"/></svg>',
    tick: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
  };
  const J = {
    bridge: { parts: [['find', 'Get ready'], ['guess', 'Guess'], ['build', 'Build'], ['test', 'Test'], ['yay', 'Yay!']],
      at: { meet: 0, ready: 0, need: 0, swap: 0, guess: 1, act: 2, watch: 2, pause: 2, saw: 3, draw: 3, result: 3, why: 3, again: 3, photo: 3, badge: 4, next: 4, tidy: 4 } },
    stream: { parts: [['story', 'Story'], ['idea', 'Idea'], ['find', 'Get ready'], ['test', 'Test'], ['yay', 'Yay!']],
      at: { mstory: 0, midea: 1, ready: 2, need: 2, swap: 2, mtest: 3, mres: 3, why: 3, again: 3, tidy: 4, badge: 4, next: 4 } },
    leaves: { parts: [['leaf', 'Leaf hunt'], ['find', 'Get ready'], ['walk', 'Go outside'], ['look', 'Look'], ['yay', 'Yay!']],
      at: { lmeet: 0, ready: 1, need: 1, swap: 1, out: 2, back: 3, photo: 3, fact: 4 } },
  };
  const bar = () => {
    const old = document.querySelector('.jb');
    const a = route().split(':')[0], j = J[activity()], n = j && j.at[a];
    if (n === undefined) { old && old.remove(); return; }
    const last = j.parts.length - 1, html = '<span class="tr"><b style="width:calc(' + (n / last * 100) + '% - ' + (n / last * 24) + 'px)"></b>'
      + j.parts.map(([k], i) => '<i class="n ' + (i < n ? 'd' : i === n ? 'c' : '') + '">' + (i < n ? ic.tick : i === n ? ic[k] : '') + '</i>').join('')
      + '</span><span class="lb">' + j.parts[n][1] + '</span>';
    const key = activity() + n;
    if (old && old.dataset.k === key) return;
    const el = old || document.createElement('div');
    el.className = 'jb'; el.dataset.k = key; el.setAttribute('role', 'progressbar');
    el.setAttribute('aria-label', 'Part ' + (n + 1) + ' of ' + j.parts.length + ': ' + j.parts[n][1]);
    el.innerHTML = html;
    if (!old) document.body.appendChild(el);
  };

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
      h += '<i class="ray" style="left:8%"></i><i class="ray" style="left:30%;animation-delay:-4s;width:8vw"></i>' + seeds(10) + plane;
    } else {
      const own = w.querySelector(':scope>.c1');
      h += '<i class="sun"></i>' + (own ? cloud(14, 7, 120, 40, .55) : cloud(8, 12, 95, 10, .9) + cloud(22, 8, 130, 70, .65) + cloud(4, 6, 160, 120, .5))
        + birds(own ? 10 : 15, 34, 6) + seeds(8) + (/\bsix\b/.test(k) ? hills(c) : '');
    }
    const el = document.createElement('div'); el.className = 'live'; el.setAttribute('aria-hidden', 'true'); el.innerHTML = h;
    w.prepend(el);
  };

  // ---------- characters that move part by part ----------
  // Each friend is made of separate parts (head, arms, legs, body). We find the parts, then move them
  // with small idle motions, and every few seconds one friend does something: a hop, a wave, a dance, a spin.
  const chars = new Set();
  const SHAPES = 'path,rect,circle,ellipse,polygon,polyline,line';
  const rig = (root, shadow) => {
    if (root.__rig) return; root.__rig = 1;
    const shapes = [...root.querySelectorAll(SHAPES)].filter(e => e !== shadow && !e.closest('mask,clipPath,defs,pattern,symbol'));
    if (shapes.length < 3) return;
    const par = new Map(); shapes.forEach(e => par.set(e.parentNode, (par.get(e.parentNode) || 0) + 1));
    const main = [...par.entries()].sort((a, b) => b[1] - a[1])[0][0];
    let parts = [], last = null;
    for (const e of shapes) {
      if (e.parentNode !== main) continue;
      let b; try { b = e.getBBox(); } catch (x) { continue; }
      if (!b.width && !b.height) continue;
      const key = [b.x, b.y, b.width, b.height].map(v => Math.round(v * 2)).join(',');
      if (last && last.key === key && last.els[last.els.length - 1].nextElementSibling === e) last.els.push(e);
      else { last = { key, b, els: [e] }; parts.push(last); }
    }
    if (parts.length < 2) return;
    // wrap each part so it can move as one piece
    parts.forEach(p => { const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); main.insertBefore(g, p.els[0]); p.els.forEach(e => g.appendChild(e)); p.g = g; });
    const rigG = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    [...main.childNodes].forEach(n => rigG.appendChild(n)); main.appendChild(rigG);
    const x0 = Math.min(...parts.map(p => p.b.x)), y0 = Math.min(...parts.map(p => p.b.y));
    const x1 = Math.max(...parts.map(p => p.b.x + p.b.width)), y1 = Math.max(...parts.map(p => p.b.y + p.b.height));
    const W = x1 - x0, H = y1 - y0, CX = (x0 + x1) / 2;
    parts.forEach(p => { p.cx = p.b.x + p.b.width / 2; p.cy = p.b.y + p.b.height / 2; p.ry = (p.cy - y0) / H; p.area = p.b.width * p.b.height; });
    const top = parts.filter(p => p.ry < .55).sort((a, b) => b.area - a.area)[0];
    const head = [], arms = [], legs = [];
    if (top) {
      const hb = top.b, ex = Math.max(hb.width, hb.height) * .35;
      parts.forEach(p => { if (p === top || (p.cx > hb.x - ex && p.cx < hb.x + hb.width + ex && p.cy < hb.y + hb.height * .9 && p.area < top.area * 1.2)) { p.role = 'head'; head.push(p); } });
    }
    parts.forEach(p => {
      if (p.role) return;
      if (p.ry > .74 && p.b.height < H * .4) { p.role = 'leg'; p.side = p.cx < CX ? -1 : 1; legs.push(p); return; }
      const left = p.b.x + p.b.width < CX + W * .02, right = p.b.x > CX - W * .02;
      if ((left || right) && p.ry > .2 && p.ry < .85 && p.area < W * H * .12) {
        p.role = 'arm'; p.side = left ? -1 : 1;
        p.px = left ? p.b.x + p.b.width : p.b.x; p.py = p.b.y + Math.min(p.b.height, p.b.width) * .5; arms.push(p);
      }
    });
    const hp = top ? [top.cx, top.b.y + top.b.height] : [CX, y0 + H * .4];
    const ch = { root, rig: rigG, shadow, sop: shadow ? parseFloat(getComputedStyle(shadow).opacity) || 1 : 1, head, arms, legs, hp, feet: [CX, y1], H, W, ph: Math.random() * 6, act: null, next: performance.now() + 1200 + Math.random() * 3500 };
    root.classList.add('rigged');
    root.addEventListener('pointerdown', ev => { ev.stopPropagation(); start(ch, 'cheer'); boop(); });
    chars.add(ch);
  };
  const ACTS = { hop: 800, wave: 1900, dance: 2400, spin: 900, look: 1600, cheer: 1200 };
  const start = (ch, a) => { ch.act = a; ch.t0 = performance.now(); ch.dur = ACTS[a]; ch.wv = ch.arms.length ? ch.arms[Math.floor(Math.random() * ch.arms.length)] : null; };
  const pick = () => { const r = Math.random(); return r < .3 ? 'hop' : r < .55 ? 'wave' : r < .75 ? 'dance' : r < .88 ? 'look' : 'spin'; };
  const ease = p => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const env = p => Math.min(1, p * 5, (1 - p) * 5);
  let ac;
  const boop = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = 'triangle'; o.frequency.setValueAtTime(440, t); o.frequency.exponentialRampToValueAtTime(880, t + .14); g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .3);
    o.connect(g).connect(ac.destination); o.start(); o.stop(t + .32); } catch (e) {} };
  const f = v => v.toFixed(2);
  const tick = now => {
    for (const ch of chars) {
      if (!ch.root.isConnected) { chars.delete(ch); continue; }
      if (!ch.act && now > ch.next) start(ch, pick());
      const t = now / 1000 + ch.ph;
      let y = -Math.abs(Math.sin(t * 2.2)) * ch.H * .025, sq = 1 + .03 * Math.sin(t * 4.4), rock = 0, flip = 1;
      let headR = 5 * Math.sin(t * 1.5), armR = s => 7 * Math.sin(t * 2.2 + (s > 0 ? Math.PI : 0)), legY = () => 0;
      if (ch.act) {
        const p = Math.min(1, (now - ch.t0) / ch.dur), e = env(p);
        if (ch.act === 'hop' || ch.act === 'cheer') {
          const hi = ch.act === 'cheer' ? .5 : .3, air = Math.sin(Math.PI * Math.min(1, Math.max(0, (p - .12) / .76)));
          y = -ch.H * hi * air; sq = p < .12 ? 1 - .14 * Math.sin(Math.PI * p / .12) : p > .88 ? 1 - .12 * Math.sin(Math.PI * (p - .88) / .12) : 1 + .06 * air;
          armR = s => -s * (ch.act === 'cheer' ? 120 : 45) * Math.sin(Math.PI * p);
          if (ch.act === 'cheer') flip = Math.cos(2 * Math.PI * ease(p));
        } else if (ch.act === 'wave') {
          const w = ch.wv; armR = s => (w && s === w.side ? -s * (95 + 22 * Math.sin(p * 7 * Math.PI)) * e : 7 * Math.sin(t * 2.2));
          headR = 10 * e * (ch.wv ? ch.wv.side : 1);
        } else if (ch.act === 'dance') {
          rock = 8 * Math.sin(p * 4 * Math.PI); headR = -10 * Math.sin(p * 4 * Math.PI + .6);
          armR = s => -s * (45 + 35 * Math.sin(p * 8 * Math.PI + (s > 0 ? Math.PI : 0))) * e;
          legY = s => -ch.H * .05 * Math.max(0, Math.sin(p * 8 * Math.PI + (s > 0 ? Math.PI : 0))) * e;
          y = -Math.abs(Math.sin(p * 8 * Math.PI)) * ch.H * .04 * e;
        } else if (ch.act === 'spin') { flip = Math.cos(2 * Math.PI * ease(p)); }
        else if (ch.act === 'look') { headR = 16 * Math.sin(Math.PI * p) * (Math.sin(t) > 0 ? 1 : -1); }
        if (p >= 1) { ch.act = null; ch.next = now + 2600 + Math.random() * 4200; }
      }
      const [fx, fy] = ch.feet, [hx, hy] = ch.hp;
      ch.rig.setAttribute('transform', 'translate(0 ' + f(y) + ') translate(' + f(fx) + ' ' + f(fy) + ') rotate(' + f(rock) + ') scale(' + f(flip / Math.sqrt(sq)) + ' ' + f(sq) + ') translate(' + f(-fx) + ' ' + f(-fy) + ')');
      ch.head.forEach(p => p.g.setAttribute('transform', 'rotate(' + f(headR) + ' ' + f(hx) + ' ' + f(hy) + ')'));
      ch.arms.forEach(p => p.g.setAttribute('transform', 'rotate(' + f(armR(p.side)) + ' ' + f(p.px) + ' ' + f(p.py) + ')'));
      ch.legs.forEach(p => p.g.setAttribute('transform', 'translate(0 ' + f(legY(p.side)) + ')'));
      if (ch.shadow) { const k = 1 + y / ch.H * 1.1; ch.shadow.style.transformBox = 'fill-box'; ch.shadow.style.transformOrigin = 'center'; ch.shadow.style.transform = 'scale(' + f(Math.max(.45, k)) + ')'; ch.shadow.style.opacity = f(ch.sop * Math.max(.5, k)); }
    }
    requestAnimationFrame(tick);
  };
  const findChars = () => {
    app.querySelectorAll('ellipse[fill="#231F20"]').forEach(sh => { const g = sh.parentNode; if (g && g.tagName === 'g') rig(g, sh); });
    app.querySelectorAll('.pal svg').forEach(sv => { const g = sv.querySelector(':scope>g'); if (g) rig(g, null); });
  };

  // ---------- run after every screen change ----------
  const onScreen = () => {
    const w = app.querySelector(':scope>.world'); if (w && !still) live(w);
    bar();
    if (!still) requestAnimationFrame(findChars);
  };
  new MutationObserver(onScreen).observe(app, { childList: true });
  onScreen();
  if (!still) requestAnimationFrame(tick);
})();
