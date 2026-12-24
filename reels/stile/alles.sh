#!/usr/bin/env bash
# Rendert alle 100 Reels mit 4 Prozessen (rund 20 Minuten). Fertige Dateien werden übersprungen.
cd "$(dirname "$0")/.."; mkdir -p ausgabe/serie
seq 1 100 | while read n; do [ -s "ausgabe/serie/reel-$(printf %03d "$n").fertig" ] || echo "$n"; done | xargs -P4 -I{} sh -c 'node stile/render.mjs --serie {} && echo ok > ausgabe/serie/reel-$(printf %03d {}).fertig || echo "FEHLER {}"'
