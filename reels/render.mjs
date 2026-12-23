#!/usr/bin/env node
// node render.mjs 1 2 3 | 1-10 | alle   → fertige MP4s in ausgabe/
// Optionen: --bilder (nur Standbilder zur Kontrolle) · --cover (nur Titelbilder) · --ohne-stimme · --ohne-musik
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { spawn, spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url)), P = (...a) => path.join(DIR, ...a);
for (const [f, n] of [['BricolageGrotesque-800', 'Bricolage Grotesque'], ['CaveatBrush', 'Caveat Brush'], ['IBMPlexMono-500', 'IBM Plex Mono']]) GlobalFonts.registerFromPath(P('fonts', f + '.ttf'), n);
for (const f of ['engine/draw.js', 'engine/scenes.js', 'engine/reel.js', 'engine/sound.js', 'reels.js']) await import(P(f));
const B = globalThis.BYL, R = globalThis.REELS, arg = process.argv.slice(2), opt = k => arg.includes('--' + k), FPS = 30;
B.init(createCanvas); const out = P('ausgabe'), vdir = P(process.env.STIMME ? '.cache/stimme-' + process.env.STIMME : '.cache/stimme-neu'); fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(vdir, { recursive: true });
const days = arg.filter(a => !a.startsWith('--')).flatMap(a => a === 'alle' ? R.map(r => r.day) : a.includes('-') ? (([x, y]) => Array.from({ length: y - x + 1 }, (_, i) => x + i))(a.split('-').map(Number)) : [Number(a)]);
if (!days.length) { console.log('Nutzung: node render.mjs 1 | 1-10 | alle  [--bilder] [--ohne-stimme] [--ohne-musik]'); process.exit(1); }
const id = d => String(d).padStart(3, '0'), key = b => createHash('sha1').update((b.kind ? 'k:' : 'f:') + b.say.replace(/\*/g, '')).digest('hex').slice(0, 16);
const wav = f => { const r = spawnSync('ffmpeg', ['-v', 'error', '-i', f, '-ac', '1', '-ar', '44100', '-f', 'f32le', '-'], { maxBuffer: 1e9 }); return new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length)); };
// Eigene Aufnahmen haben Vorrang: stimme/012-3.wav (Tag 12, Abschnitt 3; auch .m4a/.mp3)
const own = (d, i) => ['wav', 'm4a', 'mp3'].map(e => P('stimme', `${id(d)}-${i + 1}.${e}`)).find(f => fs.existsSync(f));
const jobs = days.map(d => R[d - 1]).filter(Boolean).map(r => ({ r, beats: B.normalize(r) }));
if (!opt('ohne-stimme')) {
  const need = jobs.flatMap(j => j.beats.map((b, i) => ({ id: key(b), kind: b.kind, say: b.say.replace(/\*/g, ''), own: own(j.r.day, i) }))).filter(x => !x.own && !fs.existsSync(path.join(vdir, x.id + '.wav')));
  if (need.length) { const r = spawnSync('python3', [P('stimme.py'), vdir], { input: JSON.stringify(need), stdio: ['pipe', 'inherit', 'inherit'] }); if (r.status) process.exit(1); }
  if (opt('nur-stimme')) process.exit(0);
}
for (const { r, beats } of jobs) {
  const voices = beats.map((b, i) => opt('ohne-stimme') ? null : wav(own(r.day, i) || path.join(vdir, key(b) + '.wav'))), tl = B.timeline(beats, voices.map(v => v && v.length / 44100)), T = B.total(tl), cv = createCanvas(B.W, B.H), cx = cv.getContext('2d');
  if (opt('bilder')) { const w = 270, h = 480, sh = createCanvas(w * tl.length, h), sx = sh.getContext('2d'); tl.forEach((b, i) => { B.frame(cx, r, tl, b.t0 + b.dur * (b.cta ? .85 : .82)); sx.drawImage(cv, i * w, 0, w, h); }); fs.writeFileSync(path.join(out, `bilder-${id(r.day)}.png`), sh.toBuffer('image/png')); console.log(id(r.day), T.toFixed(1) + 's'); continue; }
  B.frame(cx, r, tl, tl[0].dur * .85); fs.writeFileSync(path.join(out, `cover-${id(r.day)}.jpg`), cv.toBuffer('image/jpeg', 82)); if (opt('cover')) continue;
  const a = B.mix(tl, r.day, voices, { musik: !opt('ohne-musik') }), af = path.join(out, `.${id(r.day)}.f32`); fs.writeFileSync(af, Buffer.from(a.buffer));
  const file = path.join(out, `reel-${id(r.day)}.mp4`), ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${B.W}x${B.H}`, '-r', FPS, '-i', '-', '-f', 'f32le', '-ar', '44100', '-ac', '1', '-i', af, '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'medium', '-crf', '25', '-pix_fmt', 'yuv420p', '-threads', '1', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=9', '-ar', '44100', '-ac', '2', '-c:a', 'aac', '-b:a', '128k', '-shortest', '-movflags', '+faststart', file], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, no) => ff.on('close', c => c ? no(new Error('ffmpeg ' + c)) : ok())), t0 = Date.now(), N = Math.floor(T * FPS);
  for (let f = 0; f < N; f++) { B.frame(cx, r, tl, f / FPS); if (!ff.stdin.write(Buffer.from(cv.data()))) await new Promise(k => ff.stdin.once('drain', k)); }
  ff.stdin.end(); await done; fs.unlinkSync(af); console.log(id(r.day), r.titel, T.toFixed(1) + 's', (fs.statSync(file).size / 1e6).toFixed(1) + ' MB', ((Date.now() - t0) / 1000).toFixed(0) + 's Rechenzeit');
}
