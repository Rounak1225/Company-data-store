/* ---------- Small helpers. Everything typed goes in as text, never as HTML. ---------- */
const $ = id => document.getElementById(id);
const el = (tag, p, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(p || {})) {
    if (v === false || v === null || v === undefined) continue;
    if (k === 'class') e.className = v; else if (k === 'style') e.style.cssText = v; else if (k === 'value') e.value = v; else if (k === 'checked') e.checked = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v);
  }
  e.append(...kids.flat(Infinity).filter(x => x !== null && x !== undefined && x !== false && x !== '')); return e;
};
const pad = n => String(n).padStart(2, '0');
const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const plus = (n, d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const asDate = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const clock = t => t ? new Date(2000, 0, 1, ...t.split(':').map(Number)).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : '';
const dayName = s => { if (!s) return ''; const n = Math.round((asDate(s) - plus(0)) / 864e5); return n === 0 ? 'Today' : n === 1 ? 'Tomorrow' : n === -1 ? 'Yesterday' : n > 1 && n < 7 ? DAYS[asDate(s).getDay()] : asDate(s).toLocaleDateString([], { day: 'numeric', month: 'short', year: asDate(s).getFullYear() === new Date().getFullYear() ? undefined : 'numeric' }); };
const safeUrl = u => { u = String(u || '').trim(); if (!u) return ''; if (!/^[a-z][a-z0-9+.-]*:/i.test(u)) u = 'https://' + u; try { const x = new URL(u); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
const blobUrl = id => /^[\w-]{8,80}$/.test(id || '') ? '/_blob/' + id : '';
const size = n => n > 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
const skillList = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);
let toastTimer;
function toast(text, act, fn) {
  $('toast')?.remove(); clearTimeout(toastTimer);
  const t = el('div', { id: 'toast', role: 'status' }, text, act && el('button', { type: 'button', onclick() { t.remove(); fn(); } }, act));
  (document.querySelector('dialog[open]') || document.body).append(t); toastTimer = setTimeout(() => t.remove(), act ? 8000 : 5000);
}

/* ---------- Data. Private lists live in the owner's own store; visitors only get SNAP. ---------- */
const SNAP = JSON.parse($('snap').textContent);
const LISTS = ['tasks', 'habits', 'events', 'notes', 'money', 'projects', 'history', 'cvs', 'profile'];
const D = Object.fromEntries(LISTS.map(k => [k, []]));
let owner = false, ready = false, stale = false, db = null, assets = null, artifact = null, downloads = null, base = '';
const LOOK = { skin: '#c68863', hairColor: '#1d1416', jacket: '#ffc531', hair: 'wavy', beard: 'none', glasses: 'no', theme: 'blue', intro: 'build', figure: 'yes' };
const profile = () => D.profile.find(p => p.id === 'me') || { id: 'me', name: SNAP.profile.name };
const lookOf = p => Object.fromEntries(Object.entries(LOOK).map(([k, d]) => [k, d[0] === '#' ? (/^#[0-9a-f]{6}$/i.test(p[k]) ? p[k] : d) : typeof p[k] === 'string' && p[k] ? p[k] : d]));
const queue = {};
function write(list, row, remove) {        // one write at a time for each document
  const path = `${base}/${list}/${row.id}`, { id, ...body } = row;
  return queue[path] = (queue[path] || Promise.resolve()).catch(() => {}).then(() => remove ? db.doc(path).delete() : db.doc(path).set(JSON.parse(JSON.stringify(body)))).catch(e => { toast(e.code === 'quota_exceeded' ? 'Your storage is full. Delete something and try again.' : 'That did not save. Check your connection and try again.'); throw e; });
}
const save = (list, row) => write(list, row).then(() => true, () => false);
function drop(list, row, name) { write(list, row, true).then(() => toast(`${name} deleted.`, 'Undo', () => save(list, row)), () => {}); }

const byStart = (a, b) => String(b.start || '').localeCompare(String(a.start || ''));
const shareFile = x => ({ id: x.id, path: x.path, type: x.type, size: x.size });
function publicData() {                    // exactly what visitors are given, nothing more
  const p = profile();
  return {
    profile: { ...Object.fromEntries(['name', 'headline', 'about', 'email', 'links', 'skills'].map(k => [k, p[k] || ''])), ...lookOf(p) }, cv: p.cv || 'auto', cvData: (p.cv || 'auto') === 'auto' ? cvData(true) : '',
    projects: D.projects.filter(x => x.show).sort(byStart).map(x => ({ id: x.id, title: x.title, summary: x.summary, problem: x.problem, work: x.work, result: x.result, start: x.start, skills: x.skills, link: x.link, cover: x.cover, files: (x.files || []).map(shareFile) })),
    history: D.history.filter(x => x.show).sort(byStart).map(x => ({ id: x.id, kind: x.kind, title: x.title, place: x.place, start: x.start, end: x.end, text: x.text, files: (x.files || []).map(shareFile) }))
  };
}
const canon = v => JSON.stringify(v, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.keys(x).sort().filter(q => x[q] !== undefined && x[q] !== '').map(q => [q, x[q]])) : x);
const changed = () => { const { cvFile, ...seen } = SNAP; return ready && canon(publicData()) !== canon(seen); };

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
function pageSource(snap) {                // the whole page again, with new public data inside
  const h = s => document.head.querySelector(s), name = snap.profile.name || 'My app';
  return `<!doctype html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<title>${esc(name)}</title>\n<meta name="claude:search" content="${esc(h('meta[name="claude:search"]').content)}">\n<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">\n<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link rel="stylesheet" href="${esc(h('link[rel=stylesheet]').getAttribute('href'))}">\n<style id="css">${$('css').textContent}</style>\n</head>\n<body>\n<div id="root"></div>\n<script id="snap" type="application/json">${JSON.stringify(snap).replace(/</g, '\\u003c')}<\/script>\n<script id="room3d">${$('room3d').textContent}<\/script>\n<script id="js">${$('js').textContent}<\/script>\n</body>\n</html>\n`;
}
async function publish(btn) {
  if (!artifact) return toast('Updating is not available in this window. Open the app on claude.ai.');
  btn.disabled = true; btn.textContent = 'Updating…'; const again = t => { btn.disabled = false; btn.textContent = 'Update my room'; toast(t); };
  const snap = JSON.parse(JSON.stringify(publicData())), old = SNAP.cvFile; let made = null;
  try {                                    // visitors get a fresh PDF of the CV each time
    if (snap.cv === 'auto' && !cvEmpty(snap.cvData)) { const blob = cvPdf(snap.cvData).blob, u = await assets.upload(blob, { type: 'application/pdf' }); made = u.id; snap.cvFile = { id: u.id, size: u.sizeBytes || blob.size }; }
    else { const c = D.cvs.find(x => x.id === snap.cv); if (c) snap.cvFile = { id: c.file, size: c.size }; }
  } catch { return again('Your CV could not be prepared for visitors, so nothing was changed. Please try again.'); }
  try { await artifact.publish(pageSource(snap)); toast('Your room is updated.'); if (old && SNAP.cv === 'auto') assets.delete(old.id).catch(() => {}); }
  catch (e) { if (made) assets.delete(made).catch(() => {}); again(e.code === 'conflict' ? 'The page changed somewhere else and is reloading. Then press Update again.' : e.code === 'rate_limited' ? 'Too many updates. Wait a minute and try again.' : 'Your room was not updated. Please try again.'); }
}

/* ---------- Understanding what was typed ---------- */
const WD = '(sun|mon|tues?|wed(?:nes)?|thu(?:rs?)?|fri|sat(?:ur)?)(?:day)?', MON = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
const wd = s => DAYS.findIndex(d => d.toLowerCase().startsWith(s.slice(0, 3).toLowerCase()));
function understand(raw, force) {
  let s = ' ' + raw.trim() + ' ', time = '', date = '', m; const cut = re => { const x = re.exec(s); if (x) s = s.replace(x[0], ' '); return x; };
  const tidy = () => { s = s.replace(/\s+/g, ' ').trim().replace(/\s+(on|at|by|for)$/i, '').replace(/^(on|at|for)\s+/i, ''); return s ? s[0].toUpperCase() + s.slice(1) : ''; };
  const kind = force || (/^\s*(spent|paid|bought|earned|received|got paid)\b.*\d/i.test(s) ? 'money' : /^\s*note\b/i.test(s) || raw.length > 160 ? 'note' : /\b(every ?day|daily)\b/i.test(s) ? 'habit' : new RegExp(`\\bevery ${WD}\\b`, 'i').test(s) ? 'event' : 'task');
  if (kind === 'note') { cut(/^\s*note\s*:?\s/i); return { kind, text: s.trim() }; }
  if (kind === 'habit') { cut(/\b(every ?day|daily)\b/i); return { kind, text: tidy() }; }
  if (kind === 'money') { const inn = /\b(earned|received|got paid)\b/i.test(s); m = cut(/(?:₹|\$|€|£|rs\.?\s?)?(\d[\d,]*(?:\.\d+)?)/i); cut(/\b(spent|paid|bought|earned|received|got paid)\b/i); return { kind, amount: m ? +m[1].replace(/,/g, '') : 0, inn, text: tidy() || (inn ? 'Income' : 'Spending'), date: iso(new Date()) }; }
  if (m = cut(/\s(?:at )?(\d{1,2})(?:[:.](\d{2}))?\s?(am|pm)\b/i)) { const h = +m[1] % 12 + (/p/i.test(m[3]) ? 12 : 0); if (+m[1] <= 12) time = pad(h) + ':' + (m[2] || '00'); }
  else if ((m = cut(/\s(?:at )?([01]?\d|2[0-3]):([0-5]\d)\b/i))) time = pad(m[1]) + ':' + m[2];
  let star = false, tag = ''; if (kind === 'task') { if (cut(/\s(?:urgent|important|!{1,3})(?=\s)/i)) star = true; if (m = cut(/\s#([\p{L}\p{N}_-]{1,24})/u)) tag = m[1].toLowerCase(); }
  if (kind === 'event') { m = cut(new RegExp(`\\s(?:every |on )?${WD}\\b`, 'i')); if (m) return { kind, day: wd(m[1]), date: '', time, text: tidy() }; }
  if (cut(/\s(?:by )?today\b/i)) date = iso(new Date()); else if (cut(/\stonight\b/i)) { date = iso(new Date()); time ||= '20:00'; } else if (cut(/\s(?:by )?tomorrow\b/i)) date = iso(plus(1));
  else if (m = cut(/\sin (\d{1,3}) days?\b/i)) date = iso(plus(+m[1]));
  else if (m = cut(new RegExp(`\\s(?:on |by )?(\\d{1,2})(?:st|nd|rd|th)? (${MON.join('|')})[a-z]*\\b`, 'i')) || cut(new RegExp(`\\s(?:on |by )?(${MON.join('|')})[a-z]* (\\d{1,2})(?:st|nd|rd|th)?\\b`, 'i'))) { const num = /^\d/.test(m[1]) ? 1 : 2, mo = MON.indexOf(m[3 - num].toLowerCase()), n = new Date(); let d = new Date(n.getFullYear(), mo, +m[num]); if (d < plus(0)) d = new Date(n.getFullYear() + 1, mo, +m[num]); date = iso(d); }
  else if (m = cut(new RegExp(`\\s(?:on |by |next )?${WD}\\b`, 'i'))) date = iso(plus((wd(m[1]) - new Date().getDay() + 7) % 7 || 7));
  if (time && !date) date = iso(new Date());
  return { kind, day: null, date, time, star, tag, text: tidy() };
}
const KIND = { task: 'Task', event: 'Class or event', habit: 'Daily habit', note: 'Note', money: 'Money' };
const cash = n => (profile().money || '') + Number(n || 0).toLocaleString([], { maximumFractionDigits: 2 });
function explain(u) { return u.kind === 'money' ? `${u.inn ? 'Income' : 'Spending'} of ${cash(u.amount)}: ${u.text}` : `${KIND[u.kind]}: ${u.text}${u.day >= 0 && u.day !== null && u.day !== undefined ? `, every ${DAYS[u.day]}` : u.date ? `, ${dayName(u.date).toLowerCase()}` : ''}${u.time ? ` at ${clock(u.time)}` : ''}${u.star ? ', important' : ''}${u.tag ? `, in ${u.tag}` : ''}`; }
function file(u) {
  const id = newId(), at = Date.now();
  if (!u.text) return 'Type a few words first.';
  if (u.kind === 'money') { if (!u.amount) return 'Add an amount, such as "spent 250 on lunch".'; save('money', { id, at, amount: u.amount, inn: u.inn, what: u.text, date: u.date }); }
  if (u.kind === 'note') save('notes', { id, at, text: u.text });
  if (u.kind === 'habit') save('habits', { id, at, name: u.text, days: {} });
  if (u.kind === 'task') save('tasks', { id, at, text: u.text, due: u.date, time: u.time, star: !!u.star, tag: u.tag || '', repeat: '', note: '', done: '' });
  if (u.kind === 'event') save('events', { id, at, title: u.text, day: u.day ?? null, date: u.day === null || u.day === undefined ? u.date || iso(new Date()) : '', time: u.time });
}

/* ---------- Forms ---------- */
function form(key, title, row, fields, { onSave, onDelete, extra, wide }) {
  const v = { ...row }, stash = 'draft-' + key; try { Object.assign(v, JSON.parse(sessionStorage.getItem(stash)) || {}); } catch { /* no draft */ }
  const keep = () => { try { sessionStorage.setItem(stash, JSON.stringify(v)); } catch { /* fine */ } }, clear = () => { try { sessionStorage.removeItem(stash); } catch { /* fine */ } };
  const make = f => {
    if (Array.isArray(f)) return el('div', { class: 'two' }, f.map(make));
    const id = `f-${f.k}`, set = e => { v[f.k] = f.type === 'check' ? e.target.checked : e.target.value; keep(); };
    if (f.type === 'check') return el('label', { class: 'check' }, el('input', { id, type: 'checkbox', checked: !!v[f.k], onchange: set }), f.label);
    const i = f.options ? el('select', { id, onchange: set }, f.options.map(([a, b]) => el('option', { value: a }, b))) : el(f.area ? 'textarea' : 'input', { id, type: f.area ? null : f.type || 'text', maxlength: f.max || (f.area ? 3000 : 160), placeholder: f.hint, required: f.need, autocomplete: 'off', oninput: set });
    i.value = v[f.k] ?? (f.options ? f.options[0][0] : ''); return el('label', { for: id }, f.label, f.note && el('small', {}, ' ' + f.note), i);
  };
  const close = () => { d.close(); }, d = el('dialog', { 'aria-labelledby': 'dlgT', onclose: () => d.remove() });
  const x = extra ? extra(v, keep) : null, go = el('button', { class: 'btn main' }, 'Save');
  d.append(el('form', { novalidate: true, async onsubmit(e) {
    e.preventDefault(); const miss = fields.flat().find(f => f.need && !String(v[f.k] || '').trim()); if (miss) { $('f-' + miss.k).focus(); return toast(`Add: ${miss.label.toLowerCase()}.`); }
    const bad = fields.flat().find(f => f.when && v[f.k] && !when(v[f.k])); if (bad) { $('f-' + bad.k).focus(); return toast('Write the date as 2024 or 2024-06.'); }
    fields.flat().forEach(f => { if (f.options && v[f.k] === undefined) v[f.k] = f.options[0][0]; if (typeof v[f.k] === 'string') v[f.k] = v[f.k].trim(); });
    if (x?.busy?.()) return toast('Wait for the upload to finish.');
    go.disabled = true; if (await onSave(v) !== false) { clear(); close(); } else go.disabled = false;
  } }, el('h2', { id: 'dlgT' }, title), fields.map(make), x?.node, el('div', { class: 'foot' }, go, el('button', { class: 'btn', type: 'button', onclick() { clear(); close(); } }, 'Cancel'), onDelete && el('button', { class: 'btn bad', type: 'button', onclick() { clear(); close(); onDelete(); } }, 'Delete'))));
  document.body.append(d); d.showModal(); return d;
}
const when = s => { const m = /^(\d{4})(?:-(0?[1-9]|1[0-2]))?$/.exec(String(s || '').trim()); return m ? +m[1] + (m[2] ? (+m[2] - 1) / 12 : 0) : 0; };
const showWhen = s => { const m = /^(\d{4})-(\d{1,2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1).toLocaleDateString([], { month: 'short', year: 'numeric' }) : s || ''; };

/* ---------- Uploads ---------- */
const TYPES = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', mp4: 'video/mp4', webm: 'video/webm', pdf: 'application/pdf', woff2: 'font/woff2', woff: 'font/woff', ttf: 'font/ttf', otf: 'font/otf', csv: 'text/csv', md: 'text/markdown', json: 'application/json', css: 'text/css', js: 'text/javascript', mjs: 'text/javascript' };
for (const x of 'html htm txt py java c cpp h cs go rs rb php sql ts tsx jsx r ipynb kt swift sh yml yaml xml toml'.split(' ')) TYPES[x] = 'text/plain';
const ext = n => (/\.([a-z0-9]+)$/i.exec(n) || ['', ''])[1].toLowerCase();
function uploader(v, keep) {
  v.files = v.files || []; let busy = 0; const ul = el('ul', { class: 'files' }), say = el('p', { role: 'status', class: 'soft' }), gone = [];
  const draw = () => { ul.replaceChildren(...v.files.map(f => el('li', {}, el('span', {}, f.path, ' ', el('small', { class: 'soft' }, size(f.size))), el('button', { type: 'button', class: 'plain', 'aria-label': 'Remove ' + f.path, onclick() { v.files = v.files.filter(x => x !== f); if (v.cover === f.id) v.cover = ''; gone.push(f.id); keep(); draw(); } }, 'Remove')))); };
  const add = async picked => {
    const all = [...picked].map(f => ({ f, path: (f.webkitRelativePath || f.name).replace(/^[^/]+\/(?=.)/, m => f.webkitRelativePath ? '' : m) })).filter(x => !/(^|\/)(\.|node_modules\/|__pycache__\/)/.test(x.path));
    const skipped = []; if (all.length + v.files.length > 80) return say.textContent = 'That is more than 80 files. Choose just the finished project.';
    busy++;
    for (const [n, { f, path }] of all.entries()) {
      const type = TYPES[ext(path)]; say.textContent = `Uploading ${n + 1} of ${all.length}: ${path}`;
      if (!type) { skipped.push(`${path} (${/zip|rar|7z/.test(ext(path)) ? 'unzip it and choose the folder' : /docx?|pptx?|xlsx?/.test(ext(path)) ? 'save it as a PDF first' : 'this file type cannot be stored'})`); continue; }
      if (f.size > 32 * 1048576) { skipped.push(`${path} (over 32 MB)`); continue; }
      if (!f.size) continue;
      try { const r = await assets.upload(f, { type }), old = v.files.find(x => x.path === path); if (old) { gone.push(old.id); v.files = v.files.filter(x => x !== old); if (v.cover === old.id) v.cover = r.id; } v.files.push({ id: r.id, path, type, size: r.sizeBytes || f.size }); if (!v.cover && type.startsWith('image/') && 'summary' in v) v.cover = r.id; keep(); draw(); }
      catch (e) { skipped.push(`${path} (${e.code === 'quota_or_state' ? 'your storage is full' : e.message || 'upload failed'})`); }
    }
    busy--; say.textContent = skipped.length ? 'Not added: ' + skipped.join('; ') + '.' : all.length ? 'Uploaded.' : '';
  };
  const pickBtn = (label, attrs) => { const i = el('input', { type: 'file', hidden: true, 'aria-label': label, ...attrs, onchange() { add(i.files).then(() => { i.value = ''; }); } }); return [i, el('button', { type: 'button', class: 'btn', onclick: () => i.click() }, label)]; };
  draw();
  const node = assets ? el('div', { class: 'drop', ondragover(e) { e.preventDefault(); node.classList.add('over'); }, ondragleave() { node.classList.remove('over'); }, ondrop(e) { e.preventDefault(); node.classList.remove('over'); add(e.dataTransfer.files); } },
    el('b', {}, 'Files'), el('p', { class: 'soft' }, 'Drop files here. For a website or web app, choose its whole folder and visitors can run it inside this page.'),
    el('div', { class: 'foot' }, pickBtn('Choose files', { multiple: true }), pickBtn('Choose a folder', { webkitdirectory: true })), say, ul) : el('p', { class: 'soft' }, 'Uploads are not available in this window.');
  return { node, busy: () => busy > 0, clean() { gone.forEach(id => assets?.delete(id).catch(() => {})); } };
}
function vaultForm(list, row, title, fields) {
  let up; const isNew = !row; row = row || { id: newId(), at: Date.now(), show: true, cv: true, files: [], ...(list === 'projects' ? { summary: '', cover: '' } : {}) };
  form(`${list}-${isNew ? 'new' : row.id}`, title, row, fields, {
    extra: (v, keep) => up = uploader(v, keep), onSave: async v => { const ok = await save(list, v); if (ok) up.clean(); return ok; }, onDelete: isNew ? null : () => drop(list, row, row.title)
  });
}
const projectForm = row => vaultForm('projects', row, row ? 'Edit project' : 'Add a project', [
  { k: 'title', label: 'Project name', need: true, max: 90 }, { k: 'summary', label: 'What it is, in one sentence', max: 220 },
  { k: 'problem', label: 'What problem did it solve?', area: true }, { k: 'work', label: 'What did you do?', area: true }, { k: 'result', label: 'What was the result?', note: '(numbers are most convincing)', area: true },
  [{ k: 'start', label: 'When', hint: '2024 or 2024-06', when: true, max: 7 }, { k: 'skills', label: 'Skills used', hint: 'Python, Design', max: 200 }],
  { k: 'link', label: 'Link', note: '(optional: GitHub, live site, video)', max: 400 }, { k: 'show', label: 'Show in my room', type: 'check' }, { k: 'cv', label: 'Include in my CV', type: 'check' }]);
const KINDS = [['study', 'Study'], ['work', 'Work'], ['award', 'Award or certificate'], ['life', 'Milestone']];
const storyForm = row => vaultForm('history', row, row ? 'Edit entry' : 'Add to my story', [
  { k: 'kind', label: 'Type', options: KINDS }, { k: 'title', label: 'What happened', hint: 'Such as: Finished school', need: true, max: 120 }, { k: 'place', label: 'Where', max: 120 },
  [{ k: 'start', label: 'From', hint: '2019 or 2019-06', when: true, need: true, max: 7 }, { k: 'end', label: 'Until', note: '(optional)', hint: '2023', when: true, max: 7 }],
  { k: 'text', label: 'The story behind it', area: true }, { k: 'show', label: 'Show in my room', type: 'check' }, { k: 'cv', label: 'Include in my CV', type: 'check' }]);

/* ---------- Running an uploaded web project safely, in a sealed frame ---------- */
const isPage = f => /^html?$/.test(ext(f.path || ''));
async function run(p) {
  const pages = p.files.filter(isPage).sort((a, b) => a.path.split('/').length - b.path.split('/').length || (/index\.html?$/i.test(b.path) - /index\.html?$/i.test(a.path)));
  const frame = el('iframe', { sandbox: 'allow-scripts allow-forms allow-popups allow-modals', title: p.title }), d = el('dialog', { id: 'run', 'aria-label': p.title, onclose: () => d.remove() }, el('header', {}, el('b', {}, p.title), pages.length > 1 && el('select', { 'aria-label': 'Page', style: 'width:auto', onchange: e => load(pages[e.target.value]) }, pages.map((x, i) => el('option', { value: i }, x.path))), el('button', { class: 'btn', type: 'button', onclick: () => d.close() }, 'Close')), frame);
  document.body.append(d); d.showModal();
  const get = async (f, how) => { const r = await fetch(blobUrl(f.id)); if (!r.ok) throw new Error(); return r[how](); };
  async function load(page) {
    try {
      const doc = new DOMParser().parseFromString(await get(page, 'text'), 'text/html'), dir = page.path.replace(/[^/]*$/, '');
      const find = u => { if (!u || /^([a-z][a-z0-9+.-]*:|\/\/|#)/i.test(u)) return null; const q = decodeURI(new URL(u, 'https://x/' + dir).pathname.slice(1)); return p.files.find(f => f.path === q); };
      const data = async f => { const b = await get(f, 'blob'); return new Promise((y, n) => { const r = new FileReader(); r.onload = () => y(r.result); r.onerror = n; r.readAsDataURL(b); }); };
      const css = async (t, from) => { for (const m of [...t.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)]) { let q; try { q = new URL(m[1], 'https://x/' + from).pathname.slice(1); } catch { continue; } const f = !/^(data|https?):/.test(m[1]) && p.files.find(x => x.path === decodeURI(q)); if (f) t = t.replace(m[0], `url("${await data(f)}")`); } return t; };
      for (const s of doc.querySelectorAll('script[src]')) { const f = find(s.getAttribute('src')); if (f) { const late = s.defer && !s.type; s.removeAttribute('src'); s.removeAttribute('defer'); s.textContent = (await get(f, 'text')).replace(/<\/script/gi, '<\\/script'); if (late) doc.body.append(s); } }
      for (const l of doc.querySelectorAll('link[rel~=stylesheet][href]')) { const f = find(l.getAttribute('href')); if (f) { const s = doc.createElement('style'); s.textContent = await css(await get(f, 'text'), f.path.replace(/[^/]*$/, '')); l.replaceWith(s); } }
      for (const i of doc.querySelectorAll('img[src],video[src],source[src],audio[src]')) { const f = find(i.getAttribute('src')); if (f) i.setAttribute('src', await data(f)); }
      // Sealed frames have no saved storage, so give projects a temporary one instead of an error.
      const shim = doc.createElement('script'); shim.textContent = "for(const k of['localStorage','sessionStorage'])try{window[k]}catch(e){const m={};Object.defineProperty(window,k,{value:{getItem:a=>a in m?m[a]:null,setItem:(a,b)=>{m[a]=String(b)},removeItem:a=>{delete m[a]},clear(){for(const a in m)delete m[a]},key:i=>Object.keys(m)[i]??null,get length(){return Object.keys(m).length}}})}"; doc.head.prepend(shim);
      frame.srcdoc = '<!doctype html>' + doc.documentElement.outerHTML;
    } catch { frame.srcdoc = '<p style="font:18px sans-serif;padding:40px">This project could not be loaded. Close it and try again.</p>'; }
  }
  load(pages[0]);
}
