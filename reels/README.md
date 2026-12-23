# Reel-Studio

100 gezeichnete Erklär-Reels für backupyourlife. Alles läuft lokal: Bilder, Stimme, Geräusche, Musik. Keine Abos, keine Lizenzkosten.

## Loslegen

Du brauchst Node 20+, Python 3.10+ und ffmpeg.

```bash
cd reels
bash setup.sh            # einmalig, lädt die Stimme
node render.mjs 1        # Reel 1 → ausgabe/reel-001.mp4
node render.mjs alle     # alle 100
```

| Option | Wirkung |
|---|---|
| `--bilder` | nur Standbilder zur Kontrolle |
| `--ohne-stimme` | ohne Sprecher |
| `--cover` | nur Titelbilder |
| `--ohne-musik` | ohne Musik, wenn du in Instagram einen Trend-Sound nimmst |

## Deine eigene Stimme

1. Sprich einen Satz ins Handy.
2. Speichere ihn als `stimme/012-3.m4a` (Tag 12, Satz 3). Auch `.wav` und `.mp3` gehen.
3. `node render.mjs 12`. Das Bild passt sich der Länge an.

Bei eigener Stimme nimm in der Caption „Stimme: KI.“ heraus.

## Texte ändern oder neue Reels

Alle Skripte stehen in `reels.js`. `*Wort*` bekommt den gelben Marker, `k:` am Satzanfang spricht das Kind.
Die Szenen stehen in `engine/scenes.js`.

## 10 Reels in 10 Stilen

Ohne Sprecher, mit eigener Musik je Stil: Typografie, 3D-Blöcke, Papier, Bauhaus, 8-Bit, Chat, Daten, Fallblatt, Comic, Linie.

- `node stile/render.mjs alle` oder `node stile/render.mjs 5 9` (Videos in `ausgabe/stile/`)
- `--bilder` macht nur eine Übersicht mit Standbildern
- Stile: `stile/a.js`, `stile/b.js` · Musik: `stile/ton.js` · Texte und Seite: `stile/seite.html`

Schriften in `fonts/`: Open Font License.

## Aufbau

| Datei | Inhalt |
|---|---|
| `engine/draw.js` | Wachsmalstift, Figuren |
| `engine/scenes.js` | Szenen und Geräusche dazu |
| `engine/reel.js` | Ablauf, Untertitel, Aufruf am Ende |
| `engine/sound.js` | Geräusche und Musik |
| `studio.html` | Studio-Seite mit Plan, Texten und Leads |

Die Videos liegen nicht in Git. `.htaccess` und `.vercelignore` halten diesen Ordner von der Website fern.

Stimme: Supertonic 3 (Code MIT, Modell OpenRAIL-M).
