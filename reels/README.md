# Reel-Studio

100 kurze Reels für backupyourlife. Alles läuft lokal: Bilder, Geräusche, Musik. Keine Abos, keine Lizenzkosten.

## Alte Cartoon-Reels mit Stimme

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

## Die 100 Reels

20 bis 25 Sekunden, sieben Stile im Wechsel, Musik statt Sprecher. Aufbau: Hook, Geschichte, Auflösung, 5 Sekunden Aufruf.

1. Texte ändern: `stile/skripte.js`
2. Ein Reel rendern: `node stile/render.mjs --serie 12`. Alle: `stile/alles.sh` (überspringt fertige, dafür `.fertig` löschen)
3. Vorschau der Szenen als Bild: `node stile/render.mjs --serie --reihe 1-10`
4. Texte fürs Studio neu schreiben: `node stile/texte.mjs`

Bausteine: `stile/serie1.js` (3D-Blöcke, Zahlen, Bauhaus), `stile/serie2.js` (Papier, 8-Bit, Anzeigetafel), `stile/serie.js` (Ablauf und Aufruf). Der Comic-Stil wird nicht mehr verwendet. Die alten Cartoon-Szenen aus `reels.js` leben nur noch im Baukasten „Eigenes Reel“.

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

## 50 Erklär-Reels mit Diagrammen (ohne Figuren)

Wachsmalstift-Diagramme in `skizze/`: `szenen.js` (24 Diagrammtypen), `skripte.js` (Texte), `serie.js` (Montage und Ton), `studio.html` (Seite).

```bash
node stile/render.mjs --skizze 7           # Reel 7
node stile/render.mjs --skizze 7 --reihe   # nur Standbilder
bash skizze/alles.sh                       # alle 50
node skizze/texte.mjs                      # Bildtexte und Vorschaubilder
```

## Ernste Musik für dramatische Reels

`stile/duester.js` legt fest, welche Reels düstere Musik bekommen (Herzschlag, tickende Uhr oder leises Klavier) und ab welcher Szene sie heller wird. Nur den Ton neu erzeugen, das Bild bleibt gleich:

    node stile/render.mjs --serie --ton 7 87
    node stile/render.mjs --skizze --ton 4 28
