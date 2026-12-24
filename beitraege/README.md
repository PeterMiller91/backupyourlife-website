# 100 Beiträge für Instagram

50 Karussells und 50 Einzelbilder im Wechsel, 1080 × 1350.

- `karussells.js`, `einzel.js`: Inhalte
- `zeichner.mjs`: Layouts, nutzt die Zeichnungen aus `../reels/engine`
- `bauen.mjs`: erzeugt Bilder und `daten.js` (vorher `npm install` in `../reels`)
- `studio.html`: Seite zum Ansehen, Kopieren, Laden, Abhaken und Leads zählen

```
node bauen.mjs            # alle
node bauen.mjs 7 12       # nur einzelne
node bauen.mjs --bogen    # mit Übersichtsbögen
```

Ein Karussell liegt als eine Datei mit allen Bildern untereinander in `ausgabe/`. Das Studio schneidet sie beim Laden einzeln zu.
Fachaussagen stehen in `PRUEFLISTE.md`.
