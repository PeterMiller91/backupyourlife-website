#!/usr/bin/env bash
# Einmalig: Pakete und deutsche Stimme (ca. 130 MB) laden. Braucht Node 20+, Python 3.10+ und ffmpeg.
set -e; cd "$(dirname "$0")"; command -v ffmpeg >/dev/null || { echo "Bitte zuerst ffmpeg installieren."; exit 1; }
npm install --silent; python3 -m pip install -q sherpa-onnx numpy soundfile
[ -f .cache/modell/voice.bin ] && { echo "Fertig."; exit 0; }
mkdir -p .cache/modell .cache/paket; cd .cache/paket
for p in voice-multi voice-multi-2 voice-multi-3; do mkdir -p $p; tar xzf "$(npm pack --silent @3sln/donki-lle-$p@0.1.1)" -C $p; done
python3 - <<'P'
import re, json, base64
s = open('voice-multi/package/voice.js').read(); d = json.loads(s[s.index('{'):s.rindex('}') + 1])
for name, f in d['files'].items():
    o = b''
    for part in f['parts']:
        paket, rest = part.rsplit('@', 1); c = open(f"{paket.split('donki-lle-')[1]}/package/c/{rest.split('/')[-1]}").read()
        o += base64.b64decode(c[c.index('"') + 1:c.rindex('"')])
    assert len(o) == f['size'], name
    open('../modell/' + name, 'wb').write(o)
P
cd ../..; rm -rf .cache/paket; echo "Fertig. Test: node render.mjs 1"
