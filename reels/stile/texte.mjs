#!/usr/bin/env node
// Schreibt serie.js für das Studio: Titel, Stil, Aufruf und Bildtext der 100 Reels. Aufruf: node stile/texte.mjs
import '../reels.js'; import { SKRIPTE } from './skripte.js'; import fs from 'node:fs';
const STIL = { iso: '3D-Blöcke', papier: 'Papier', bauhaus: 'Bauhaus', pixel: '8-Bit', chat: 'Chat', daten: 'Zahlen', tafel: 'Anzeigetafel' };
const ASK = { check: '👉 Kommentiere CHECK oder tippe auf den Link in der Bio: In 5 Minuten siehst du eure Lücke in Euro. Kostenlos, ein Nein reicht.', ordner: '👉 Kommentiere ORDNER oder tippe auf den Link in der Bio: Die Vorlage für euren Notfallordner gibt es gratis.', speichern: '👉 Speichern und heute Abend machen. Den kostenlosen Familien-Check findest du in der Bio.' };
const WEM = { 'EINEM PAPA': 'einem Papa', 'DEINER FRAU': 'deiner Frau', 'EINEM KOLLEGEN': 'einem Kollegen', 'EINEM BAUHERRN': 'einem Bauherrn', 'DEINER GRUPPE': 'deiner Papa-Gruppe', 'KITA-ELTERN': 'anderen Kita-Eltern', 'DEM GOOGLER': 'dem, der auch immer googelt' };
const L = SKRIPTE.map(([stil, titel, cta, , text, x = {}], i) => { const alt = globalThis.REELS[i], tags = alt.caption.split('\n').at(-1);
  return { stil: STIL[stil], titel, cta, caption: `${titel}\n\n${text || alt.cap}\n\n${ASK[cta] || `👉 Schick das ${WEM[x.an || 'EINEM PAPA']}. Und eure eigene Zahl gibt es über den Link in der Bio.`}\n\nAllgemeine Information, keine individuelle Beratung. Zahlen im Video sind Beispielwerte.\n\n${tags}` }; });
fs.writeFileSync(new URL('../serie.js', import.meta.url), '// Erzeugt von stile/texte.mjs, nicht von Hand ändern\nglobalThis.SERIE=' + JSON.stringify(L) + ';\n'); console.log(L.length, L.filter(x => x.caption.includes('undefined')).length);
