// The 3D room visitors walk into. Bundled into index.html by build.sh.
import { Scene, PerspectiveCamera, WebGLRenderer, Mesh, MeshStandardMaterial, MeshBasicMaterial, Group, CylinderGeometry, SphereGeometry, PlaneGeometry, TorusGeometry, ConeGeometry, CapsuleGeometry, HemisphereLight, DirectionalLight, PointLight, PCFSoftShadowMap, CanvasTexture, SRGBColorSpace, Vector3, Raycaster, Vector2, ACESFilmicToneMapping, DoubleSide } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const DARK = '#1a2145', CREAM = '#f4f5ff', SUN = '#ffc531', CORAL = '#ff6b57', MINT = '#19c8a5', WOOD = '#f0b27a';
export const THEMES = {
  blue: { floor: '#2b3fc4', left: '#3d5af1', right: '#4c68f7', rug: CORAL, rug2: '#ff8a78', chair: SUN, day: 1 },
  forest: { floor: '#0f6350', left: '#15846b', right: '#1b9a7e', rug: SUN, rug2: '#ffd768', chair: CORAL, day: 1 },
  sunset: { floor: '#c14a35', left: '#f5704f', right: '#ff8765', rug: '#3d5af1', rug2: '#6a82ff', chair: CREAM, day: 1 },
  night: { floor: '#262d63', left: '#38428c', right: '#444fa3', rug: '#7a5cff', rug2: '#9a83ff', chair: MINT, day: .62 }
};
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), smooth = v => v * v * (3 - 2 * v), back = v => 1 + 2.4 * (v - 1) ** 3 + 1.4 * (v - 1) ** 2;

export function room(canvas, { calm, onPick, place }) {
  const r = new WebGLRenderer({ canvas, antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.shadowMap.enabled = true; r.shadowMap.type = PCFSoftShadowMap; r.toneMapping = ACESFilmicToneMapping; r.toneMappingExposure = 1.15;
  const s = new Scene(), cam = new PerspectiveCamera(26, 1, .1, 120), root = new Group(); s.add(root);
  const M = (c, o = {}) => new MeshStandardMaterial({ color: c, roughness: .75, ...o });
  const put = (g, m, x, y, z, p = root) => { const o = new Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };
  const box = (w, h, d, c, x, y, z, p, rad = .04) => put(new RoundedBoxGeometry(w, h, d, 4, Math.min(rad, w / 2.1, h / 2.1, d / 2.1)), c.isMaterial ? c : M(c), x, y, z, p);
  const cyl = (a, b, h, c, x, y, z, p, o) => put(new CylinderGeometry(a, b, h, 40), c.isMaterial ? c : M(c, o), x, y, z, p);
  const group = (x, y, z, p = root) => { const g = new Group(); g.position.set(x, y, z); p.add(g); return g; };
  const paintOf = { floor: M('#000'), left: M('#000'), right: M('#000'), rug: M('#000'), rug2: M('#000'), chair: M('#000') };

  box(5.4, .3, 5.4, paintOf.floor, 0, -.15, 0, root, .1); box(.22, 3.9, 5.4, paintOf.left, -2.6, 1.9, 0, root, .08); box(5.4, 3.9, .22, paintOf.right, 0, 1.9, -2.6, root, .08);
  const rug = group(.5, 0, .7); cyl(1.5, 1.5, .04, paintOf.rug, 0, .02, 0, rug); cyl(1.15, 1.15, .045, paintOf.rug2, 0, .025, 0, rug);
  const win = group(-2.47, 2.35, .9); box(.08, 1.7, 1.7, CREAM, 0, 0, 0, win, .05); const sky = new MeshBasicMaterial({ color: '#ffd9a0' }), glass = put(new PlaneGeometry(1.46, 1.46), sky, .05, 0, 0, win); glass.rotation.y = Math.PI / 2; glass.castShadow = false; box(.05, 1.5, .06, CREAM, .07, 0, 0, win); box(.05, .06, 1.5, CREAM, .07, 0, 0, win);

  const sh = group(-2.2, 0, -1.2); for (const y of [.35, 1.1, 1.85]) box(.55, .07, 1.5, WOOD, 0, y, 0, sh, .02); for (const z of [-.75, .75]) box(.55, 2, .07, WOOD, 0, 1, z, sh, .02);
  const cols = [CORAL, SUN, CREAM, MINT, DARK, '#8ea2ff']; for (const [y, n] of [[.39, 9], [1.14, 7]]) { let z = -.62; for (let i = 0; i < n; i++) { const w = .08 + (i * 37 % 5) * .016, h = .42 + (i * 53 % 7) * .025, b = box(.36, h, w, cols[(i * 5 + (y > 1 ? 2 : 0)) % 6], .02, y + h / 2, z + w / 2, sh, .012); if (i === n - 1) { b.rotation.x = -.2; b.position.z += .06; } z += w + .012; } }
  const globe = put(new SphereGeometry(.17, 30, 30), M(MINT), 0, 1.4, .5, sh); cyl(.1, .12, .05, DARK, 0, 1.16, .5, sh);
  const tr = group(-2.2, 1.89, -1.2), gold = { metalness: .55, roughness: .3 }; [[-.45, 1], [0, 1.3], [.45, .85]].forEach(([z, k]) => { const g = group(0, 0, z, tr); g.scale.setScalar(k); box(.2, .1, .2, DARK, 0, .05, 0, g, .02); cyl(.025, .05, .12, SUN, 0, .16, 0, g, gold); cyl(.13, .05, .2, SUN, 0, .31, 0, g, gold); for (const q of [-1, 1]) put(new TorusGeometry(.055, .014, 10, 24), M(SUN, gold), 0, .33, q * .13, g).rotation.y = Math.PI / 2; });

  const desk = group(.55, 0, -1.65); box(3, .12, 1.3, WOOD, 0, 1.12, 0, desk, .05); for (const [x, z] of [[-1.35, -.5], [1.35, -.5], [-1.35, .5], [1.35, .5]]) cyl(.05, .04, 1.08, DARK, x, .54, z, desk); box(.8, .6, 1, CREAM, .95, .78, 0, desk); box(.3, .04, .03, DARK, .95, .9, .51, desk);
  box(.9, .04, .3, CREAM, -.25, 1.2, .32, desk, .02); box(.14, .04, .2, CREAM, .4, 1.2, .34, desk, .02); cyl(.09, .08, .2, CORAL, -1.15, 1.28, .3, desk); put(new TorusGeometry(.06, .018, 10, 24), M(CORAL), -1.25, 1.28, .3, desk);
  const mon = group(.3, 1.18, -1.85); box(1.75, 1.08, .09, DARK, 0, .92, 0, mon, .06); cyl(.05, .05, .4, DARK, 0, .25, -.02, mon); cyl(.32, .34, .04, DARK, 0, .02, 0, mon);
  const blank = document.createElement('canvas'); blank.width = 1024; blank.height = 640; const tex = new CanvasTexture(blank); tex.colorSpace = SRGBColorSpace; tex.anisotropy = 8; const c2 = blank.getContext('2d'); let screens = [], shown = 0;
  const paint = i => { shown = i; c2.fillStyle = '#eef1fd'; c2.fillRect(0, 0, 1024, 640); if (screens[i]) c2.drawImage(screens[i], 0, 0, 1024, 640); tex.needsUpdate = true; };
  put(new PlaneGeometry(1.62, .96), new MeshBasicMaterial({ map: tex, toneMapped: false }), 0, .92, .05, mon).castShadow = false;
  const lampG = group(1.75, 1.18, -1.95), sunM = M(SUN, { side: DoubleSide }); cyl(.16, .18, .04, SUN, 0, .02, 0, lampG); cyl(.02, .02, .7, SUN, -.08, .34, 0, lampG).rotation.z = .25; cyl(.02, .02, .5, SUN, -.33, .77, 0, lampG).rotation.z = 1.1; put(new ConeGeometry(.2, .28, 40, 1, true), sunM, -.56, .82, 0, lampG).rotation.z = -.5; const bulb = put(new SphereGeometry(.07, 20, 20), new MeshBasicMaterial({ color: '#fff3cf' }), -.6, .74, 0, lampG); bulb.castShadow = false; const lamp = new PointLight('#ffbf66', 5, 5, 1.8); lamp.position.set(-.6, .62, .1); lampG.add(lamp);

  const ch = group(.95, 0, -.35); ch.rotation.y = .5; box(.85, .14, .8, paintOf.chair, 0, .68, 0, ch, .07); box(.8, .85, .13, paintOf.chair, 0, 1.22, .4, ch, .07); cyl(.05, .05, .5, DARK, 0, .38, 0, ch); for (let i = 0; i < 5; i++) box(.4, .05, .08, DARK, Math.cos(i * 1.257) * .2, .1, Math.sin(i * 1.257) * .2, ch, .02).rotation.y = -i * 1.257;
  // The CV, framed on the wall
  const cv = group(1.75, 2.65, -2.44); box(.98, 1.28, .06, SUN, 0, 0, 0, cv, .03); box(.84, 1.14, .03, '#ffffff', 0, 0, .03, cv, .01); box(.4, .07, .01, DARK, -.14, .43, .05, cv, .004); box(.26, .035, .01, CORAL, -.21, .34, .05, cv, .004); [.2, .13, .06, -.08, -.15, -.22, -.36, -.43].forEach((y, i) => box([.64, .6, .42, .64, .56, .5, .62, .36][i], .028, .01, '#b9c1df', -.32 + [.64, .6, .42, .64, .56, .5, .62, .36][i] / 2, y, .05, cv, .004));
  const plant = group(2.1, 0, .95); cyl(.24, .18, .4, CREAM, 0, .2, 0, plant); for (let i = 0; i < 9; i++) { const a = i * 2.4, l = put(new SphereGeometry(.2, 20, 14), M(i % 2 ? MINT : '#0fa386'), Math.cos(a) * .2, .62 + i * .07, Math.sin(a) * .2, plant); l.scale.set(.45, 1.5, .8); l.rotation.set(Math.sin(a) * .7, 0, -Math.cos(a) * .7); }

  // The figure of the owner: hips, chest, head and two jointed arms
  const me = group(.05, .045, 2.15); let J = null; const FACE = .74; me.rotation.y = FACE;
  function person(L) {
    me.clear(); J = {}; const skin = M(L.skin, { roughness: .6 }), hair = M(L.hairColor, { roughness: .85 }), coat = M(L.jacket), jeans = M('#26305e'), white = M('#ffffff'), ink = M('#17120f', { roughness: .35 });
    const cap = (a, l, m, x, y, z, p) => put(new CapsuleGeometry(a, l, 8, 24), m, x, y, z, p);
    for (const q of [-1, 1]) { cap(.108, .74, jeans, q * .118, .56, 0, me); const f = box(.2, .13, .36, white, q * .128, .065, .06, me, .06); f.rotation.y = q * .12; box(.205, .04, .365, CORAL, q * .128, .02, .06, me, .015).rotation.y = q * .12; }
    const body = J.body = group(0, 1.02, 0, me); box(.45, .22, .29, jeans, 0, -.01, 0, body, .1);
    const chest = put(new CapsuleGeometry(.25, .36, 10, 32), coat, 0, .36, 0, body); chest.scale.set(.98, 1, .64);
    const neck = put(new TorusGeometry(.088, .026, 12, 32), coat, 0, .655, 0, body); neck.rotation.x = Math.PI / 2; const hem = put(new CylinderGeometry(.247, .24, .07, 40), coat, 0, .1, 0, body); hem.scale.set(.96, 1, .63);
    cyl(.066, .078, .2, skin, 0, .74, 0, body);
    const head = J.head = group(0, .82, .01, body), skull = put(new SphereGeometry(.225, 40, 32), skin, 0, .195, 0, head); skull.scale.set(.9, 1.1, .94);
    for (const q of [-1, 1]) { put(new SphereGeometry(.045, 16, 16), skin, q * .2, .18, 0, head).scale.set(.6, 1.1, .9); }
    J.eyes = [-1, 1].map(q => put(new SphereGeometry(.027, 16, 16), ink, q * .075, .205, .193, head)); J.brows = [-1, 1].map(q => { const b = box(.085, .018, .02, hair, q * .077, .265, .195, head, .008); b.rotation.z = q * -.1; b.rotation.y = q * .3; return b; });
    put(new SphereGeometry(.028, 16, 16), skin, 0, .148, .212, head).scale.set(.85, 1.15, .9); const smile = put(new TorusGeometry(.055, .0095, 8, 20, Math.PI * .8), M('#7a2b2b'), 0, .1, .19, head); smile.rotation.set(-.25, 0, Math.PI * 1.1);
    const top = put(new SphereGeometry(.24, 40, 24, 0, Math.PI * 2, 0, Math.PI * .5), hair, 0, .222, -.024, head); top.scale.set(.92, 1.06, .96); top.rotation.x = -.42;
    if (L.hair === 'wavy') for (let i = 0; i < 9; i++) { const a = -1.5 + i * .375; put(new SphereGeometry(.075, 18, 14), hair, Math.sin(a) * .165, .375 + Math.cos(a) * .04, .11 * Math.cos(a) - .01, head); } else if (L.hair === 'short') { const q = put(new SphereGeometry(.11, 20, 16), hair, .05, .405, .09, head); q.scale.set(1.5, .6, .9); }
    if (L.hair === 'long') { const b = put(new CapsuleGeometry(.2, .24, 8, 24), hair, 0, .06, -.09, head); b.scale.set(1.08, 1, .62); const q = put(new SphereGeometry(.11, 20, 16), hair, .05, .41, .07, head); q.scale.set(1.5, .5, .9); }
    if (L.beard !== 'none') { const b = put(new SphereGeometry(.23, 40, 24, 0, Math.PI, Math.PI * .6, Math.PI * .4), M(L.hairColor, { transparent: L.beard === 'stubble', opacity: L.beard === 'stubble' ? .4 : 1 }), 0, .192, .004, head); b.scale.set(.91, 1.12, .96); b.castShadow = false; smile.position.z = .208; }
    if (L.glasses === 'yes') { for (const q of [-1, 1]) put(new TorusGeometry(.056, .0085, 10, 28), ink, q * .077, .205, .208, head).castShadow = false; box(.05, .012, .012, ink, 0, .21, .22, head, .004); }
    J.arm = [-1, 1].map(q => { const sh = group(q * .262, .575, 0, body); cap(.076, .27, coat, 0, -.15, 0, sh); const el = group(0, -.32, 0, sh); cap(.07, .22, coat, 0, -.12, 0, el); cyl(.052, .052, .08, skin, 0, -.29, 0, el); put(new SphereGeometry(.07, 20, 16), skin, 0, -.35, 0, el).scale.set(.8, 1.15, .65); return { sh, el, q, a: 0, b: 0, f: 0 }; });
  }

  s.add(new HemisphereLight('#dfe6ff', '#5b63c9', 1)); const hemi = s.children.at(-1), d = new DirectionalLight('#fff0d8', 1); d.position.set(4, 7, 5); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 }); d.shadow.radius = 5; d.shadow.bias = -.0006; d.shadow.normalBias = .02; s.add(d);
  let day = 1; const setTheme = n => { const T = THEMES[n] || THEMES.blue; for (const k in paintOf) paintOf[k].color.set(T[k]); day = T.day; sky.color.set(day < 1 ? '#1c2a6b' : '#ffd9a0'); };

  const V = (...a) => new Vector3(...a), spots = {
    projects: { at: V(.3, 2.95, -1.8), look: V(.3, 2.08, -1.8), from: V(1.1, 2.5, 3.2), hit: [mon] }, cv: { at: V(1.75, 3.45, -2.4), look: V(1.75, 2.62, -2.4), from: V(2.3, 2.75, 1.9), hit: [cv] },
    history: { at: V(-2, 1.25, -.75), look: V(-2.1, 1.1, -1.2), from: V(2.8, 2.2, -.3), hit: [sh] }, awards: { at: V(-2.1, 2.62, -1.2), look: V(-2.2, 2.05, -1.2), from: V(1.3, 2.8, -.5), hit: [tr] }, about: { at: V(.05, 2.72, 2.15), look: V(.05, 1.6, 2.15), from: V(3.2, 2.2, 5.6), hit: [me] } };
  const home = V(8.6, 6.6, 9.6), mid = V(-.1, 1.45, -.2), P = home.clone(), L = mid.clone(), v = V(), UP = V(0, 1, 0), ray = new Raycaster(), m = new Vector2();
  let lifted = false, cur = null, mx = 0, my = 0, w = 0, h = 0, on = false, id = 0, down = null, next = 0, wave = 0, blink = 2000, last = 0, act = null, t0 = 0;
  const pieces = [...root.children].map(o => ({ o, y: o.position.y }));
  const size = () => { const b = canvas.getBoundingClientRect(); if (!b.width || (b.width === w && b.height === h)) return; w = b.width; h = b.height; r.setSize(w, h, false); cam.aspect = w / h; };
  const hit = e => { const b = canvas.getBoundingClientRect(); m.set((e.clientX - b.left) / w * 2 - 1, -(e.clientY - b.top) / h * 2 + 1); ray.setFromCamera(m, cam); const o = ray.intersectObjects(root.children, true).find(x => { for (let q = x.object; q; q = q.parent) if (!q.visible) return false; return true; })?.object; for (const k in spots) for (let q = o; q; q = q.parent) if (spots[k].hit.includes(q)) return k; return null; };
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, { passive: true }); canvas.addEventListener('pointermove', e => { if (on && e.pointerType === 'mouse') canvas.style.cursor = !cur && hit(e) ? 'pointer' : ''; });
  canvas.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; }); canvas.addEventListener('pointerup', e => { if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 8) onPick(cur ? null : hit(e)); down = null; });

  const loop = t => {
    if (!on) return; id = requestAnimationFrame(loop); size(); if (!w) return; const dt = Math.min(.05, (t - last) / 1000 || .016); last = t; const ease = k => calm ? 1 : 1 - Math.exp(-dt * k);
    // Opening animation
    if (act && !t0) t0 = t; const T = act ? (t - t0) / 1000 : 9; let full = 1, glow = 1;
    pieces.forEach(({ o, y }, i) => { let k = 1; if (act === 'build') { k = clamp((T - i * .13) / .55); k = i < 3 ? smooth(k) : back(k); o.position.y = y + (i < 3 ? (k - 1) * 3 : (1 - k) * .9); } else o.position.y = y; o.scale.setScalar(Math.max(.0001, act === 'build' ? k : 1)); });
    if (act === 'lights') { glow = T < .7 ? 0 : T < .82 ? 1 : T < .95 ? .15 : 1; full = smooth(clamp((T - 1.5) / 1.4)); }
    hemi.intensity = (1.7 * day) * (.05 + .95 * full); d.intensity = 2.6 * day * full; lamp.intensity = (day < 1 ? 9 : 5) * glow; bulb.material.color.set(glow > .5 ? '#fff3cf' : '#4a4532');
    if (act && T > 3.6) { act = null; wave = t + 2600; }
    // Camera
    const wide = w / h, far = wide < 1 ? 1 + (1 - wide) * 1.35 : Math.max(1.18, 2 / wide), q = cur && spots[cur]; v.copy(q ? q.from : home).sub(q ? q.look : mid).multiplyScalar(q ? (wide < 1 ? 1.5 : 1.15) : far); if (act === 'fly' && !q) { const k = 1 - smooth(clamp(T / 3)); v.multiplyScalar(1 + k * 2.6); v.y += k * 9; v.applyAxisAngle(UP, k * 2.3); } v.applyAxisAngle(UP, calm ? 0 : -mx * (q ? .15 : .5) + (q ? 0 : Math.sin(t / 4000) * .06)); if (!calm) v.y += my * -1.2; v.add(q ? q.look : mid);
    const e = act === 'fly' && !q ? 1 : ease(3.6); P.lerp(v, e); L.lerp(q ? q.look : mid, e); cam.position.copy(P); cam.lookAt(L); cam.setViewOffset(w, h, wide > 1 ? (q ? w * .17 : -w * .2) : 0, wide > 1 ? 0 : (q ? h * .2 : lifted ? h * .2 : -h * .12), w, h);
    // The figure: breathe, blink, look around, wave, point
    if (J && me.visible) { const waving = t < wave && !calm, turn = q && cur !== 'about' ? Math.atan2(q.look.x - me.position.x, q.look.z - me.position.z) : FACE; let da = turn - me.rotation.y; da = Math.atan2(Math.sin(da), Math.cos(da)); const lim = q && cur !== 'about' ? clamp(da, -1.5, 1.5) : da; me.rotation.y += lim * ease(4); J.body.position.y = 1.02 + (calm ? 0 : Math.sin(t / 620) * .008); J.body.rotation.z = calm ? 0 : Math.sin(t / 1900) * .02; J.head.rotation.y += ((q && cur !== 'about' ? 0 : mx * 1.1) - J.head.rotation.y) * ease(5); J.head.rotation.x += ((q ? 0 : my * .5) - J.head.rotation.x) * ease(5); J.head.rotation.z = waving ? .1 : 0;
      if (t > blink + 130) blink = t + 1800 + Math.random() * 3200; J.eyes.forEach(o => { o.scale.y = !calm && t > blink ? .1 : 1.25; }); J.brows.forEach(o => { o.position.y = .265 + (waving ? .012 : 0); });
      for (const A of J.arm) { let a = .13, b = .12, f = calm ? 0 : Math.sin(t / 900 + A.q) * .03; if (waving && A.q > 0) { a = 2.15; b = .75 + Math.sin(t / 105) * .38; f = 0; } else if (q && cur !== 'about' && A.q > 0) { a = .25; b = .05; f = -1.75; } A.a += (a - A.a) * ease(8); A.b += (b - A.b) * ease(11); A.f += (f - A.f) * ease(8); A.sh.rotation.set(A.f, 0, A.q * A.a); A.el.rotation.set(A.f < -.3 ? 0 : -.12, 0, A.q * A.b * (A.a > 1 ? 1 : -.4)); } }
    if (!calm) globe.rotation.y = t / 1500; if (t > next && !cur && screens.length > 1) { if (next) paint((shown + 1) % screens.length); next = t + 3200; }
    cam.updateMatrixWorld(); r.render(s, cam); const out = {}; for (const k in spots) { v.copy(spots[k].at).project(cam); out[k] = [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h]; } place(out, !!act && T < (act === 'build' ? 2.4 : 2.7));
  };
  setTheme('blue'); paint(0);
  return { start() { if (on) return; on = true; last = 0; id = requestAnimationFrame(loop); }, stop() { on = false; cancelAnimationFrame(id); }, go(k) { cur = k; if (k === 'about') wave = performance.now() + 2400; }, lift(v) { lifted = v; }, get at() { return cur; }, paint, person, theme: setTheme,
    screens(list) { screens = list; paint(Math.min(shown, Math.max(0, list.length - 1))); }, show(o) { tr.visible = o.awards; cv.visible = o.cv; me.visible = o.about; }, intro(kind) { act = calm || kind === 'none' ? null : kind; t0 = 0; if (!act) wave = performance.now() + 2600; } };
}
