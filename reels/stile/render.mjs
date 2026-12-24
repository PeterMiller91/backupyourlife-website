#!/usr/bin/env node
// 10 Reels in 10 Stilen, ohne Sprecher. Aufruf: node stile/render.mjs alle | 1 4 9 [--bilder]
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const D = path.dirname(fileURLToPath(import.meta.url)), F = path.join(D, '../fonts'), O = path.join(D, '../ausgabe/stile'); fs.mkdirSync(O, { recursive: true });
for (const [f, n] of [['BricolageGrotesque-800', 'Bricolage Grotesque'], ['CaveatBrush', 'Caveat Brush'], ['IBMPlexMono-500', 'IBM Plex Mono'], ['anton-400', 'Anton'], ['bangers-400', 'Bangers'], ['press-start-2p-400', 'Press Start 2P'], ['barlow-condensed-600', 'Barlow Condensed'], ['fredoka-600', 'Fredoka'], ['josefin-sans-700', 'Josefin Sans'], ['inter-500', 'Inter'], ['inter-700', 'InterB']]) GlobalFonts.registerFromPath(path.join(F, f + '.ttf'), n);
const SK = process.argv.includes('--skizze'), SER = SK || process.argv.includes('--serie'), ORD = SK ? 'skizze' : 'serie', V = process.argv.includes('--vorgeschmack'), { default: S } = await import(SK ? '../skizze/serie.js' : V ? './vorgeschmack.js' : SER ? './serie.js' : './alle.js'), { mische, SR } = await import('./ton.js'), arg = process.argv.slice(2), FPS = 30, L = S(createCanvas);
const wahl = arg.includes('alle') ? L.map((_, i) => i + 1) : arg.flatMap(a => { const m = a.match(/^(\d+)(?:-(\d+))?$/); return m ? Array.from({ length: (m[2] || m[1]) - m[1] + 1 }, (_, i) => +m[1] + i) : []; });
for (const n of wahl) {
  const s = L[n - 1], cv = createCanvas(1080, 1920), c = cv.getContext('2d'), nr = String(n).padStart(SER ? 3 : 2, '0'), name = SER ? path.join(D, `../ausgabe/${ORD}/${SK ? 'erklaer' : 'reel'}-` + nr) : path.join(O, `${V ? 'probe' : 'stil'}-${nr}-${s.id}`), bild = t => { c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; s.draw(c, t); };
  if (SER) fs.mkdirSync(path.join(D, '../ausgabe', ORD), { recursive: true });
  if (arg.includes('--reihe')) { const w = 216, h = 384, q = s.proben, sh = createCanvas(w * 8, h), x = sh.getContext('2d'); q.forEach((t, i) => { bild(t); x.drawImage(cv, i * w, 0, w, h); }); fs.writeFileSync(name + '.png', sh.toBuffer('image/png')); console.log(n, q.length); continue; }
  if (arg.includes('--bilder')) { const N = 14, w = 270, h = 480, sh = createCanvas(w * 7, h * 2), x = sh.getContext('2d'); for (let i = 0; i < N; i++) { bild(i * (s.T - .1) / (N - 1)); x.drawImage(cv, (i % 7) * w, (i / 7 | 0) * h, w, h); } fs.writeFileSync(name + '.png', sh.toBuffer('image/png')); console.log(n, s.titel); continue; }
  const af = name + '.f32'; fs.writeFileSync(af, Buffer.from(mische(s.T, s.musik, s.sfx).buffer)); const t0 = Date.now();
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '1080x1920', '-r', FPS, '-i', '-', '-f', 'f32le', '-ar', SR, '-ac', '1', '-i', af, '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:v', 'libx264', '-preset', 'medium', '-crf', SER ? '23' : '19', '-pix_fmt', 'yuv420p', '-threads', '1', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=9', '-ar', '44100', '-ac', '2', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', name + '.mp4'], { stdio: ['pipe', 'inherit', 'inherit'] });
  const ok = new Promise((j, x) => ff.on('close', k => k ? x(Error('ffmpeg ' + k)) : j()));
  for (let f = 0; f < s.T * FPS; f++) { bild(f / FPS); if (!ff.stdin.write(Buffer.from(cv.data()))) await new Promise(k => ff.stdin.once('drain', k)); } ff.stdin.end(); await ok; fs.unlinkSync(af);
  console.log(n, s.titel, s.T + 's', (fs.statSync(name + '.mp4').size / 1e6).toFixed(1) + ' MB', ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
