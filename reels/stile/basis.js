// Gemeinsames für die 10 Stil-Reels: Farben, Bewegung, Text, Abspann
export const W = 1080, H = 1920;
export const C = { sun: '#FFC531', red: '#E8412C', sky: '#2B59C3', ink: '#1A1A1A', white: '#FFFFFF', green: '#7DB249', pink: '#D63C8C', brown: '#7A4A2B' };
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, p) => a + (b - a) * p;
export const seg = (t, a, b) => clamp((t - a) / (b - a)), out = p => 1 - (1 - clamp(p)) ** 3, inn = p => clamp(p) ** 3;
export const io = p => { p = clamp(p); return p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2; };
export const back = p => { p = clamp(p); return 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2; };
export const bounce = p => { p = clamp(p); const n = 7.5625, d = 2.75; return p < 1 / d ? n * p * p : p < 2 / d ? n * (p -= 1.5 / d) * p + .75 : p < 2.5 / d ? n * (p -= 2.25 / d) * p + .9375 : n * (p -= 2.625 / d) * p + .984375; };
export const hash = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
export const mix = (a, b, p) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(lerp(v, y[i], p)).toString(16).padStart(2, '0')).join(''); };
export const eur = n => (n < 0 ? '−' : '') + Math.abs(Math.round(n)).toString().replace(/\B(?=(\d{3})+$)/g, '.') + ' €';
export const at = (c, x, y, s, r, fn) => { c.save(); c.translate(x, y); if (r) c.rotate(r * Math.PI / 180); if (s !== 1) Array.isArray(s) ? c.scale(s[0], s[1]) : c.scale(s, s); fn(); c.restore(); };
export const txt = (c, s, x, y, size, { f = 'Anton', w = 400, col = C.ink, al = 'center', max = 920, stroke, lw = 10, base = 'middle' } = {}) => {
  c.font = `${w} ${size}px "${f}"`; let m = c.measureText(s).width; if (m > max) { size *= max / m; c.font = `${w} ${size}px "${f}"`; m = max; }
  c.textAlign = al; c.textBaseline = base; if (stroke) { c.lineWidth = lw; c.strokeStyle = stroke; c.lineJoin = 'round'; c.strokeText(s, x, y); } if (col) { c.fillStyle = col; c.fillText(s, x, y); } return m;
};
export const bg = (c, col) => { c.fillStyle = col; c.fillRect(0, 0, W, H); };
export const poly = (c, p, fill, stroke, lw = 8, close = true) => { c.beginPath(); p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); if (close) c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.lineJoin = c.lineCap = 'round'; c.stroke(); } };
export const circ = (c, x, y, r, fill, stroke, lw = 8) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, 7); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
export const rr = (c, x, y, w, h, r, fill, stroke, lw = 8) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
export const logo = (c, col = C.ink, y = 212, a = 1) => { c.save(); c.globalAlpha *= a; const m = txt(c, 'backupyourlife', 540, y, 62, { f: 'Caveat Brush', col }); at(c, 540 - m / 2, y + 40, 1, -.8, () => rr(c, 0, 0, m, 10, 5, C.red)); c.restore(); };
// Abspann: t = Sekunden seit Beginn. Wort wird getippt.
export const cta = (c, t, o = {}) => {
  const { word = 'CHECK', f = 'Anton', w = 400, fg = C.ink, box = C.white, wc = C.sky, top = word === 'CHECK' ? ['Wie groß ist', 'eure Lücke?'] : ['Willst du', 'die Vorlage?'], up = false, r = 36, s = 1, logoCol = fg, line = fg } = o, U = x => up ? x.toUpperCase() : x;
  logo(c, logoCol, 250, seg(t, 0, .3));
  top.forEach((z, i) => { const p = back(seg(t, .05 + i * .12, .45 + i * .12)); if (p > 0) at(c, 540, 510 + i * 166 * s, p, 0, () => txt(c, U(z), 0, 0, 140 * s, { f, w, col: fg, max: 900 })); });
  const p = back(seg(t, .55, .95)); if (p > 0) at(c, 540, 975, p, -2, () => { rr(c, -390, -150, 780, 270, r, box, line, 10); poly(c, [[-190, 116], [-120, 116], [-215, 205]], box); poly(c, [[-190, 122], [-215, 205], [-120, 122]], null, line, 10, false); const n = Math.floor(clamp((t - .95) / .11, 0, word.length)), cur = Math.floor(t * 3) % 2 ? '|' : ''; txt(c, word.slice(0, n) + (n < word.length ? '|' : ''), 0, -12, 180, { f, w, col: wc, max: 680 }); if (n === word.length && cur) { c.font = `${w} 180px "${f}"`; } });
  const q = out(seg(t, 1.0, 1.4)); if (q > 0) { c.save(); c.globalAlpha = q; txt(c, U('Schreib es in die Kommentare'), 540, 1235, 58 * s, { f, w, col: fg, max: 860 }); txt(c, U('oder Link in der Bio'), 540, 1318, 50 * s, { f, w, col: fg, max: 860 }); txt(c, word === 'CHECK' ? 'Kostenlos · 5 Minuten · ein Nein reicht' : 'Gratis · ohne Anmeldung', 540, 1405, 34, { f: 'IBM Plex Mono', w: 500, col: fg }); c.restore(); }
};
export const ctaTon = t => [[t + .1, 'plopp'], [t + .25, 'plopp'], [t + .6, 'wumm'], ...[0, 1, 2, 3, 4].map(i => [t + .98 + i * .11, 'tast']), [t + 1.6, 'ding']];

// Klarer Aufruf für lange Reels (ca. 5 s): was tun, was kommt, was kostet es.
export const cta2 = (c, t, o = {}) => {
  const { word = 'CHECK', top = 'Schreib jetzt', unter = 'in die Kommentare.', f = 'Bricolage Grotesque', w = 800, fg = C.ink, box = C.white, wc = C.sky, line = C.ink, up = false, r = 36, dann = ['Ich schick dir den Link.', 'In 5 Minuten kennst du', 'eure Lücke in Euro.'], klein = 'Kostenlos · oder Link in der Bio' } = o, U = x => up ? x.toUpperCase() : x;
  logo(c, fg, 250, seg(t, 0, .3)); const a = back(seg(t, 0, .35)); if (a > 0) at(c, 540, 470, a, 0, () => txt(c, U(top), 0, 0, 124, { f, w, col: fg, max: 880 }));
  const p = back(seg(t, .35, .75)), puls = 1 + .035 * Math.max(0, Math.sin((t - 2.6) * 5)) * (t > 2.6 ? 1 : 0); if (p > 0) at(c, 540, 760, p * puls, -2, () => { rr(c, -410, -165, 820, 300, r, box, line, 12); poly(c, [[-200, 130], [-120, 130], [-225, 232]], box); poly(c, [[-202, 136], [-225, 232], [-118, 136]], null, line, 12, false); const n = Math.floor(clamp((t - .8) / .11, 0, word.length)); txt(c, word.slice(0, n) + (n < word.length ? '|' : ''), 0, -10, 210, { f, w, col: wc, max: 720 }); });
  const q = back(seg(t, 1.35, 1.7)); if (q > 0) at(c, 540, 1060, q, 0, () => txt(c, U(unter), 0, 0, 96, { f, w, col: fg, max: 880 }));
  dann.forEach((z, i) => { const k = out(seg(t, 2 + i * .3, 2.35 + i * .3)); if (k > 0) { c.save(); c.globalAlpha *= k; txt(c, z, 540, 1205 + i * 78 + (1 - k) * 30, 60, { f, w, col: fg, max: 860 }); c.restore(); } });
  const k = out(seg(t, 3, 3.3)); c.save(); c.globalAlpha *= k; txt(c, klein, 540, 1465, 38, { f: 'IBM Plex Mono', w: 500, col: fg }); c.restore();
};
export const cta2Ton = t => [[t + .05, 'plopp'], [t + .4, 'wumm'], ...[0, 1, 2, 3, 4].map(i => [t + .82 + i * .11, 'tast']), [t + 1.4, 'ding'], [t + 2, 'plopp', .6], [t + 2.3, 'plopp', .6], [t + 2.6, 'plopp', .6]];
