#!/usr/bin/env bash
# Rendert die 50 Erklär-Reels mit 4 Prozessen. Fertige Dateien werden übersprungen.
cd "$(dirname "$0")/.."; mkdir -p ausgabe/skizze
seq 1 50 | while read n; do [ -s "ausgabe/skizze/erklaer-$(printf %03d "$n").fertig" ] || echo "$n"; done | xargs -P4 -I{} sh -c 'node stile/render.mjs --skizze {} && echo ok > ausgabe/skizze/erklaer-$(printf %03d {}).fertig || echo "FEHLER {}"'
