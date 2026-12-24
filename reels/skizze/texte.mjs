#!/usr/bin/env node
// Schreibt daten.js (Titel, Thema, Aufruf, Bildtext) und die Vorschaubilder. Aufruf: node skizze/texte.mjs
import { createCanvas } from '@napi-rs/canvas'; import fs from 'node:fs'; import '../stile/render.mjs'; import S from './serie.js';
const THEMA = [[/berufsunf/, 'Einkommen'], [/krankengeld/, 'Krankengeld'], [/notfallordner/, 'Notfallordner'], [/risikoleben|witwen/, 'Hinterbliebene'], [/./, 'Familiengeld']];
const ASK = { check: '👉 Kommentiere CHECK oder tippe auf den Link in der Bio: In 5 Minuten siehst du eure Lücke in Euro. Kostenlos, ein Nein reicht.', ordner: '👉 Kommentiere ORDNER oder tippe auf den Link in der Bio: Die Vorlage für euren Notfallordner gibt es gratis.', speichern: '👉 Speichern und heute Abend machen. Den kostenlosen Familien-Check findest du in der Bio.' };
const WEM = { 'EINEM PAPA': 'einem Papa', 'DEINER FRAU': 'deiner Frau', 'EINEM KOLLEGEN': 'einem Kollegen', 'EINEM BAUHERRN': 'einem Bauherrn', 'NEUEN ELTERN': 'frischgebackenen Eltern' };
const D = new URL('../ausgabe/skizze/', import.meta.url); fs.mkdirSync(D, { recursive: true });
const L = S(createCanvas).map((r, i) => { const a = createCanvas(1080, 1920), b = createCanvas(360, 640), x = b.getContext('2d'); r.draw(a.getContext('2d'), r.titelT); x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, 360, 640); fs.writeFileSync(new URL(`klein-${String(i + 1).padStart(3, '0')}.jpg`, D), b.toBuffer('image/jpeg', 82));
  const teil = `👉 Schick das ${WEM[r.an || 'EINEM PAPA']}. Und eure eigene Zahl gibt es über den Link in der Bio.`;
  return { day: i + 1, titel: r.titel, stil: THEMA.find(([m]) => m.test(r.tags))[1], cta: r.call, caption: `${r.titel}\n\n${r.text}\n\n${ASK[r.call] || teil}\n\nAllgemeine Information, keine individuelle Beratung. Zahlen im Video sind Beispielwerte.\n\n#backupyourlife #papa #familie ${r.tags}` }; });
fs.writeFileSync(new URL('daten.js', import.meta.url), '// Erzeugt von skizze/texte.mjs, nicht von Hand ändern\nglobalThis.ERKLAER=' + JSON.stringify(L) + ';\n'); const n = k => L.reduce((a, x) => (a[x[k]] = (a[x[k]] || 0) + 1, a), {}); console.log(L.length, n('stil'), n('cta'), L.filter(x => x.caption.includes('undefined')).length);
