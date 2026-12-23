/* ---------- The CV: written from what is already in the app, laid out once, used for both the preview and the PDF ---------- */
const inCv = x => x.cv ?? x.kind !== 'life';
function cvData(forVisitors) {
  const p = profile(), ok = x => inCv(x) && (!forVisitors || x.show), pick = (x, ...k) => Object.fromEntries(k.map(q => [q, x[q] || ''])), projects = D.projects.filter(ok).sort(byStart), seen = new Map();
  [...skillList(p.skills), ...projects.flatMap(x => skillList(x.skills))].forEach(s => { if (!seen.has(s.toLowerCase())) seen.set(s.toLowerCase(), s); });
  const hist = k => D.history.filter(x => x.kind === k && ok(x)).sort(byStart).map(x => pick(x, 'title', 'place', 'start', 'end', 'text'));
  return { name: p.name || '', headline: p.headline || '', about: p.about || '', contact: [p.email, !forVisitors || p.phonePublic ? p.phone : '', p.city, ...String(p.links || '').split('\n').map(safeUrl).filter(Boolean).map(u => u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))].filter(Boolean),
    work: hist('work'), study: hist('study'), awards: hist('award'), life: hist('life'), projects: projects.map(x => pick(x, 'title', 'summary', 'work', 'result', 'start', 'link')), skills: [...seen.values()], languages: p.languages || '' };
}
const cvEmpty = c => !c || !(c.about || c.headline || c.work.length || c.study.length || c.projects.length || c.awards.length || c.life.length || c.skills.length);
const W1 = '278 278 355 556 556 889 667 191 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 278 278 584 584 584 556 1015 667 667 722 722 667 611 778 722 278 500 667 556 833 722 778 667 778 722 667 611 722 667 944 667 667 611 278 278 278 469 556 333 556 556 500 556 556 278 556 556 222 222 500 222 833 556 556 556 556 333 500 278 556 500 722 500 500 500 334 260 334 584'.split(' ').map(Number);
const W2 = '278 333 474 556 556 889 722 238 333 333 389 584 278 333 278 278 556 556 556 556 556 556 556 556 556 556 333 333 584 584 584 611 975 722 722 722 722 667 611 778 722 278 556 722 611 833 722 778 667 778 722 667 611 722 667 944 667 667 611 333 278 333 584 556 333 556 611 556 611 556 333 611 611 278 278 556 278 889 611 611 611 611 389 556 333 611 556 778 556 556 500 389 280 389 584'.split(' ').map(Number);
const EXTRA = { '€': 128, '…': 133, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '™': 153 };
let cvLost = false;                        // letters the PDF's built-in font cannot show
const plainText = s => [...String(s).normalize('NFC').replace(/₹\s?/g, 'Rs ').replace(/[\t\u00a0\u2000-\u200a\u202f]/g, ' ').replace(/[\u200b-\u200f\ufeff]/g, '')].map(c => { const n = c.codePointAt(0); if (n >= 32 && n < 127 || n > 160 && n < 256 || EXTRA[c]) return c; const b = c.normalize('NFD')[0]; if (b !== c && b.charCodeAt(0) < 127) return b; if (n > 126) cvLost = true; return n > 126 ? '?' : ''; }).join('');
const wide = (s, z, bold) => [...s].reduce((a, c) => { const n = c.normalize('NFD').charCodeAt(0); return a + ((bold ? W2 : W1)[n - 32] || (c === '•' ? 350 : c === '—' || c === '…' ? 1000 : 556)); }, 0) * z / 1000;
function cvLayout(c) {                     // positions every line on A4 pages
  cvLost = false; const L = 54, R = 541, pages = [[]]; let y = 64; const INK = '#141b45', GREY = '#525a78', BLUE = '#2f49d8';
  const need = h => { if (y + h > 792) { pages.push([]); y = 60; } }, put = (t, x, z, bold, col) => pages.at(-1).push({ t, x, y, z, bold, col, w: wide(t, z, bold) });
  const wrap = (s, z, bold, w) => plainText(s).split(/\n/).flatMap(par => { const out = []; let line = ''; for (let word of par.split(/ +/).filter(Boolean)) { while (wide(word, z, bold) > w) { let n = word.length - 1; while (wide(word.slice(0, n), z, bold) > w) n--; if (line) { out.push(line); line = ''; } out.push(word.slice(0, n)); word = word.slice(n); } if (line && wide(line + ' ' + word, z, bold) > w) { out.push(line); line = word; } else line = line ? line + ' ' + word : word; } if (line) out.push(line); return out; });
  const para = (s, z = 10.5, o = {}) => wrap(String(s).replace(/\r/g, ''), z, o.bold, (o.right || R) - (o.x || L)).forEach(t => { need(z * 1.42); put(t, o.x || L, z, o.bold, o.col || INK); y += z * 1.42; });
  const head = t => { y += 13; need(64); put(t, L, 13, true, BLUE); y += 7; pages.at(-1).push({ line: 1, x: L, y, w: R - L }); y += 17; };
  const span = x => plainText([showWhen(x.start), x.end && x.end !== x.start ? showWhen(x.end) : ''].filter(Boolean).join(' to '));
  const entry = (title, date, sub, ...body) => { need(46); const dw = date ? wide(date, 9.5) + 16 : 0, y0 = y; if (date) put(date, R - wide(date, 9.5), 9.5, false, GREY); para(title, 11.5, { bold: true, right: R - dw }); if (y === y0) y += 16; if (sub) para(sub, 10.5, { col: GREY }); body.filter(Boolean).forEach(b => para(b)); y += 8; };
  y = 72; para(c.name || 'Your name', 27, { bold: true }); if (c.headline) para(c.headline, 12.5, { col: BLUE }); if (c.contact.length) { y += 2; para(c.contact.join('   |   '), 9.5, { col: GREY }); }
  if (c.about) { head('About'); para(c.about); }
  if (c.work.length) { head('Work'); c.work.forEach(x => entry(x.title, span(x), x.place, x.text)); }
  if (c.projects.length) { head('Projects'); c.projects.forEach(x => entry(x.title, span(x), x.summary, x.work, x.result && 'Result: ' + x.result, safeUrl(x.link).replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))); }
  if (c.study.length) { head('Education'); c.study.forEach(x => entry(x.title, span(x), x.place, x.text)); }
  if (c.awards.length) { head('Awards and certificates'); c.awards.forEach(x => entry(x.title, span(x), x.place, x.text)); }
  if (c.life.length) { head('Milestones'); c.life.forEach(x => entry(x.title, span(x), x.place, x.text)); }
  if (c.skills.length) { head('Skills'); para(c.skills.join(', ')); }
  if (c.languages) { head('Languages'); para(c.languages); }
  return pages;
}
function cvSheets(c) {                     // the preview
  const NS = 'http://www.w3.org/2000/svg', S = (t, a, x) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); if (x) e.textContent = x; return e; };
  return cvLayout(c).map((ops, i) => { const s = S('svg', { viewBox: '0 0 595 842', class: 'sheet', role: 'img', 'aria-label': `CV, page ${i + 1}` }); s.append(S('rect', { width: 595, height: 842, fill: '#fff' }), ...ops.map(o => o.line ? S('rect', { x: o.x, y: o.y, width: o.w, height: .8, fill: '#c3cbee' }) : S('text', { x: o.x, y: o.y, 'font-size': o.z, 'font-weight': o.bold ? 700 : 400, 'font-family': 'Helvetica, Arial, sans-serif', fill: o.col, textLength: Math.max(1, o.w).toFixed(1), lengthAdjust: 'spacingAndGlyphs' }, o.t))); return s; });
}
function cvPdf(c) {                        // a small, real PDF with selectable text
  const pages = cvLayout(c), rgb = h => [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(3)).join(' '), code = t => [...t].map(ch => { const n = EXTRA[ch] || ch.charCodeAt(0); return '()\\'.includes(ch) ? '\\' + ch : String.fromCharCode(n); }).join('');
  const obj = ['<</Type/Catalog/Pages 2 0 R>>', `<</Type/Pages/Kids[${pages.map((_, i) => `${6 + i * 2} 0 R`).join(' ')}]/Count ${pages.length}>>`, '<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>', '<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold/Encoding/WinAnsiEncoding>>', `<</Title(${code(plainText((c.name || 'My') + ' CV'))})/Author(${code(plainText(c.name))})>>`];
  pages.forEach((ops, i) => { const body = ops.map(o => o.line ? `${rgb('#c3cbee')} rg ${o.x} ${(842 - o.y - .8).toFixed(1)} ${o.w} 0.8 re f` : `BT ${rgb(o.col)} rg /F${o.bold ? 2 : 1} ${o.z} Tf ${o.x.toFixed(1)} ${(842 - o.y).toFixed(1)} Td (${code(o.t)}) Tj ET`).join('\n'); obj.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R/F2 4 0 R>>>>/Contents ${7 + i * 2} 0 R>>`, `<</Length ${body.length}>>\nstream\n${body}\nendstream`); });
  let out = '%PDF-1.4\n'; const at = obj.map((o, i) => { const n = out.length; out += `${i + 1} 0 obj\n${o}\nendobj\n`; return n; }), x = out.length;
  out += `xref\n0 ${obj.length + 1}\n0000000000 65535 f \n${at.map(n => String(n).padStart(10, '0') + ' 00000 n \n').join('')}trailer\n<</Size ${obj.length + 1}/Root 1 0 R/Info 5 0 R>>\nstartxref\n${x}\n%%EOF\n`;
  return { blob: new Blob([Uint8Array.from(out, ch => ch.charCodeAt(0))], { type: 'application/pdf' }), pages: pages.length };
}

