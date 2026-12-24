// Erklär-Diagramme in Wachsmalstift, ohne Figuren. Jeder Typ: { z(D, q, d, o, S), ton(o, d) }; q = Sekunden seit Szenenbeginn, S = Farbwelt
import '../engine/draw.js'; import '../engine/scenes.js';
import { clamp, lerp, out, io, back, bounce, seg, eur } from '../stile/basis.js';
const B = globalThis.BYL, { ell, rect, arc, KID, C } = B, T = Math.PI * 2;
export const { Pen } = B;
// Zeitpunkte für n Teile, verteilt auf die Szene
const st = (n, d, a = .35, r = 1.7) => { const s = Math.min(.8, (d - a - r) / Math.max(1, n - 1)); return i => a + i * Math.max(.18, s); };
const tx = (D, s, x, y, g, c, o = {}) => String(s).split('|').forEach((z, i, L) => D.text(z, x, y + (i - (L.length - 1) / 2) * g * .98, g, { font: KID, c, ...o }));
const sh = (D, p, o) => D.shape(p, { bg: 0, w: 10, ...o });
const ton = (n, name, a, r) => (o, d) => { const N = typeof n === 'function' ? n(o) : n, t = st(N, d, a, r); return Array.from({ length: N }, (_, i) => [t(i), name]); };
// Weiße Fläche unter der Kreide, damit das Korn dort nicht den Hintergrund durchlässt
export const weiss = (D, f) => { const m = D.x.getTransform(), c = D.unten; c.save(); c.transform(m.a, m.b, m.c, m.d, m.e, m.f); c.fillStyle = '#fff'; c.beginPath(); f(c); c.fill(); c.restore(); };
const kasten = (D, x, y, w, h, s, S, { c = S.b, g = 60, fill = 1 } = {}) => { sh(D, rect(x - w / 2, y - h / 2, w, h), { c, fill: fill ? c : null, gap: 16 }); tx(D, s, x, y + 2, g, S.fg, { max: w - 50, box: fill ? S.bg : null, r: 14 }); };
const marke = (D, t, x, y, s, S, c, g = 56, o = {}) => D.pop(t, x, y, () => tx(D, s, 0, 0, g, c === undefined ? S.fg : c, { box: S.bg, r: 14, ...o }));

export const TYP = {
  // Tortendiagramm: t: [[Name, Wert, Farbe, Anzeige]], raus: Stück rutscht heraus
  torte: { ton: ton(o => o.t.length, 'kreide'), z(D, q, d, o, S) {
    const sum = o.t.reduce((a, x) => a + x[1], 0), t = st(o.t.length, d), R = 268, cx = 540, cy = 1060; let a = -90 + (o.dreh || 0);
    o.t.forEach(([n, v, c, z], i) => { const w = v / sum * 360, m = (a + w / 2) * Math.PI / 180, r = o.raus === i ? 60 * back(seg(q, t(o.t.length - 1) + .5, t(o.t.length - 1) + .9)) : 0, x = cx + Math.cos(m) * r, y = cy + Math.sin(m) * r;
      D.on(t(i), .6, () => { sh(D, w > 359 ? ell(x, y, R, R, 24) : [[x, y], ...arc(x, y, R, a, a + w, Math.max(3, Math.round(w / 9)))], { fill: S[c || 'b'], c: S[c || 'b'], gap: 15, ang: -62 + i * 37 }); });
      const lx = clamp(cx + Math.cos(m) * (R + 135 + r), 170, 910), ly = cy + Math.sin(m) * (R + 95 + r); marke(D, t(i) + .35, lx, ly, n + (z ? '|' + z : ''), S, undefined, 54, { max: 330 }); a += w; });
  } },
  // Säulen: b: [[Name, Wert, Anzeige, Farbe]], luecke: Text zwischen erster und letzter Säule
  balken: { ton: ton(o => o.b.length + (o.luecke ? 1 : 0), 'kreide'), z(D, q, d, o, S) {
    const n = o.b.length, mx = Math.max(...o.b.map(b => b[1])), t = st(n + (o.luecke ? 1 : 0), d), w = Math.min(210, 800 / n * .62), y0 = 1370, H = 520, X = i => 540 + (i - (n - 1) / 2) * 840 / n, eng = o.luecke && H * (1 - o.b[n - 1][1] / mx) < 235;
    D.on(0, .3, () => D.line([[90, y0], [990, y0]], { c: S.fg, w: 11 }));
    o.b.forEach(([s, v, z, c], i) => { const p = back(seg(q, t(i), t(i) + .55)), h = H * v / mx * Math.max(0, p); if (h > 8) D.on(t(i), .4, () => sh(D, rect(X(i) - w / 2, y0 - h, w, h), { fill: S[c || 'b'], c: S[c || 'b'] })); D.on(t(i), .3, () => eng && i === n - 1 ? tx(D, z, X(i), y0 - h + 62, 62, S.fg, { max: w - 40, box: S.bg, r: 12 }) : tx(D, z, X(i), y0 - h - 44, 66, S.fg, { max: 840 / n })); D.on(t(i), .3, () => tx(D, s, X(i), y0 + 58, 52, S.fg, { max: 840 / n - 16 })); });
    if (o.luecke) { const e = n - 1, yt = y0 - H, yv = y0 - H * o.b[e][1] / mx - 90, yb = eng ? yv + 80 : yv, x = X(e); D.on(t(n), .6, () => { sh(D, rect(x - w / 2, yt, w, yb - yt), { c: S.a, w: 9 }); if (!eng) D.line([[x - w / 2, yb], [x + w / 2, yt]], { c: S.a, w: 7 }); }); marke(D, t(n) + .4, x, eng ? yt - 40 - 37 * (o.luecke.split('|').length - 1) : (yt + yv) / 2, o.luecke, S, S.a, 74, { max: 330 }); }
  } },
  // Treppe abwärts: s: [[Name, Höhe 0..1, Anzeige, Farbe]]; eine Münze hüpft hinunter
  treppe: { ton: (o, d) => { const t = st(o.s.length, d, .3); return o.s.flatMap((_, i) => [[t(i), 'kreide', .7], [t(i) + .5, 'muenze']]); }, z(D, q, d, o, S) {
    const n = o.s.length, t = st(n, d, .3), w = 880 / n, y0 = 1380, h = v => 60 + v * 460;
    o.s.forEach(([s, v, z, c], i) => { const x = 100 + i * w; D.on(t(i), .5, () => { sh(D, rect(x, y0 - h(v), w - 8, h(v)), { fill: S[c || 'b'], c: S[c || 'b'], gap: 16 }); }); D.on(t(i) + .1, .3, () => { tx(D, s, x + w / 2, y0 + 62, 50, S.fg, { max: w - 14 }); tx(D, z, x + w / 2, y0 - Math.min(h(v) / 2, h(v) - 40), 62, S.fg, { max: w - 50, box: S.bg, r: 14 }); }); });
    const T0 = i => t(i) + .5; let i = 0; while (i < n - 1 && q > T0(i + 1)) i++; const k = i < n - 1 ? seg(q, T0(i + 1) - .45, T0(i + 1)) : 0, px = j => 100 + (j + .5) * w, py = j => y0 - h(o.s[j][1]) - 58; const x = lerp(px(i), px(Math.min(n - 1, i + 1)), k), y = lerp(py(i), py(Math.min(n - 1, i + 1)), k) - Math.sin(k * Math.PI) * 120; if (q > .3) D.coin(x, y, 48);
  } },
  // Linie: k: [[Punkte 0..1], Farbe, Name], achsen [x, y], marken [[x, y, Text, Farbe]]
  kurve: { ton: (o, d) => [[.3, 'kreide'], ...o.k.map((_, i) => [.5 + i * .9, 'kreide', 1.2]), ...(o.marken || []).map((_, i) => [st(o.marken.length, d, 1.6, 1)(i), 'plopp'])], z(D, q, d, o, S) {
    const X = x => 170 + x * 760, Y = y => 1370 - y * 560; D.on(.1, .4, () => { D.arrow([150, 1390], [150, 740], { c: S.fg, w: 10 }); D.arrow([140, 1380], [975, 1380], { c: S.fg, w: 10 }); }); D.on(.3, .3, () => { tx(D, o.achsen[1], 180, 700, 50, S.fg, { align: 'left' }); tx(D, o.achsen[0], 960, 1440, 50, S.fg, { align: 'right' }); });
    o.k.forEach(([p, c, n, nx], i) => { const t0 = .5 + i * .9; D.on(t0, 1.3, () => { if (o.flaeche && i === 0) D.fill([...p.map(([x, y]) => [X(x), Y(y)]), [X(p.at(-1)[0]), Y(0)], [X(p[0][0]), Y(0)]], S[c], { gap: 20, a: .55 }); D.line(p.map(([x, y]) => [X(x), Y(y)]), { c: S[c], w: 16, curve: p.length > 2 && !o.eckig, j: 4 }); }); if (n) marke(D, t0 + 1, X(nx ? nx[0] : .75), Y(nx ? nx[1] : p.at(-1)[1]) - 10, n, S, S[c], 56, { max: 420 }); });
    (o.marken || []).forEach(([x, y, s, c, dy = -80], i) => { const t = st(o.marken.length, d, 1.6, 1)(i); D.pop(t, X(x), Y(y), () => D.fill(ell(0, 0, 24), S[c || 'a'], { gap: 9, curve: 1 })); marke(D, t + .1, clamp(X(x), 250, 850), Y(y) + dy, s, S, undefined, 54, { max: 400 }); });
  } },
  // Wasserhahn und Eimer: zu = Hahn geht zu, zwei = zweiter Hahn, l1/l2/e = Beschriftung
  hahn: { ton: (o, d) => [[.2, 'kreide'], ...(o.zu ? [[1, 'holz'], [1.8, 'tief', .5]] : [.6, 1.2, 1.8, 2.4, 3].filter(x => x < d).map(x => [x, 'muenze', .7])), ...(o.zwei ? [[1.3, 'holz'], [1.7, 'muenze'], [2.2, 'muenze'], [2.7, 'muenze']] : [])], z(D, q, d, o, S) {
    const auf = !o.zu || q < 1, zw = o.zwei && q > 1.4, lv = o.zwei ? lerp(.15, .72, out(seg(q, 1.4, d))) : o.zu ? lerp(.75, .1, io(seg(q, 1.2, d - .4))) : lerp(.1, .8, out(seg(q, .5, d)));
    const kran = (x, sp, zu, n, c) => D.at(x, 760, 1, 0, () => D.at(0, 0, 1, 0, () => { D.line([[sp * -190, 0], [0, 0], [0, 90]], { c: S.fg, w: 40, j: 4 }); D.at(sp * -80, -20, 1, zu ? 90 * out(seg(q, zu, zu + .3)) : 0, () => D.line([[-50, -36], [50, -36]], { c, w: 22 })); tx(D, n, sp * -150, -100, 62, S.fg); }));
    D.on(.1, .4, () => kran(o.zwei ? 400 : 540, 1, o.zu ? 1 : (o.zwei ? .01 : 0), o.l1 || 'Gehalt', S.a)); if (o.zwei) D.on(.6, .5, () => kran(680, -1, 0, o.l2 || 'BU-Rente', S.g));
    const fl = x => { for (let i = 0; i < 5; i++) { const p = (q * 1.5 + i / 5) % 1, y = 880 + p * p * 360; D.coin(x + Math.sin(i * 7) * 14, y, 28); } }; if (auf && !o.zwei && q > .5) fl(540); if (zw) fl(680);
    const L = 330, R = 750, y1 = 1130, y2 = 1430, e = 46, yy = lerp(y2, y1, lv), k = (yy - y1) / (y2 - y1), p = [[L + e * k + 8, yy], [R - e * k - 8, yy], [R - e - 6, y2 - 6], [L + e + 6, y2 - 6]]; D.fill(p, S.y === S.bg ? S.g : S.y, { gap: 14 });
    D.on(.1, .4, () => { D.line([[L, y1], [L + e, y2], [R - e, y2], [R, y1]], { c: S.fg, w: 14 }); }); D.on(.4, .3, () => tx(D, o.e || 'Miete, Essen, Kita', 540, 1500, 58, S.fg, { max: 860 })); if (o.zu && q > 1) marke(D, 1.05, 760, 960, 'zu!', S, S.a, 110);
  } },
  // Eisberg: oben / unten = Beschriftungen
  eisberg: { ton: ton(o => o.oben.length + o.unten.length, 'plopp', .7), z(D, q, d, o, S) {
    const t = st(o.oben.length + o.unten.length, d, .7), sw = Math.sin(q * 1.6) * 5, eis = S.b;
    D.at(0, sw, 1, 0, () => { D.on(0, .5, () => sh(D, [[400, 900], [450, 760], [530, 690], [600, 780], [680, 900]], { c: eis, fill: eis, gap: 22 })); D.on(.2, .7, () => sh(D, [[260, 915], [820, 915], [880, 1090], [790, 1290], [600, 1450], [470, 1430], [290, 1260], [200, 1080]], { c: eis, fill: eis, gap: 26 })); });
    D.line(Array.from({ length: 23 }, (_, i) => [40 + i * 46, 906 + (i % 2 ? 12 : -12) + Math.sin(q * 3 + i) * 5]), { c: S.fg, w: 11, curve: 1 });
    o.oben.forEach((s, i) => marke(D, t(i), 540, 800 - i * 74, s, S, S.fg, 62)); o.unten.forEach((s, i) => marke(D, t(i + o.oben.length), 540, 1010 + i * 118, s, S, i === o.unten.length - 1 && o.rot !== 0 ? S.a : S.fg, 66, { max: 620 }));
  } },
  // Schriftlich rechnen: r: [[Zeichen, Name, Betrag, Farbe]], e: [Name, Ergebnis, Farbe]
  rechnung: { ton: (o, d) => { const t = st(o.r.length + 1, d); return [...o.r.map((_, i) => [t(i), 'kreide']), [t(o.r.length), 'wumm', .7], [t(o.r.length) + .25, 'ding']]; }, z(D, q, d, o, S) {
    const n = o.r.length, t = st(n + 1, d), h = Math.min(140, 405 / n), y0 = 780; o.r.forEach(([v, s, b, c], i) => { const y = y0 + i * h; D.on(t(i), .3, () => { tx(D, v, 120, y, 92, S.fg); tx(D, s, 190, y, 66, S.fg, { align: 'left', max: 430 }); tx(D, b, 970, y, 86, S[c] || S.fg, { align: 'right', max: 400 }); }); });
    const y = y0 + n * h; D.on(t(n) - .3, .4, () => { D.line([[90, y - h * .42], [990, y - h * .42 + 6]], { c: S.fg, w: 12 }); }); D.pop(t(n), 540, y + 85, () => { tx(D, o.e[1], 0, 0, 172, S[o.e[2] || 'a'], { max: 860 }); }); D.on(t(n) + .3, .4, () => { D.line([[210, y + 185], [870, y + 176], [230, y + 200]], { c: S[o.e[2] || 'a'], w: 12, curve: 1 }); tx(D, o.e[0], 540, y + 258, 62, S.fg, { max: 860 }); });
  } },
  // Lineal mit Zonen: z: [[oben, unten, Farbe, Breite]], pfeil: Ziel 0..1
  skala: { ton: ton(o => o.z.length, 'kreide'), z(D, q, d, o, S) {
    const n = o.z.length, t = st(n, d), sum = o.z.reduce((a, z) => a + z[3], 0); let x = 90; const y = 1010, h = 170;
    o.z.forEach(([a, b, c, w], i) => { const W = w / sum * 900, m = x + W / 2; D.on(t(i), .5, () => sh(D, rect(x, y, W, h), { fill: S[c], c: S[c], gap: 16 })); marke(D, t(i) + .25, m, y + h / 2, a, S, S.fg, 58, { max: W - 34 }); D.on(t(i) + .35, .3, () => { D.line([[m, y + h + 14], [m, y + h + 60]], { c: S.fg, w: 8 }); tx(D, b, m, y + h + 130, 60, S.fg, { max: Math.max(230, W - 10) }); }); x += W; });
    for (let i = 0; i <= 18; i++) D.on(.1 + i * .02, .2, () => D.line([[90 + i * 50, y - 6], [90 + i * 50, y - (i % 3 ? 26 : 46)]], { c: S.fg, w: 6, thin: 1 }));
    if (o.pfeil != null) { const p = io(seg(q, .3, d - 1)), px = 90 + 900 * lerp(.04, o.pfeil, p) + Math.sin(q * 5) * 5; D.on(.2, .3, () => D.arrow([px, y - 230], [px, y - 66], { c: S.fg, w: 14, k: 46 })); }
  } },
  // Dominokette: l: Beschriftungen
  domino: { eigen: .5, ton: (o, d) => o.l.map((_, i) => [1.1 + i * .34, 'holz', 1.3]), z(D, q, d, o, S) {
    const n = o.l.length, gap = 640 / n, h = 350, y = 1380; D.line([[70, y + 8], [1010, y + 8]], { c: S.fg, w: 12 });
    for (let i = n - 1; i >= 0; i--) { const t = 1.1 + i * .34, p = seg(q, t - .15, t + .3), l = i === n - 1 ? 84 : 58, r = l * (p * p) - (p >= 1 ? Math.sin((q - t - .3) * 16) * 3 * Math.exp(-(q - t - .3) * 6) : 0), x = 80 + i * gap; D.on(i * .06, .3, () => D.at(x + 78, y, 1, r, () => { sh(D, rect(-78, -h, 78, h), { fill: S[i ? 'b' : 'a'], c: S[i ? 'b' : 'a'], gap: 16, bg: 0 }); D.at(-39, -h / 2, 1, -90, () => tx(D, o.l[i], 0, 0, 62, S.fg, { max: h - 60, box: S.bg, r: 12 })); })); }
  } },
  // Schnittmenge: a, b, m = Texte
  kreise: { ton: () => [[.3, 'kreide'], [1.1, 'kreide'], [2.1, 'ding']], z(D, q, d, o, S) {
    const sp = 150 + 75 * (1 - out(seg(q, 1.4, 2))); D.on(.2, .6, () => sh(D, ell(540 - sp, 1050, 300, 300, 22), { c: S.b, fill: S.b, curve: 1, gap: 24, w: 12, a: .7 })); D.on(1, .6, () => sh(D, ell(540 + sp, 1050, 300, 300, 22), { c: S.y === S.bg ? S.g : S.y, fill: S.y === S.bg ? S.g : S.y, curve: 1, gap: 24, w: 12, ang: 40, a: .7 }));
    D.on(.5, .3, () => tx(D, o.a, 540 - sp - 145, 1050, 56, S.fg, { max: 270, box: S.bg, r: 12 })); D.on(1.3, .3, () => tx(D, o.b, 540 + sp + 145, 1050, 56, S.fg, { max: 270, box: S.bg, r: 12 })); marke(D, 2.1, 540, 1050, o.m, S, S.a, 58, { max: 250 }); if (o.ta) D.on(.5, .3, () => tx(D, o.ta, 540 - sp - 60, 700, 66, S.fg, { max: 430 })); if (o.tb) D.on(1.3, .3, () => tx(D, o.tb, 540 + sp + 60, 700, 66, S.fg, { max: 430 }));
  } },
  // Sanduhr: von → bis mit Zähler
  sanduhr: { ton: (o, d) => [[.1, 'kreide'], ...Array.from({ length: 5 }, (_, i) => [.6 + i * (d - 1.4) / 5, 'rim', .6]), [d - .8, 'tief', .7]], z(D, q, d, o, S) {
    const p = seg(q, .4, d - .8), x = 540, y = 1010, h = 330, w = 220, sand = S.y === S.bg ? S.g : S.y; const rand = k => lerp(16, w, k);
    const k1 = Math.sqrt(1 - p) * .86; if (k1 > .03) D.fill([[x - rand(k1), y - h * k1], [x + rand(k1), y - h * k1], [x + 12, y], [x - 12, y]], sand, { gap: 13 }); const k2 = 1 - Math.sqrt(p) * .8; if (p > .02) D.fill([[x - rand(k2) * .92, y + h * k2], [x + rand(k2) * .92, y + h * k2], [x + w - 10, y + h], [x - w + 10, y + h]], sand, { gap: 13 }); if (p > 0 && p < 1) D.line([[x, y], [x + Math.sin(q * 20) * 3, y + h * k2]], { c: sand, w: 14 });
    D.line([[x - w, y - h], [x - 14, y], [x - w, y + h]], { c: S.fg, w: 13 }); D.line([[x + w, y - h], [x + 14, y], [x + w, y + h]], { c: S.fg, w: 13 }); for (const s of [-1, 1]) D.line([[x - w - 40, y + s * (h + 8)], [x + w + 40, y + s * (h + 8)]], { c: S.fg, w: 26 });
    tx(D, o.f === 'eur' ? eur(lerp(o.von, o.bis || 0, p)) : o.l, 540, 1470, 120, p > .7 ? S.a : S.fg, { max: 860 }); (o.m || []).forEach((s, i, a) => { if (p >= (i + 1) / a.length - .02) D.pop(.4 + (d - 1.2) * (i + 1) / a.length, i % 2 ? 900 : 180, 760 + i * 130, () => tx(D, s, 0, 0, 58, S.fg)); });
  } },
  // Zeitstrahl senkrecht: m: [[Zeit, Text, Farbe]]
  zeit: { ton: ton(o => o.m.length, 'plopp'), z(D, q, d, o, S) {
    const n = o.m.length, t = st(n, d), y = i => 750 + i * 690 / Math.max(1, n - 1), x = 300, e = io(seg(q, .1, t(n - 1) + .2)); D.line([[x, 710], [x, lerp(720, y(n - 1) + 30, e)]], { c: S.fg, w: 14 });
    o.m.forEach(([z, s, c], i) => { D.pop(t(i), x, y(i), () => sh(D, ell(0, 0, 34), { fill: S[c || 'b'], c: S[c || 'b'], curve: 1, gap: 10 })); D.on(t(i) + .05, .3, () => { tx(D, z, 235, y(i), 62, S.fg, { align: 'right', max: 185 }); tx(D, s, 375, y(i), 66, c === 'a' ? S.a : S.fg, { align: 'left', max: 620 }); }); });
  } },
  // Pyramide: s: von unten nach oben
  pyramide: { ton: ton(o => o.s.length, 'holz'), z(D, q, d, o, S) {
    const n = o.s.length, t = st(n, d), h = 700 / n, y0 = 1460, w = i => 440 * (1 - i / (n + .35)), K = ['a', 'y', 'b', 'g', 'b']; o.s.forEach((s, i) => { const p = seg(q, t(i), t(i) + .35); if (p <= 0) return; const dy = (1 - bounce(p)) * -200, yb = y0 - i * h + dy, c = S[S[K[i]] === S.bg ? 'g' : K[i]]; D.on(t(i), .3, () => { sh(D, [[540 - w(i), yb], [540 + w(i), yb], [540 + w(i + 1) + 8, yb - h + 12], [540 - w(i + 1) - 8, yb - h + 12]], { fill: c, c, gap: 17 }); tx(D, s, 540, yb - h / 2 + 6, 60, S.fg, { max: Math.max(300, w(i + 1) * 2 + 60), box: S.bg, r: 12 }); }); });
  } },
  // Ja/Nein-Baum: f, j, n
  baum: { ton: () => [[.2, 'kreide'], [1.1, 'kreide'], [1.4, 'plopp'], [2.1, 'kreide'], [2.4, 'plopp']], z(D, q, d, o, S) {
    D.on(.1, .4, () => kasten(D, 540, 780, 780, 190, o.f, S, { c: S.fg, g: 70, fill: 0 })); const a = (t, x, l, s, c) => { D.on(t, .5, () => D.arrow([540 + (x - 540) * .35, 885], [x, 1090], { c: S[c], w: 14 })); marke(D, t + .2, 540 + (x - 540) * 1.05, 965, l, S, S[c], 66); D.pop(t + .4, x, 1260, () => { sh(D, rect(-205, -145, 410, 290), { c: S[c], fill: S[c], gap: 20 }); tx(D, s, 0, 0, 58, S.fg, { max: 370, box: S.bg, r: 12 }); }); };
    a(1, 300, o.lj || 'ja', o.j, o.cj || 'g'); a(2, 780, o.ln || 'nein', o.n, o.cn || 'a');
  } },
  // Schritte mit Pfeilen: s: Texte
  ablauf: { ton: ton(o => o.s.length, 'plopp'), z(D, q, d, o, S) {
    const n = o.s.length, t = st(n, d), h = 780 / n, y = i => 710 + h * (i + .42); o.s.forEach((s, i) => { const K = ['b', 'g', 'a', 'b', 'g'][i % 5], c = S[K]; D.pop(t(i), 175, y(i), () => { sh(D, ell(0, 0, 62), { fill: c, c, curve: 1, gap: 12 }); tx(D, i + 1, 0, 2, 78, S.fg, { box: S.bg, r: 40 }); }); D.on(t(i) + .1, .35, () => tx(D, s, 275, y(i), 72, S.fg, { align: 'left', max: 730 })); if (i < n - 1) D.on(t(i + 1) - .25, .3, () => D.arrow([175, y(i) + 74], [175, y(i + 1) - 72], { c: S.fg, w: 9, k: 24 })); });
  } },
  // Puzzle 2 × 2 oder 2 × 3: t: Texte, fehlt: Index
  puzzle: { ton: ton(o => o.t.length, 'holz'), z(D, q, d, o, S) {
    const n = o.t.length, z = n / 2, t = st(n, d), w = 400, h = Math.min(330, 760 / z), x0 = 140, y0 = 710; o.t.forEach((s, i) => { const cx = i % 2, r = i >> 1, x = x0 + cx * w, y = y0 + r * h, f = o.fehlt === i, p = out(seg(q, t(i), t(i) + .4)); if (p <= 0) return; const k = 32, my = y + h / 2, mx = x + w / 2, dx = (1 - p) * (cx ? 300 : -300), P = [[x, y], ...(r ? arc(mx, y, k, 180, 0, 6).map(([a, b]) => [a, 2 * y - b + 0]) : []), [x + w, y], ...(cx ? [] : arc(x + w, my, k, -90, 90, 6)), [x + w, y + h], ...(r < z - 1 ? arc(mx, y + h, k, 0, 180, 6) : []), [x, y + h], ...(cx ? arc(x, my, k, 90, -90, 6) : [])].map(([a, b]) => [a + dx, b]), c = S[f ? 'a' : ['b', 'g', 'y', 'b', 'g', 'y'][i]], cc = c === S.bg ? S.g : c;
      if (f) { D.line(P, { closed: 1, c: S.a, w: 9, a: .9 }); D.pop(t(i) + .2, mx, my - 30, () => tx(D, '?', 0, 0, 150, S.a)); tx(D, s, mx, y + h - 60, 56, S.a, { max: w - 60 }); } else { sh(D, P, { fill: cc, c: cc, gap: 18 }); tx(D, s, mx + dx, my, 62, S.fg, { max: w - 90, box: S.bg, r: 12 }); } });
  } },
  // Brücke: l, r = Ufer, m = Bretter; bruch = Brücke bricht
  bruecke: { ton: (o, d) => { const t = st(o.m.length, d); return [...o.m.map((_, i) => [t(i), 'holz']), ...(o.bruch ? [[d - 2, 'riss', 1.4], [d - 1.6, 'tief']] : [[d - 1.2, 'ding']])]; }, z(D, q, d, o, S) {
    const y = 1050, L = 330, R = 750, n = o.m.length, t = st(n, d), w = (R - L) / n, br = o.bruch ? seg(q, d - 2, d - 1.2) : 0, fest = o.bruch;
    D.on(0, .4, () => { sh(D, [[40, y], [L, y], [L - 26, 1220], [L + 14, 1330], [L - 30, 1470], [40, 1470]], { c: S.g === S.bg ? S.b : S.g, fill: S.g, gap: 22 }); sh(D, [[R, y], [1040, y], [1040, 1470], [R + 30, 1470], [R - 14, 1330], [R + 26, 1220]], { c: S.g, fill: S.g, gap: 22 }); }); D.on(.2, .3, () => { tx(D, o.l, 165, y + 130, 66, S.fg, { max: 210, box: S.bg, r: 12 }); tx(D, o.r, 915, y + 130, 66, S.fg, { max: 210, box: S.bg, r: 12 }); });
    o.m.forEach((s, i) => { const p = fest ? 1 : bounce(seg(q, t(i), t(i) + .5)); if (!fest && q < t(i)) return; D.at(L + (i + .5) * w, y + 20 - (1 - p) * 300 + br * br * 520, 1, br * (i % 2 ? 50 : -60), () => { sh(D, rect(-w / 2 + 4, -26, w - 8, 52), { fill: S.y === S.bg ? S.b : S.y, c: S.y === S.bg ? S.b : S.y }); if (s) tx(D, s, 0, n > 2 && i % 2 ? 95 : -150, 54, S.fg, { max: w * 1.7, box: S.bg, r: 10 }); }); });
    const go = o.bruch ? seg(q, .5, d - 2) * .5 : seg(q, t(n - 1) + .5, d - .4), bx = lerp(180, 900, o.bruch ? go : io(go)), by = y - 190 + (bx > L && bx < R ? 150 : 150) + br * br * 420; D.at(bx, by, 1, bx * .9, () => D.coin(0, 0, 44)); if (o.tief) marke(D, o.bruch ? d - 1.3 : .6, 540, 1310, o.tief, S, S.a, 66, { max: 380 });
  } },
  // Thermometer: v = Füllstand, marken [[Höhe, Text]]
  thermo: { ton: (o, d) => [[.2, 'kreide'], [.7, 'hoch', 1.2], [d - 1.6, 'ding']], z(D, q, d, o, S) {
    const x = 300, y0 = 1330, H = 590, v = lerp(0, o.v, io(seg(q, .5, d - 1.4))), c = S[o.c ? o.c : 'a']; D.fill(rect(x - 44, y0 - H * v, 88, H * v + 40), c, { gap: 13 }); D.fill(ell(x, y0 + 60, 96), c, { gap: 13, curve: 1 }); D.on(0, .5, () => { D.line([[x - 58, y0 - 14], [x - 58, y0 - H], ...arc(x, y0 - H, 58, 180, 360, 6), [x + 58, y0 - 14]], { c: S.fg, w: 12 }); D.line(arc(x, y0 + 60, 112, -58, 238, 16), { c: S.fg, w: 12, curve: 1 }); });
    o.marken.forEach(([h, s, k], i) => { const an = v >= h - .02; D.on(.3 + i * .25, .3, () => { D.line([[x + 74, y0 - H * h], [x + 130, y0 - H * h]], { c: S.fg, w: 9 }); tx(D, s, x + 155, y0 - H * h, an && k ? 76 : 62, an && k ? S[k] : S.fg, { align: 'left', max: 540 }); }); });
  } },
  // Waage: l, r = Blöcke, neig = Neigung (+ = rechts schwerer)
  waage: { ton: o => [...o.l.map((_, i) => [.4 + i * .35, 'holz']), ...o.r.map((_, i) => [.6 + (o.l.length + i) * .35, 'holz'])], z(D, q, d, o, S) {
    const tl = i => .4 + i * .35, tr = i => .6 + (o.l.length + i) * .35, te = tr(o.r.length - 1), a = o.neig * (q < te ? -.5 * seg(q, .4, .8) * (o.l.length ? 1 : 0) * Math.sign(o.neig) * 0 : 1) * back(seg(q, te, te + .8)) + Math.sin(q * 2) * .8, cx = 540, cy = 860, L = 300;
    D.on(0, .4, () => { D.line([[cx, cy - 10], [cx, 1430]], { c: S.fg, w: 20 }); D.line([[cx - 170, 1440], [cx + 170, 1440]], { c: S.fg, w: 26 }); }); const r = a * Math.PI / 180; D.line([[cx - Math.cos(r) * L, cy - Math.sin(r) * L], [cx + Math.cos(r) * L, cy + Math.sin(r) * L]], { c: S.fg, w: 18 });
    [[-1, o.l, tl, 'b', o.tl], [1, o.r, tr, 'a', o.tr]].forEach(([s, B_, t, c, n]) => { const x = cx + s * Math.cos(r) * L, y = cy + s * Math.sin(r) * L, u = y + 400; D.line([[x - 180, u], [x, y], [x + 180, u]], { c: S.fg, w: 7, thin: 1 }); D.line([[x - 200, u], [x + 200, u]], { c: S.fg, w: 18 }); B_.forEach((b, i) => { const p = seg(q, t(i), t(i) + .3); if (p <= 0) return; const h = Math.min(92, 300 / B_.length); D.on(t(i), .2, () => kasten(D, x, u - 14 - h * (i + .5) - (1 - p) * (1 - p) * 200, 310, h - 8, b, S, { c: S[c], g: 50 })); }); if (n) tx(D, n, x, u + 70, 58, S.fg, { max: 380 }); });
  } },
  // Säulen tragen ein Dach: s: Namen, dach, weg = Index, der bricht
  saeulen: { ton: (o, d) => [...o.s.map((_, i) => [st(o.s.length, o.weg != null ? 2.6 : d)(i), 'holz']), ...(o.weg != null ? [[d * .5, 'riss', 1.4], [d * .5 + .35, 'wumm']] : [])], z(D, q, d, o, S) {
    const n = o.s.length, t = st(n, o.weg != null ? 2.6 : d), w = 150, X = i => 540 + (i - (n - 1) / 2) * 720 / n, b = o.weg != null ? seg(q, d * .5, d * .5 + .4) : 0, r = b ? (o.weg < (n - 1) / 2 ? -1 : 1) * 9 * bounce(b) : 0; D.line([[80, 1452], [1000, 1452]], { c: S.fg, w: 14 });
    o.s.forEach((s, i) => { const k = o.weg === i ? b : 0, c = S[['b', 'g', 'y', 'b'][i]] === S.bg ? S.a : S[['b', 'g', 'y', 'b'][i]]; D.on(t(i), .4, () => D.at(X(i), 1444, 1, k * (i < n / 2 ? -88 : 88), () => { sh(D, rect(-w / 2, -430, w, 430), { fill: c, c, gap: 17 }); D.at(0, -215, 1, -90, () => tx(D, s, 0, 0, 66, S.fg, { max: 380, box: S.bg, r: 12 })); })); });
    D.on(.1, .5, () => D.at(540, 1010, 1, r, () => { sh(D, [[-440, 0], [440, 0], [0, -250]], { fill: S.a, c: S.a, gap: 20 }); tx(D, o.dach, 0, -78, 68, S.fg, { max: 480, box: S.bg, r: 12 }); }));
  } },
  // Liste: l: ['v:', 'x:', 'o:', '1:'] + Text
  liste: { ton: (o, d) => { const t = st(o.l.length, d); return o.l.map((s, i) => [t(i) + .15, s[0] === 'x' ? 'holz' : 'kreide']); }, z(D, q, d, o, S) {
    const n = o.l.length, t = st(n, d), h = 760 / n; o.l.forEach((s, i) => { const y = 720 + h * (i + .5), k = s[0]; D.on(t(i), .3, () => { sh(D, rect(110, y - 48, 96, 96), { c: S.fg, w: 9 }); tx(D, s.slice(2), 260, y, 74, S.fg, { align: 'left', max: 750 }); }); D.on(t(i) + .2, .3, () => { if (k === 'v') D.tick(150, y - 6, 48, S.g); else if (k === 'x') D.cross(158, y, 40, S.a); else if (k !== 'o') tx(D, k, 158, y + 2, 78, S.a); }); });
  } },
  // Große Zahl zählt hoch: v, von, vor, nach, sub
  zahl: { ton: (o, d) => [[.2, 'hoch', 1.2], [1.25, 'wumm'], [1.4, 'ding'], [1.7, 'kreide']], z(D, q, d, o, S) {
    const p = out(seg(q, .1, 1.2)), v = lerp(o.von || 0, o.v, p), s = (o.vor || '') + (o.eur ? eur(v) : Math.round(v).toString().replace(/\B(?=(\d{3})+$)/g, '.') + (o.nach || '')), k = q > 1.2 ? 1 + .12 * Math.exp(-(q - 1.2) * 6) : 1; D.at(540, 990, k, 0, () => tx(D, s, 0, 0, 300, S[o.c || 'a'], { max: 780 })); D.on(1.5, .7, () => D.line(ell(540, 990, 455, 220, 26, -2), { c: S.b === S.bg ? S.y : S.b, w: 13, curve: 1, closed: 1 })); for (let i = 0; i < 12; i++) { const a = i / 12 * T + .26; D.on(1.25 + (i % 3) * .08, .3, () => D.line([[540 + Math.cos(a) * 480, 990 + Math.sin(a) * 265], [540 + Math.cos(a) * (520 + i % 2 * 26), 990 + Math.sin(a) * (310 + i % 2 * 26)]], { c: S.fg, w: 9 })); } if (o.sub) D.on(1.8, .3, () => tx(D, o.sub, 540, 1390, 74, S.fg, { max: 900 }));
  } },
  // Kreislauf: l: 3–4 Stationen, m = Mitte
  kreislauf: { ton: ton(o => o.l.length, 'plopp'), z(D, q, d, o, S) {
    const n = o.l.length, t = st(n, d), R = 285, cy = 1070, P = i => { const a = (-90 + i * 360 / n) * Math.PI / 180; return [540 + Math.cos(a) * R * 1.08, cy + Math.sin(a) * R]; }; o.l.forEach((_, i) => { const a = -90 + i * 360 / n; D.on(t(i) + .3, .5, () => { const g = arc(540, cy, R, a + 26, a + 360 / n - 24, 8); D.line(g, { c: S.fg, w: 13, curve: 1 }); const e = g.at(-1), f = (a + 360 / n - 24 + 90) * Math.PI / 180; if (D.P > .6) D.line([[e[0] - Math.cos(f - .6) * 42, e[1] - Math.sin(f - .6) * 42], e, [e[0] - Math.cos(f + .6) * 42, e[1] - Math.sin(f + .6) * 42]], { c: S.fg, w: 13 }); }); }); o.l.forEach((s, i) => { const [x, y] = P(i), K = ['b', 'g', 'a', 'y'][i], c = S[K] === S.bg ? S.g : S[K]; D.pop(t(i), x, y, () => { D.x.save(); D.x.fillStyle = S.bg; D.x.beginPath(); D.x.arc(0, 0, 118, 0, 7); D.x.fill(); D.x.restore(); sh(D, ell(0, 0, 112, 112, 16), { c, fill: c, curve: 1, gap: 18 }); tx(D, s, 0, 0, 54, S.fg, { max: 250, box: S.bg, r: 12 }); }); }); if (o.m) D.on(.6, .3, () => tx(D, o.m, 540, cy, 66, S.a, { max: 280 }));
  } },
  // Kleine Bilder mit Text: i: [Bild, Text]
  bilder: { ton: ton(o => o.i.length, 'plopp'), z(D, q, d, o, S) {
    const n = o.i.length, t = st(n, d), sp = n > 3 ? 2 : n, ze = Math.ceil(n / sp), k = n === 1 ? 2.2 : ze > 1 ? 1.05 : n === 2 ? 1.36 : .92; o.i.forEach(([b, s], i) => { const x = 540 + (i % sp - (sp - 1) / 2) * 880 / sp, y = n === 1 ? 1050 : ze > 1 ? 860 + (i / sp | 0) * 400 : 990; D.pop(t(i), x, y, () => D.at(0, 0, k, Math.sin(q * 2 + i) * 3, () => { if (!S.hell) weiss(D, x => { x.arc(0, 0, 150, 0, 7); }); B.icons[b](D); })); if (s) D.on(t(i) + .15, .3, () => tx(D, s, x, y + 158 * k + 45, 62, S.fg, { max: 880 / sp - 20 })); });
  } },
};
