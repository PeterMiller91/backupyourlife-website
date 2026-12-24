// Zeichnet Instagram-Beiträge (1080 × 1350) in den Farben von backupyourlife.
import { createCanvas, GlobalFonts } from '../reels/node_modules/@napi-rs/canvas/index.js';
import { fileURLToPath } from 'node:url'; import path from 'node:path';
const DIR = path.dirname(fileURLToPath(import.meta.url)), F = f => path.join(DIR, '../reels/fonts', f + '.ttf');
for (const [f, n] of [['BricolageGrotesque-800', 'Bricolage Grotesque'], ['CaveatBrush', 'Caveat Brush'], ['IBMPlexMono-500', 'IBM Plex Mono'], ['inter-500', 'Inter5'], ['inter-700', 'Inter7']]) GlobalFonts.registerFromPath(F(f), n);
for (const f of ['draw', 'scenes', 'reel']) await import(`../reels/engine/${f}.js`);
const B = globalThis.BYL; B.init(createCanvas);
export const W = 1080, H = 1350; const M = 84, IN = W - 2 * M;
export const C = { sun: '#FFC531', red: '#E8412C', sky: '#2B59C3', ink: '#1A1A1A', white: '#FFFFFF', green: '#7DB249' };
// Farbwelt je Grund: Schrift, Akzent, Marker, Markerschrift
const G = {
  sun: { bg: C.sun, fg: C.ink, ak: '#C42A17', mk: C.white, mf: C.ink }, red: { bg: C.red, fg: C.white, ak: C.sun, mk: C.sun, mf: C.ink }, sky: { bg: C.sky, fg: C.white, ak: C.sun, mk: C.sun, mf: C.ink },
  ink: { bg: C.ink, fg: C.white, ak: C.sun, mk: C.red, mf: C.white }, white: { bg: C.white, fg: C.ink, ak: '#D8331F', mk: C.sun, mf: C.ink },
};
const HEAD = ['Bricolage Grotesque', 800], TXT = ['Inter5', 400], FETT = ['Inter7', 400], KID = ['Caveat Brush', 400], MONO = ['IBM Plex Mono', 500];
const font = (c, [n, w], s) => { c.font = `${w} ${s}px "${n}"`; };
export const warn = []; let WO = '';
// Umbruch; *Wort* bekommt den Marker, | erzwingt eine Zeile
const lines = (c, s, max) => { s = s.replace(/ (€|%|…|×)/g, '\u00a0$1'); const L = []; let on = false; for (const par of s.split('|')) { let l = [], w = 0; const sp = c.measureText(' ').width; for (let raw of par.split(' ')) { let m = on; if (raw.startsWith('*')) { on = m = true; raw = raw.slice(1); } if (raw.includes('*')) { raw = raw.replace('*', ''); on = false; } const ww = c.measureText(raw).width; if (l.length && w + sp + ww > max) { L.push({ l, w }); l = []; w = 0; } const x = l.length ? w + sp : 0; l.push({ s: raw, x, ww, m }); w = x + ww; } L.push({ l, w }); } return L; };
// Text in einen Kasten einpassen. Gibt die benutzte Höhe zurück.
const T = (c, s, x, y, w, h, o = {}) => {
  const { f = HEAD, size = 100, min = 30, col = C.ink, al = 'left', va = 'top', lh = f === HEAD ? 1.08 : f === KID ? 1.02 : 1.36, mk, mf, dry } = o; let z = size, L;
  for (; z >= min; z -= 2) { font(c, f, z); L = lines(c, s, w); if (L.length * z * lh <= h && L.every(q => q.w <= w + 1)) break; }
  if (z < min) { warn.push(`${WO}: zu lang „${s.slice(0, 50)}“`); z = min; }
  const hh = L.length * z * lh; if (dry) return { h: hh, z }; const y0 = va === 'mid' ? y + (h - hh) / 2 : va === 'bot' ? y + h - hh : y; c.textBaseline = 'middle'; c.textAlign = 'left';
  L.forEach(({ l, w: lw }, i) => { const cx = al === 'mid' ? x + (w - lw) / 2 : x, cy = y0 + (i + .5) * z * lh; let k = 0; while (k < l.length) { if (!l[k].m || !mk) { k++; continue; } let e = k; while (e + 1 < l.length && l[e + 1].m) e++; c.fillStyle = mk; c.beginPath(); c.roundRect(cx + l[k].x - z * .1, cy - z * .53, l[e].x + l[e].ww - l[k].x + z * .2, z * 1.06, z * .1); c.fill(); k = e + 1; } l.forEach(q => { c.fillStyle = q.m && mk ? mf : col; c.fillText(q.s, cx + q.x, cy + z * .03); }); });
  return { h: hh, z, y: y0 };
};
const one = (c, s, x, y, z, o = {}) => T(c, s, x, y - z * .7, o.w || IN, z * 1.4, { size: z, min: 20, va: 'mid', ...o });
const at = (c, x, y, r, fn) => { c.save(); c.translate(x, y); c.rotate(r * Math.PI / 180); fn(); c.restore(); };
const box = (c, x, y, w, h, r, fill, st, lw = 6) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw; c.stroke(); } };
// Wachsmal-Zeichnung aus der Reel-Engine, auf ihren Inhalt beschnitten
const cache = new Map();
const bild = (sz, o = {}, seed = 1) => {
  const key = sz + JSON.stringify(o); if (cache.has(key)) return cache.get(key);
  const cv = createCanvas(1080, 1920), c = cv.getContext('2d'); let D;
  if (sz === 'icon') { D = new B.Pen(c, 1); D.lt = 9; D.at(540, 960, 3, 0, () => B.icons[o.i](D)); } else { D = new B.Pen(c, 2.4); D.lt = 9; B.scenes[sz](D, 9, 10, { ...o, note: undefined }, 'still'); }
  const g = createCanvas(300, 300), x = g.getContext('2d'), im = x.createImageData(300, 300); let r = 7; for (let i = 0; i < 90000; i++) { r = (r * 16807) % 2147483647; const v = r / 2147483647; im.data[i * 4 + 3] = v > .8 ? 150 : v > .55 ? 40 : 0; } x.putImageData(im, 0, 0);
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = .5; c.globalCompositeOperation = 'destination-out'; c.fillStyle = c.createPattern(g, 'repeat'); c.fillRect(0, 0, 1080, 1920); c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1; D.flush(c); c.setTransform(1, 0, 0, 1, 0, 0);
  const d = c.getImageData(0, 0, 1080, 1920).data; let a = 1080, b = 0, t = 1920, u = 0; for (let y = 0; y < 1920; y += 3) for (let z = 0; z < 1080; z += 3) if (d[(y * 1080 + z) * 4 + 3] > 60) { a = Math.min(a, z); b = Math.max(b, z); t = Math.min(t, y); u = Math.max(u, y); }
  const q = { cv, x: Math.max(0, a - 6), y: Math.max(0, t - 6), w: b - a + 12, h: u - t + 12 }; cache.set(key, q); return q;
};
const legBild = (c, q, x, y, w, h) => { const k = Math.min(w / q.w, h / q.h), ww = q.w * k, hh = q.h * k; c.drawImage(q.cv, q.x, q.y, q.w, q.h, x + (w - ww) / 2, y + (h - hh) / 2, ww, hh); };
// Zeichnung auf einem Blatt Papier mit Klebestreifen
const papier = (c, b, x, y, w, h, r, th) => at(c, x + w / 2, y + h / 2, r, () => {
  c.fillStyle = '#00000026'; c.fillRect(-w / 2 + 12, -h / 2 + 14, w, h); c.fillStyle = th === 'white' ? '#FFF1C9' : '#fff'; c.fillRect(-w / 2, -h / 2, w, h); legBild(c, bild(...b), -w / 2 + 36, -h / 2 + 40, w - 72, h - 76);
  at(c, 0, -h / 2, -2, () => { c.globalAlpha = .92; c.fillStyle = th === 'sun' || th === 'white' ? C.sky : C.sun; c.fillRect(-88, -24, 176, 48); c.globalAlpha = 1; });
});
const logo = (c, g, y = 1262, x = M) => { font(c, KID, 46); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = g.fg; c.fillText('backupyourlife', x, y); const w = c.measureText('backupyourlife').width; at(c, x, y + 28, -.8, () => box(c, 0, 0, w, 8, 4, g.bg === C.red ? C.sun : C.red)); };
const pfeil = (c, x, y, col) => { c.strokeStyle = col; c.lineWidth = 9; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 74, y); c.moveTo(x + 46, y - 26); c.lineTo(x + 74, y); c.lineTo(x + 46, y + 26); c.stroke(); };
const punkte = (c, g, i, n) => { for (let k = 0; k < n; k++) { const w = k === i ? 40 : 14; c.globalAlpha = k === i ? 1 : .35; let x = W - M; for (let j = n - 1; j >= k; j--) x -= (j === i ? 40 : 14) + (j > k ? 10 : 0); box(c, x, 1257, w, 14, 7, g.fg); } c.globalAlpha = 1; };
const fuss = (c, g, i, n, note) => { logo(c, g); if (n > 1) punkte(c, g, i, n); else rechts(c, g); if (note) one(c, note, M, 1190, 26, { f: MONO, col: g.fg }); };
// Einzelbilder: Aufruf rechts neben dem Logo
let RUF = ''; const rechts = (c, g) => { font(c, FETT, 44); const w = c.measureText(RUF).width; one(c, RUF, W - M - w - 4, 1262, 44, { f: FETT, col: g.ak, w: w + 8 }); };
const zeichen = (c, k, x, y, g) => { c.lineCap = c.lineJoin = 'round'; if (/^\d+$|^[A-Z]$/.test(k)) { box(c, x, y - 34, 68, 68, 34, g.ak); one(c, k, x, y, 38, { w: 68, al: 'mid', col: g.ak === C.sun ? C.ink : C.white }); return; }
  c.lineWidth = 12; c.beginPath(); if (k === 'v') { c.strokeStyle = g.bg === C.white || g.bg === C.sun ? '#3F7A22' : g.ak; c.moveTo(x + 8, y + 2); c.lineTo(x + 28, y + 24); c.lineTo(x + 62, y - 24); } else if (k === 'x') { c.strokeStyle = g.bg === C.red ? C.white : g.bg === C.white || g.bg === C.sun ? '#D8331F' : '#FF7A66'; c.moveTo(x + 12, y - 22); c.lineTo(x + 56, y + 22); c.moveTo(x + 56, y - 22); c.lineTo(x + 12, y + 22); } else { c.strokeStyle = g.fg; c.lineWidth = 7; c.roundRect(x + 6, y - 28, 56, 56, 10); } c.stroke(); };
const lf = g => ({ mk: g.mk, mf: g.mf, col: g.fg });

// ---------- Folien ----------
const K = {
  // Titel: [c, Hook, [szene, optionen], Unterzeile]
  c(c, g, [, s, b, sub], S) {
    const oben = S.nr % 4 === 1 && b; const th = b ? 500 : 860;
    if (oben) { papier(c, b, 130, 84, 820, 560, S.nr % 8 > 3 ? 2 : -2, S.th); T(c, s, M, 700, IN, sub ? 370 : 450, { size: 116, min: 60, va: 'mid', ...lf(g) }); if (sub) T(c, sub, M, 1086, IN, 96, { f: TXT, size: 40, min: 30, col: g.fg }); }
    else { const r = T(c, s, M, 92, IN, th - (sub ? 90 : 0), { size: b ? 122 : 168, min: 60, va: b ? 'top' : 'mid', ...lf(g) }); if (sub) T(c, sub, M, (b ? 92 + r.h : r.y + r.h) + 26, IN, 100, { f: TXT, size: 42, min: 30, col: g.fg }); if (b) { const y = Math.max(560, 92 + r.h + (sub ? 150 : 56)); papier(c, b, 130, y, 820, 1186 - y, S.nr % 8 > 3 ? 2 : -2, S.th); } }
    logo(c, g); if (S.n > 1) { one(c, 'Wischen', 700, 1262, 42, { f: FETT, w: 190, col: g.fg }); pfeil(c, 908, 1262, g.ak); }
  },
  // Text: [t, Titel, Text, Bild, Notiz]
  t(c, g, [, s, x, b, note], S) {
    if (b) { const r = T(c, s, M, 92, IN, 300, { size: 86, min: 50, ...lf(g) }); const q = T(c, x, M, 92 + r.h + 34, IN, 320, { f: TXT, size: 50, min: 38, col: g.fg }); const y = 92 + r.h + 34 + q.h + 60, e = note ? 1140 : 1186; papier(c, b, 170, y, 740, e - y, S.i % 2 ? 1.6 : -1.6, S.th); }
    else { const a = T(c, s, 0, 0, IN, 520, { size: 108, min: 50, dry: 1 }), q = T(c, x, 0, 0, IN, 460, { f: TXT, size: 58, min: 38, dry: 1 }); const y = 84 + Math.max(0, (1080 - a.h - 50 - q.h) / 2); T(c, s, M, y, IN, 520, { size: 108, min: 50, ...lf(g) }); T(c, x, M, y + a.h + 50, IN, 460, { f: TXT, size: 58, min: 38, col: g.fg }); }
    fuss(c, g, S.i, S.n, note);
  },
  // Große Zahl: [z, Zahl, Text, Notiz, Vorzeile]
  z(c, g, [, v, x, note, vor], S) {
    if (vor) T(c, vor, M, 130, IN, 230, { size: 66, min: 40, col: g.fg, va: 'bot' }); T(c, v, M, 380, IN, 360, { size: 330, min: 110, col: g.ak, va: 'mid' }); T(c, x, M, 780, IN, 340, { f: TXT, size: 54, min: 38, col: g.fg }); fuss(c, g, S.i, S.n, note);
  },
  // Gegenüberstellung: [v, Titel, linksTitel, linksText, rechtsTitel, rechtsText, Notiz]
  v(c, g, [, s, a, at_, b, bt, note], S) {
    const r = T(c, s, M, 92, IN, 260, { size: 84, min: 48, ...lf(g) }), y = 92 + r.h + 50, e = note ? 1140 : 1180, h = (e - y - 28) / 2;
    [[a, at_, C.white, C.ink, '#D8331F'], [b, bt, C.ink, C.white, C.sun]].forEach(([t, x, bg, fg, ak], i) => { const yy = y + i * (h + 28); let bb = bg; if (g.bg === bg) bb = bg === C.white ? '#FFE9A8' : C.sky; box(c, M, yy, IN, h, 26, bb); const q = T(c, t, 0, 0, IN - 96, h * .42, { size: 74, min: 36, dry: 1 }), w = T(c, x, 0, 0, IN - 96, h * .5, { f: TXT, size: 58, min: 34, dry: 1 }), y1 = yy + (h - q.h - 14 - w.h) / 2; T(c, t, M + 48, y1, IN - 96, h * .42, { size: 74, min: 36, col: ak }); T(c, x, M + 48, y1 + q.h + 14, IN - 96, h * .5, { f: TXT, size: 58, min: 34, col: fg }); }); fuss(c, g, S.i, S.n, note);
  },
  // Liste: [l, Titel, ['v:Text', 'x:Text', '1:Text', '□:Text'], Notiz]
  l(c, g, [, s, L, note], S) {
    const r = T(c, s, M, 92, IN, 300, { size: 92, min: 50, ...lf(g) }), y = 92 + r.h + 56, e = note ? 1140 : 1180; let z = 70, hs; for (; z > 34; z -= 2) { hs = L.map(q => T(c, q.slice(q.indexOf(':') + 1), 0, 0, IN - 106, 400, { f: FETT, size: z, min: z, lh: 1.24, dry: 1 }).h); if (hs.reduce((a, b) => a + b, 0) + (L.length - 1) * 40 <= e - y - 20) break; }
    const sum = hs.reduce((a, b) => a + b, 0), gap = Math.min(96, (e - y - sum) / Math.max(1, L.length - 1)); let yy = y + Math.max(0, (e - y - sum - gap * (L.length - 1)) * .42); L.forEach((q, i) => { const k = q.indexOf(':'); zeichen(c, q.slice(0, k), M, yy + z * .62, g); T(c, q.slice(k + 1), M + 106, yy, IN - 106, 400, { f: FETT, size: z, min: z, lh: 1.24, col: g.fg }); yy += hs[i] + gap; }); fuss(c, g, S.i, S.n, note);
  },
  // Balken: [b, Titel, [[Name, Wert, Anzeige, rot]], Notiz]
  b(c, g, [, s, R, note], S) {
    const r = T(c, s, M, 92, IN, 300, { size: 92, min: 50, ...lf(g) }), y = 92 + r.h + 60, e = 1130, h = Math.min(270, (e - y) / R.length), mx = Math.max(...R.map(q => q[1])); R.forEach(([n, v, a, rot], i) => { const yy = y + i * h; one(c, n, M, yy + 26, 44, { f: FETT, col: g.fg, w: 560 }); font(c, HEAD, 60); const w = c.measureText(a).width; one(c, a, W - M - w - 4, yy + 26, 60, { col: g.fg, w: w + 8 }); box(c, M, yy + 74, IN, h - 128, 14, g.fg + '22'); if (v) box(c, M, yy + 74, Math.max(28, IN * v / mx), h - 128, 14, rot ? (g.bg === C.red ? C.sun : C.red) : g.bg === C.sky ? C.sun : g.bg === C.white || g.bg === C.sun ? C.sky : C.white); }); fuss(c, g, S.i, S.n, note);
  },
  // Kinderzitat: [q, Satz, Name, Bild]
  q(c, g, [, s, n, b], S) {
    const bh = b ? 560 : 900; box(c, M, 96, IN, bh, 48, C.white, C.ink, 9); c.fillStyle = C.white; c.beginPath(); c.moveTo(250, 96 + bh - 8); c.lineTo(380, 96 + bh - 8); c.lineTo(270, 96 + bh + 86); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 9; c.lineJoin = 'round'; c.beginPath(); c.moveTo(250, 96 + bh); c.lineTo(270, 96 + bh + 86); c.lineTo(380, 96 + bh); c.stroke();
    T(c, s, M + 56, 130, IN - 112, bh - 70, { f: KID, size: 160, min: 70, va: 'mid', al: 'mid', col: C.sky }); if (b) { const p = bild(...b); box(c, 420, 720, 576, 440, 20, C.white); legBild(c, p, 450, 740, 516, 400); } T(c, n, M, 96 + bh + 110, b ? 310 : IN, 200, { f: FETT, size: 42, min: 30, col: g.fg }); fuss(c, g, S.i, S.n);
  },
  // Chat: [h, Titel, Name, ['l:…', 'r:…']]
  h(c, g, [, s, n, L], S) {
    const r = T(c, s, M, 88, IN, 230, { size: 82, min: 48, ...lf(g) }), y = 88 + r.h + 44, e = 1186; box(c, M, y, IN, e - y, 34, '#E9EEFA'); c.save(); c.beginPath(); c.roundRect(M, y, IN, e - y, 34); c.clip(); c.fillStyle = C.ink; c.fillRect(M, y, IN, 92); c.restore(); one(c, n, M + 40, y + 46, 40, { f: FETT, col: C.white, w: 560 }); one(c, 'Beispielchat', W - M - 250, y + 46, 26, { f: MONO, col: C.white, w: 240 });
    let z = 46, hs; const mw = IN - 260; for (; z > 28; z -= 2) { hs = L.map(q => T(c, q.slice(2), 0, 0, mw, 900, { f: TXT, size: z, min: z, lh: 1.28, dry: 1 }).h + 36); if (hs.reduce((a, b) => a + b, 0) + L.length * 20 <= e - y - 130) break; } if (z <= 28) warn.push(WO + ': Chat zu lang'); const gap = Math.min(44, (e - y - 132 - hs.reduce((a, b) => a + b, 0)) / L.length); let yy = y + 116;
    L.forEach((q, i) => { const re = q[0] === 'r'; font(c, TXT, z); const ww = Math.max(...lines(c, q.slice(2), mw).map(p => p.w)) + 60, x = re ? W - M - 34 - ww : M + 34; box(c, x, yy, ww, hs[i], 28, re ? C.sky : C.white); T(c, q.slice(2), x + 30, yy + 18, mw, 900, { f: TXT, size: z, min: z, lh: 1.28, col: re ? C.white : C.ink }); yy += hs[i] + gap; }); fuss(c, g, S.i, S.n);
  },
  // Drama: [d, 'ZEILE|ZEILE|*ZEILE*', Aufruf oder Unterzeile] jede Zeile füllt die ganze Breite
  d(c, g, [, s, sub], S) {
    const w = W - 96, L = s.split('|').map(q => { const m = q.startsWith('*'), t = q.replaceAll('*', '').replace(/ €/g, '\u00a0€'); font(c, HEAD, 100); return { t, m, z: Math.min(400, (w - (m ? 40 : 0)) / c.measureText(t).width * 100) }; });
    const o = S.n > 1 ? 136 : 60, e = sub ? 1090 : 1190, sum = L.reduce((a, q) => a + q.z * (q.m ? 1.06 : .92), 0), k = Math.min(1, (e - o) / sum); let y = o + Math.max(0, (e - o - sum * k) / 2); c.textAlign = 'left'; c.textBaseline = 'middle';
    for (const q of L) { const z = q.z * k, h = z * (q.m ? 1.06 : .92); font(c, HEAD, z); if (q.m) { box(c, 48, y + z * .02, c.measureText(q.t).width + 40, z * 1.02, z * .07, g.mk); c.fillStyle = g.mf; } else c.fillStyle = g.fg; c.fillText(q.t, 48 + (q.m ? 20 : 0), y + h / 2 + z * .03); y += h; }
    if (sub) T(c, sub, M, 1100, IN, 110, { f: FETT, size: 46, min: 30, va: 'mid', col: g.ak }); logo(c, g); if (S.n > 1) { if (S.i) punkte(c, g, S.i, S.n); else { one(c, 'Wischen', 700, 1262, 42, { f: FETT, w: 190, col: g.fg }); pfeil(c, 908, 1262, g.ak); } }
  },
  // Aussage (Einzelbild): [a, Satz, Aufruf]
  a(c, g, [, s, auf, b], S) {
    const h = b ? 560 : 960; T(c, s, M, 92, IN, h, { size: 176, min: 64, va: b ? 'top' : 'mid', ...lf(g) }); if (b) papier(c, b, 170, 690, 740, 400, S.nr % 4 ? 2 : -2, S.th); unten(c, g, auf);
  },
  // A oder B: [ab, Frage, A, B, BildA, BildB]
  ab(c, g, [, s, a, b, ba, bb], S) {
    const h = 330; c.fillStyle = C.ink; c.fillRect(0, 0, W, h); T(c, s, M, 30, IN, h - 60, { size: 92, min: 48, va: 'mid', al: 'mid', col: C.white, mk: C.sun, mf: C.ink });
    [[a, ba, C.sun, C.ink, 0, 'A'], [b, bb, C.sky, C.white, W / 2, 'B']].forEach(([t, i, bg, fg, x, n]) => { c.fillStyle = bg; c.fillRect(x, h, W / 2, H - h - 150); one(c, n, x + 40, h + 120, 170, { col: fg, w: 200 }); c.save(); box(c, x + 50, h + 230, W / 2 - 100, 330, 24, C.white); legBild(c, bild('icon', { i }), x + 80, h + 250, W / 2 - 160, 290); c.restore(); T(c, t, x + 40, h + 590, W / 2 - 80, 240, { size: 60, min: 36, va: 'mid', al: 'mid', col: fg }); }); c.fillStyle = C.ink; c.fillRect(0, H - 150, W, 150); const q = G.ink; logo(c, q, 1272); one(c, 'Schreib A oder B', 520, 1274, 50, { f: FETT, w: 480, col: C.sun });
  },
  // Raster zum Abhaken: [r, Titel, 9 Felder, Aufruf]
  r(c, g, [, s, L, auf]) {
    const r = T(c, s, M, 80, IN, 200, { size: 92, min: 50, ...lf(g) }), y = 80 + r.h + 36, n = 3, z = 18, w = (IN - 2 * z) / 3, h = (1140 - y - 2 * z) / 3; L.forEach((t, i) => { const x = M + (i % n) * (w + z), yy = y + Math.floor(i / n) * (h + z); box(c, x, yy, w, h, 20, i % 2 ? C.white : g.bg === C.sun ? C.ink : C.sun, g.bg === C.white ? C.ink : null, 5); T(c, t, x + 18, yy + 14, w - 36, h - 28, { f: FETT, size: 38, min: 24, lh: 1.2, va: 'mid', al: 'mid', col: i % 2 || g.bg !== C.sun ? C.ink : C.white }); }); unten(c, g, auf, 1178);
  },
  // Quiz: [f, Frage, [Antworten], Aufruf]
  f(c, g, [, s, L, auf]) {
    const r = T(c, s, M, 92, IN, 440, { size: 112, min: 54, ...lf(g) }), y = 92 + r.h + 54, h = Math.min(170, (1090 - y) / L.length); L.forEach((t, i) => { const yy = y + i * h; box(c, M, yy, IN, h - 24, 24, C.white, g.bg === C.white ? C.ink : null, 5); box(c, M + 22, yy + (h - 24) / 2 - 38, 76, 76, 38, i % 2 ? C.sky : C.red); one(c, 'ABCD'[i], M + 22, yy + (h - 24) / 2, 46, { w: 76, al: 'mid', col: C.white }); T(c, t, M + 128, yy + 8, IN - 160, h - 40, { f: FETT, size: 46, min: 30, lh: 1.2, va: 'mid', col: C.ink }); }); unten(c, g, auf);
  },
  // Kassenbon: [k, Titel, [[Posten, Preis]], [Summe, Wert], Aufruf, Notiz]
  k(c, g, [, s, R, sum, auf, note]) {
    const r = T(c, s, M, 84, IN, 210, { size: 84, min: 48, ...lf(g) }), y = 84 + r.h + 44, e = 1110; at(c, 540, (y + e) / 2, -1.2, () => { const w = 760, h = e - y; c.fillStyle = '#00000026'; c.fillRect(-w / 2 + 12, -h / 2 + 14, w, h); c.fillStyle = C.white; c.beginPath(); c.moveTo(-w / 2, -h / 2); c.lineTo(w / 2, -h / 2); c.lineTo(w / 2, h / 2); for (let i = 0; i <= 19; i++) c.lineTo(w / 2 - i * 40, h / 2 - (i % 2 ? 20 : 0)); c.fill(); const n = R.length + 1.6, z = (h - 70) / n; R.concat([sum]).forEach(([a, b], i) => { const S_ = i === R.length, yy = -h / 2 + 30 + (i + .5 + (S_ ? .35 : 0)) * z, q = S_ ? 50 : 36, fo = S_ ? HEAD : MONO; if (S_) { c.fillStyle = C.ink; c.fillRect(-w / 2 + 44, yy - z * .66, w - 88, 5); } font(c, fo, q); const bw = Math.min(330, c.measureText(b).width); one(c, a, -w / 2 + 44, yy, q, { f: fo, col: C.ink, w: w - 110 - bw }); one(c, b, w / 2 - 44 - bw - 3, yy, q, { f: fo, col: S_ ? '#D8331F' : C.ink, w: bw + 6 }); }); }); if (note) { font(c, MONO, 26); const w = c.measureText(note).width; one(c, note, W - M - w - 4, 1262, 26, { f: MONO, col: g.fg, w: w + 8 }); } unten(c, g, auf);
  },
  // Schluss: [x, Wort oder Frage, …]
  x(c, g, [, art, frage], S) {
    const X = { check: ['Schreib', 'CHECK', 'in die Kommentare.', 'Ich schick dir den Link. In 5 Minuten kennst du eure Lücke in Euro.', 'Kostenlos · ein Nein reicht'], ordner: ['Schreib', 'ORDNER', 'in die Kommentare.', 'Ich schick dir die Vorlage für euren Notfallordner.', 'Kostenlos · zum Ausfüllen'] }[art];
    if (X) { T(c, frage || X[0], M, 92, IN, 230, { size: 96, min: 50, va: 'bot', ...lf(g) }); at(c, 540, 510, -2, () => { box(c, -440, -140, 880, 270, 40, C.white, C.ink, 11); c.fillStyle = C.white; c.beginPath(); c.moveTo(-250, 118); c.lineTo(-150, 118); c.lineTo(-270, 214); c.fill(); c.strokeStyle = C.ink; c.lineWidth = 11; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-252, 130); c.lineTo(-270, 214); c.lineTo(-148, 130); c.stroke(); one(c, X[1], -400, -4, 190, { w: 800, al: 'mid', col: C.sky }); }); T(c, frage ? 'Schreib das Wort in die Kommentare.' : X[2], M, 760, IN, 140, { size: 72, min: 48, col: g.fg }); T(c, X[3], M, 920, IN, 190, { f: TXT, size: 46, min: 36, col: g.fg }); one(c, X[4], M, 1160, 30, { f: MONO, col: g.fg }); }
    else { const r = T(c, frage, 0, 0, IN, 620, { size: 124, min: 56, dry: 1 }), z = { frage: 'Schreib es in die Kommentare. Ich antworte.', speichern: 'Speicher dir das für heute Abend.', teilen: 'Schick das jemandem, der es braucht.' }[art], y = 92 + (760 - r.h) / 2; T(c, frage, M, y, IN, 620, { size: 124, min: 56, ...lf(g) }); T(c, z, M, y + r.h + 46, IN, 150, { f: FETT, size: 50, min: 36, col: g.ak }); T(c, 'Eure Lücke in Euro? Link in der Bio.', M, 1110, IN, 60, { f: TXT, size: 36, min: 28, col: g.fg }); }
    logo(c, g); if (S.n > 1) punkte(c, g, S.i, S.n);
  },
};
const unten = (c, g, auf, y = 1165) => { T(c, auf, M, y - 50, IN, 100, { f: FETT, size: 46, min: 30, va: 'mid', col: g.ak }); logo(c, g); };
// Beitrag → fortlaufendes Bild aller Folien untereinander
export const beitrag = (P, nr) => { RUF = P.ruf || { frage: 'Was sagst du?', check: 'Schreib CHECK', ordner: 'Schreib ORDNER', teilen: 'Schick das weiter', speichern: 'Jetzt speichern' }[P.cta]; const n = P.folien.length, cv = createCanvas(W, H * n), c = cv.getContext('2d'); P.folien.forEach((f, i) => { const th = P.fest || i === 0 || i === n - 1 ? P.farbe : (i % 2 ? 'white' : P.farbe === 'white' ? 'sky' : P.farbe), last = n > 1 && i === n - 1 ? (P.farbe === 'sun' ? 'sky' : 'sun') : th; WO = `${nr}.${i + 1}`; c.save(); c.beginPath(); c.rect(0, i * H, W, H); c.clip(); c.translate(0, i * H); const g = G[last]; c.fillStyle = g.bg; c.fillRect(0, 0, W, H); K[f[0]](c, g, f, { nr, i, n, th: last }); c.restore(); }); return cv; };
