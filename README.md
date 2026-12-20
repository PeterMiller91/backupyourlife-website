# backupyourlife – Website

Eine moderne Website für Versicherungsberatung mit Fokus auf die Perspektive der Kinder.

## Design-Philosophie

- **Zwei Stimmen:** Kinderstimme (emotional, Caveat Brush) und Faktenstimme (sachlich, Bricolage Grotesque)
- **Wachsmalfarben-Palette:** Rot, Gelb, Blau auf weißem Papier
- **Authentische Bilder:** Echte Kinderzeichnungen und Alltagsfotos statt Stockbilder
- **Klare CTA:** Fokus auf Gespräche buchen und Backup-Checks

## Struktur

```
.
├── index.html            # Hauptseite mit Backup-Check
├── fragen.html           # Häufige Fragen
├── ueber-uns.html        # Über mich
├── notfallordner.html    # Familien-Notfallordner (ausfüllbar) + Newsletter
├── impressum.html, datenschutz.html, erstinformation.html
├── styles.css            # Design System & Styling
├── script.js             # Interaktionen & Animationen
├── quiz.js               # Backup-Check
├── api/                  # PHP-Endpunkte (Lead per Telegram/monday.com, Newsletter über Brevo)
└── .htaccess             # HTTPS, Zugriffsschutz, Caching
```

## Lokal entwickeln

1. Im Projektordner `python -m http.server 8000` starten (oder einen anderen lokalen Server)
2. http://localhost:8000 öffnen

Die Formulare (`api/*.php`) brauchen PHP und eine `api/config.php` (Vorlage: `api/config.example.php`).

## Hosting

Die Seite läuft bei netcup und wird per `git pull` direkt aus diesem Repository ausgeliefert. Nach einem Merge in `main` auf dem Server `git pull` ausführen.

Nach Änderungen an `styles.css`, `script.js` oder `quiz.js` die Versionsnummer (`?v=…`) in den HTML-Dateien erhöhen, weil Browser diese Dateien ein Jahr lang cachen.

## Design System

Alle Farben und Schriften sind in `styles.css` als CSS-Variablen definiert:

- `--paper`: #FFFFFF (Hintergrund)
- `--pencil`: #1A1A1A (Text, Linien)
- `--crayon-red`: #E8412C (Logo-Strich, Markierungen)
- `--crayon-sun`: #FFC531 (Highlighter, Badges)
- `--crayon-sky`: #2B59C3 (Kinderstimme, Links, Primary CTA)

Schriften:
- **Caveat Brush:** Kinderstimme (emotional, handgeschrieben)
- **Bricolage Grotesque:** Fakten, Headlines (sachlich, kräftig)
- **IBM Plex Mono:** Zahlen, Labels, Metadaten

## Responsive Design

Die Website ist mobil-optimiert mit:
- Responsive Typografie (clamp-Funktion)
- 12-Spalten-Grid auf Desktop, einspaltig auf Mobile
- Flexible Abstände und Padding

## Browser-Unterstützung

- Chrome/Edge (neueste Versionen)
- Firefox (neueste Versionen)
- Safari (neueste Versionen)
- Mobile Browser (iOS Safari, Chrome Mobile)

## Accessibility

- Semantisches HTML
- Farbkontraste gemäß WCAG AA
- `prefers-reduced-motion` Unterstützung
- Keyboard Navigation

## Lizenz

Private Nutzung. Alle Design-Assets und Kinderzeichnungen mit Genehmigung der Eltern.
