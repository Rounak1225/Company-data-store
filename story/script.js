(() => {
'use strict';

/* ------------------------------------------------------------------ *
 *  1. Content: read data.js, tidy it, and load edits saved in browser
 * ------------------------------------------------------------------ */
const $ = id => document.getElementById(id);
const PICTURES = ['kite', 'book', 'cap', 'laptop', 'rocket'];
const PICTURE_NAMES = { kite: 'Kite', book: 'Book', cap: 'Graduation cap', laptop: 'Laptop', rocket: 'Rocket' };
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const KEY = 'tile-story-v1';

const str = (v, max) => (v === null || v === undefined || typeof v === 'object' ? '' : String(v)).trim().slice(0, max);
const list = (v, max) => (Array.isArray(v) ? v : []).filter(x => x && typeof x === 'object').slice(0, max);

function tidy(d) {
  d = d && typeof d === 'object' ? d : {};
  const c = d.contact && typeof d.contact === 'object' ? d.contact : {};
  return {
    sample: d.sample === true,
    name: str(d.name, 60),
    tagline: str(d.tagline, 140),
    chapters: list(d.chapters, 12).map((x, i) => ({
      year: str(x.year, 20), title: str(x.title, 60), text: str(x.text, 280),
      picture: PICTURES.includes(x.picture) ? x.picture : PICTURES[i % PICTURES.length]
    })),
    numbers: list(d.numbers, 12).map(x => ({ value: str(x.value, 12), label: str(x.label, 80) })),
    classes: list(d.classes, 60).map(x => ({ day: str(x.day, 12), time: str(x.time, 5), subject: str(x.subject, 80) })),
    timeZone: str(d.timeZone, 60),
    contact: {
      email: str(c.email, 120),
      links: list(c.links, 6).map(x => ({ label: str(x.label, 60), url: str(x.url, 300) }))
    }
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

const fileData = tidy(window.STORY);
const filePrint = JSON.stringify(fileData);
let olderEdits = null;           // browser edits made before data.js last changed
let data = (() => {
  const s = store.get();
  if (!s || !s.data) return fileData;
  if (s.base === filePrint) return tidy(s.data);
  const mine = tidy(s.data);
  if (JSON.stringify(mine) !== filePrint) olderEdits = mine;
  return fileData;
})();

/* ------------------------------------------------------------------ *
 *  2. Colours
 * ------------------------------------------------------------------ */
const C = { ink: '#14110f', cream: '#f3ead7', vermilion: '#e8472a', marigold: '#e3a014', teal: '#0d4a48', cobalt: '#1c2f9c', pink: '#dd8f9f' };
const NAMES = Object.keys(C);
const HEX = NAMES.map(n => C[n]);
const RGB = HEX.map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
const id = n => NAMES.indexOf(n);
const CYCLE = ['vermilion', 'marigold', 'teal', 'cobalt', 'pink'];
const FG = { vermilion: 'ink', marigold: 'ink', teal: 'cream', cobalt: 'cream', pink: 'ink', cream: 'ink', ink: 'cream' };
// Each scene is printed in two inks: the main one and a single accent.
const ACCENT = { vermilion: 'cream', marigold: 'vermilion', teal: 'marigold', cobalt: 'pink', pink: 'cream', cream: 'vermilion', ink: 'vermilion' };

/* ------------------------------------------------------------------ *
 *  3. Pictures, drawn in a 100 x 100 box and then cut into tiles
 * ------------------------------------------------------------------ */
// Strength (0 to 1) becomes tile size, so gradients turn into halftone shading.
let inks = { main: C.ink, accent: C.cream };
function tone(g, ink, a, b, x0, y0, x1, y1) {
  const c = nearestRgb(inks[ink]), f = g.createLinearGradient(x0, y0, x1, y1);
  f.addColorStop(0, `rgba(${c},${a})`); f.addColorStop(1, `rgba(${c},${b})`); return f;
}
const nearestRgb = hex => RGB[HEX.indexOf(hex)].join();
// Later shapes replace what is under them instead of mixing with it.
function shape(g, ink, d, a = 1, b = a, x0 = 0, y0 = 0, x1 = 0, y1 = 100) {
  const q = new Path2D(d); g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000'; g.fill(q);
  g.globalCompositeOperation = 'source-over'; g.fillStyle = tone(g, ink, a, b, x0, y0, x1, y1); g.fill(q);
}
function line(g, ink, w, d, a = 1) {
  const q = new Path2D(d); g.lineWidth = w; g.lineCap = 'butt'; g.lineJoin = 'miter'; g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; g.stroke(q);
  g.globalCompositeOperation = 'source-over'; if (ink) { g.strokeStyle = tone(g, ink, a, a, 0, 0, 0, 100); g.stroke(q); }
}
const round = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;

const DRAW = {
  kite(g) {
    line(g, 'main', 1.5, 'M49 73 C44 88 34 78 27 84 S20 97 3 95');
    shape(g, 'main', 'M70 2 L36 25 L62.5 27Z', 1, .7, 70, 2, 40, 28);
    shape(g, 'main', 'M70 2 L97 30 L62.5 27Z', .55, .22, 66, 6, 95, 30);
    shape(g, 'main', 'M36 25 L62.5 27 L49 74Z', .85, .35, 60, 28, 40, 60);
    shape(g, 'accent', 'M97 30 L62.5 27 L49 74Z', 1, .6, 64, 30, 72, 60);
    line(g, null, 1.3, 'M70 0 L48.5 76'); line(g, null, 1.3, 'M34 24.8 L99 30.2');
  },
  book(g) {
    shape(g, 'main', 'M2 34 L50 42 L98 34 V85 L50 94 L2 85Z', 1);
    line(g, null, 1.4, 'M2 80 C22 74 40 78 50 89 C60 78 78 74 98 80');
    shape(g, 'main', 'M50 36 C38 24 20 22 5 28 V77 C20 71 38 73 50 85Z', .3, .95, 5, 0, 50, 0);
    shape(g, 'main', 'M50 36 C62 24 80 22 95 28 V77 C80 71 62 73 50 85Z', .8, .22, 50, 0, 90, 0);
    for (let i = 0; i < 5; i++) line(g, null, 1.7, `M12 ${36 + i * 7} C22 ${33 + i * 7} 34 ${35 + i * 7} 43 ${42 + i * 7}`);
    shape(g, 'accent', 'M50 36 C54 18 66 6 84 5 C80 20 80 38 83 54 C68 54 56 64 50 85Z', 1, .55, 52, 60, 84, 10);
    line(g, null, 1.2, 'M50 34 V88');
  },
  cap(g) {
    shape(g, 'main', 'M24 48 V72 C34 84 66 84 76 72 V48Z', .28, 1, 26, 0, 76, 0);
    line(g, null, 5, 'M0 44 L50 64.5 L100 44');
    shape(g, 'main', 'M1 42 L50 62 L99 42 V45 L50 65.5 L1 45Z', 1);
    shape(g, 'main', 'M50 19 L99 39.5 L50 60 L1 39.5Z', 1, .5, 20, 50, 74, 26);
    line(g, 'accent', 2, 'M50 39.5 L86 46.5 V70');
    shape(g, 'accent', round(50, 39.5, 2.6)); shape(g, 'accent', 'M84 69 H88 L90.5 90 H81.5Z', 1, .7, 0, 69, 0, 90);
  },
  laptop(g) {
    shape(g, 'main', 'M14 13 H86 V69 H14Z', 1);
    shape(g, 'main', 'M17 16 H83 V65 H17Z', .5, .16, 17, 16, 76, 65);
    const row = [[23, 24, 18], [28, 31, 30], [28, 38, 22], [33, 45, 34], [28, 52, 14], [23, 58, 9]];
    row.forEach(([x, y, w], i) => { line(g, null, 5, `M${x - 1.4} ${y} h${w + 2.8}`); line(g, i === 3 ? 'accent' : 'main', 2.6, `M${x} ${y} h${w}`); });
    shape(g, 'main', 'M3 71 H97 L94 77 H6Z', 1, .55, 3, 0, 97, 0); line(g, null, 1.5, 'M42 71.6 H58');
  },
  rocket(g) {
    for (const [x, y, q, a] of [[14, 95, 10, .3], [86, 95, 10, .3], [28, 91, 11, .5], [72, 91, 11, .5], [40, 90, 10, .8], [60, 90, 10, .7], [50, 94, 10, 1]]) shape(g, 'main', round(x, y, q), a, a * .35, 0, y - q, 0, y + q);
    shape(g, 'accent', 'M44 62 H56 C57 74 61 80 63 92 C54 86 46 86 37 92 C39 80 43 74 44 62Z', 1, .45, 0, 62, 0, 92);
    shape(g, 'main', 'M34 34 C34 28 36 25 38 22 C40 25 42 28 42 34 V60 H34Z', .3, .9, 34, 0, 42, 0);
    shape(g, 'main', 'M58 34 C58 28 60 25 62 22 C64 25 66 28 66 34 V60 H58Z', .45, 1, 58, 0, 66, 0);
    line(g, null, 1.4, 'M43 20V62M57 20V62');
    shape(g, 'main', 'M43.6 24 C43.6 12 47 5 50 0 C53 5 56.4 12 56.4 24 V61 H43.6Z', .32, 1, 44, 0, 56, 0);
    line(g, null, 1.3, 'M43 17H57M43 44H57M33 54H43M57 54H67');
  },
  clock(g) {
    shape(g, 'main', round(50, 50, 50), 1); shape(g, 'main', round(50, 50, 47), .1);
    for (let i = 0; i < 12; i++) { g.save(); g.translate(50, 50); g.rotate(i * Math.PI / 6); const w = i % 3 ? 1 : 1.8; shape(g, 'main', `M${-w} -43h${2 * w}v${i % 3 ? 5 : 11}h${-2 * w}Z`); g.restore(); }
  }
};

/* ------------------------------------------------------------------ *
 *  4. Scenes and their words (every word goes in as text, never as HTML)
 * ------------------------------------------------------------------ */
const canvas = $('stage'), ctx = canvas.getContext('2d', { alpha: false });
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let scenes = [], active = 0;

function el(tag, props = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v === true) e.setAttribute(k, '');
    else if (v !== false && v !== undefined) e.setAttribute(k, v);
  }
  e.append(...kids.filter(k => k !== null && k !== undefined && k !== ''));
  return e;
}

const graphemes = s => typeof Intl !== 'undefined' && Intl.Segmenter ? [...new Intl.Segmenter().segment(s)].map(x => x.segment) : Array.from(s);
const splits = s => !/[\u0590-\u08ff\u0900-\u109f\u1780-\u17ff]/.test(s);   // joined scripts must stay whole

function popHeading(text) {
  const h = el('h2'), art = el('span', { 'aria-hidden': 'true' });
  let i = 0;
  text.split(/\s+/).filter(Boolean).forEach((word, n) => {
    if (n) art.append(' ');
    const w = el('span', { class: 'w' });
    for (const ch of splits(word) ? graphemes(word) : [word]) {
      const s = el('span', { class: 'l' }, ch);
      s.style.setProperty('--i', Math.min(i, 30));
      w.append(s); i++;
    }
    art.append(w);
  });
  h.append(el('span', { class: 'sr' }, text), art);
  return h;
}

function buildScenes() {
  const mids = [];
  data.chapters.forEach((c, i) => mids.push({ kind: 'chapter', pic: c.picture, side: true, flip: i % 2 === 1, title: c.title || c.year || 'Chapter ' + (i + 1), item: c }));
  data.numbers.filter(n => n.value).forEach(n => mids.push({ kind: 'number', text: n.value, title: n.value + ' ' + n.label, item: n }));
  mids.push({ kind: 'clock', pic: 'clock', side: true, flip: false, title: 'My next classes' });
  mids.forEach((s, i) => { s.bg = CYCLE[i % 5]; });
  const name = data.name || 'Hello';
  scenes = [{ kind: 'name', bg: 'cream', text: name, title: name }, ...mids, { kind: 'end', bg: 'ink', text: name, title: 'Contact' }];

  $('panels').replaceChildren(...scenes.map((s, i) => {
    const words = el('div', { class: 'words' });
    if (s.kind === 'name') words.append(el('h1', { class: 'sr' }, name), el('p', { class: 'rise' }, data.tagline), ...(data.sample ? [el('p', { class: 'note' }, 'This is a sample story. Press Edit to make it yours.')] : []));
    if (s.kind === 'chapter') words.append(...[s.item.year && el('p', { class: 'year rise' }, s.item.year), popHeading(s.title), s.item.text && el('p', { class: 'rise' }, s.item.text)].filter(Boolean));
    if (s.kind === 'number') words.append(el('p', { class: 'sr' }, s.item.value), popHeading(s.item.label));
    if (s.kind === 'clock') words.append(popHeading('Next classes'), el('ol', { class: 'list rise', id: 'classes' }), el('p', { class: 'time rise', id: 'time' }));
    if (s.kind === 'end') {
      const links = [];
      if (data.contact.email) links.push(el('a', { href: 'mailto:' + encodeURIComponent(data.contact.email).replace(/%40/g, '@') }, data.contact.email));
      for (const l of data.contact.links) { const u = safeUrl(l.url); if (u) links.push(el('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, l.label || l.url)); }
      words.append(popHeading('Say hello'), el('div', { class: 'contact rise' }, ...links));
    }
    s.panel = el('section', { class: `panel ${s.kind} ${s.side ? 'side' : 'mid'}${s.flip ? ' flip' : ''}`, 'aria-label': s.title }, words);
    s.panel.style.color = C[FG[s.bg]];
    s.panel.style.setProperty('--fg', C[FG[s.bg]]);
    s.panel.addEventListener('focusin', () => { if (active !== i) goTo(i, true); });
    s.words = words;
    return s.panel;
  }));
  $('dots').replaceChildren(...scenes.map((s, i) => el('button', { type: 'button', 'aria-label': s.title, title: s.title, onclick() { stopShow(); goTo(i); } })));
  document.title = data.sample ? 'My story in tiles' : name;
  updateClock(true);
}

// Shrink any heading whose longest word is wider than its column.
function fitHeadings() {
  for (const s of scenes) {
    const h = s.panel.querySelector('h2'); if (!h) continue;
    h.style.fontSize = '';
    let size = parseFloat(getComputedStyle(h).fontSize);
    const room = h.clientWidth, words = [...h.querySelectorAll('.w')];
    const widest = Math.max(0, ...words.map(w => w.offsetWidth));
    if (widest > room) size *= room / widest * .97;
    h.style.fontSize = size + 'px';
    const maxH = H_safe * (s.side && !tall() ? .55 : .27);
    const top = () => s.words.getBoundingClientRect().top, floor = s.side && !tall() ? 34 : H_safe * .36;
    for (let n = 0; n < 16 && size > 24 && (h.offsetHeight > maxH || top() < floor); n++) { size *= .93; h.style.fontSize = size + 'px'; }
  }
}

/* ------------------------------------------------------------------ *
 *  5. Clock and classes
 * ------------------------------------------------------------------ */
let zoneShift = 0, lastMinute = '';
function findZone() {
  zoneShift = 0;
  if (!data.timeZone) return;
  try { const d = new Date(); d.setMilliseconds(0); zoneShift = new Date(d.toLocaleString('en-US', { timeZone: data.timeZone })) - d; if (!Number.isFinite(zoneShift)) zoneShift = 0; } catch { zoneShift = 0; }
}
const now = () => new Date(Date.now() + zoneShift);
const clockText = d => d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });

function nextClasses(t) {
  const out = [];
  for (const c of data.classes) {
    const day = DAYS.findIndex(d => c.day.toLowerCase().startsWith(d.toLowerCase()));
    const m = /^(\d{1,2}):(\d{2})$/.exec(c.time);
    if (day < 0 || !m || +m[1] > 23 || +m[2] > 59) continue;
    const ahead = (day - t.getDay() + 7) % 7;
    let at = new Date(t.getFullYear(), t.getMonth(), t.getDate() + ahead, +m[1], +m[2]);
    if (at <= t) at = new Date(t.getFullYear(), t.getMonth(), t.getDate() + ahead + 7, +m[1], +m[2]);
    const mid = new Date(t.getFullYear(), t.getMonth(), t.getDate());
    out.push({ at, days: Math.round((new Date(at.getFullYear(), at.getMonth(), at.getDate()) - mid) / 864e5), subject: c.subject });
  }
  return out.sort((a, b) => a.at - b.at).slice(0, 4);
}

function updateClock(force) {
  const minute = Math.floor(Date.now() / 6e4);
  if (!force && minute === lastMinute) return;
  lastMinute = minute; findZone();
  const t = now(), ol = $('classes'); if (!ol) return;
  const next = nextClasses(t);
  ol.replaceChildren(...(next.length ? next.map(c => el('li', {}, el('span', {}, `${c.days === 0 ? 'Today' : c.days === 1 ? 'Tomorrow' : c.days === 7 ? 'Next ' + DAYS[c.at.getDay()] : DAY_NAMES[c.at.getDay()]} ${clockText(c.at)}`), el('span', {}, c.subject || 'Class'))) : [el('li', {}, el('span', {}, 'Nothing booked'), el('span', {}, 'See you next week'))]));
  let wait = '';
  if (next.length) {
    const m = Math.max(1, Math.ceil((next[0].at - t) / 6e4)), h = Math.floor(m / 60);
    wait = h >= 24 ? '' : `, next class in ${h ? h + ' h ' : ''}${m % 60 || !h ? m % 60 + ' min' : ''}`.trimEnd();
  }
  $('time').textContent = `It is ${clockText(t)}${wait}`;
  dirty = true;
}

/* ------------------------------------------------------------------ *
 *  6. Turning a drawing into tile positions
 * ------------------------------------------------------------------ */
let W = 0, H = 0, H_safe = 0, dpr = 1, dprCap = 2, N = 0, dirty = true;
const tall = () => W < 560 || W <= innerHeight;   // same rule as the CSS
const HANDS = 170;               // tiles kept aside for the three clock hands

const work = document.createElement('canvas'), wg = work.getContext('2d', { willReadFrequently: true });

// Where the picture may go: whatever space the words leave free.
function pictureBox(s) {
  const r = s.words.getBoundingClientRect(), top = Math.min(56, H_safe * .1), gut = Math.max(18, W * .05);
  if (s.side && !tall()) {
    const w = W - r.width - gut * 3, x = s.flip ? gut : r.right + gut;
    return { x, y: top, w, h: H_safe - top - Math.min(84, H_safe * .17) };
  }
  const room = Math.max(90, r.top - top - Math.min(28, H_safe * .05)), edge = parseFloat(getComputedStyle(s.panel).paddingLeft);
  return { x: edge, y: top, w: W - edge * 2, h: room };
}

// Try every way to break the words into lines and keep the one with the biggest letters.
const FACE = '"Sofia Sans Extra Condensed","Arial Narrow",Impact,system-ui,sans-serif';
function layoutText(text, w, h) {
  const words = text.toLocaleUpperCase().split(/\s+/).filter(Boolean).slice(0, 8), F = 200;
  wg.font = `900 ${F}px ${FACE}`; wg.textBaseline = 'alphabetic'; wg.textAlign = 'left';
  let best = null;
  for (let mask = 0; mask < 1 << (words.length - 1); mask++) {
    const lines = [words[0]];
    for (let i = 1; i < words.length; i++) mask >> (i - 1) & 1 ? lines.push(words[i]) : lines[lines.length - 1] += ' ' + words[i];
    const m = lines.map(t => wg.measureText(t)), up = Math.max(...m.map(x => x.actualBoundingBoxAscent)), down = Math.max(0, ...m.map(x => x.actualBoundingBoxDescent));
    const lead = up + down + F * .07, size = Math.min(w / Math.max(...m.map(x => x.width)), h / (lead * (lines.length - 1) + up + down)) * F;
    if (!best || size > best.size) best = { size, lines, lead: lead / F, down: down / F };
  }
  return best;
}

// Set flush left and standing on the bottom of its box. With several lines, the last one takes the accent.
function drawText(text, w, h, two) {
  const { size, lines, lead, down } = layoutText(text, w, h);
  wg.font = `900 ${size}px ${FACE}`;
  lines.forEach((ln, i) => { wg.fillStyle = two && lines.length > 1 && i === lines.length - 1 ? inks.accent : inks.main; wg.fillText(ln, 0, h - down * size - (lines.length - 1 - i) * lead * size); });
}

function nearest(r, g, b) {
  let best = 0, bd = 1e9;
  for (let i = 0; i < RGB.length; i++) { const p = RGB[i], d = (p[0] - r) ** 2 + (p[1] - g) ** 2 + (p[2] - b) ** 2; if (d < bd) { bd = d; best = i; } }
  return best;
}

function buildShape(s) {
  const b = pictureBox(s);
  let bw = b.w, bh = b.h, bx = b.x, by = b.y;
  if (s.pic) { const k = Math.min(bw, bh); bx += (bw - k) / 2; by += (bh - k) / 2; bw = bh = k; }
  const q = Math.min(1.5, 900 / Math.max(bw, bh)), pw = Math.max(2, Math.round(bw * q)), ph = Math.max(2, Math.round(bh * q));
  work.width = pw; work.height = ph; inks = { main: C[FG[s.bg]], accent: C[ACCENT[s.bg]] };
  if (s.pic) { wg.setTransform(pw / 100, 0, 0, ph / 100, 0, 0); DRAW[s.pic](wg); }
  else {
    wg.setTransform(q, 0, 0, q, 0, 0);
    drawText(s.text, bw, bh, s.kind !== 'number');
  }
  wg.setTransform(1, 0, 0, 1, 0, 0); wg.globalCompositeOperation = 'source-over';
  const px = wg.getImageData(0, 0, pw, ph).data;
  const memo = new Map(); let strength = 0;
  const at = (x, y) => {                                    // colour number under a point, or -1
    x |= 0; y |= 0; if (x < 0 || y < 0 || x >= pw || y >= ph) return -1;
    const o = (y * pw + x) * 4; if (px[o + 3] < 14) return -1; strength += px[o + 3];
    const k = px[o] << 16 | px[o + 1] << 8 | px[o + 2];
    let c = memo.get(k); if (c === undefined) memo.set(k, c = nearest(px[o], px[o + 1], px[o + 2])); return c;
  };
  const count = new Uint8Array(HEX.length);
  const cut = p => {
    const st = p * q, cols = Math.floor(pw / st), rows = Math.floor(ph / st), ox = (pw - cols * st) / 2, oy = (ph - rows * st) / 2, out = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      count.fill(0); strength = 0; let hit = 0, top = 0;
      for (let k = 0; k < 9; k++) { const v = at(ox + (c + .18 + (k % 3) * .32) * st, oy + (r + .18 + (k / 3 | 0) * .32) * st); if (v >= 0) { hit++; if (++count[v] > count[top]) top = v; } }
      if (hit >= 5) out.push(bx + (ox + (c + .5) * st) / q, by + (oy + (r + .5) * st) / q, top, strength / hit / 255);
    }
    return out;
  };
  // Pick the tile size that uses up almost every tile; the few left over shrink out of sight.
  const want = N - (s.kind === 'clock' ? HANDS : 0);
  let lo = 1.5, hi = 60, pts = [];
  for (let i = 0; i < 13; i++) { const mid = (lo + hi) / 2, t = cut(mid); if (t.length / 4 > want) lo = mid; else { hi = mid; pts = t; } }
  s.box = { x: bx, y: by, w: bw, h: bh, cx: bx + bw / 2, cy: by + bh / 2 };

  const pitch = hi, main = pts.length / 4, S = { x: new Float32Array(N), y: new Float32Array(N), c: new Uint8Array(N), z: new Float32Array(N), key: s };
  const hands = s.kind === 'clock' ? HANDS : 0, free = N - hands;
  const order = Uint32Array.from({ length: free }, (_, i) => i);
  for (let i = free - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [order[i], order[j]] = [order[j], order[i]]; }
  for (let k = 0; k < free; k++) {
    const i = order[k], o = (k < main ? k : Math.random() * main | 0) * 4;
    S.x[i] = pts[o]; S.y[i] = pts[o + 1]; S.c[i] = pts[o + 2]; S.z[i] = k < main ? pitch * (.2 + .7 * pts[o + 3]) : 0;
  }
  if (hands) {
    const R = bw / 2, specs = [[.5, 3, FG[s.bg]], [.76, 2, FG[s.bg]], [.84, 1, ACCENT[s.bg]]], lens = specs.map(a => a[0] * a[1]), sum = lens.reduce((a, c) => a + c);
    S.hand = new Uint8Array(N); S.r = new Float32Array(N); S.o = new Float32Array(N);
    let i = free;
    specs.forEach(([len, wide, col], h) => {
      const n = h === 2 ? N - i : Math.round(HANDS * lens[h] / sum), per = Math.ceil(n / wide);
      for (let k = 0; k < n; k++, i++) {
        const lane = k % wide, step = (k / wide | 0) / per;
        S.hand[i] = h + 1; S.r[i] = (step * (len + .1) - .1) * R; S.o[i] = (lane - (wide - 1) / 2) * pitch; S.c[i] = id(col); S.z[i] = pitch * (h === 2 ? .8 : .95);
      }
    });
  }
  return S;
}

/* ------------------------------------------------------------------ *
 *  7. The tiles: springs, spin, swirl
 * ------------------------------------------------------------------ */
let X, Y, VX, VY, A, VA, Z, COL, FREE, GRIP, K, PH, NEW = null, T = null;

function makeTiles() {
  const f = () => new Float32Array(N);
  X = f(); Y = f(); VX = f(); VY = f(); A = f(); VA = f(); Z = f(); FREE = f(); GRIP = f(); K = f(); PH = f(); COL = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const a = Math.random() * 6.283, r = Math.hypot(W, H) * (.6 + Math.random() * .5);
    X[i] = W / 2 + Math.cos(a) * r; Y[i] = H / 2 + Math.sin(a) * r;
    A[i] = Math.random() * 6; VA[i] = (Math.random() - .5) * 24; Z[i] = 10;
    K[i] = 46 + Math.random() * 60; PH[i] = Math.random() * 6.283;
    FREE[i] = .1 + Math.random() * .7;
  }
}

let wipe = null, fade = 1, lastBurst = 0, shownBg = 'cream';

function show(i, first) {
  const old = scenes[active], s = scenes[i]; active = i;
  scenes.forEach((x, k) => x.panel.classList.toggle('on', k === i));
  [...$('dots').children].forEach((d, k) => k === i ? d.setAttribute('aria-current', 'step') : d.removeAttribute('aria-current'));
  const root = document.documentElement;
  root.style.setProperty('--fg', C[FG[s.bg]]); root.style.setProperty('--bg', C[s.bg]); root.classList.toggle('end-on', s.bg === 'ink');
  document.querySelector('meta[name=theme-color]').content = C[s.bg];
  if (!s.shape) s.shape = buildShape(s);
  T = s.shape; dirty = true;
  if (s.kind === 'clock') aimHands();
  const t = performance.now();
  if (calm.matches) { shownBg = s.bg; wipe = null; snap(); fade = first ? 1 : 0; return; }
  wipe = first ? null : { from: wipe ? wipe.to : shownBg, to: s.bg, t, x: (old.box || s.box).cx, y: (old.box || s.box).cy };
  shownBg = s.bg;
  if (first) { NEW = null; COL.set(T.c); return; }
  NEW = T.c;
  const hard = t - lastBurst > 160 ? 1 : .25; lastBurst = t;
  const cx = (old.box || s.box).cx, cy = (old.box || s.box).cy, power = Math.min(1.25, Math.max(.6, Math.hypot(W, H) / 1500));
  for (let k = 0; k < N; k++) {
    const dx = X[k] - cx, dy = Y[k] - cy, r = Math.hypot(dx, dy) + 1, f = (450 + Math.random() * 1150) * power * hard, sw = f * .55;
    VX[k] += (dx / r) * f - (dy / r) * sw + (Math.random() - .5) * 260; VY[k] += (dy / r) * f + (dx / r) * sw + (Math.random() - .5) * 260;
    VA[k] = (Math.random() - .5) * 34;
    // Rebuild sweeps across the picture so it seems to be written in.
    FREE[k] = .2 + Math.random() * .3 + Math.min(1, Math.max(0, (T.x[k] - s.box.x) / (s.box.w + 1))) * .38; GRIP[k] = 0;
  }
  chime(i);
}

function snap() {
  for (let i = 0; i < N; i++) { X[i] = T.x[i]; Y[i] = T.y[i]; VX[i] = VY[i] = VA[i] = FREE[i] = 0; GRIP[i] = 1; Z[i] = T.z[i]; A[i] = T.hand && T.hand[i] ? T.ang[T.hand[i]] : 0; }
  COL.set(T.c); NEW = null;
}

function explode(px, py, big = 1) {
  if (calm.matches || !T) return;
  const R = Math.min(330, Math.max(170, W * .24)) * big;
  for (let i = 0; i < N; i++) {
    const dx = X[i] - px, dy = Y[i] - py, d = Math.hypot(dx, dy); if (d > R) continue;
    const f = (1 - d / R) * 1900 + 220, a = d > 1 ? Math.atan2(dy, dx) : PH[i];
    VX[i] += Math.cos(a) * f * (.6 + Math.random() * .8); VY[i] += Math.sin(a) * f * (.6 + Math.random() * .8);
    VA[i] += (Math.random() - .5) * 44; FREE[i] = Math.max(FREE[i], .14 + Math.random() * .3); GRIP[i] = 0;
  }
}

function aimHands() {
  const S = T, b = scenes[active].box; if (!S.hand) return;
  const t = now(), sec = t.getSeconds(), min = t.getMinutes() + (calm.matches ? 0 : sec / 60), hr = t.getHours() % 12 + min / 60;
  const ang = [0, hr / 12, min / 60, sec / 60].map(v => v * Math.PI * 2);
  for (let i = N - HANDS; i < N; i++) {
    const a = ang[S.hand[i]], sn = Math.sin(a), cs = Math.cos(a);
    S.x[i] = b.cx + sn * S.r[i] + cs * S.o[i]; S.y[i] = b.cy - cs * S.r[i] + sn * S.o[i];
  }
  S.ang = ang;
}

const mouse = { x: 0, y: 0, on: false };
const QUARTER = Math.PI / 2;

function step(dt, time) {
  const s = scenes[active], cx = s.box.cx, cy = s.box.cy, t = time / 1000;
  // Near the end of a scene the picture starts to loosen, so scrolling itself pulls it apart.
  const e = looseness(), zoom = 1 + e * .22, ca = Math.cos(e * .16), sa = Math.sin(e * .16);
  const R = Math.min(130, Math.max(80, W * .09)), R2 = R * R, drag = Math.exp(-1.9 * dt), airSpin = Math.exp(-.6 * dt), grow = 1 - Math.exp(-7 * dt);
  for (let i = 0; i < N; i++) {
    if (FREE[i] > 0) {
      FREE[i] -= dt;
      const dx = X[i] - cx, dy = Y[i] - cy, r = Math.hypot(dx, dy) + 40, pull = r * 3.2;
      VX[i] = (VX[i] + (-dy / r * 1500 - dx / r * pull) * dt) * drag; VY[i] = (VY[i] + (dx / r * 1500 - dy / r * pull) * dt) * drag; VA[i] *= airSpin;
    } else {
      if (NEW) COL[i] = NEW[i];
      if (GRIP[i] < 1) GRIP[i] = Math.min(1, GRIP[i] + dt * 2.6);
      const ox = T.x[i] - cx, oy = T.y[i] - cy;
      let tx = cx + (ox * ca - oy * sa) * zoom, ty = cy + (ox * sa + oy * ca) * zoom;
      ty += Math.sin(t * 1.3 + tx * .009) * 2.4; tx += Math.cos(t * .9 + ty * .01) * 1.2;
      const k = K[i] * (.12 + .88 * GRIP[i]) * (T.hand && T.hand[i] ? 2.2 : 1), c = 1.28 * Math.sqrt(k);
      VX[i] += ((tx - X[i]) * k - VX[i] * c) * dt; VY[i] += ((ty - Y[i]) * k - VY[i] * c) * dt;
      // A square looks the same every quarter turn, so it settles on the nearest one.
      let rest = T.hand && T.hand[i] ? T.ang[T.hand[i]] : e * .16;
      rest += Math.round((A[i] - rest) / QUARTER) * QUARTER;
      const ka = 60 * GRIP[i] * GRIP[i]; VA[i] += ((rest - A[i]) * ka - VA[i] * (1 + 9 * GRIP[i])) * dt;
      Z[i] += (T.z[i] - Z[i]) * grow;
    }
    if (mouse.on) {
      const dx = X[i] - mouse.x, dy = Y[i] - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < R2) { const d = Math.sqrt(d2) + .01, f = (1 - d / R) * 9000 * dt; VX[i] += dx / d * f; VY[i] += dy / d * f; VA[i] += (dx > 0 ? 1 : -1) * (1 - d / R) * 60 * dt; }
    }
    X[i] += VX[i] * dt; Y[i] += VY[i] * dt; A[i] += VA[i] * dt;
  }
}

function draw(time) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.globalAlpha = 1;
  if (wipe) {
    const p = Math.min(1, Math.max(0, time - wipe.t) / 620), far = Math.hypot(Math.max(wipe.x, W - wipe.x), Math.max(wipe.y, H - wipe.y));
    ctx.fillStyle = C[wipe.from]; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = C[wipe.to]; ctx.beginPath(); ctx.arc(wipe.x, wipe.y, far * (1 - (1 - p) ** 3), 0, 7); ctx.fill();
    if (p >= 1) wipe = null;
  } else { ctx.fillStyle = C[scenes[active].bg]; ctx.fillRect(0, 0, W, H); }
  ctx.globalAlpha = fade;
  let last = -1; const still = calm.matches, t = time / 1000;
  for (let i = 0; i < N; i++) {
    const x = X[i], y = Y[i]; if (x < -30 || y < -30 || x > W + 30 || y > H + 30) continue;
    const c = COL[i]; if (c !== last) { ctx.fillStyle = HEX[c]; last = c; }
    let z = Z[i];
    if (!still) { const v = Math.abs(VX[i]) + Math.abs(VY[i]); z *= 1 + Math.min(.7, v / 2600) + Math.sin(t * 2.1 - (x + y) * .008) * .05; }
    const a = A[i], sn = Math.sin(a) * z * dpr, cs = Math.cos(a) * z * dpr;
    ctx.setTransform(cs, sn, -sn, cs, x * dpr, y * dpr); ctx.fillRect(-.5, -.5, 1, 1);
  }
}

/* ------------------------------------------------------------------ *
 *  8. Scrolling, the show, and the main loop
 * ------------------------------------------------------------------ */
let sceneLen = 1, show_ = null;
const SETTLE = .4;                                     // resting point inside each scene
const restY = i => i === 0 ? 0 : i === scenes.length - 1 ? scenes.length * sceneLen : (i + SETTLE) * sceneLen;
const sceneAt = y => Math.max(0, Math.min(scenes.length - 1, Math.floor(y / sceneLen)));
function looseness() {
  if (active >= scenes.length - 1) return 0;
  const p = scrollY / sceneLen - active, e = Math.max(0, Math.min(1, (p - .68) / .32)); return e * e * (3 - 2 * e);
}

function goTo(i, instant) {
  const y = restY(i);
  if (instant || calm.matches) scrollTo(0, y);
  else if (Math.abs(i - active) > 1) { scrollTo(0, y); }                // far jumps: one burst, not many
  else glide = { from: scrollY, to: y, t: performance.now(), ms: 750 };
}
let glide = null;

const playBtn = $('play');
function startShow() {
  if (active === scenes.length - 1) goTo(0, true);
  show_ = { next: performance.now() + hold(active) };
  playBtn.textContent = 'Stop the show';
}
function stopShow() { glide = null; if (!show_) return; show_ = null; playBtn.textContent = 'Play the show'; }
function hold(i) { const s = scenes[i]; return 3000 + (s && s.item && s.item.text ? s.item.text.length * 34 : 0) + (s && s.kind === 'clock' ? 2500 : 0); }

let lastT = 0, slow = 0, lastSec = -1;
function frame(time) {
  requestAnimationFrame(frame);
  const raw = time - lastT; lastT = time;
  const dt = Math.min(.033, Math.max(.001, raw / 1000));
  if (glide) {
    const p = Math.min(1, Math.max(0, time - glide.t) / glide.ms), q = p < .5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;
    const to = glide.to; scrollTo(0, glide.from + (to - glide.from) * q); if (p >= 1) glide = null;
  }
  const want = sceneAt(scrollY); if (want !== active) show(want);
  if (show_ && !glide && time > show_.next) {
    if (active >= scenes.length - 1) stopShow();
    else { goTo(active + 1); show_.next = time + 750 + hold(active + 1); }
  }
  updateClock();
  if (scenes[active].kind === 'clock') {
    const sec = calm.matches ? now().getMinutes() * 60 + now().getSeconds() : now().getSeconds();
    if (sec !== lastSec) { lastSec = sec; aimHands(); if (calm.matches) { snap(); dirty = true; } }
  }
  if (calm.matches) {
    if (fade < 1) { fade = Math.min(1, fade + dt * 4); dirty = true; }
    if (!dirty) return;
  } else {
    fade = 1; step(dt, time);
    // Struggling device: draw fewer pixels, keep every tile.
    if (raw > 24 && raw < 200) slow++; else if (slow > 0) slow -= .5;
    if (slow > 50 && dprCap > 1) { slow = 0; dprCap = Math.max(1, dprCap - .5); sizeCanvas(); }
  }
  draw(time); dirty = false;
}

function sizeCanvas() {
  dpr = Math.min(devicePixelRatio || 1, dprCap);
  canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); dirty = true;
}

// Measure the page again and rebuild every picture. Keeps the current scene in place.
function layout(first) {
  const keep = first ? 0 : active;
  W = document.documentElement.clientWidth; H = canvas.clientHeight; H_safe = scenes[0].panel.clientHeight;
  const n = Math.min(4500, Math.max(2500, Math.round((2500 + (W * H - 330000) / 1000000 * 1500) / 250) * 250));
  if (n !== N) { N = n; makeTiles(); }
  sizeCanvas(); fitHeadings();
  sceneLen = Math.max(480, Math.round(H_safe * 1.05));
  $('track').style.height = scenes.length * sceneLen + innerHeight + 'px';
  for (const s of scenes) s.shape = null;
  if (first) return;
  active = Math.min(keep, scenes.length - 1);
  scrollTo(0, restY(active));
  const s = scenes[active]; show(active, true);
  if (calm.matches) snap(); else shownBg = s.bg;
}

let sizeKey = '', resizeTimer = 0;
const measure = () => document.documentElement.clientWidth + 'x' + canvas.clientHeight + 'x' + (scenes[0] ? scenes[0].panel.clientHeight : 0);
addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { const k = measure(); if (k !== sizeKey) { sizeKey = k; glide = null; layout(); } }, 140); });
calm.addEventListener('change', () => { stopShow(); show(active, true); if (calm.matches) snap(); });

addEventListener('pointermove', e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = !editor.open && !calm.matches; }, { passive: true });
for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => { if (e.pointerType !== 'mouse') mouse.on = false; });
document.documentElement.addEventListener('pointerleave', () => { mouse.on = false; });
addEventListener('click', e => { if (!editor.open && !e.target.closest('a,button,dialog')) explode(e.clientX, e.clientY); });
addEventListener('wheel', () => stopShow(), { passive: true });
addEventListener('touchmove', () => stopShow(), { passive: true });
addEventListener('keydown', e => { if (/^(Arrow|Page|Home|End|Escape)/.test(e.key) || (e.key === ' ' && e.target === document.body)) stopShow(); });
playBtn.addEventListener('click', () => show_ ? stopShow() : startShow());

/* ------------------------------------------------------------------ *
 *  9. Sound: a small electric piano, bass and brushes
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
// Each burst plays a quick run up the current chord.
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
 * 10. The editor
 * ------------------------------------------------------------------ */
const editor = $('editor'), form = $('form'), msg = $('msg');
let draft = null, resetArmed = false, fieldNo = 0;
const clone = v => JSON.parse(JSON.stringify(v));

function field(obj, key, label, opt = {}) {
  const fid = `f${++fieldNo}`, tag = opt.options ? 'select' : opt.area ? 'textarea' : 'input';
  const input = el(tag, { id: fid, type: tag === 'input' ? opt.type || 'text' : undefined, maxlength: tag === 'select' ? undefined : opt.max, placeholder: opt.hint, autocomplete: 'off' });
  if (opt.options) for (const [v, t] of opt.options) input.append(el('option', { value: v }, t));
  input.value = obj[key];
  input.addEventListener('input', () => { obj[key] = input.value; msg.textContent = 'Not saved yet.'; disarm(); });
  return el('label', { class: opt.span || '', for: fid }, label, opt.note ? el('small', {}, ' ' + opt.note) : null, input);
}

function rows(title, arr, blank, addText, max, make, sortable) {
  const set = el('fieldset', {}, el('legend', {}, title));
  const redo = focus => { msg.textContent = 'Not saved yet.'; disarm(); const fresh = rows(title, arr, blank, addText, max, make, sortable); set.replaceWith(fresh); const f = fresh.querySelectorAll('.row'); (focus !== null && f[focus] ? f[focus].querySelector('input,select') : fresh.querySelector('.add')).focus(); };
  arr.forEach((it, i) => {
    const swap = d => { [arr[i], arr[i + d]] = [arr[i + d], arr[i]]; redo(i + d); };
    set.append(el('div', { class: 'row' }, ...make(it), el('div', { class: 'tools' },
      sortable ? el('button', { type: 'button', disabled: i === 0, 'aria-label': `Move ${title} ${i + 1} up`, onclick: () => swap(-1) }, 'Move up') : null,
      sortable ? el('button', { type: 'button', disabled: i === arr.length - 1, 'aria-label': `Move ${title} ${i + 1} down`, onclick: () => swap(1) }, 'Move down') : null,
      el('button', { type: 'button', 'aria-label': `Remove ${title} ${i + 1}`, onclick() { arr.splice(i, 1); redo(null); } }, 'Remove'))));
  });
  set.append(el('div', { class: 'tools' }, el('button', { type: 'button', class: 'add', disabled: arr.length >= max, onclick() { arr.push(blank()); redo(arr.length - 1); } }, addText)));
  return set;
}

function renderForm() {
  const d = draft;
  // Class days are shown in a menu, so "monday" or "MON" in data.js becomes "Mon".
  d.classes.forEach(c => { c.day = DAYS.find(x => c.day.toLowerCase().startsWith(x.toLowerCase())) || 'Mon'; if (/^\d:/.test(c.time)) c.time = '0' + c.time; });
  form.replaceChildren(
    ...(olderEdits ? [el('div', { class: 'tools', style: 'margin-top:20px' }, el('p', {}, 'data.js has changed since you last edited here, so the page is using data.js.'), el('button', { type: 'button', onclick() { draft = clone(olderEdits); olderEdits = null; renderForm(); msg.textContent = 'Your earlier edits are back. Press Save to use them.'; } }, 'Bring back my earlier edits'))] : []),
    el('fieldset', {}, el('legend', {}, 'You'), field(d, 'name', 'Name', { max: 60 }), field(d, 'tagline', 'Tagline', { max: 140 })),
    rows('Chapters', d.chapters, () => ({ year: '', title: '', text: '', picture: PICTURES[d.chapters.length % 5] }), 'Add a chapter', 12, c => [
      field(c, 'year', 'Year', { max: 20, span: 's2' }), field(c, 'picture', 'Picture', { span: 's4', options: PICTURES.map(p => [p, PICTURE_NAMES[p]]) }),
      field(c, 'title', 'Title', { max: 60, span: 's6' }), field(c, 'text', 'One or two sentences', { max: 280, area: true, span: 's6' })], true),
    rows('Numbers', d.numbers, () => ({ value: '', label: '' }), 'Add a number', 12, n => [
      field(n, 'value', 'Number', { max: 12, span: 's2' }), field(n, 'label', 'What it counts', { max: 80, span: 's4' })], true),
    rows('Classes', d.classes, () => ({ day: 'Mon', time: '09:00', subject: '' }), 'Add a class', 60, c => [
      field(c, 'day', 'Day', { span: 's3', options: [1, 2, 3, 4, 5, 6, 0].map(i => [DAYS[i], DAY_NAMES[i]]) }), field(c, 'time', 'Time', { type: 'time', span: 's3' }),
      field(c, 'subject', 'Subject', { max: 80, span: 's6' })]),
    el('fieldset', {}, field(d, 'timeZone', 'Time zone of your classes', { max: 60, note: '(optional, such as Asia/Kolkata)' })),
    el('fieldset', {}, el('legend', {}, 'Contact'), field(d.contact, 'email', 'Email', { type: 'email', max: 120 })),
    rows('Links', d.contact.links, () => ({ label: '', url: '' }), 'Add a link', 6, l => [
      field(l, 'label', 'Link name', { max: 60, span: 's6' }), field(l, 'url', 'Web address', { type: 'url', max: 300, span: 's6', hint: 'https://' })])
  );
}
function disarm() { resetArmed = false; $('reset').textContent = 'Start over'; $('copyBox').hidden = true; }

$('edit').addEventListener('click', () => {
  stopShow(); mouse.on = false;
  if (!draft) { draft = clone(data); renderForm(); msg.textContent = ''; }   // an unsaved draft is still here
  disarm(); editor.showModal(); form.scrollTop = 0;
});
$('edClose').addEventListener('click', () => editor.close());
editor.addEventListener('click', e => { if (e.target === editor) editor.close(); });
editor.addEventListener('close', () => { if (draft && JSON.stringify(tidy(draft)) === JSON.stringify(data)) draft = null; });
form.addEventListener('submit', e => { e.preventDefault(); save(); });
form.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); save(); } });

function problem() {
  if (draft.timeZone.trim()) try { new Intl.DateTimeFormat('en', { timeZone: draft.timeZone.trim() }); } catch { return 'That time zone was not recognised. Try one like Asia/Kolkata, or leave it empty.'; }
  if (draft.classes.some(c => !/^\d{2}:\d{2}$/.test(c.time))) return 'One of your classes needs a time.';
  const bad = draft.contact.links.find(l => l.url.trim() && !safeUrl(l.url.trim()));
  return bad ? `"${bad.label || bad.url}" needs a web address that starts with https://` : '';
}
function rebuild() { buildScenes(); active = Math.min(active, scenes.length - 1); sizeKey = measure(); layout(); explode(W / 2, H / 2, 3); }

function save() {
  const p = problem(); if (p) { msg.textContent = p; return; }
  data = tidy({ ...draft, sample: false }); olderEdits = null;
  const ok = store.set({ base: filePrint, data });
  draft = null; rebuild();
  if (ok) editor.close();
  else { draft = clone(data); renderForm(); msg.textContent = 'Shown on the page, but this browser would not store it. Use "Copy my data" to keep it.'; }
}
$('save').addEventListener('click', save);

$('copy').addEventListener('click', async () => {
  const p = problem(); if (p) { msg.textContent = p; return; }
  const json = JSON.stringify(tidy({ ...draft, sample: false }), null, 2).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  const text = `// Everything the site says lives here.\nwindow.STORY = ${json};\n`;
  disarm();
  try { await navigator.clipboard.writeText(text); msg.textContent = 'Copied. Paste it over everything in data.js.'; }
  catch { const b = $('copyBox'); b.hidden = false; b.value = text; b.focus(); b.select(); msg.textContent = 'Copy this text and paste it over everything in data.js.'; }
});
$('reset').addEventListener('click', () => {
  if (!resetArmed) { resetArmed = true; $('reset').textContent = 'Yes, start over'; msg.textContent = 'This removes the edits saved in this browser and goes back to data.js.'; return; }
  store.clear(); olderEdits = null; data = fileData; draft = clone(data); renderForm(); disarm(); rebuild(); msg.textContent = 'Back to what data.js says.';
});

/* ------------------------------------------------------------------ *
 * 11. Start
 * ------------------------------------------------------------------ */
async function start() {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  buildScenes();
  // Wait briefly for the poster font so the tiles spell the name in it.
  try { await Promise.race([Promise.all([document.fonts.load('900 40px "Sofia Sans Extra Condensed"'), document.fonts.load('500 18px "Sofia Sans"')]), new Promise(r => setTimeout(r, 1800))]); } catch { /* system font is fine */ }
  layout(true); sizeKey = measure(); show(0, true);
  requestAnimationFrame(t => { lastT = t; frame(t); });
  // If the font arrives late, cut the pictures again.
  if (!document.fonts.check('900 40px "Sofia Sans Extra Condensed"')) document.fonts.addEventListener('loadingdone', () => layout(), { once: true });
}
start();
})();
