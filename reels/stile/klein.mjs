#!/usr/bin/env node
// Vorschaubilder fürs Studio: ausgabe/serie/klein-001.jpg …
import { createCanvas, GlobalFonts } from '@napi-rs/canvas'; import fs from 'node:fs'; import './render.mjs'; import S from './serie.js';
const D = new URL('../ausgabe/serie/', import.meta.url); S(createCanvas).forEach((s, i) => { const a = createCanvas(1080, 1920), c = a.getContext('2d'), b = createCanvas(360, 640); s.draw(c, s.titelT); const x = b.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(a, 0, 0, 360, 640); fs.writeFileSync(new URL(`klein-${String(i + 1).padStart(3, '0')}.jpg`, D), b.toBuffer('image/jpeg', 82)); });
