// ICA OLA, improved 3D version: the new cast. Each friend is drawn from soft, shaded parts with a face,
// and every part has its own hinge (hips, shoulders, neck, tail, ears), so the moves are clean:
// breathe, blink, look, wave, jump (crouch first, squash on landing), cheer, dance, and the dog trots on four legs.
window.ICA_CAST = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  let uid = 0;
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  const tone = (c, k) => '#' + hex(c).map(v => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)).toString(16).padStart(2, '0')).join('');
  const INK = '#231F20';

  // soft shading: light from the top left, so every part looks round
  const shade = (defs, c) => {
    const id = 'cs' + (++uid);
    defs.push('<radialGradient id="' + id + '" cx=".34" cy=".28" r=".9"><stop offset="0" stop-color="' + tone(c, .38) + '"/><stop offset=".5" stop-color="' + c + '"/><stop offset="1" stop-color="' + tone(c, -.2) + '"/></radialGradient>');
    return 'url(#' + id + ')';
  };
  const g = (cls, inner, extra) => '<g data-p="' + cls + '"' + (extra || '') + '>' + inner + '</g>';
  const limb = (x, y, len, w, fill, end) => '<rect x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + len + '" rx="' + w / 2 + '" fill="' + fill + '"/>' + (end || '');

  // a face: two shiny eyes, cheeks and a mouth that changes with the mood
  const face = (s, eyeCol) => g('face',
    g('eyes', '<ellipse cx="' + -10 * s + '" cy="0" rx="' + 3.8 * s + '" ry="' + 4.8 * s + '" fill="' + (eyeCol || INK) + '"/><ellipse cx="' + 10 * s + '" cy="0" rx="' + 3.8 * s + '" ry="' + 4.8 * s + '" fill="' + (eyeCol || INK) + '"/>'
      + '<circle cx="' + -8.6 * s + '" cy="' + -1.8 * s + '" r="' + 1.5 * s + '" fill="#fff"/><circle cx="' + 11.4 * s + '" cy="' + -1.8 * s + '" r="' + 1.5 * s + '" fill="#fff"/>')
    + '<ellipse cx="' + -17 * s + '" cy="' + 8 * s + '" rx="' + 5 * s + '" ry="' + 3 * s + '" fill="#F08F92" opacity=".6"/><ellipse cx="' + 17 * s + '" cy="' + 8 * s + '" rx="' + 5 * s + '" ry="' + 3 * s + '" fill="#F08F92" opacity=".6"/>'
    + '<path data-p="mouth" data-s="' + s + '" d="' + MOUTH.smile(s) + '" fill="none" stroke="' + INK + '" stroke-width="' + 2.6 * s + '" stroke-linecap="round" stroke-linejoin="round"/>');
  const MOUTH = {
    smile: s => 'M' + -6 * s + ' ' + 9 * s + 'Q0 ' + 15 * s + ' ' + 6 * s + ' ' + 9 * s,
    happy: s => 'M' + -8 * s + ' ' + 7 * s + 'Q0 ' + 21 * s + ' ' + 8 * s + ' ' + 7 * s + 'Z',
    wow: s => 'M' + -3 * s + ' ' + 10 * s + 'a' + 3 * s + ' ' + 4 * s + ' 0 1 0 ' + 6 * s + ' 0a' + 3 * s + ' ' + 4 * s + ' 0 1 0 ' + -6 * s + ' 0Z',
  };

  // ---------- the people-like friends ----------
  const LOOK = {
    ola: { head: 'ring', hc: '#E26B2F', body: 'dress', bc: '#71B2F1', lc: '#E26B2F', sh: '#003F85' },
    sprout: { head: 'antenna', hc: '#BCCE17', body: 'bean', bc: '#2A856C', lc: '#BCCE17', sh: '#055845' },
    posy: { head: 'petals', hc: '#705196', fc: '#F6E089', body: 'tunic', bc: '#BCCE17', lc: '#705196', sh: '#563B76' },
    dew: { head: 'drop', hc: '#71B2F1', body: 'bean', bc: '#F08F92', lc: '#71B2F1', sh: '#003F85' },
    bo: { head: 'robot', hc: '#71B2F1', fc: '#fff', body: 'bean', bc: '#619DD8', lc: '#619DD8', sh: '#003F85', ac: '#E26B2F' },
    tok: { head: 'none', hc: '#705196', body: 'tall', bc: '#705196', lc: '#71B2F1', sh: '#003F85' },
  };
  const person = (kind) => {
    const o = LOOK[kind], defs = [];
    const B = shade(defs, o.bc), Hd = shade(defs, o.hc), Lm = o.lc, Ld = tone(o.lc, -.18);
    const tall = o.body === 'tall';
    const hipY = -36, shY = tall ? -96 : -80, neck = tall ? -150 : -92, hy = -118;
    const legs = [-11, 11].map(x => g('leg', limb(x, hipY, 34, 11, x < 0 ? Ld : Lm, '<ellipse cx="' + (x + 2) + '" cy="-3" rx="9" ry="5.5" fill="' + o.sh + '"/>'), ' data-x="' + x + '" data-y="' + hipY + '"')).join('');
    let body;
    if (o.body === 'dress') body = '<path d="M-15 -90Q0 -96 15 -90L30 -40Q0 -28 -30 -40Z" fill="' + B + '"/><path d="M-26 -46Q0 -36 26 -46" stroke="#fff" stroke-width="3" opacity=".5" fill="none"/>';
    else if (o.body === 'tunic') body = '<path d="M-18 -92Q0 -98 18 -92Q24 -64 22 -38Q0 -30 -22 -38Q-24 -64 -18 -92Z" fill="' + B + '"/><circle cx="0" cy="-72" r="4" fill="#fff" opacity=".7"/>';
    else if (tall) body = '<rect x="-28" y="-168" width="56" height="134" rx="24" fill="' + B + '"/><circle cx="0" cy="-174" r="9" fill="' + shade(defs, '#71B2F1') + '"/>';
    else body = '<rect x="-24" y="-96" width="48" height="62" rx="24" fill="' + B + '"/><ellipse cx="0" cy="-58" rx="13" ry="15" fill="#fff" opacity=".35"/>';
    const arm = side => g('arm', limb(side * (tall ? 30 : 19), shY, tall ? 40 : 34, 10, Lm, '<circle cx="' + side * (tall ? 30 : 19) + '" cy="' + (shY + (tall ? 40 : 34)) + '" r="7" fill="' + Lm + '"/>'),
      ' data-x="' + side * (tall ? 28 : 17) + '" data-y="' + (shY + 4) + '" data-side="' + side + '"');
    let head = '', s = 1;
    if (o.head === 'ring') head = '<circle cx="0" cy="-152" r="13" fill="' + Hd + '"/><circle cx="0" cy="-152" r="5.5" fill="#FAF0E6"/><path d="M-9 -142l-8 -6v12zM9 -142l8 -6v12z" fill="#F08F92"/><circle cx="0" cy="' + hy + '" r="30" fill="' + Hd + '"/>';
    else if (o.head === 'antenna') head = g('ant', '<path d="M0 -146Q-3 -158 0 -166" stroke="' + tone(o.hc, -.25) + '" stroke-width="3.5" stroke-linecap="round" fill="none"/><circle cx="0" cy="-170" r="7" fill="' + shade(defs, '#E26B2F') + '"/>', ' data-x="0" data-y="-146"') + '<ellipse cx="0" cy="' + hy + '" rx="30" ry="31" fill="' + Hd + '"/>';
    else if (o.head === 'petals') { head = [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i / 8 * Math.PI * 2; return '<circle cx="' + (Math.cos(a) * 26).toFixed(1) + '" cy="' + (hy + Math.sin(a) * 26).toFixed(1) + '" r="15" fill="' + Hd + '"/>'; }).join('') + '<circle cx="0" cy="' + hy + '" r="24" fill="' + shade(defs, o.fc) + '"/>'; s = .9; }
    else if (o.head === 'drop') head = '<path d="M0 -164C10 -148 30 -134 30 -116A30 30 0 1 1 -30 -116C-30 -134 -10 -148 0 -164Z" fill="' + Hd + '"/>';
    else if (o.head === 'robot') { head = g('ant', '<path d="M-18 -142l-6 -22l10 4l2 -12l8 18M18 -142l6 -22l-10 4l-2 -12l-8 18" fill="' + o.ac + '" stroke="' + o.ac + '" stroke-width="5" stroke-linejoin="round"/>', ' data-x="0" data-y="-142"')
      + '<rect x="-32" y="-148" width="64" height="58" rx="22" fill="' + Hd + '"/><rect x="-24" y="-138" width="48" height="38" rx="15" fill="' + o.fc + '"/><circle cx="-36" cy="-118" r="6" fill="' + o.ac + '"/><circle cx="36" cy="-118" r="6" fill="' + o.ac + '"/>'; s = .85; }
    const fy = tall ? -128 : o.head === 'robot' ? -120 : hy - 2;
    const headG = g('head', head + '<g transform="translate(0 ' + fy + ')">' + face(s, o.head === 'robot' ? '#003F85' : null) + '</g>', ' data-x="0" data-y="' + neck + '"');
    // far arm behind the body, near arm in front, so the friend has depth
    const inner = '<defs>' + defs.join('') + '</defs>' + g('all', arm(-1) + legs + (tall ? '' : body) + (tall ? body + headG : headG) + arm(1));
    return { svg: inner, h: tall ? 186 : (o.head === 'antenna' ? 178 : o.head === 'ring' ? 166 : 156), w: 90, kind };
  };

  // ---------- the dog: four legs on the ground, floppy ears, a waggy tail, a collar ----------
  const dog = () => {
    const defs = [], P = shade(defs, '#705196'), PL = '#896FAA', O = shade(defs, '#E26B2F'), Lg = '#563B76';
    const leg = (x, far) => g('leg', limb(x, -44, 44, 12, far ? Lg : '#705196', '<ellipse cx="' + (x + 3) + '" cy="-3" rx="9" ry="5" fill="' + (far ? '#3F2A57' : '#563B76') + '"/>'), ' data-x="' + x + '" data-y="-44"');
    const tail = g('tail', '<path d="M-50 -62C-66 -70 -72 -88 -62 -100" stroke="' + '#E26B2F' + '" stroke-width="10" stroke-linecap="round" fill="none"/>', ' data-x="-50" data-y="-62"');
    const earF = g('earF', '<path d="M46 -110C30 -112 26 -94 32 -78C36 -70 44 -76 46 -86Z" fill="' + O + '"/>', ' data-x="44" data-y="-108"');
    const earB = g('earB', '<path d="M72 -112C84 -116 92 -100 88 -88C84 -82 78 -90 74 -98Z" fill="#C5581F"/>', ' data-x="74" data-y="-110"');
    const head = g('head', earB + '<circle cx="60" cy="-90" r="30" fill="' + P + '"/><ellipse cx="82" cy="-78" rx="18" ry="13" fill="' + PL + '"/><ellipse cx="96" cy="-84" rx="6.5" ry="5" fill="' + INK + '"/>'
      + '<g transform="translate(64 -94)">' + face(.9) + '</g>' + earF, ' data-x="40" data-y="-70"');
    const body = '<ellipse cx="0" cy="-58" rx="54" ry="28" fill="' + P + '"/><ellipse cx="6" cy="-42" rx="34" ry="10" fill="' + PL + '" opacity=".7"/><path d="M28 -80Q40 -62 34 -40" stroke="#E26B2F" stroke-width="7" stroke-linecap="round" fill="none"/><circle cx="35" cy="-44" r="5" fill="#F6E089"/>';
    const inner = '<defs>' + defs.join('') + '</defs>' + g('all', leg(-30, 1) + leg(34, 1) + tail + body + leg(-42, 0) + leg(22, 0) + head);
    return { svg: inner, h: 124, w: 170, kind: 'dog' };
  };

  // ---------- make one, ready to move ----------
  const make = (kind) => {
    const d = kind === 'dog' ? dog() : person(kind);
    const root = document.createElementNS(NS, 'g');
    root.setAttribute('class', 'ica-char');
    root.innerHTML = '<ellipse data-p="shadow" cx="' + (kind === 'dog' ? 4 : 0) + '" cy="0" rx="' + (kind === 'dog' ? 64 : 34) + '" ry="' + (kind === 'dog' ? 9 : 7) + '" fill="' + INK + '" opacity=".14"/>' + d.svg;
    const q = p => [...root.querySelectorAll('[data-p="' + p + '"]')];
    const piv = e => [+e.dataset.x || 0, +e.dataset.y || 0];
    const c = { root, kind, dog: kind === 'dog', h: d.h, w: d.w, all: q('all')[0], shadow: q('shadow')[0], head: q('head')[0], eyes: q('eyes'), face: q('face'), mouth: q('mouth'),
      arms: q('arm'), legs: q('leg'), tail: q('tail')[0], ears: [...q('earF'), ...q('earB')], ant: q('ant')[0],
      ph: Math.random() * 6, act: null, t0: 0, next: performance.now() + 800 + Math.random() * 2500, blink: performance.now() + 1500 + Math.random() * 2500, mood: 'smile', vy: 0, py: 0, lag: 0, walker: false, party: false };
    c.piv = new Map([...c.arms, ...c.legs, c.head, c.tail, ...c.ears, c.ant].filter(Boolean).map(e => [e, piv(e)]));
    c.legs.forEach((e, i) => { e.dataset.i = i; });
    root.addEventListener('pointerdown', ev => { ev.stopPropagation(); go(c, 'cheer'); boop(); });
    all.add(c);
    return c;
  };

  // ---------- moves ----------
  const all = new Set();
  const DUR = { wave: 2300, hop: 1000, cheer: 1700, look: 2000, dance: 2600, trot: 3800, wag: 2200 };
  const go = (c, a) => { c.act = a; c.t0 = performance.now(); c.dur = DUR[a]; c.side = Math.random() > .5 ? 1 : -1; c.landed = 0; };
  const pick = c => { const r = Math.random();
    if (c.party) return r < .6 ? 'cheer' : r < .8 ? 'dance' : 'hop';
    if (c.dog) return c.walker && r < .5 ? 'trot' : r < .7 ? 'wag' : r < .85 ? 'hop' : 'look';
    return r < .3 ? 'wave' : r < .5 ? 'hop' : r < .68 ? 'dance' : 'look'; };
  const sm = p => p * p * (3 - 2 * p), clamp = v => Math.max(0, Math.min(1, v));
  const env = (p, a = .15) => sm(clamp(Math.min(p / a, (1 - p) / a)));
  // a jump: crouch, push off, fly, squash on landing, settle
  const jump = (p, hi) => {
    if (p < .2) return { y: 0, sq: 1 - .15 * Math.sin(Math.PI * p / .4), air: 0 };
    if (p < .76) { const q = (p - .2) / .56; return { y: -hi * 4 * q * (1 - q), sq: 1 + .08 * Math.sin(Math.PI * q), air: Math.sin(Math.PI * q) }; }
    const q = (p - .76) / .24; return { y: 0, sq: 1 - .13 * Math.sin(Math.PI * q) * (1 - .5 * q), air: 0 };
  };
  let ac;
  const boop = () => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), gn = ac.createGain(), t = ac.currentTime;
    o.type = 'triangle'; o.frequency.setValueAtTime(440, t); o.frequency.exponentialRampToValueAtTime(880, t + .14); gn.gain.setValueAtTime(.12, t); gn.gain.exponentialRampToValueAtTime(.001, t + .3);
    o.connect(gn).connect(ac.destination); o.start(); o.stop(t + .32); } catch (e) {} };
  const f = v => (+v).toFixed(2);
  const rot = (e, a, c) => { if (!e) return; const [x, y] = c.piv.get(e); e.setAttribute('transform', 'rotate(' + f(a) + ' ' + x + ' ' + y + ')'); };
  const setMood = (c, m) => { if (c.mood === m) return; c.mood = m; c.mouth.forEach(e => { const s = +e.dataset.s; e.setAttribute('d', MOUTH[m](s));
    e.setAttribute('fill', m === 'smile' ? 'none' : INK); }); };
  let onStep = null, lastT = 0;
  const tick = now => {
    const dt = Math.min(.05, (now - (lastT || now)) / 1000); lastT = now;
    for (const c of all) {
      if (!c.root.isConnected) { all.delete(c); continue; }
      if (!c.act && now > c.next) go(c, pick(c));
      const t = now / 1000 + c.ph;
      // resting pose: slow breathing, a little sway, arms and tail drift
      let y = 0, x = 0, sq = 1 + .02 * Math.sin(t * 2.2), lean = 1.5 * Math.sin(t * .8), head = 3 * Math.sin(t * 1.1 + 1), mood = 'smile';
      let arm = s => s * (8 + 3 * Math.sin(t * 1.7 + s)), leg = () => 0, tail = 14 * Math.sin(t * 3), ear = 4 * Math.sin(t * 1.3), legLift = () => 0;
      if (c.act) {
        const p = Math.min(1, (now - c.t0) / c.dur), e = env(p), T = (now - c.t0) / 1000;
        if (c.act === 'wave') {
          const up = sm(clamp(p / .18)) * (1 - sm(clamp((p - .84) / .16)));
          arm = s => s === c.side ? s * (-150 * up + 22 * Math.sin(T * 12) * up) + s * 8 * (1 - up) : s * (10 + 4 * up);
          head = c.side * 9 * up; lean = -c.side * 4 * up; mood = up > .5 ? 'happy' : 'smile'; y = -2 * Math.abs(Math.sin(T * 6)) * up;
        } else if (c.act === 'hop' || c.act === 'cheer') {
          const n = c.act === 'cheer' ? 2 : 1, q = Math.min(.999, p * n) % 1, j = jump(q, c.h * (c.act === 'cheer' ? .36 : .26));
          y = j.y; sq = j.sq; mood = c.act === 'cheer' || j.air > .2 ? 'happy' : 'smile';
          const raise = c.act === 'cheer' ? sm(clamp((q - .08) / .15)) * (1 - sm(clamp((q - .82) / .18))) : j.air;
          arm = s => s * (c.act === 'cheer' ? -160 * raise + 12 * Math.sin(T * 20) * raise : -50 * raise + 8);
          leg = (i, s) => (c.dog ? (i % 2 ? 1 : -1) * 26 * j.air : s * 10 * j.air);
          tail = c.dog ? 30 * Math.sin(T * 22) : tail; ear = -24 * j.air;
          if (p > .98 && !c.landed) { c.landed = 1; if (onStep) onStep(c, 4); }
        } else if (c.act === 'look') {
          const a = p < .5 ? c.side : -c.side, h = env(p < .5 ? p * 2 : (p - .5) * 2, .3);
          head = a * 15 * h; lean = a * 3 * h; mood = h > .6 && p > .5 ? 'wow' : 'smile';
          c.face.forEach(fc => fc.setAttribute('transform', 'translate(' + f(a * 2.5 * h) + ' 0)'));
        } else if (c.act === 'dance') {
          const b = T * Math.PI * 2 * 1.5;
          x = c.h * .05 * Math.sin(b / 2) * e; lean = 9 * Math.sin(b / 2) * e; head = -12 * Math.sin(b / 2 + .5) * e; y = -c.h * .04 * Math.abs(Math.sin(b)) * e;
          sq = 1 - .04 * Math.cos(b * 2) * e; mood = 'happy';
          arm = s => s * (-60 - 60 * Math.max(0, Math.sin(b + (s > 0 ? Math.PI : 0)))) * e + s * 8 * (1 - e);
          legLift = (i, s) => -c.h * .05 * Math.max(0, Math.sin(b + (s > 0 ? Math.PI : 0))) * e;
        } else if (c.act === 'wag') {
          tail = 34 * Math.sin(T * 18) * e; head = 12 * Math.sin(T * 2.2) * e; mood = 'happy'; ear = 8 * Math.sin(T * 9) * e; y = -2 * Math.abs(Math.sin(T * 9)) * e;
        } else if (c.act === 'trot') {
          // four legs in diagonal pairs, body bobbing, ears bouncing; the world slides the other way
          const ph = T * Math.PI * 2 * 2.4;
          leg = i => [1, -1, -1, 1][i] * 26 * Math.sin(ph) * e; y = -c.h * .045 * Math.abs(Math.cos(ph)) * e; lean = -2 * e + 2 * Math.sin(ph * 2) * e;
          head = 5 * Math.sin(ph * 2 + .7) * e; tail = 24 * Math.sin(ph * 2) * e; ear = -10 - 12 * Math.sin(ph * 2 + 1) * e; mood = 'happy';
          if (c.walker && window.ICA_SLIDE) window.ICA_SLIDE(170 * e * dt);
          const st = Math.floor(ph / Math.PI); if (st !== c.steps) { c.steps = st; if (e > .6 && onStep) onStep(c, 1); }
        }
        if (p >= 1) { c.act = null; c.face.forEach(fc => fc.removeAttribute('transform')); c.next = now + (c.party ? 200 + Math.random() * 600 : 1800 + Math.random() * 3200); }
      }
      // blinking
      if (now > c.blink) { const b = (now - c.blink) / 140; const k = b < 1 ? 1 - .9 * Math.sin(Math.PI * b) : 1;
        c.eyes.forEach(ey => ey.style.transform = 'scaleY(' + f(k) + ')'); if (b >= 1) c.blink = now + 2200 + Math.random() * 3200; }
      setMood(c, mood);
      c.vy = (y - c.py) / Math.max(dt, .001); c.py = y; c.lag += ((-c.vy * .02) - c.lag) * Math.min(1, dt * 9);
      c.all.setAttribute('transform', 'translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(lean) + ' 0 0) scale(' + f(1 / Math.sqrt(sq)) + ' ' + f(sq) + ')');
      if (c.head) { const [hx, hy] = c.piv.get(c.head); c.head.setAttribute('transform', 'translate(0 ' + f(Math.max(-6, Math.min(6, c.lag))) + ') rotate(' + f(head) + ' ' + hx + ' ' + hy + ')'); }
      c.arms.forEach(a => rot(a, arm(+a.dataset.side), c));
      c.legs.forEach((l, i) => { const [lx, ly] = c.piv.get(l), s = lx < 0 ? -1 : 1, lift = legLift(i, s); l.setAttribute('transform', 'translate(0 ' + f(lift) + ') rotate(' + f(leg(i, s)) + ' ' + lx + ' ' + ly + ')'); });
      rot(c.tail, tail, c); c.ears.forEach(e => rot(e, ear, c)); rot(c.ant, 6 * Math.sin(t * 3) - c.lag * 2, c);
      if (c.shadow) { const k = Math.max(.45, 1 + y / c.h * 1.4); c.shadow.setAttribute('transform', 'scale(' + f(k) + ' ' + f(k) + ')'); c.shadow.setAttribute('opacity', f(.14 * k)); }
    }
    requestAnimationFrame(tick);
  };
  if (!matchMedia('(prefers-reduced-motion:reduce)').matches) requestAnimationFrame(tick);
  return { make, go, all, set onStep(fn) { onStep = fn; } };
})();
