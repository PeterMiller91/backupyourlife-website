// Zeitleiste + Bild-Komposition: macht aus einem Skript (reels.js) Einzelbilder
(function (G) {
  const B = G.BYL, { W, H, C, FACT, KID, MONO, clamp, lerp, out, back, Pen, rng } = B;
  const CTA = {
    check: ['Wie groß ist *eure* Lücke? Kommentiere CHECK.', 'Willst du deine Zahl wissen? Kommentiere *CHECK*.', 'Fünf Minuten, dann weißt du es. Kommentiere *CHECK*.', 'Mach den *kostenlosen* Check. Kommentiere CHECK.'],
    ordner: ['Den *Notfallordner* gibt es gratis. Kommentiere ORDNER.', 'Willst du die Vorlage? Kommentiere *ORDNER*.', 'Die Vorlage schenke ich dir. Kommentiere *ORDNER*.'],
    teilen: ['Schick das einem Papa, der das *wissen* sollte.', 'Kennst du einen Papa? *Schick* ihm das.', 'Schick das deiner *Partnerin*. Redet heute darüber.'],
    speichern: ['*Speicher* dir das für heute Abend.', '*Speicher* dir das. Du wirst es brauchen.'],
    folgen: ['*Folge* backupyourlife. Jeden Tag ein Backup für Papas.', 'Mehr davon? *Folge* backupyourlife.'],
  };
  // Skript -> einheitliche Beats. Beat = [szene, text, optionen]; "k:" vor dem Text = Kinderstimme
  const TRENN = [['Berufsunfähigkeitsversicherung', 'Berufsunfähigkeits- versicherung'], ['Schwere-Krankheiten-Versicherung', 'Schwere-Krankheiten- Versicherung'], ['Nachversicherungsgarantie', 'Nachversicherungs- garantie'], ['Risikolebensversicherung', 'Risikolebens- versicherung'], ['Sorgerechtsverfügung', 'Sorgerechts- verfügung']];
  B.normalize = r => {
    const beats = r.beats.map(([scene, say, o]) => ({ scene, o: o || {}, kind: say.startsWith('k:'), say: say.replace(/^k:/, '') }));
    const v = CTA[r.cta]; beats.push({ scene: 'cta', o: { k: r.cta }, kind: false, say: r.ctaText || v[(r.day || 0) % v.length], cta: 1 });
    return beats;
  };
  // Dauer ohne Stimme (Studio-Vorschau): geschätzt aus der Textlänge
  B.guess = say => .35 + say.replace(/\*/g, '').length * .062;
  // voice[i] = Sekunden Sprachaufnahme
  B.timeline = (beats, voice) => { let t = 0; return beats.map((b, i) => { const v = voice && voice[i] || B.guess(b.say), lead = i ? .22 : .1, dur = lead + v + (b.cta ? 1.5 : .28); const q = { ...b, t0: t, dur, lead, v }; t += dur; return q; }); };
  B.total = tl => tl[tl.length - 1].t0 + tl[tl.length - 1].dur;
  B.events = tl => tl.flatMap((b, i) => [...(i ? [[b.t0 - .05, 'wisch']] : []), ...((B.sfx[b.scene] || (() => []))(b.o, b.dur) || []).filter(([t]) => t >= 0 && t < b.dur).map(([t, n]) => [b.t0 + t, n])]);

  let layer, grain, paper;
  B.init = mk => {
    layer = mk(W, H); const g = mk(256, 256), x = g.getContext('2d'), im = x.createImageData(256, 256), r = rng(99);
    for (let i = 0; i < 65536; i++) { const v = r(); im.data[i * 4 + 3] = v > .8 ? 150 + r() * 90 : v > .55 ? 45 : 0; } x.putImageData(im, 0, 0);
    const g2 = mk(512, 512), y = g2.getContext('2d'); y.imageSmoothingEnabled = true; y.drawImage(g, 0, 0, 512, 512); grain = g2;
    paper = mk(W, H); const p = paper.getContext('2d'); p.fillStyle = '#fff'; p.fillRect(0, 0, W, H); const q = rng(3); for (let i = 0; i < 900; i++) { p.fillStyle = `rgba(120,110,90,${.02 + q() * .035})`; p.fillRect(q() * W, q() * H, 2 + q() * 26, 1.5); }
  };

  // Text umbrechen; *Wort* = gelber Marker
  const wrap = (c, say, size, font, max) => { c.font = `${font === KID ? 400 : 800} ${size}px ${font}`; const sp = c.measureText(' ').width * (font === KID ? 1.1 : 1), L = [[]]; let w = 0, on = false, pos = 0; for (let raw of say.split(' ')) { const st = raw.startsWith('*'); if (st) on = true; const m = on; if (/\*[^*]*$/.test(raw.slice(st ? 1 : 0))) on = false; raw = raw.replace(/\*/g, ''); const ww = c.measureText(raw).width; if (w + ww > max && L[L.length - 1].length) { L.push([]); w = 0; } L[L.length - 1].push({ s: raw, x: w, w: ww, m, p: pos }); w += ww + sp; pos += raw.length + 1; } L.forEach(l => l.width = l.length ? l[l.length - 1].x + l[l.length - 1].w : 0); L.chars = pos; return L; };
  const headline = (c, b, t, first) => {
    b = { ...b, say: TRENN.reduce((s, [a, z]) => s.replace(a, z), b.say) };
    const font = b.kind ? KID : FACT, max = b.kind ? 800 : 900, box = b.kind ? 300 : 350; let size = b.kind ? 104 : 88, L; for (; size > 40; size -= 4) { L = wrap(c, b.say, size, font, max); if (L.length * size * 1.1 <= box && L.every(l => l.width <= max + 4)) break; }
    const lh = size * (b.kind ? 1.0 : 1.1), h = L.length * lh, cy = 455, y0 = cy - h / 2 + lh / 2, sp = clamp((t - b.lead) / b.v) * L.chars;
    c.save(); c.textBaseline = 'middle'; c.textAlign = 'left';
    if (b.kind) { // Sprechblase
      const bw = Math.max(...L.map(l => l.width)) / 2 + 62, bh = h / 2 + 34, k = first ? 1 : back(t / .35); c.translate(540, cy); c.scale(Math.max(.01, k), Math.max(.01, k)); c.rotate(-1.6 * Math.PI / 180);
      const D = new Pen(c, t + b.t0), P = []; for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + i / 26 * 6.283, u = Math.cos(a), v = Math.sin(a), e = .42; P.push([Math.sign(u) * Math.pow(Math.abs(u), e) * bw, Math.sign(v) * Math.pow(Math.abs(v), e) * bh]); }
      c.fillStyle = '#fff'; D.path(P, true, true, 0); c.fill(); D.line(P, { closed: 1, curve: 1, c: C.sky, w: 9 }); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(96, bh - 12); c.lineTo(170, bh - 12); c.lineTo(196, bh + 62); c.fill(); D.line([[92, bh], [198, bh + 66], [174, bh]], { c: C.sky, w: 9 }); c.translate(-540, -cy);
    }
    L.forEach((l, i) => { const x0 = 540 - l.width / 2, y = y0 + i * lh; for (const q of l) { const at = q.p - 2, seen = first || sp >= at; if (!seen) continue; const age = first ? 1 : clamp((sp - at) / 5), now = sp >= q.p - 1 && sp < q.p + q.s.length + .5 && t < b.lead + b.v;
      c.save(); c.translate(x0 + q.x + q.w / 2, y); const k = first ? 1 : lerp(.7, 1, back(age)); c.scale(k, k); c.globalAlpha = clamp(age * 2);
      if (q.m && !b.kind) { const p = first ? 1 : clamp((sp - q.p) / Math.min(7, q.s.length - 1)); c.fillStyle = C.sun; c.fillRect(-q.w / 2 - 8, size * .02, (q.w + 16) * p, size * .42); }
      c.font = `${b.kind ? 400 : 800} ${size}px ${font}`; c.fillStyle = b.kind ? C.sky : C.ink; if (now && first) c.translate(0, -size * .05); c.fillText(q.s, -q.w / 2, 0); c.restore(); } });
    c.restore();
  };
  const logo = (c, p) => { c.save(); c.font = `400 58px ${KID}`; c.textBaseline = 'middle'; c.textAlign = 'center'; c.fillStyle = C.ink; c.fillText('backupyourlife', 540, 196); const w = c.measureText('backupyourlife').width; c.translate(540 - w / 2, 234); c.rotate(-.8 * Math.PI / 180); c.globalAlpha = .18; c.fillStyle = C.red; c.beginPath(); c.roundRect(0, 0, w, 11, 5); c.fill(); c.globalAlpha = 1; c.beginPath(); c.roundRect(0, 0, Math.max(12, w * p), 11, 5); c.fill(); c.restore(); };

  // Ein Bild zeichnen
  B.frame = (ctx, r, tl, t) => {
    const T = B.total(tl); let i = tl.length - 1; while (i && t < tl[i].t0) i--; const b = tl[i], lt = t - b.t0, tr = i ? clamp(lt / .3) : 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.drawImage(paper, 0, 0);
    if (b.cta) { ctx.fillStyle = C.sun; const e = out(lt / .4); ctx.save(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.moveTo(0, H); ctx.lineTo(0, H * (1 - e) - 60 * (1 - e)); ctx.lineTo(W, H * (1 - e) + 60 * (1 - e)); ctx.lineTo(W, H); ctx.fill(); ctx.restore(); }
    const L = layer.getContext('2d'); L.setTransform(1, 0, 0, 1, 0, 0); L.globalCompositeOperation = 'source-over'; L.globalAlpha = 1; L.clearRect(0, 0, W, H);
    const texts = [], sc = (q, lt, dx) => { const D = new Pen(L, t); D.lt = i === 0 ? lt + .55 : lt; L.save(); L.translate(dx, 0); (B.scenes[q.scene] || B.scenes.solo)(D, D.lt, q.dur, q.o, q.kind ? 'kind' : lt > q.lead && lt < q.lead + q.v ? 'fakt' : 'still'); L.restore(); texts.push(D); };
    if (tr < 1) sc(tl[i - 1], t - tl[i - 1].t0, -W * 1.05 * out(tr)); sc(b, lt, W * 1.05 * (1 - out(tr)));
    L.setTransform(1, 0, 0, 1, 0, 0); L.globalCompositeOperation = 'destination-out'; L.fillStyle = L.createPattern(grain, 'repeat'); L.globalAlpha = .55; L.fillRect(0, 0, W, H);
    ctx.drawImage(layer, 0, 0); for (const D of texts) D.flush(ctx); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
    logo(ctx, t / T); headline(ctx, b, lt, i === 0);
    const small = (s, y) => { ctx.font = `500 30px ${MONO}`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width; ctx.fillStyle = '#ffffffdd'; ctx.fillRect(540 - w / 2 - 12, y - 22, w + 24, 44); ctx.fillStyle = '#6B6862'; ctx.fillText(s, 540, y); };
    if (b.o.note) small(b.o.note, 1568);
  };
})(globalThis);
