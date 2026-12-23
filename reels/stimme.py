"""Deutsche Sprachausgabe (Supertonic 3, läuft lokal). Aufruf durch render.mjs."""
import json, os, re, sys
import sherpa_onnx as s, soundfile as sf

EINS = 'null ein zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn'.split()
ZEHN = '- - zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig'.split()

def zahl(n, ende=True):
    """Zahl in deutsche Wörter – die Stimme liest Ziffern sonst falsch vor."""
    if n >= 1000: return ('ein' if n // 1000 == 1 else zahl(n // 1000, False)) + 'tausend' + (' ' + zahl(n % 1000) if n % 1000 else '')
    if n >= 100: return EINS[n // 100] + 'hundert' + (zahl(n % 100) if n % 100 else '')
    if n >= 20: return (EINS[n % 10] + 'und' if n % 10 else '') + ZEHN[n // 10]
    return 'eins' if n == 1 and ende else EINS[n]
M = os.path.join(os.path.dirname(os.path.abspath(__file__)), '.cache', 'modell') + '/'
# Stimmen 0–4 weiblich, 5–9 männlich. Tempo: kleiner = ruhiger. Kind wird zusätzlich höher gestimmt.
ERZAEHLER, TEMPO = int(os.environ.get('STIMME', 5)), float(os.environ.get('TEMPO', 1.06))
KIND, KIND_TEMPO, KIND_HOEHE = 1, .88, 1.28
AUS = {'CHECK': 'Tscheck', 'ORDNER': 'Ordner', 'backupyourlife': 'Backup your life', 'BU': 'Be-U', '§': 'Paragraf', '≥': 'mindestens', 'Kita': 'Kieta', 'Väter': 'Fäter', 'Vätern': 'Fätern'}

def sprich(t):
    t = re.sub(r'(\d)\.(\d{3})', r'\1\2', t)
    t = re.sub(r'(\d+),(\d+)', lambda m: zahl(int(m[1])) + ' Komma ' + ' '.join(zahl(int(c)) for c in m[2]), t)
    t = re.sub(r'\b(20[12]\d)\b', lambda m: 'zweitausend' + zahl(int(m[1]) - 2000), t)
    t = re.sub(r'\d+', lambda m: zahl(int(m[0])), t)
    for a, b in AUS.items(): t = re.sub(r'(?<!\w)' + re.escape(a) + r'(?!\w)', b, t)
    return t.replace('€', 'Euro').replace('%', 'Prozent').replace('„', '').replace('“', '').replace('…', '.').strip()

if __name__ == '__main__':
    ziel, jobs = sys.argv[1], json.load(sys.stdin)
    c = s.OfflineTtsSupertonicModelConfig(M + 'duration_predictor.onnx', M + 'text_encoder.onnx', M + 'vector_estimator.onnx', M + 'vocoder.onnx', M + 'tts.json', M + 'unicode_indexer.bin', M + 'voice.bin')
    tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(supertonic=c, num_threads=1)))
    for j in {x['id']: x for x in jobs}.values():
        g = s.GenerationConfig(); g.num_steps = 12; g.extra = {'lang': 'de'}
        g.sid, g.speed = (KIND, KIND_TEMPO) if j['kind'] else (ERZAEHLER, TEMPO)
        r = tts.generate(sprich(j['say']), g)
        import numpy as np
        a = np.array(r.samples, dtype=np.float32); laut = np.where(np.abs(a) > .012)[0]
        if len(laut): a = a[max(0, laut[0] - 1300):laut[-1] + 3000]
        sf.write(os.path.join(ziel, j['id'] + '.wav'), a, int(r.sample_rate * (KIND_HOEHE if j['kind'] else 1)))
    print(len(jobs), 'Sätze gesprochen')
