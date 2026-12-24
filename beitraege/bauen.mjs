#!/usr/bin/env node
// node bauen.mjs          → alle 100 Beiträge als Bilder in ausgabe/ und daten.js fürs Studio
// node bauen.mjs 3 17     → nur diese Beiträge
// node bauen.mjs --bogen  → zusätzlich Kontaktbögen zur Kontrolle
import fs from 'node:fs'; import { createCanvas, loadImage } from '../reels/node_modules/@napi-rs/canvas/index.js';
import KA from './karussells.js'; import EI from './einzel.js'; import DR from './drama.js'; import { beitrag, warn, W, H } from './zeichner.mjs';
const A = process.argv.slice(2), nur = A.filter(a => /^\d+$/.test(a)).map(Number), out = new URL('./ausgabe/', import.meta.url), id = n => String(n).padStart(3, '0'); fs.mkdirSync(out, { recursive: true });
if (KA.length !== 50 || EI.length !== 50) throw Error(`Karussells ${KA.length}, Einzelbilder ${EI.length}`);
// Karussells nach Art mischen, damit nie zwei gleiche Arten oder Farben direkt aufeinander folgen
// Die 10 dramatischen Beiträge ersetzen diese Plätze (Platz: Nummer in drama.js), höchstens zwei in sieben Beiträgen. Zeile löschen = alter Beitrag ist zurück
const TAUSCH = {
  10: 9, // Mein Papa konnte alles außer …
  22: 4, // Handyversicherung ja, Einkommen nein
  27: 3, // Die Evolution des Papas
  35: 1, // Papa-Prioritäten, ehrlich sortiert
  46: 5, // Was hast du heute repariert?
  52: 2, // Lerche oder Eule?
  59: 7, // 5 Fragen fürs Sofa
  67: 6, // Was Kinder später wirklich erinnern
  78: 10, // Reste vom Kinderteller
  93: 8, // 30 Tage, 4 kleine Aufgaben
};
const roh = Array.from({ length: 100 }, (_, i) => { const d = TAUSCH[i + 1] && DR[TAUSCH[i + 1] - 1]; if (d && Array.isArray(d[5][0]) !== (i % 2 === 0)) throw Error(`Platz ${i + 1}: falsches Format`); return d || (i % 2 ? EI : KA)[i >> 1]; });
export const P = roh.map(([art, farbe, titel, cta, text, f], i) => ({ nr: i + 1, form: i % 2 ? 'einzel' : 'karussell', art, farbe: farbe.replace('!', ''), fest: farbe.endsWith('!'), titel, cta, text, folien: i % 2 ? [f] : f }));
const ZU = { check: '👉 Kommentiere CHECK, dann schick ich dir den Link. In 5 Minuten siehst du eure Lücke in Euro. Kostenlos, ein Nein reicht.', ordner: '👉 Kommentiere ORDNER, dann schick ich dir die Vorlage für euren Notfallordner. Kostenlos.', frage: '💬 Schreib es in die Kommentare, ich antworte.', speichern: '🔖 Speicher dir das für später. Eure Lücke in Euro zeigt dir der Link in der Bio.', teilen: '📲 Schick das jemandem, der es gebrauchen kann.' };
const TAG = { lead: '#backupyourlife #papa #familienfinanzen #absicherung #berufsunfähigkeit', talk: '#backupyourlife #papa #papaleben #papasein #familienleben', polar: '#backupyourlife #papa #vatersein #elternalltag #familiengeld' };
const D = P.map(p => ({ nr: p.nr, form: p.form, art: p.art, titel: p.titel, cta: p.cta, n: p.folien.length, caption: [p.text, ZU[p.cta], ...(p.art === 'talk' ? [] : ['Allgemeine Information, keine individuelle Beratung. Zahlen im Bild sind Beispielwerte.']), TAG[p.art]].join('\n\n') }));
fs.writeFileSync(new URL('daten.js', import.meta.url), '// Erzeugt von bauen.mjs, nicht von Hand ändern\nglobalThis.BEITRAEGE=' + JSON.stringify(D) + ';\n');
const bogen = A.includes('--bogen'), th = []; let bytes = 0;
for (const p of P) { if (nur.length && !nur.includes(p.nr)) continue; const cv = beitrag(p, p.nr), buf = cv.toBuffer('image/jpeg', 88); bytes += buf.length; fs.writeFileSync(new URL(`beitrag-${id(p.nr)}.jpg`, out), buf); const k = createCanvas(360, 450), x = k.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cv, 0, 0, W, H, 0, 0, 360, 450); fs.writeFileSync(new URL(`klein-${id(p.nr)}.jpg`, out), k.toBuffer('image/jpeg', 80)); if (bogen) th.push([p, cv]); }
if (bogen) { const z = 270, h = z * 1.25; for (const [n, L] of [['karussell', th.filter(t => t[0].form === 'karussell')], ['einzel', th.filter(t => t[0].form === 'einzel')]]) for (let s = 0; s * 8 < (n === 'einzel' ? Math.ceil(L.length / 3) : L.length); s++) { const g = n === 'einzel' ? L.slice(s * 24, s * 24 + 24) : L.slice(s * 8, s * 8 + 8), c = createCanvas(z * 8, h * (n === 'einzel' ? Math.ceil(g.length / 8) : g.length)), x = c.getContext('2d'); x.fillStyle = '#888'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; g.forEach(([p, cv], i) => { if (n === 'einzel') x.drawImage(cv, (i % 8) * z, Math.floor(i / 8) * h, z - 4, h - 4); else for (let f = 0; f < p.folien.length; f++) x.drawImage(cv, 0, f * H, W, H, f * z, i * h, z - 4, h - 4); }); fs.writeFileSync(new URL(`bogen-${n}-${s}.png`, out), c.toBuffer('image/png')); } }
const c = k => P.reduce((a, p) => (a[p[k]] = (a[p[k]] || 0) + 1, a), {}); console.log(c('art'), c('cta'), 'Bilder', P.reduce((a, p) => a + p.folien.length, 0), (bytes / 1e6).toFixed(1) + ' MB'); if (warn.length) console.log('PRÜFEN:\n' + [...new Set(warn)].join('\n'));

// Alle Vorschaubilder in einer Datei, 10 × 10
{
  const c = createCanvas(2880, 3600), x = c.getContext('2d');
  for (let i = 0; i < 100; i++) x.drawImage(await loadImage(fs.readFileSync(new URL(`klein-${String(i + 1).padStart(3, '0')}.jpg`, out))), i % 10 * 288, Math.floor(i / 10) * 360, 288, 360);
  fs.writeFileSync(new URL("klein.jpg", out), c.toBuffer('image/jpeg', 86));
}
