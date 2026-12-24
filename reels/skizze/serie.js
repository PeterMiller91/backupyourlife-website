// Setzt die 50 Erklär-Reels zusammen: Hook, Diagramme, Aufruf. 20 bis 25 Sekunden, ohne Figuren.
import { TYP, Pen, weiss } from './szenen.js'; import { SKRIPTE } from './skripte.js';
import { W, H, C, clamp, out, io, back, seg, mix } from '../stile/basis.js';
const B = globalThis.BYL, { rng, KID } = B, CTA = 5;
const lila = mix(C.sky, C.white, .72);
export const WELT = [
  { id: 'karo', bg: '#FFFFFF', fg: C.ink, a: C.red, b: mix(C.sky, C.white, .18), g: C.green, y: C.sun, karo: 1, hell: 1 },
  { id: 'sonne', bg: C.sun, fg: C.ink, a: C.red, b: C.sky, g: '#4F8F2E', y: '#FFFFFF' },
  { id: 'himmel', bg: lila, fg: C.ink, a: C.red, b: C.sky, g: C.green, y: C.sun },
  { id: 'tafel', bg: C.ink, fg: C.white, a: '#FF6647', b: '#6E93F0', g: C.green, y: C.sun, dunkel: 1 },
  { id: 'blau', bg: C.sky, fg: C.white, a: C.sun, b: '#8FAEFF', g: '#8CC94F', y: '#FF7A5C', dunkel: 1 },
];
// Farbe des Papiers mit Korn bzw. Karos, einmal vorgezeichnet
const papier = (lw, S) => { const v = lw(W, H), c = v.getContext('2d'), r = rng(S.id.length * 31 + 7); c.fillStyle = S.bg; c.fillRect(0, 0, W, H);
  if (S.karo) { c.strokeStyle = '#D9E3F8'; c.lineWidth = 3; for (let x = 36; x < W; x += 72) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 24; y < H; y += 72) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }
  else for (let i = 0; i < 700; i++) { c.fillStyle = S.dunkel ? `rgba(255,255,255,${.012 + r() * .03})` : `rgba(90,60,0,${.015 + r() * .03})`; c.fillRect(r() * W, r() * H, 4 + r() * 60, 2); } return v; };
const korn = lw => { const g = lw(256, 256), x = g.getContext('2d'), im = x.createImageData(256, 256), r = rng(99); for (let i = 0; i < 65536; i++) { const v = r(); im.data[i * 4 + 3] = v > .8 ? 150 + r() * 90 : v > .55 ? 45 : 0; } x.putImageData(im, 0, 0); const a = lw(512, 512), y = a.getContext('2d'); y.drawImage(g, 0, 0, 512, 512); return a; };
export const breite = (c, s, g) => { c.font = `400 ${g}px ${KID}`; return c.measureText(s).width; };
// Überschrift: gemalte Schrift, Akzentzeile mit Unterstrich
const kopf = (D, c, z, q, S, hook) => { const L = z.filter(s => s.replace('!', '')), g0 = Math.min(hook ? 158 : 128, ...L.map(s => (hook ? 158 : 128) * 930 / Math.max(930, breite(c, s.replace('!', ''), hook ? 158 : 128)))), g = L.map(s => { const b = breite(c, s.replace('!', ''), 100); return s[0] === '!' ? Math.min(hook ? 178 : 144, 93000 / b) : g0; });
  let y = (hook ? 445 : 455) - (g.reduce((a, b) => a + b, 0) * .98) / 2; L.forEach((s, i) => { const ak = s[0] === '!', t = s.replace('!', ''), p = hook ? 1 : seg(q, i * .22, .3 + i * .22); y += g[i] * .49; if (p > 0) D.at(540, y + (1 - out(p)) * 26, 1, ak ? -1 : 0, () => { D.on(hook ? -9 : i * .22, .3, () => D.text(t, 0, 0, g[i], { font: KID, c: ak ? S.a : S.fg })); }); y += g[i] * .49; if (ak) { const b = breite(c, t, g[i]) / 2; D.on(hook ? .9 : .5, .45, () => D.line([[540 - b, y + 12], [540, y + 4], [540 + b, y + 8], [540 - b * .7, y + 24]], { c: S.a, w: 11, curve: 1 })); } }); };
const AUFRUF = { check: { top: 'Schreib jetzt', wort: 'CHECK', unter: 'in die Kommentare', dann: ['Ich schick dir den Link.', 'In 5 Minuten siehst du', 'eure Lücke in Euro.'], klein: 'Kostenlos · oder Link in der Bio' }, ordner: { top: 'Schreib jetzt', wort: 'ORDNER', unter: 'in die Kommentare', dann: ['Ich schick dir die Vorlage.', 'Ausdrucken, ausfüllen,', 'ins Regal stellen.'], klein: 'Gratis · oder Link in der Bio' }, teilen: { top: 'Schick das jetzt', wort: 'EINEM PAPA', unter: 'Tipp auf den Pfeil', dann: ['Und eure Zahl?', 'Zeigt euch der Check', 'in 5 Minuten.'], klein: 'Link in der Bio · kostenlos' }, speichern: { top: 'Tipp jetzt auf', wort: 'SPEICHERN', unter: 'und mach es heute', dann: ['Und eure Zahl?', 'Zeigt euch der Check', 'in 5 Minuten.'], klein: 'Link in der Bio · kostenlos' } };
const ende = (D, c, q, S, A) => { const t = (s, x, y, g, t0, col = S.fg, o = {}) => D.on(t0, .3, () => D.text(s, x, y + (1 - out(seg(q, t0, t0 + .3))) * 24, g, { font: KID, c: col, max: 900, ...o }));
  t('backupyourlife', 540, 235, 74, 0); D.on(.2, .5, () => D.line([[330, 282], [540, 276], [750, 280]], { c: S.a, w: 10, curve: 1 })); t(A.top, 540, 420, 142, .05);
  const puls = q > 2.6 ? 1 + .03 * Math.max(0, Math.sin((q - 2.6) * 5)) : 1; if (q > .3) D.at(540, 700, puls, -2, () => D.pop(.3, 0, 0, () => { const P = [[-430, -150], [430, -160], [440, 130], [-90, 138], [-190, 235], [-180, 138], [-436, 132]]; weiss(D, x => P.forEach((p, i) => i ? x.lineTo(...p) : x.moveTo(...p))); D.line(P, { closed: 1, c: S.dunkel ? S.a : C.ink, w: 14 }); const n = Math.floor(clamp((q - .8) / .1, 0, A.wort.length)); D.text(A.wort.slice(0, n) + (n < A.wort.length ? '|' : ''), 0, -8, 250, { font: KID, c: C.sky, max: 760 }); }));
  t(A.unter, 540, 1015, 108, 1.7); D.on(2, .4, () => { D.arrow([190, 1250], [190, 1080], { c: S.a, w: 14, k: 44 }); D.arrow([890, 1250], [890, 1080], { c: S.a, w: 14, k: 44 }); });
  A.dann.forEach((s, i) => t(s, 540, 1190 + i * 86, 80, 2.1 + i * .3, S.fg, { max: 620 })); t(A.klein, 540, 1475, 54, 3.1); };
const endeTon = (t, n) => [[t + .05, 'plopp'], [t + .3, 'wumm'], ...Array.from({ length: n }, (_, i) => [t + .82 + i * .1, 'tast', .8]), [t + .9 + n * .1, 'ding'], [t + 2.1, 'kreide'], [t + 2.4, 'kreide', .7], [t + 2.7, 'kreide', .7]];
// Fröhlich, handgemacht: Zupfinstrument, Marimba, Klatschen. Fünf Varianten.
const AKK = [[[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]], [[65, 69, 72], [60, 64, 67], [62, 65, 69], [67, 71, 74]], [[57, 60, 64], [65, 69, 72], [60, 64, 67], [67, 71, 74]], [[62, 66, 69], [67, 71, 74], [71, 74, 78], [69, 73, 76]], [[67, 71, 74], [64, 67, 71], [60, 64, 67], [62, 66, 69]]];
const SP = [['0.2.1.2.0.2.1.2.', '0...2...1...2...'], ['0..1..2.0..1..2.', '..2...1...2...0.'], ['0.1.2.1.0.1.2.1.', '0.......2.......'], ['0...1.2...1.2...', '..0.2...1.2...0.'], ['0.21..2.0.21..2.', '0...1...2...1...']];
const musik = i => ({ bpm: 98 + (i * 7) % 5 * 5, akk: AKK[i % 5], swing: i % 3 === 1 ? .28 : 0, sp: { zupf: [SP[(i * 2) % 5][0], 0, .16], marimba: [SP[(i * 3 + 1) % 5][1], 12, .15], bass: ['0.......0.....0.', -24, .28] }, dr: { shaker: ['x.x.x.x.x.x.x.x.', .1], clap: ['....x.......x...', .12], kick: ['x.......x.......', .22] }, ab: 1.2 });
const laenge = ([n, z, o]) => { const k = (o.t || o.b || o.s || o.r || o.l || o.m || o.i || []).length; return 2.9 + (Array.isArray(o.t || o.b || o.s || o.r || o.l || o.m || o.i) ? k * .42 : .9) + z.join('').length * .022 + (o.unten ? o.unten.length * .35 : 0) + (n === 'bruecke' ? .6 : 0); };
export const VOR = 1.45; // so weit ist das erste Diagramm im ersten Bild schon
export default lw => { let blatt, layer, kn; const papiere = {}; return SKRIPTE.map(([titel, call, Z, text, tags, an], i) => {
  const S = WELT[i % 5], A = { ...AUFRUF[call], ...(an ? { wort: an } : {}) }; let D0 = Z.map(laenge); const s0 = D0.reduce((a, b) => a + b, 0), f = clamp(s0, 15.8, 19.8) / s0; D0 = D0.map(x => x * f);
  const an0 = []; let t = 0; for (const d of D0) { an0.push(t); t += d; } const ab = t, T = Math.round((ab + CTA) * 30) / 30;
  Z.forEach(z => { if (!TYP[z[0]]) throw Error(`Reel ${i + 1}: ${z[0]}`); });
  return { id: 'skizze', titel, call, text, tags, an, welt: S.id, typen: Z.map(z => z[0]), T, titelT: D0[0] * .88, proben: [0, ...an0.slice(1), ab, T].map((x, j) => j ? x - .2 : 0).flatMap((x, j, a) => j && j < a.length - 1 ? [x] : [x]), musik: musik(i),
    sfx: [[.02, 'wumm', .8], ...Z.flatMap(([n, , o], j) => { const v = j ? 0 : VOR; return [...(j ? [[an0[j], 'papier', 1.2]] : []), ...TYP[n].ton(o, D0[j] + v).map(([a, ...r]) => [an0[j] + a - v, ...r]).filter(x => x[0] >= 0 && x[0] < ab - .05)]; }), [ab, 'papier', 1.2], ...endeTon(ab, A.wort.length)],
    draw(c, t) { layer ??= lw(W, H); kn ??= korn(lw); blatt = papiere[S.id] ??= papier(lw, S);
      const k = t >= ab ? Z.length : an0.filter(a => t >= a).length - 1, q = t - (k === Z.length ? ab : an0[k]);
      const seite = (j, q, dx, dr) => { c.save(); if (dx) { c.translate(dx, 0); c.translate(540, 2400); c.rotate(dr); c.translate(-540, -2400); if (dx) { c.shadowColor = 'rgba(0,0,0,.28)'; c.shadowBlur = 40; } } c.drawImage(blatt, 0, 0); c.shadowColor = 'transparent';
        const L = layer.getContext('2d'); L.setTransform(1, 0, 0, 1, 0, 0); L.globalCompositeOperation = 'source-over'; L.globalAlpha = 1; L.clearRect(0, 0, W, H); const D = new Pen(L, t); D.unten = c;
        if (j === Z.length) { D.lt = q; ende(D, c, q, S, A); } else { const [n, z, o] = Z[j], qq = j ? q : q + VOR, d = D0[j] + (j ? 0 : VOR); D.lt = qq; D.at(540, 1080, j ? 1 : 1 + .02 * Math.sin(q * 1.2), 0, () => { L.translate(-540, -1080); TYP[n].z(D, qq, d, o, S); }); D.lt = q; kopf(D, c, z, q, S, !j); if (o.note) D.text(typeof o.note === 'string' ? o.note : 'Beispielwerte', 540, 1560, 40, { font: KID, c: S.fg, a: .8, max: 860 }); }
        L.setTransform(1, 0, 0, 1, 0, 0); L.globalCompositeOperation = 'destination-out'; L.fillStyle = L.createPattern(kn, 'repeat'); L.globalAlpha = .5; L.fillRect(0, 0, W, H); c.drawImage(layer, 0, 0);
        const m = c.getTransform(); D.texts.forEach(x => { x.m = m.multiply(x.m); }); c.save(); D.flush(c); c.restore(); c.restore(); };
      const w = .38; if (k > 0 && q < w) { seite(k, q, 0); const p = io(q / w); seite(k - 1, k === 0 ? q : D0[k - 1] - .001 + 0, (k % 2 ? -1 : 1) * 1250 * p, (k % 2 ? -1 : 1) * .12 * p); } else seite(k, q, 0); } };
}); };
