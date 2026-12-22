(() => {
'use strict';

/* ------------------------------------------------------------------ *
 *  1. Content: read data.js, tidy it, and load edits saved in browser
 * ------------------------------------------------------------------ */
const $ = id => document.getElementById(id);
const KEY = 'keynote-story-v1';
const str = (v, max) => (v === null || v === undefined || typeof v === 'object' ? '' : String(v)).trim().slice(0, max);
const obj = v => v && typeof v === 'object' ? v : {};
const list = (v, max) => (Array.isArray(v) ? v : []).filter(x => x && typeof x === 'object').slice(0, max);
const pick = (v, all) => all.includes(v) ? v : all[0];
const colour = (v, d) => /^#[0-9a-f]{6}$/i.test(v) ? v : d;
const SCENES = ['Hello', 'The problem', 'The app', 'Search', 'Proof', 'Team', 'Try it', 'Goodbye'];

function tidy(d) {
  d = obj(d); const l = obj(d.look), a = obj(d.app), p = obj(d.problem), c = obj(d.contact), sc = Array.isArray(d.scenes) ? d.scenes : [];
  return {
    name: str(d.name, 50), tagline: str(d.tagline, 140),
    look: {
      skin: colour(l.skin, '#c68863'), hairColor: colour(l.hairColor, '#1d1416'), hair: pick(l.hair, ['short', 'wavy', 'long']), beard: pick(l.beard, ['none', 'stubble', 'full']),
      glasses: pick(l.glasses, ['no', 'yes']), jacket: colour(l.jacket, '#efe8ea'), shirt: colour(l.shirt, '#241220'), trousers: colour(l.trousers, '#6d5468')
    },
    scenes: SCENES.map((n, i) => ({ title: str(obj(sc[i]).title, 60) || n, text: str(obj(sc[i]).text, 180) })),
    problem: { question: str(p.question, 60), facts: list(p.facts, 2).map(x => ({ value: str(x.value, 8), label: str(x.label, 50) })) },
    app: {
      name: str(a.name, 40), search: str(a.search, 40),
      people: list(a.people, 24).map(x => ({ name: str(x.name, 40), role: str(x.role, 40), skills: str(x.skills, 160), proof: str(x.proof, 220) })),
      team: list(a.team, 6).map(x => ({ need: str(x.need, 40), lead: str(x.lead, 40), backup: str(x.backup, 40) }))
    },
    contact: { email: str(c.email, 120), links: list(c.links, 5).map(x => ({ label: str(x.label, 50), url: str(x.url, 300) })) }
  };
}

// Only ordinary web links are allowed, so a pasted "javascript:" address can never run.
function safeUrl(u) {
  if (!u) return '';
  if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u;
  try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; }
}
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } },
  set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } },
  clear() { try { localStorage.removeItem(KEY); } catch { /* nothing saved */ } }
};
const fileData = tidy(window.STORY), filePrint = JSON.stringify(fileData);
let olderEdits = null;           // browser edits made before data.js last changed
let data = (() => {
  const s = store.get(); if (!s || !s.data) return fileData;
  const mine = tidy(s.data); if (s.base === filePrint) return mine;
  if (JSON.stringify(mine) !== filePrint) olderEdits = mine;
  return fileData;
})();

// Every word goes in as text, never as HTML.
function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') e.className = v; else if (k === 'i') e.style.setProperty('--i', v);
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, ''); else if (v !== false && v !== undefined) e.setAttribute(k, v);
  }
  e.append(...kids.filter(k => k !== null && k !== undefined && k !== '')); return e;
}
const calm = matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ *
 *  2. The demo app on the screen
 * ------------------------------------------------------------------ */
const LEVELS = ['', 'Basic', 'Working', 'Expert'];
const skillsOf = p => p.skills.split(',').map(s => { const m = /^(.*?)\s*([123])?$/.exec(s.trim()); return { name: m[1], level: +(m[2] || 1) }; }).filter(s => s.name);
const initials = n => n.split(/\s+/).filter(Boolean).slice(0, 2).map(w => Array.from(w)[0]).join('').toLocaleUpperCase();
const meter = n => { const m = el('span', { class: 'lv', role: 'img', 'aria-label': LEVELS[n] }); for (let i = 1; i < 4; i++) m.append(el('u', { class: i <= n ? 'f' : '' })); return m; };
const skillRow = (s, q) => el('li', { class: q && s.name.toLowerCase().includes(q) ? 'hit' : '' }, el('span', {}, s.name), meter(s.level));
const who = p => el('div', { class: 'who' }, el('i', { 'aria-hidden': 'true' }, initials(p.name)), el('div', {}, el('b', {}, p.name), el('small', {}, p.role)));
let expert = false;

function renderCards() {
  const q = $('q').value.trim().toLowerCase(), need = expert ? 3 : 1;
  const found = data.app.people.map(p => {
    const sk = skillsOf(p), hits = sk.filter(s => s.level >= need && (!q || s.name.toLowerCase().includes(q)));
    const text = q && (p.name + ' ' + p.role).toLowerCase().includes(q) && sk.some(s => s.level >= need);
    return { p, sk, score: hits.length ? Math.max(...hits.map(s => s.level)) : text ? 1 : 0 };
  }).filter(x => x.score);
  if (q) found.sort((a, b) => b.score - a.score);
  $('cards').replaceChildren(...found.map((x, i) => el('button', { class: 'card', type: 'button', i, onclick: () => openPerson(x.p) }, who(x.p), el('ul', { class: 'sk' }, ...x.sk.map(s => skillRow(s, q))))));
  if (!found.length) $('cards').append(el('p', { class: 'none' }, 'Nobody has that yet. Try another skill.'));
  $('count').textContent = found.length === 1 ? '1 person' : found.length + ' people';
}
function openPerson(p) {
  $('drawer').replaceChildren(who(p), el('ul', { class: 'sk' }, ...skillsOf(p).map(s => skillRow(s))), el('div', { class: 'proof' }, el('b', {}, 'Proof'), p.proof || 'Nothing recorded yet.'), el('button', { id: 'shut', type: 'button', onclick: () => shut(true) }, 'Close'));
  $('drawer').classList.add('on');
}
function shut(focus) { $('drawer').classList.remove('on'); if (focus) $('q').focus({ preventScroll: true }); }
function renderTeam() {
  $('team').replaceChildren(...data.app.team.map((t, i) => el('div', { class: 'need' + (t.backup ? '' : ' risk'), i }, el('b', {}, t.need), el('span', {}, el('small', {}, 'Lead'), t.lead), el('span', { class: 'bk' }, el('small', {}, 'Backup'), t.backup || 'Only one person'))));
}
$('q').addEventListener('input', () => { shut(); renderCards(); });
$('expert').addEventListener('click', () => { expert = !expert; $('expert').setAttribute('aria-pressed', expert); shut(); renderCards(); });
function resetApp() { expert = false; $('expert').setAttribute('aria-pressed', false); $('q').value = ''; $('q').classList.remove('hot'); shut(); $('cards').hidden = false; $('team').hidden = true; document.querySelector('.body').scrollTop = 0; }

function fill() {
  document.title = data.name || 'My site'; $('brand').textContent = data.name;
  $('name').textContent = $('byeName').textContent = data.name; $('tag').textContent = data.tagline;
  $('question').textContent = data.problem.question; $('facts').replaceChildren(...data.problem.facts.map(f => el('div', {}, el('b', {}, f.value), el('span', {}, f.label))));
  $('appName').textContent = data.app.name; const links = [];
  if (data.contact.email) links.push(el('a', { href: 'mailto:' + encodeURIComponent(data.contact.email).replace(/%40/g, '@') }, data.contact.email));
  for (const l of data.contact.links) { const u = safeUrl(l.url); if (u) links.push(el('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, l.label || l.url)); }
  $('links').replaceChildren(...links);
  $('dots').replaceChildren(...data.scenes.map((s, i) => el('button', { type: 'button', title: s.title, 'aria-label': s.title, onclick() { stopShow(); goTo(i); } })));
  buildFigure();
}

/* ------------------------------------------------------------------ *
 *  3. The presenter: a jointed figure, drawn in SVG
 *     Units: feet at 0,0, up is negative, about 620 tall.
 * ------------------------------------------------------------------ */
const NS = 'http://www.w3.org/2000/svg', svg = $('fig');
const S = (tag, at = {}, ...kids) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); e.append(...kids); return e; };
const mix = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
let F = null;                    // the moving parts

const HAIR = {
  short: ['M-32 -2 C-39 -34 -26 -56 2 -57 C30 -58 40 -34 32 -2 L29 -3 C30 -14 28 -22 24 -27 C8 -24 -10 -26 -22 -32 C-28 -24 -30 -14 -29 -3Z', ''],
  wavy: ['M-32 0 C-42 -16 -40 -36 -30 -46 C-24 -60 -4 -66 10 -61 C26 -64 40 -50 39 -34 C42 -22 38 -8 32 0 L29 -2 C31 -12 29 -20 25 -25 C18 -20 10 -30 2 -25 C-6 -20 -12 -32 -20 -27 C-27 -22 -30 -12 -29 -2Z', ''],
  long: ['M-31 4 C-40 -34 -24 -60 4 -59 C32 -58 40 -32 31 4 C31 -10 26 -24 8 -38 C-4 -26 -22 -22 -31 4Z', 'M-34 -14 C-40 -58 40 -62 36 -14 C38 16 44 44 38 68 C20 78 -20 78 -38 68 C-44 44 -36 16 -34 -14Z']
};
function hand(c, d) {           // three hand shapes; fingers run along +x
  const f = (x1, y1, x2, y2, w = 7) => S('path', { d: `M${x1} ${y1}L${x2} ${y2}`, stroke: c, 'stroke-width': w, 'stroke-linecap': 'round', fill: 'none' });
  const palm = () => S('path', { d: 'M-5 -8 C2 -12 14 -11 18 -8 L18 9 C12 12 2 11 -5 8Z', fill: c });
  const l = (x1, y1, x2, y2) => S('path', { d: `M${x1} ${y1}L${x2} ${y2}`, stroke: d, 'stroke-width': 1.3, 'stroke-linecap': 'round', fill: 'none' });
  return {
    open: S('g', {}, palm(), f(15, -7, 33, -13, 6.4), f(17, -2.4, 38, -4.5, 6.4), f(17, 2.6, 37, 3.6, 6.4), f(15, 7, 32, 11, 6), f(4, -8, 14, -21, 7)),
    point: S('g', {}, palm(), f(15, -5, 41, -6, 7), f(15, 1.5, 20, 1.5, 8), f(14, 7, 18, 7, 7.4), f(5, 6, 17, -.5, 6.4), l(17, 4.4, 23, 4.2)),
    rest: S('g', {}, palm(), f(14, -3.5, 27, -2, 8.5), f(14, 4, 26, 4.5, 8.5), f(3, -7, 15, -11, 7), l(18, .8, 28, 1.3))
  };
}

function buildFigure() {
  const L = data.look, skin = L.skin, sd = mix(skin, '#4a1028', .28), hd = mix(L.hairColor, '#ffffff', .1);
  const J = L.jacket, jd = mix(J, '#3a1531', .2), jl = mix(J, '#3a1531', .36), T = L.trousers, td = mix(T, '#1f0b1a', .3);
  F = {}; const keep = (n, e) => (F[n] = e);
  const [front, back] = HAIR[L.hair];
  const eye = x => S('g', { transform: `translate(${x} -3)` }, S('ellipse', { rx: 5.4, ry: 4.2, fill: '#fff' }), S('circle', { class: 'pu', r: 3.1, fill: '#20120f' }), S('path', { d: 'M-6 -2.6 Q0 -6.4 6 -2.6', stroke: '#20120f', 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }));
  const face = 'M-30 -14 C-31 12 -25 31 -11 41 Q0 47 11 41 C25 31 31 12 30 -14 C30 -48 -30 -48 -30 -14Z';
  const glasses = L.glasses === 'yes' ? S('g', { fill: 'rgb(255 255 255 / .12)', stroke: '#20120f', 'stroke-width': 2.2 }, S('rect', { x: -24, y: -11, width: 20, height: 16, rx: 5 }), S('rect', { x: 4, y: -11, width: 20, height: 16, rx: 5 }), S('path', { d: 'M-4 -5H4M-24 -6L-30 -7M24 -6L30 -7' })) : '';
  const beard = L.beard === 'none' ? '' : S('path', { d: 'M-30.4 -2 C-30 18 -24 33 -11 41.6 Q0 47.6 11 41.6 C24 33 30 18 30.4 -2 C27 8 22 14 14 15 Q0 11 -14 15 C-22 14 -27 8 -30.4 -2Z', fill: L.hairColor, opacity: L.beard === 'full' ? 1 : .28 });
  const head = keep('head', S('g', {},
    S('ellipse', { cx: -30, cy: 1, rx: 5, ry: 9, fill: sd }), S('ellipse', { cx: 30, cy: 1, rx: 5, ry: 9, fill: skin }),
    S('path', { d: face, fill: skin }), S('path', { d: 'M-30 -14 C-31 12 -25 31 -11 41 Q-4 44 2 44 C-12 32 -19 10 -17 -30 Q-29 -26 -30 -14Z', fill: sd, opacity: .55 }), beard,
    keep('features', S('g', {}, keep('eyes', S('g', {}, eye(-13), eye(13))), glasses,
      keep('brows', S('path', { d: 'M-21 -14 Q-14 -18.5 -6 -15 M6 -15 Q14 -18.5 21 -14', stroke: L.hairColor, 'stroke-width': 3.4, 'stroke-linecap': 'round', fill: 'none' })),
      S('path', { d: 'M1 -1 C3 5 6 9 5 11.5 Q2 14.5 -2.5 12.5', stroke: sd, 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round' }),
      keep('mouth', S('path', { fill: '#5a1420', stroke: L.beard === 'full' ? '#7d2b34' : mix(skin, '#5a1020', .55), 'stroke-width': 2.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' })), keep('teeth', S('path', { fill: '#fff' })))),
    S('path', { d: front, fill: L.hairColor }), S('path', { d: 'M-14 -47 C-2 -54 14 -54 25 -42', stroke: hd, 'stroke-width': 3, fill: 'none', 'stroke-linecap': 'round' })));
  const torso = keep('torso', S('g', {},
    S('path', { d: 'M-46 12 L46 12 L42 34 Q0 44 -42 34Z', fill: T }),
    keep('backHair', S('path', { d: back || 'M0 0', fill: mix(L.hairColor, '#000000', .25), transform: 'translate(0 -278)' })),
    S('path', { d: 'M-28 -227 C-50 -222 -66 -214 -67 -192 L-52 -84 L-51 22 Q0 34 51 22 L52 -84 L67 -192 C66 -214 50 -222 28 -227Z', fill: J }),
    S('path', { d: 'M-67 -192 L-52 -84 L-51 22 Q-38 26 -26 27 L-34 -90 L-44 -200Z', fill: jd }),
    S('path', { d: 'M-19 -230 L19 -230 L21 -160 L23 27 Q0 30 -21 27 L-22 -160Z', fill: L.shirt }),
    S('path', { d: 'M-13 -250 H13 V-228 Q0 -206 -13 -228Z', fill: sd }), S('path', { d: 'M-14 -228 Q0 -205 14 -228', stroke: mix(L.shirt, '#ffffff', .18), 'stroke-width': 3, fill: 'none' }),
    S('path', { d: 'M-16 -232 L-31 -226 L-42 -182 L-33 -176 L-38 -168 L-21 -96 L-20 -160Z', fill: jd, stroke: jl, 'stroke-width': 1.4 }),
    S('path', { d: 'M16 -232 L31 -226 L42 -182 L33 -176 L38 -168 L22 -96 L20 -160Z', fill: mix(J, '#ffffff', .25), stroke: jl, 'stroke-width': 1.4 }),
    S('path', { d: 'M30 -36 H47 M-46 -36 H-30', stroke: jl, 'stroke-width': 2.4, 'stroke-linecap': 'round' }),
    head));
  const shoe = n => keep(n, S('g', {}, S('path', { d: 'M-15 -20 L11 -20 C16 -10 34 -10 37 1 L37 4 L-17 4 C-19 -6 -17 -14 -15 -20Z', fill: '#fbf6f8' }), S('path', { d: 'M-17 3 H37.5 V8 Q37 10 34 10 H-15 Q-17 10 -17 8Z', fill: '#db2777' }), S('path', { d: 'M11 -14 L17 -8 M4 -14 L12 -7', stroke: '#b79aaa', 'stroke-width': 1.8, 'stroke-linecap': 'round' })));
  const arm = (n, fillC) => { const h = hand(skin, sd); F[n + 'h'] = h; return S('g', {}, keep(n + 'w', S('g', {}, h.open, h.point, h.rest)), keep(n, S('path', { fill: fillC, stroke: jl, 'stroke-width': 1.4, 'stroke-opacity': .7 })), keep(n + 'f', S('path', { fill: fillC }))); };
  keep('shadow', S('ellipse', { rx: 105, ry: 11, cy: 9, fill: '#0c030a', opacity: .55 }));
  keep('root', S('g', { id: 'me' }, F.shadow, shoe('ls'), shoe('rs'), keep('ll', S('path', { fill: td })), keep('rl', S('path', { fill: T })), torso, arm('la', jd), arm('ra', J)));
  F.pupils = F.eyes.querySelectorAll('.pu'); F.root.addEventListener('click', () => { pose.wave = performance.now() + 1900; });
  keep('dot', S('circle', { r: 6, fill: '#ff2d8d', stroke: '#fff', 'stroke-width': 2 }));   // laser pointer
  svg.replaceChildren(F.root, F.dot);
}

// A tapered limb with round joints.
const n1 = v => v.toFixed(1);
function limb(...pts) {
  let d = '';
  pts.forEach(([x, y, w], i) => {
    d += `M${n1(x - w)} ${n1(y)}a${w} ${w} 0 1 0 ${2 * w} 0a${w} ${w} 0 1 0 ${-2 * w} 0Z`;
    if (i) { const [a, b, u] = pts[i - 1], l = Math.hypot(x - a, y - b) || 1, nx = -(y - b) / l, ny = (x - a) / l; d += `M${n1(a + nx * u)} ${n1(b + ny * u)}L${n1(x + nx * w)} ${n1(y + ny * w)}L${n1(x - nx * w)} ${n1(y - ny * w)}L${n1(a - nx * u)} ${n1(b - ny * u)}Z`; }
  });
  return d;
}
// Two-bone reach: where the elbow or knee goes so the hand or foot lands on target.
function reach(ax, ay, cx, cy, l1, l2, bend) {
  let dx = cx - ax, dy = cy - ay, D = Math.hypot(dx, dy) || 1; const d = Math.min(l1 + l2 - .5, Math.max(Math.abs(l1 - l2) + 8, D));
  dx /= D; dy /= D; const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)) * bend;
  return { jx: ax + dx * a - dy * h, jy: ay + dy * a + dx * h, ex: ax + dx * d, ey: ay + dy * d };
}

/* ------------------------------------------------------------------ *
 *  4. Bringing the presenter to life
 * ------------------------------------------------------------------ */
// Every value is a spring: [position, velocity, target, stiffness]
const sp = (v, k = 70) => ({ p: v, v: 0, t: v, k });
const B = { x: sp(-260, 9), lean: sp(0), tilt: sp(0), turn: sp(0), nod: sp(0), rx: sp(84, 60), ry: sp(-262, 60), lx: sp(-84, 60), ly: sp(-262, 60), brow: sp(0), mouth: sp(0, 260), dir: sp(0, 60) };
const pose = { target: null, wave: 0, talkTo: 0, home: 0, mode: 'rest', blink: 0, phase: 0 };
let W = 0, H = 0, floorY = 0, scale = 1, stacked = false, scr = null;
const mouse = { x: 0, y: 0, at: -1e9 };

function measure() {
  W = $('stage').clientWidth; H = $('stage').clientHeight;
  scr = $('screen').getBoundingClientRect(); stacked = scr.left < W * .2;
  if (stacked) { floorY = H - 34; scale = Math.min((floorY - scr.bottom - 6) / 625, W * .4 / 215); }
  else { floorY = H * .925; scale = Math.min((floorY - 84) / 640, scr.left / 300) * .97; }
}
function standAt(step) {
  if (stacked) return W * .2;
  const left = $('screen').offsetLeft; return left - (step === 0 || step === 6 || step === 7 ? 196 : step % 2 ? 206 : 184) * scale;
}

function animate(time, dt) {
  const t = time / 1000, still = calm.matches, k = scale, talking = time < pose.talkTo && !still;
  const px = B.x.p, walking = Math.abs(B.x.t - B.x.p) > 6 && !still, speed = Math.min(420, Math.max(-420, B.x.v)) / k;
  // Look at what is being shown; otherwise follow the visitor's cursor, otherwise face the room.
  let look = null, tgt = pose.target && pose.target();
  if (tgt) { const r = tgt.getBoundingClientRect(); tgt = r.width ? { x: r.left + 1, y: r.top + Math.min(r.height / 2, 60) } : null; if (tgt && (tgt.y > scr.bottom - 6 || tgt.y < scr.top)) tgt = null; }
  const glance = tgt && (!talking || Math.sin(t * 1.1) > -.35);
  if (glance) look = tgt; else if (time - mouse.at < 2500) look = mouse;
  const hx = px, hy = floorY - 560 * k; let lx = 0, ly = 0;
  if (look) { const dx = look.x - hx, dy = look.y - hy, d = Math.hypot(dx, dy) + 60; lx = dx / d; ly = dy / d; }
  if (walking) lx = Math.sign(speed) * .8;
  B.turn.t = lx; B.nod.t = ly; B.tilt.t = lx * 3 + (talking ? Math.sin(t * 2.3) * 2.2 : 0); B.dir.t = walking ? Math.sign(speed) : 0;
  B.lean.t = walking ? speed * .012 : tgt ? 2.5 : 0; B.brow.t = talking ? Math.max(0, Math.sin(t * 1.7)) * 3 : pose.wave > time ? 3 : 0;
  B.mouth.t = talking ? Math.max(0, Math.sin(t * 17) * .5 + Math.sin(t * 11.3) * .5) * .9 + .08 : pose.wave > time ? .55 : 0;
  // Arms
  F.dot.style.display = tgt && !walking ? '' : 'none';
  if (tgt) { F.dot.setAttribute('cx', n1(tgt.x + (still ? 0 : Math.sin(t * 5.1) * 1.6))); F.dot.setAttribute('cy', n1(tgt.y + (still ? 0 : Math.cos(t * 4.3) * 1.6))); }
  const breathe = still ? 0 : Math.sin(t * 1.6) * 1.6; let rh = 'rest', lh = 'rest';
  B.rx.t = 82; B.ry.t = -258; B.lx.t = -82; B.ly.t = -258;
  if (walking) { B.rx.t += Math.sin(pose.phase) * 42; B.lx.t += Math.sin(pose.phase) * 42; B.ry.t -= 14; B.ly.t -= 14; }
  else if (pose.wave > time) { B.rx.t = 142 + (still ? 0 : Math.sin(t * 11) * 24); B.ry.t = -590; rh = 'open'; }
  else if (tgt) {
    const sx = 60, sy = -497, dx = (tgt.x - px) / k - sx, dy = (tgt.y - floorY) / k - sy, d = Math.hypot(dx, dy) || 1, edge = stacked ? ((scr.bottom - 6 - floorY) / k - sy) / (dy / d) : ((scr.left + 8 - px) / k - sx) / (dx / d);
    const r = Math.max(70, Math.min(200, edge - 50));      // the hand stops at the edge of the screen
    B.rx.t = sx + dx / d * r; B.ry.t = sy + dy / d * r; rh = 'point';
    if (stacked) { B.rx.t = 138; B.ry.t = -582; }           // on phones the screen is overhead, so point straight up
    if (talking) { B.lx.t = -66 + Math.sin(t * 2.1) * 14; B.ly.t = -345 + Math.sin(t * 3.1) * 18; lh = 'open'; }
  } else if (talking) { B.rx.t = 96 + Math.sin(t * 2.6) * 18; B.ry.t = -350 + Math.sin(t * 3.4) * 26; B.lx.t = -92 + Math.sin(t * 2.2 + 1) * 16; B.ly.t = -335 + Math.sin(t * 2.9 + 2) * 26; rh = lh = 'open'; }
  for (const s of Object.values(B)) {
    if (still) { s.p = s.t; s.v = 0; continue; }
    if (s === B.x) { const want = Math.max(-1, Math.min(1, (s.t - s.p) / (70 * k))) * 250 * k; s.v += (want - s.v) * Math.min(1, dt * 7); s.p += s.v * dt; continue; }
    s.v += ((s.t - s.p) * s.k - s.v * 1.5 * Math.sqrt(s.k)) * dt; s.p += s.v * dt;
  }
  if (walking) pose.phase += Math.abs(speed) * dt / 38;

  // Draw: hips, legs, body, arms, face
  const go = still ? 0 : Math.min(1, Math.abs(speed) / 130), bob = go * Math.abs(Math.cos(pose.phase)) * 9, hipY = -286 - bob + go * 6 + breathe * .4;
  F.root.setAttribute('transform', `translate(${n1(B.x.p)} ${n1(floorY)}) scale(${k.toFixed(4)})`);
  F.shadow.setAttribute('rx', 100 + go * 20);
  for (const [n, side, ph] of [['l', -1, 0], ['r', 1, Math.PI]]) {
    const a = pose.phase + ph, sway = B.dir.p, fx = side * (30 - go * 20) + Math.cos(a) * 58 * go * sway, up = Math.max(0, Math.sin(a) * -1) * 34 * go;
    const f = reach(side * 21, hipY + 10, fx, -22 - up, 134, 134, sway < -.2 ? 1 : sway > .2 ? -1 : side * -.14);
    F[n + 'l'].setAttribute('d', limb([side * 21, hipY + 10, 26], [f.jx, f.jy, 20], [f.ex, f.ey, 15]));
    const face = go > .3 ? Math.sign(sway) || 1 : side; F[n + 's'].setAttribute('transform', `translate(${n1(f.ex)} ${n1(-10 - up)}) scale(${(face * (go > .3 ? 1 : .8)).toFixed(2)} 1) rotate(${n1(up * .5)})`);
  }
  const lean = B.lean.p * Math.PI / 180, cs = Math.cos(lean), sn = Math.sin(lean), at = (x, y) => [x * cs - y * sn, hipY + x * sn + y * cs];
  F.torso.setAttribute('transform', `translate(0 ${n1(hipY)}) rotate(${B.lean.p.toFixed(2)})`);
  for (const [n, side, shape] of [['l', -1, lh], ['r', 1, rh]]) {
    const [sx, sy] = at(side * 49, -203 - breathe * .6), tx = B[n + 'x'].p, ty = B[n + 'y'].p;
    // Elbows point out when the arm hangs, and drop below the arm when it is raised or stretched.
    const out = (tx - sx) * side, far = Math.hypot(tx - sx, ty - sy) || 1, lift = Math.max(0, Math.min(1, (Math.max(out, (sy - ty) * 2) / far - .3) / .45));
    const r = reach(sx, sy, tx, ty, 108, 104, side * (lift * 2 - 1));
    const ang = Math.atan2(r.ey - r.jy, r.ex - r.jx), wx = r.ex - Math.cos(ang) * 9, wy = r.ey - Math.sin(ang) * 9;
    F[n + 'a'].setAttribute('d', limb([sx, sy, 20])); F[n + 'a'].setAttribute('d', limb([sx, sy, 20], [r.jx, r.jy, 16.5], [wx, wy, 13]));
    F[n + 'af'].setAttribute('d', limb([sx, sy, 19.3], [r.jx, r.jy, 15.8], [wx, wy, 12.3]));
    const flip = shape === 'open' || shape === 'point' ? (side > 0 ? 1 : -1) : -side;
    F[n + 'aw'].setAttribute('transform', `translate(${n1(r.ex + Math.cos(ang) * 7)} ${n1(r.ey + Math.sin(ang) * 7)}) rotate(${n1(ang * 180 / Math.PI)}) scale(1.02 ${flip * 1.02})`);
    for (const s in F[n + 'ah']) F[n + 'ah'][s].style.display = s === shape ? '' : 'none';
  }
  const turn = B.turn.p, nod = B.nod.p;
  F.head.setAttribute('transform', `translate(${n1(turn * 3)} ${n1(-278 + nod * 2)}) rotate(${B.tilt.p.toFixed(2)})`);
  F.features.setAttribute('transform', `translate(${n1(turn * 7)} ${n1(nod * 4)})`); F.brows.setAttribute('transform', `translate(0 ${n1(-B.brow.p)})`);
  F.pupils.forEach(p => { p.setAttribute('cx', n1(turn * 2.2)); p.setAttribute('cy', n1(nod * 1.5)); });
  if (time > pose.blink + 150) pose.blink = time + 1800 + Math.random() * 3200;
  const shutE = !still && time > pose.blink; F.eyes.setAttribute('transform', shutE ? 'translate(0 -2.6) scale(1 .12)' : '');
  const o = Math.max(0, B.mouth.p) * 12;
  F.mouth.setAttribute('d', `M-10 22.5 Q0 ${n1(27 + o * .1)} 10 22 Q${n1(6)} ${n1(28 + o)} 0 ${n1(28 + o * 1.05)} Q-7 ${n1(28 + o)} -10 22.5Z`);
  F.teeth.setAttribute('d', o > 2.5 ? 'M-7.6 24 Q0 27.4 7.8 23.6 L6.4 27 Q0 30 -6 27.2Z' : 'M0 0');
}

/* ------------------------------------------------------------------ *
 *  5. The scenes: what the screen does while the presenter talks
 * ------------------------------------------------------------------ */
let active = -1, run = 0;
const wait = ms => new Promise(r => setTimeout(r, calm.matches ? 0 : ms));
const view = id => document.querySelectorAll('.view').forEach(v => v.classList.toggle('on', v.id === id));
const firstCard = () => document.querySelector('.card');

async function type(text, live) {
  const q = $('q'); q.classList.add('hot'); q.value = '';
  if (calm.matches) q.value = text;
  else for (const ch of Array.from(text)) { await wait(170); if (!live()) return; q.value += ch; }
  renderCards(); await wait(500); if (live()) q.classList.remove('hot');
}
const PLAY = [
  async live => { view('hello'); pose.target = null; await wait(calm.matches ? 0 : 1500); if (live()) pose.wave = performance.now() + (calm.matches ? 1e12 : 2400); },
  async live => { view('ask'); pose.target = null; await wait(900); if (live()) pose.target = () => $('question'); await wait(3200); if (live()) pose.target = () => $('facts'); },
  async live => { renderCards(); view('app'); await wait(500); if (live()) pose.target = () => $('appName'); await wait(2600); if (live()) pose.target = firstCard; },
  async live => { renderCards(); view('app'); pose.target = () => $('q'); await wait(1000); if (!live()) return; await type(data.app.search, live); if (live()) { pose.target = firstCard; const c = firstCard(); if (c) c.classList.add('hot'); } },
  async live => {
    $('q').value = data.app.search; renderCards(); view('app'); pose.target = firstCard; const c = firstCard(); if (!c) return;
    c.classList.add('hot'); await wait(1100); if (!live()) return; const p = data.app.people.find(x => x.name === c.querySelector('b').textContent); if (p) openPerson(p);
    await wait(700); if (live()) pose.target = () => document.querySelector('.proof');
  },
  async live => {
    renderTeam(); $('cards').hidden = true; $('team').hidden = false; $('count').textContent = 'Suggested team'; view('app'); pose.target = () => document.querySelector('.need');
    await wait(3400); if (!live()) return; const row = document.querySelector('.need.risk') || document.querySelector('.need'); if (!row) return;
    const list = document.querySelector('.body'); list.scrollTop += row.getBoundingClientRect().bottom - list.getBoundingClientRect().bottom + 12; pose.target = () => row; },
  async live => { renderCards(); view('app'); pose.target = () => $('q'); await wait(3600); if (live()) pose.target = null; },
  async live => { view('bye'); pose.target = null; await wait(700); if (live()) pose.wave = performance.now() + (calm.matches ? 1e12 : 3000); }
];

function show(i) {
  active = i; const id = ++run, s = data.scenes[i]; pose.wave = 0;
  if (document.activeElement && $('screen').contains(document.activeElement)) document.activeElement.blur();
  resetApp();
  [...$('dots').children].forEach((d, k) => k === i ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current'));
  let n = 0; const words = (t, lead) => t.split(/\s+/).filter(Boolean).flatMap(w => [el('span', { i: lead + n++ }, w), ' ']);
  $('sayT').replaceChildren(...words(s.title, 2)); $('sayP').replaceChildren(...words(s.text, 5));
  pose.talkTo = performance.now() + 300 + n * 105 + (s.title + s.text).length * 28;
  B.x.t = standAt(i); PLAY[i](() => run === id); chime(i);
}

/* ------------------------------------------------------------------ *
 *  6. Scrolling, the show, and the main loop
 * ------------------------------------------------------------------ */
const COUNT = SCENES.length; let stepLen = 1, auto = null, lastT = 0;
const goTo = i => scrollTo(0, i === COUNT - 1 ? stepLen * COUNT : i ? (i + .4) * stepLen : 0);
const hold = i => { const s = data.scenes[i]; return 3800 + (s.title.length + s.text.length) * 42 + (i === 0 ? 1200 : 0); };
function startShow() { if (active === COUNT - 1) goTo(0); auto = { i: active === COUNT - 1 ? 0 : active, next: performance.now() + hold(active === COUNT - 1 ? 0 : active) }; $('play').textContent = 'Stop'; }
function stopShow() { if (auto) { auto = null; $('play').textContent = 'Play the show'; } }

function layout() {
  measure(); stepLen = Math.max(420, Math.round(H * .8)); $('track').style.height = stepLen * COUNT + innerHeight + 'px';
  if (active >= 0) { goTo(active); B.x.t = standAt(active); }
}
function frame(time) {
  requestAnimationFrame(frame); const dt = Math.min(.033, Math.max(.001, (time - lastT) / 1000)); lastT = time;
  const want = Math.max(0, Math.min(COUNT - 1, Math.floor(scrollY / stepLen))); if (want !== active) show(want);
  if (auto && time > auto.next) { if (auto.i >= COUNT - 1) stopShow(); else { auto.i++; goTo(auto.i); auto.next = time + hold(auto.i); } }
  animate(time, dt);
}
let size = '', timer0 = 0;
addEventListener('resize', () => { clearTimeout(timer0); timer0 = setTimeout(() => { const k = $('stage').clientWidth + 'x' + $('stage').clientHeight; if (k !== size) { size = k; layout(); } }, 120); });
addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.at = performance.now(); }, { passive: true });
addEventListener('wheel', stopShow, { passive: true }); addEventListener('touchmove', stopShow, { passive: true });
$('screen').addEventListener('pointerdown', stopShow);
addEventListener('keydown', e => { if (e.key === 'Escape' && $('drawer').classList.contains('on')) shut(true); if (/^(Arrow|Page|Home|End|Escape)/.test(e.key)) stopShow(); });
$('play').addEventListener('click', () => auto ? stopShow() : startShow());
$('again').addEventListener('click', () => { goTo(0); startShow(); });

/* ------------------------------------------------------------------ *
 *  7. Sound: a small electric piano, bass and brushes
 * ------------------------------------------------------------------ */
const CHORDS = [                                            // a relaxed ii V I vi
  { bass: 38, notes: [60, 65, 69, 76] }, { bass: 43, notes: [59, 65, 69, 76] },
  { bass: 36, notes: [59, 64, 67, 74] }, { bass: 45, notes: [61, 67, 70, 76] }
];
const BEAT = 60 / 84;
let ac = null, out = null, noise = null, soundOn = false, timer = 0, beat = 0, nextAt = 0, chord = 0;
const hz = m => 440 * 2 ** ((m - 69) / 12);

function piano(m, at, len, vol) {
  for (const [mult, v, type, l] of [[1, vol, 'sine', len], [2, vol * .22, 'triangle', len * .5], [7, vol * .05, 'sine', .14]]) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.value = hz(m) * mult; o.detune.value = Math.random() * 6 - 3;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .012); g.gain.exponentialRampToValueAtTime(.0004, at + l);
    o.connect(g).connect(out); o.start(at); o.stop(at + l + .05);
  }
}
function brush(at, vol) {
  const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noise; f.type = 'highpass'; f.frequency.value = 6000;
  g.gain.setValueAtTime(vol, at); g.gain.exponentialRampToValueAtTime(.0004, at + .12); s.connect(f).connect(g).connect(out); s.start(at, Math.random() * .5, .14);
}
function band() {
  if (nextAt < ac.currentTime) nextAt = ac.currentTime + .06;
  while (nextAt < ac.currentTime + .4) {
    const b = beat % 4, c = CHORDS[chord = Math.floor(beat / 4) % 4], swing = nextAt + BEAT * .66;
    if (b === 0) c.notes.forEach((n, i) => piano(n, nextAt + i * .018, BEAT * 3.4, .075));
    if (b === 2) c.notes.slice(1).forEach(n => piano(n, swing, BEAT * 1.2, .042));
    piano(c.bass + [0, 7, 12, 7][b], nextAt, BEAT * .95, b ? .1 : .14);
    brush(nextAt, b % 2 ? .05 : .022); if (b % 2) brush(swing, .024);
    beat++; nextAt += BEAT;
  }
}
// Each new scene plays a quick run up the current chord.
function chime(i) { if (!soundOn || !ac || ac.state !== 'running') return; const n = CHORDS[chord].notes; for (let k = 0; k < 4; k++) piano(n[(k + i) % 4] + 12, ac.currentTime + .03 + k * .07, .9, .03); }

async function setSound(on) {
  const b = $('sound');
  try {
    if (on && !ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)();
      out = ac.createGain(); const lp = ac.createBiquadFilter(), dl = ac.createDelay(1), fb = ac.createGain(); lp.frequency.value = 7000; dl.delayTime.value = BEAT * .66; fb.gain.value = .18;
      out.connect(lp).connect(ac.destination); out.connect(dl).connect(fb).connect(dl); fb.connect(lp);
      noise = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    soundOn = on; b.setAttribute('aria-pressed', String(on)); clearInterval(timer);
    if (!ac) return;
    if (on) { out.gain.value = .8; await ac.resume(); if (!soundOn) return; clearInterval(timer); beat = 0; nextAt = 0; band(); timer = setInterval(band, 120); }
    else await ac.suspend();
  } catch { soundOn = false; clearInterval(timer); b.setAttribute('aria-pressed', 'false'); }
}
$('sound').addEventListener('click', () => setSound(!soundOn));
document.addEventListener('visibilitychange', () => { if (!ac || !soundOn) return; if (document.hidden) { clearInterval(timer); ac.suspend(); } else setSound(true); });

/* ------------------------------------------------------------------ *
 *  8. The editor
 * ------------------------------------------------------------------ */
const editor = $('editor'), form = $('form'), msg = $('msg');
let draft = null, armed = false, fieldNo = 0;
const clone = v => JSON.parse(JSON.stringify(v));
function disarm() { armed = false; $('reset').textContent = 'Start over'; $('copyWrap').hidden = true; }
const touched = () => { msg.textContent = 'Not saved yet.'; disarm(); };

function field(o, key, label, opt = {}) {
  const tag = opt.options ? 'select' : opt.area ? 'textarea' : 'input';
  const input = el(tag, { id: `f${++fieldNo}`, type: tag === 'input' ? opt.type || 'text' : undefined, maxlength: opt.max, autocomplete: 'off' });
  for (const [v, t] of opt.options || []) input.append(el('option', { value: v }, t));
  input.value = o[key]; input.addEventListener('input', () => { o[key] = input.value; touched(); });
  return el('label', { class: opt.span || '' }, label, input);
}
function rows(title, arr, blank, addText, max, make) {
  const set = el('fieldset', {}, el('legend', {}, title));
  const redo = last => { touched(); const fresh = rows(title, arr, blank, addText, max, make); set.replaceWith(fresh); const r = fresh.querySelectorAll('.row'); (last ? r[r.length - 1].querySelector('input') : fresh.querySelector('.add')).focus(); };
  arr.forEach((it, i) => set.append(el('div', { class: 'row' }, ...make(it), el('div', { class: 'tools' }, el('button', { type: 'button', 'aria-label': `Remove ${title} ${i + 1}`, onclick() { arr.splice(i, 1); redo(); } }, 'Remove')))));
  set.append(el('div', { class: 'tools' }, el('button', { type: 'button', class: 'add', disabled: arr.length >= max, onclick() { arr.push(blank()); redo(true); } }, addText))); return set;
}
function renderForm() {
  const d = draft, L = d.look, c = (k, t) => field(L, k, t, { type: 'color', span: 's2' }), o = (k, t, ...v) => field(L, k, t, { span: 's2', options: v });
  form.replaceChildren(
    ...(olderEdits ? [el('div', { class: 'tools', style: 'margin-top:20px' }, el('p', {}, 'data.js has changed since you last edited here, so the page is using data.js.'), el('button', { type: 'button', onclick() { draft = clone(olderEdits); olderEdits = null; renderForm(); msg.textContent = 'Your earlier edits are back. Press Save to use them.'; } }, 'Bring back my earlier edits'))] : []),
    el('fieldset', {}, el('legend', {}, 'You'), field(d, 'name', 'Name', { max: 50 }), field(d, 'tagline', 'Tagline', { max: 140 }), field(d.contact, 'email', 'Email', { type: 'email', max: 120 })),
    rows('Links', d.contact.links, () => ({ label: '', url: '' }), 'Add a link', 5, l => [field(l, 'label', 'Link name', { max: 50, span: 's3' }), field(l, 'url', 'Web address', { type: 'url', max: 300, span: 's3' })]),
    el('fieldset', {}, el('legend', {}, 'Your cartoon'), el('div', { class: 'row' },
      o('hair', 'Hair', ['short', 'Short'], ['wavy', 'Wavy'], ['long', 'Long']), o('beard', 'Beard', ['none', 'None'], ['stubble', 'Stubble'], ['full', 'Full']), o('glasses', 'Glasses', ['no', 'No'], ['yes', 'Yes']),
      c('skin', 'Skin'), c('hairColor', 'Hair colour'), c('jacket', 'Jacket'), c('shirt', 'Shirt'), c('trousers', 'Trousers'))),
    el('fieldset', {}, el('legend', {}, 'What you say'), ...d.scenes.map((s, i) => el('div', { class: 'row' }, field(s, 'title', `${SCENES[i]}: heading`, { max: 60, span: 's6' }), field(s, 'text', `${SCENES[i]}: words`, { max: 180, area: true, span: 's6' })))),
    el('fieldset', {}, el('legend', {}, 'The problem slide'), field(d.problem, 'question', 'Question', { max: 60 }), ...d.problem.facts.map(f => el('div', { class: 'row' }, field(f, 'value', 'Number', { max: 8, span: 's2' }), field(f, 'label', 'What it counts', { max: 50, span: 's3' })))),
    el('fieldset', {}, el('legend', {}, 'The app'), field(d.app, 'name', 'App name', { max: 40 }), field(d.app, 'search', 'Skill you search for in the demo', { max: 40 })),
    rows('People in the demo', d.app.people, () => ({ name: '', role: '', skills: '', proof: '' }), 'Add a person', 24, p => [field(p, 'name', 'Name', { max: 40, span: 's3' }), field(p, 'role', 'Role', { max: 40, span: 's3' }), field(p, 'skills', 'Skills with a level from 1 to 3, such as SQL 3, Python 2', { max: 160, span: 's6' }), field(p, 'proof', 'Proof', { max: 220, area: true, span: 's6' })]),
    rows('Suggested team', d.app.team, () => ({ need: '', lead: '', backup: '' }), 'Add a need', 6, t => [field(t, 'need', 'Need', { max: 40, span: 's2' }), field(t, 'lead', 'Lead', { max: 40, span: 's2' }), field(t, 'backup', 'Backup', { max: 40, span: 's2' })])
  );
}
$('edit').addEventListener('click', () => { stopShow(); if (!draft) { draft = clone(data); renderForm(); msg.textContent = ''; } disarm(); editor.showModal(); form.scrollTop = 0; });
$('edClose').addEventListener('click', () => editor.close());
editor.addEventListener('click', e => { if (e.target === editor) editor.close(); });
editor.addEventListener('close', () => { if (draft && JSON.stringify(tidy(draft)) === JSON.stringify(data)) draft = null; });   // unsaved drafts are kept
form.addEventListener('submit', e => { e.preventDefault(); save(); });
form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); save(); } });

function problem() { const bad = draft.contact.links.find(l => l.url.trim() && !safeUrl(l.url.trim())); return bad ? `"${bad.label || bad.url}" needs a web address that starts with https://` : ''; }
function rebuild() { fill(); show(active); }
function save() {
  const p = problem(); if (p) { msg.textContent = p; return; }
  data = tidy(draft); olderEdits = null; const ok = store.set({ base: filePrint, data }); draft = null; rebuild();
  if (ok) editor.close(); else { draft = clone(data); renderForm(); msg.textContent = 'Shown on the page, but this browser would not store it. Use "Copy my data" to keep it.'; }
}
$('save').addEventListener('click', save);
$('copy').addEventListener('click', async () => {
  const p = problem(); if (p) { msg.textContent = p; return; }
  const json = JSON.stringify(tidy(draft), null, 2).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const text = `// Everything the site says and shows lives here.\nwindow.STORY = ${json};\n`; disarm();
  try { await navigator.clipboard.writeText(text); msg.textContent = 'Copied. Paste it over everything in data.js.'; }
  catch { $('copyWrap').hidden = false; const b = $('copyBox'); b.value = text; b.focus(); b.select(); msg.textContent = 'Copy this text and paste it over everything in data.js.'; }
});
$('reset').addEventListener('click', () => {
  if (!armed) { armed = true; $('reset').textContent = 'Yes, start over'; msg.textContent = 'This removes the edits saved in this browser and goes back to data.js.'; return; }
  store.clear(); olderEdits = null; data = fileData; draft = clone(data); renderForm(); disarm(); rebuild(); msg.textContent = 'Back to what data.js says.';
});

/* ------------------------------------------------------------------ *
 *  9. Start
 * ------------------------------------------------------------------ */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
fill(); layout(); size = W + 'x' + H; B.x.p = -120 * scale;
requestAnimationFrame(t => { lastT = t; frame(t); });
})();
