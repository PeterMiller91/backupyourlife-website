// Szenen-Baukasten. Jede Szene: (D = Zeichner, t = Sekunden seit Szenenstart, d = Dauer, o = Optionen, s = Sprecher 'kind'|'fakt')
// D.on(start, dauer, fn) = zeichnet sich ein · D.pop(start, x, y, fn) = ploppt auf
(function (G) {
  const B = G.BYL, { C, GROUND: Y, KID, MONO, clamp, lerp, out, inout, ell, rect, arc, heart, scenes: S, sfx: F } = B;
  const eur = n => (n < 0 ? '−' : '') + String(Math.abs(Math.round(n))).replace(/\B(?=(\d{3})+$)/g, '.') + ' €';
  const pose = (act, t) => ({ winkt: { armR: 55 + Math.sin(t * 9) * 22 }, jubel: { armL: 58 + Math.sin(t * 8) * 10, armR: 58 - Math.sin(t * 8) * 10, hop: 1 }, zuckt: { armL: 22 + Math.sin(t * 3) * 6, armR: 22 + Math.sin(t * 3) * 6 }, zeigt: { armR: 34 + Math.sin(t * 4) * 5 }, denkt: { armR: 68, tilt: -7 } }[act] || { armR: -30 + Math.sin(t * 2.4) * 8, armL: -34 });
  const deco = (D, o = {}) => { if (o.sun !== 0 && !o.denkt) D.sun(900, 800, .62); if (o.leer) D.cloud(190, 800, .8); D.grass(); };

  // Kleine Bilder zum Wiederverwenden (Mittelpunkt 0,0 · ca. 220 px)
  const I = {
    auto: D => { D.shape([[-120, 20], [-104, -30], [-60, -38], [-34, -88], [44, -88], [76, -36], [118, -26], [120, 20]], { fill: C.red, c: C.red, w: 9 }); D.shape([[-28, -40], [-14, -74], [30, -74], [44, -40]], { fill: C.sky, c: C.sky, w: 6, gap: 16 }); for (const x of [-66, 66]) D.shape(ell(x, 24, 28), { fill: C.ink, c: C.ink, curve: 1, w: 7 }); },
    handy: D => { D.shape(rect(-58, -108, 116, 210), { c: C.ink, w: 11 }); D.fill(rect(-42, -84, 84, 150), C.sky, { gap: 15 }); D.line(ell(0, 84, 7), { closed: 1, w: 5 }); },
    haus: D => D.house(0, 110, .52, { smoke: 0 }),
    papa: D => D.person('papa', 0, 112, .5, { mood: 'froh' }), mama: D => D.person('mama', 0, 112, .52), kind: D => D.person('mira', 0, 112, .7), max: D => D.person('max', 0, 112, .5),
    rad: D => { for (const x of [-72, 72]) D.line(ell(x, 40, 52), { closed: 1, curve: 1, w: 9 }); D.line([[-72, 40], [-28, -38], [48, -38], [0, 40], [-72, 40]], { c: C.red, w: 10 }); D.line([[72, 40], [44, -62], [74, -72]], { c: C.red, w: 10 }); D.line([[0, 40], [-34, -56]], { c: C.red, w: 10 }); D.line([[-54, -60], [-14, -58]], { w: 13 }); },
    herz: D => D.shape(heart(0, -4, 92 + Math.sin(D.t * 6) * 5), { fill: C.red, c: C.red, curve: 1, w: 9 }),
    euro: D => D.coin(0, 0, 86),
    brief: D => { D.shape(rect(-110, -70, 220, 146), { c: C.ink, w: 9 }); D.line([[-110, -70], [0, 18], [110, -70]], { c: C.ink, w: 8 }); D.fill(ell(0, 20, 18), C.red, { gap: 7 }); },
    koffer: D => { D.shape(rect(-104, -50, 208, 134), { fill: C.brown, c: C.brown, w: 9 }); D.line([[-38, -52], [-34, -88], [34, -88], [38, -52]], { c: C.brown, w: 11 }); },
    schirm: D => D.house(0, 100, .5), // bewusst kein Regenschirm (Bildregel im DESIGN.md)
    tasse: D => { D.shape([[-60, -40], [60, -40], [44, 80], [-44, 80]], { fill: C.sun, c: C.orange, w: 9 }); D.line(arc(62, 14, 34, -80, 90), { c: C.orange, w: 10, curve: 1 }); for (const x of [-24, 18]) D.line([[x, -60], [x + 12, -84], [x - 4, -106], [x + 8, -128]], { c: C.grey, w: 6, curve: 1 }); },
    pflaster: D => D.at(0, 0, 1, -28, () => { D.shape(rect(-110, -38, 220, 76), { fill: C.orange, c: C.skin, w: 8, gap: 18 }); D.shape(rect(-34, -36, 68, 72), { c: C.skin, w: 7 }); }),
    kita: D => { D.shape(rect(-64, -10, 72, 72), { fill: C.sun, c: C.orange, w: 8 }); D.shape(rect(14, -10, 72, 72), { fill: C.sky, c: C.sky, w: 8 }); D.shape(rect(-26, -86, 72, 72), { fill: C.red, c: C.red, w: 8 }); },
    korb: D => { D.shape([[-96, -20], [96, -20], [70, 80], [-70, 80]], { fill: C.brown, c: C.brown, w: 9 }); D.line(arc(0, -20, 78, 180, 360, 10, 84), { c: C.brown, w: 10, curve: 1 }); D.shape(ell(-30, -38, 26), { fill: C.red, c: C.red, curve: 1 }); D.shape(ell(26, -40, 28), { fill: C.green, c: C.green, curve: 1 }); },
    stift: D => D.at(0, 0, 1, 40, () => { D.shape(rect(-26, -100, 52, 150), { fill: C.sun, c: C.orange, w: 8 }); D.shape([[-26, 50], [26, 50], [0, 98]], { c: C.ink, w: 8 }); }),
    schloss: D => { D.line(arc(0, -14, 46, 180, 360, 10, 64), { w: 14, curve: 1, c: C.grey }); D.shape(rect(-72, -14, 144, 108), { fill: C.sun, c: C.orange, w: 9 }); D.fill(ell(0, 34, 15), C.ink, { gap: 6 }); },
    frage: D => D.at(0, 0, 1, Math.sin(D.t * 3) * 6, () => { D.line([[-48, -52], [-34, -92], [6, -104], [46, -84], [46, -44], [8, -10], [2, 30]], { c: C.red, w: 24, curve: 1 }); D.fill(ell(2, 76, 17), C.red, { gap: 7 }); }),
    ok: D => D.tick(-6, 4, 66), nein: D => D.cross(0, 0, 60),
    uhr: D => { D.shape(ell(0, 0, 96), { c: C.ink, curve: 1, w: 10 }); D.line([[0, 0], [0, -62]], { w: 10 }); D.line([[0, 0], [Math.cos(D.t * 2) * 44, Math.sin(D.t * 2) * 44]], { w: 9, c: C.red }); },
    ordner: D => { D.shape(rect(-86, -104, 172, 208), { fill: C.red, c: C.red, w: 9 }); D.shape(rect(-50, -66, 100, 60), { c: C.ink, w: 6 }); D.line(ell(0, 58, 17), { closed: 1, curve: 1, w: 8 }); },
    kind2: D => D.person('ben', 0, 112, .7),
  };
  B.icons = I;

  // Zwei Figuren reden
  S.paar = (D, t, d, o, s) => {
    D.on(-.3, .9, () => deco(D, o)); const a = o.a || 'papa', b = o.b || 'mira', big = x => x === 'mira' || x === 'ben';
    D.on(-.2, .8, () => D.person(a, 330, Y, 1.22, { mood: o.ma || (s === 'kind' ? 'staun' : 'froh'), talk: s !== 'kind', look: .8, ...pose(o.pa || (s === 'kind' ? '' : 'zeigt'), t) }));
    D.on(0, .8, () => D.person(b, 760, Y, big(b) ? 1.5 : 1.2, { mood: o.mb || 'froh', talk: s === 'kind', look: -.8, ...pose(o.pb || (s === 'kind' ? 'winkt' : ''), t + 1) }));
    if (o.herz) D.pop(.8, 560, 880, () => I.herz(D));
    if (o.icon) D.pop(.7, 565, 900, () => D.at(0, Math.sin(t * 2) * 8, 1, 0, () => I[o.icon](D)));
  };
  F.paar = o => [[.05, 'strich'], ...(o.herz || o.icon ? [[.7, 'plopp']] : [])];

  S.solo = (D, t, d, o, s) => {
    D.on(-.3, .9, () => deco(D, o)); D.on(-.1, .8, () => D.person(o.who || 'papa', o.icon ? 370 : 540, Y, o.who === 'mira' ? 1.85 : o.who === 'mama' ? 1.33 : 1.24, { mood: o.mood || 'froh', talk: o.talk !== 0, ...pose(o.act, t) }));
    if (o.denkt) for (let i = 0; i < 3; i++) D.pop(.3 + i * .3, [160, 900, 940][i], [850, 830, 1150][i], () => D.at(0, Math.sin(t * 3 + i) * 10, i === 2 && o.icon ? .01 : [.85, 1, .65][i], [-12, 10, 16][i], () => I.frage(D)));
    if (o.icon) D.pop(.6, 780, 1080, () => D.at(0, Math.sin(t * 2) * 10, 1.45, 0, () => I[o.icon](D)));
    if (o.label) D.pop(1, o.icon ? 780 : 540, o.icon ? 1300 : 1510, () => D.text(o.label, 0, 0, 46, { box: C.sun, max: 420 }));
  };
  F.solo = o => [[.05, 'strich'], ...(o.denkt ? [[.3, 'plopp'], [.6, 'plopp'], [.9, 'plopp']] : []), ...(o.icon ? [[.6, 'plopp']] : [])];

  S.fahrrad = (D, t, d, o, s) => {
    D.on(-.3, .9, () => deco(D)); D.on(0, .8, () => D.at(690, 1318, 1.9, 0, () => { I.rad(D); const a = t * 4; for (const x of [-72, 72]) D.line([[x + Math.cos(a) * 46, 40 + Math.sin(a) * 46], [x - Math.cos(a) * 46, 40 - Math.sin(a) * 46]], { c: C.grey, w: 5, thin: 1 }); }));
    D.on(-.1, .8, () => D.person('papa', 300, Y, 1.22, { armR: -28 + Math.sin(t * 9) * 18, look: 1, mood: 'froh', talk: s !== 'kind', hold: () => D.at(10, 0, 1.3, Math.sin(t * 9) * 25, () => { D.line([[0, 0], [70, -10]], { c: C.grey, w: 16 }); D.line(arc(92, -12, 20, 30, 330, 8), { c: C.grey, w: 13, curve: 1 }); }) }));
    if (o.kind !== 0) D.on(.3, .7, () => D.person('mira', 955, Y, 1.2, { armL: 40, armR: 45 + Math.sin(t * 8) * 15, look: -1, talk: s === 'kind' }));
  };
  F.fahrrad = () => [[.05, 'strich'], [.6, 'tick'], [.95, 'tick'], [1.3, 'tick']];

  S.haus = (D, t, d, o, s) => {
    D.on(-.3, .9, () => deco(D, o)); D.on(-.1, 1, () => D.house(o.leer ? 540 : 700, Y, 1.55, {}));
    if (!o.leer) { D.on(.3, .7, () => D.person('papa', 170, Y, 1.05, { armR: 20, talk: s !== 'kind' })); D.on(.5, .7, () => D.person('mira', 350, Y, 1.1, { armL: 40, armR: 40 + Math.sin(t * 8) * 14, talk: s === 'kind' })); }
    if (o.icon) D.pop(.9, 700, 935, () => D.at(0, 0, .8, 0, () => I[o.icon](D)));
    if (o.label) D.pop(1, o.leer ? 540 : 700, 1255, () => D.text(o.label, 0, 0, 54, { box: C.sun, max: 460, rot: -3 }));
  };
  F.haus = o => [[.05, 'strich'], [.5, 'strich'], ...(o.label || o.icon ? [[1, 'plopp']] : [])];

  // Balkenvergleich: o.a/o.b = [Beschriftung, Wert], o.luecke zeigt Differenz
  S.balken = (D, t, d, o) => {
    const [la, va] = o.a, [lb, vb] = o.b, m = Math.max(va, vb), h = v => 560 * v / m, x1 = 290, x2 = 690, w = 230;
    D.on(-.1, .4, () => D.line([[90, Y], [990, Y]], { w: 10 }));
    const bar = (x, v, c, t0, l) => { const p = out((t - t0) / .9); if (p <= 0) return; const hh = h(v) * p; D.shape(rect(x - w / 2, Y - hh, w, hh), { fill: c, c, w: 10 }); const inn = o.luecke && t0 > .5; D.text(eur(v * p), x, inn ? Y - hh + 52 : Y - hh - 48, inn ? 54 : 64, { font: MONO, max: inn ? 210 : 330, ...(inn ? { box: C.white, r: 10 } : {}) }); D.text(l, x, Y + 62, 40, { max: 380, wt: 800 }); };
    bar(x1, va, C.sky, .05, la); bar(x2, vb, C.sun, .7, lb);
    if (o.luecke) D.on(1.7, .6, () => { const a = Y - h(va), b = Y - h(vb) - 12, eng = b - a < 150; D.line(rect(x2 - w / 2, a, w, Math.max(24, b - a)), { closed: 1, c: C.red, w: 10 }); D.text(eur(vb - va), x2, eng ? a - 50 : (a + b) / 2 - 24, 62, { c: C.red, max: eng ? 330 : 210 }); if (!eng) D.text('Lücke', x2, (a + b) / 2 + 36, 40, { c: C.red }); });
  };
  F.balken = o => [[.05, 'wisch'], [.7, 'wisch'], ...(o.luecke ? [[1.7, 'dumpf']] : [])];

  // Sparschwein leert sich: von, minus, monate
  S.konto = (D, t, d, o) => {
    const von = o.von, mi = o.minus, last = von / mi, n = o.mit ? 0 : clamp((t - .5) / Math.max(1, d - 1.4)) * Math.min(o.monate || 99, last), v = Math.max(0, von - mi * n);
    D.on(-.2, .4, () => D.grass()); const k = lerp(.72, 1.12, v / von);
    D.on(-.1, .7, () => D.at(400, 1230, 1.5 * k, Math.sin(t * 5) * 2, () => { D.shape(ell(0, 0, 150, 108), { fill: C.pink, c: C.pink, curve: 1, w: 9 }); D.shape(ell(148, -4, 34, 40), { fill: C.pink, c: C.pink, curve: 1 }); for (const x of [-74, 66]) D.line([[x, 92], [x, 138]], { c: C.pink, w: 26 }); D.shape([[70, -96], [112, -150], [128, -82]], { fill: C.pink, c: C.pink }); D.fill(ell(92, -34, 11), C.ink, { gap: 5 }); D.line(v > 0 ? arc(108, 6, 24, 40, 150) : arc(108, 44, 24, 220, 320), { c: C.red, w: 8, curve: 1 }); D.line([[-40, -106], [30, -108]], { w: 12 }); D.line([[-150, -20], [-180, -44], [-172, -8], [-198, -24]], { c: C.pink, w: 9, curve: 1 }); }));
    if (v > 0 && t > .5 && !o.mit) for (let i = 0; i < 3; i++) { const q = (t * .9 + i / 3) % 1; D.coin(470 + q * 480, 1040 - Math.sin(q * 3) * 170 + q * 150, 34); }
    D.on(.1, .4, () => { D.text(eur(v), 540, 800, 128, { c: v < 1 ? C.red : C.ink, font: MONO, max: 860 }); D.text(o.mit ? (o.label || 'mit Backup') : 'Monat ' + Math.max(1, Math.ceil(n)), 540, 904, 52, { box: v < 1 ? C.red : C.sun, c: v < 1 ? C.white : C.ink }); });
  };
  F.konto = o => o.mit ? [[.1, 'ding']] : [[.6, 'muenze'], [1.1, 'muenze'], [1.6, 'muenze'], [2.1, 'muenze'], [2.6, 'muenze']];

  // Große Zahl mit Kringel
  S.zahl = (D, t, d, o) => {
    D.pop(-.1, 540, 1060, () => D.text(o.v, 0, 0, 250, { max: 800, c: o.rot ? C.red : C.ink })); D.on(.5, .8, () => D.line([...ell(540, 1062, 470, 210, 22, -2), ...ell(540, 1062, 488, 226, 22, -2).slice(0, 5)], { c: o.kreis || C.red, w: 15, curve: 1 }));
    if (o.sub) D.on(.8, .3, () => D.text(o.sub, 540, 1345, 54, { max: 860, wt: 800, box: C.sun })); if (o.icon) D.pop(1, 860, 815, () => D.at(0, 0, .85, 8, () => I[o.icon](D)));
  };
  F.zahl = o => [[0, 'dumpf'], [.5, 'strich'], ...(o.icon ? [[1, 'plopp']] : [])];

  // Checkliste: items = [['v'|'x'|'?', 'Text']]
  S.liste = (D, t, d, o) => {
    const n = o.items.length, gap = Math.min(170, 640 / n), top = 1090 - (n - 1) * gap / 2, st = Math.min(1.1, (d - 1) / n);
    D.on(-.2, .7, () => { D.paper(540, 1080, 880, n * gap + 130); for (let i = 0; i < 5; i++) D.line(ell(260 + i * 140, 1080 - n * gap / 2 - 66, 13, 24, 8), { closed: 1, curve: 1, w: 7, c: C.grey }); });
    o.items.forEach(([k, s], i) => { const y = top + i * gap, t0 = .25 + i * st; D.on(.1 + i * .06, .3, () => { D.shape(rect(150, y - 40, 80, 80), { w: 8 }); }); D.on(t0, .25, () => D.text(s, 268, y + 3, 56, { align: 'left', max: 660, wt: 800 })); D.on(t0 + .15, .35, () => k === 'v' ? D.tick(188, y - 4, 40) : k === 'x' ? D.cross(190, y, 32) : D.text('?', 190, y + 4, 80, { c: C.red })); });
  };
  F.liste = (o, d) => o.items.map((_, i) => [.35 + i * Math.min(1.1, (d - 1) / o.items.length), 'haken']);

  // Behauptung auf Zettel + Stempel
  S.stempel = (D, t, d, o) => {
    D.on(-.3, .7, () => D.at(540, 1080, 1, -2, () => { D.paper(0, 0, 840, 520); const L = o.text.split('|'); L.forEach((s, i) => D.text(s, 0, (i - (L.length - 1) / 2) * 104 - 20, 88, { font: KID, c: C.sky, max: 760 })); }));
    const p = (t - (o.at || 1)) / .22; if (p > 0) { const k = lerp(2.6, 1, out(p)), c = o.ok ? C.green : C.red; D.at(600, 1240, k, -12, () => { D.line(rect(-280, -74, 560, 148), { closed: 1, c, w: 16 }); D.text(o.s || (o.ok ? 'STIMMT' : 'STIMMT NICHT'), 0, 4, 82, { c, max: 500 }); }); }
  };
  F.stempel = o => [[0, 'strich'], [(o.at || 1) + .14, 'stempel']];

  // Vertrag mit Lupe
  S.vertrag = (D, t, d, o) => {
    D.on(-.3, .8, () => { D.paper(500, 1100, 600, 760); D.text(o.titel || 'Vertrag', 500, 800, 60, { max: 540 }); });
    (o.zeilen || ['', '', '', '']).forEach((z, i) => D.on(.1 + i * .15, .4, () => { const y = 910 + i * 118; if (z) { D.text(z, 240, y, 46, { align: 'left', max: 510, wt: 800 }); D.line([[240, y + 42], [750, y + 42]], { c: C.line, w: 6 }); } else { D.line([[240, y], [740, y]], { c: C.line, w: 10 }); D.line([[240, y + 44], [640, y + 44]], { c: C.line, w: 10 }); } }));
    const q = inout((t % 5) / 2.5 > 1 ? 2 - (t % 5) / 2.5 : (t % 5) / 2.5), lx = 760 + Math.sin(t * 1.3) * 50, ly = lerp(900, 1290, q);
    if (o.lupe !== 0) D.on(.4, .5, () => { D.line([[lx + 78, ly + 78], [lx + 190, ly + 196]], { c: C.brown, w: 34 }); D.line(ell(lx, ly, 112), { closed: 1, curve: 1, c: C.ink, w: 18 }); D.line(arc(lx, ly, 78, 190, 250), { c: C.sky, w: 9, curve: 1 }); });
    if (o.marke) D.on(1, .5, () => D.line(ell(490, 910 + (o.marke - 1) * 118, 300, 56, 18, -2), { closed: 1, curve: 1, c: C.red, w: 11 }));
  };
  F.vertrag = o => [[0, 'strich'], ...(o.marke ? [[1, 'strich']] : [])];

  // Kalender blättert
  S.kalender = (D, t, d, o) => {
    D.on(-.3, .7, () => { D.shape(rect(230, 800, 620, 600), { w: 11 }); D.shape(rect(230, 800, 620, 150), { fill: C.red, c: C.red, w: 11 }); for (const x of [360, 540, 720]) D.line([[x, 760], [x, 840]], { w: 18, c: C.grey }); });
    const n = clamp((t - .4) / Math.max(1, d - 2)) * (o.n || 6), i = Math.min(o.n || 6, Math.floor(n) + 1), f = n % 1;
    D.on(0, .2, () => { D.text(i, 540, 1140, 270, {}); D.text(o.label || 'Monate', 540, 1318, 72, { wt: 800, max: 560 }); });
    if (n < (o.n || 6) && t > .4) { const k = 1 - f; D.at(540, 950, 1, 0, () => { D.x.save(); D.x.transform(1, 0, (1 - k) * .3, Math.max(.02, k), 0, 0); D.shape(rect(-300, 6, 600, 430), { w: 8 }); D.x.restore(); }); }
    if (o.warn) D.on(d - 1.4, .5, () => D.line(ell(540, 1190, 250, 215, 20), { closed: 1, curve: 1, c: C.red, w: 16 }));
  };
  F.kalender = (o, d) => { const n = Math.min(8, o.n || 6); return Array.from({ length: n }, (_, i) => [.4 + (i + .8) * Math.max(1, d - 2) / n, 'blatt']); };

  // Notfallordner füllt sich
  S.ordner = (D, t, d, o) => {
    const it = o.items || ['Kontakte', 'Verträge', 'Konten', 'Vollmachten'];
    it.forEach((s, i) => { const t0 = .3 + i * Math.min(.9, Math.max(.6, d - 1.7) / it.length), p = (t - t0) / .8; if (p <= 0) return; const q = inout(p), a = -8 + i * 6; D.at(lerp(i % 2 ? 1150 : -80, 540 + (i - (it.length - 1) / 2) * 40, q), lerp(780, 1090 - (it.length - i) * 61, q), 1, lerp(a * 4, a * .15, q), () => { D.paper(0, 60, 560, 420, { w: 8 }); D.text(s, 0, -119, 40, { max: 500 }); }); });
    D.on(-.3, .7, () => { D.shape([[190, 1060], [890, 1060], [860, 1440], [220, 1440]], { fill: C.red, c: C.red, w: 12 }); D.shape(rect(330, 1150, 420, 170), { w: 9 }); D.text('Wenn Papa', 540, 1206, 58, { font: KID, c: C.sky }); D.text('ausfällt', 540, 1266, 58, { font: KID, c: C.sky }); });
  };
  F.ordner = (o, d) => (o.items || [1, 2, 3, 4]).map((_, i, a) => [.4 + i * Math.min(.9, Math.max(.6, d - 1.7) / a.length), 'blatt']);

  S.handy = (D, t, d, o) => {
    const m = o.m || 'check';
    D.on(-.3, .7, () => { D.shape(rect(310, 730, 460, 770), { w: 17 }); D.line([[480, 768], [600, 768]], { w: 10 }); });
    if (m === 'check') { D.on(.1, .3, () => D.text('Backup-Check', 540, 836, 46, {})); ['Kinder', 'Einkommen', 'BU', 'Risikoleben', 'Ergebnis'].forEach((s, i) => { const t0 = .3 + i * .42, y = 918 + i * 96; D.on(t0, .3, () => { D.shape(rect(350, y - 36, 380, 74), { c: C.line, w: 6 }); D.text(s, 376, y + 2, 38, { align: 'left', wt: 800 }); D.tick(680, y - 4, 20); }); }); D.on(2.5, .3, () => D.text('5 Minuten', 540, 1418, 44, { box: C.sky, c: C.white })); }
    if (m === 'ergebnis') { D.on(.1, .3, () => D.text('Deine Lücke', 540, 860, 50, {})); D.on(.5, .4, () => D.text(o.v || '−?.??? €', 540, 985, 92, { c: C.red, max: 400 })); [['Einkommen', 0], ['Gesundheit', 1], ['Familie', 0]].forEach(([s, k], i) => D.on(.9 + i * .3, .3, () => { const y = 1130 + i * 100; D.text(s, 350, y, 42, { align: 'left', wt: 800 }); k ? D.tick(690, y, 24) : D.cross(694, y, 20); })); }
    if (m === 'anruf') { D.on(.1, .5, () => { D.cross(540, 1070, 90); D.text('Kein', 540, 1240, 56, {}); D.text('Nachtelefonieren', 540, 1308, 50, { max: 400 }); D.at(540, 900, .6, Math.sin(t * 30) * 6, () => D.line([[-90, 0], [-70, -50], [70, -50], [90, 0]], { w: 34, c: C.ink })); }); }
    if (m === 'text') (o.zeilen || []).forEach((s, i) => D.pop(.3 + i * Math.min(1, (d - 1) / o.zeilen.length), i % 2 ? 560 : 520, 880 + i * 140, () => D.text(s, 0, 0, 40, { box: i % 2 ? C.sun : C.sky, c: i % 2 ? C.ink : C.white, max: 360, r: 24 })));
    D.on(.1, .6, () => D.person(o.who || 'papa', 140, Y + 40, .92, { armR: 30 + Math.sin(t * 5) * 8, look: 1, talk: 1, mood: m === 'ergebnis' ? 'staun' : 'froh' }));
  };
  F.handy = o => o.m === 'ergebnis' ? [[.5, 'dumpf'], [.9, 'tick'], [1.2, 'tick'], [1.5, 'tick']] : o.m === 'anruf' ? [[.2, 'strich']] : [0, 1, 2, 3, 4].map(i => [.35 + i * .42, 'tick']);

  // Waage: o.l / o.r = [Icon, Text], o.tilt < 0: links schwerer
  S.waage = (D, t, d, o) => {
    const a = (o.tilt ?? -12) * out((t - .7) / .9) + Math.sin(t * 3) * 1.2, r = a * Math.PI / 180, L = 320, px = 540, py = 900;
    D.on(-.3, .7, () => { D.line([[540, 900], [540, 1420]], { c: C.brown, w: 24 }); D.line([[400, 1430], [680, 1430]], { c: C.brown, w: 28 }); D.line([[px - Math.cos(r) * L, py - Math.sin(r) * L], [px + Math.cos(r) * L, py + Math.sin(r) * L]], { c: C.brown, w: 20 }); });
    [[-1, o.l], [1, o.r]].forEach(([s, [ic, tx]], i) => D.on(i * .3, .6, () => { const x = px + s * Math.cos(r) * L, y = py + s * Math.sin(r) * L; D.line([[x, y], [x - 120, y + 260]], { w: 7 }); D.line([[x, y], [x + 120, y + 260]], { w: 7 }); D.line(arc(x, y + 256, 145, 0, 180, 9, 52), { w: 12, curve: 1 }); D.at(x, y + 160, .95, 0, () => I[ic](D)); D.text(tx, x, y + 372, 46, { max: 410, box: C.sun }); }));
  };
  F.waage = () => [[0, 'strich'], [.8, 'dumpf']];

  // Schlucht = Lücke; o.brett legt das Backup darüber
  S.schlucht = (D, t, d, o, s) => {
    const p = o.brett ? out((t - .6) / .7) : 0;
    D.on(-.3, .7, () => { D.line([[-20, 1250], [330, 1250], [350, 1560]], { c: C.green, w: 18 }); D.line([[1100, 1250], [750, 1250], [730, 1560]], { c: C.green, w: 18 }); D.sun(910, 790, .5); });
    if (!o.brett) { D.on(.7, .5, () => { D.line([[372, 1300], [708, 1300]], { c: C.red, w: 9 }); D.text(o.v || 'Lücke', 540, 1370, 82, { c: C.red, max: 330 }); }); }
    if (p > 0) D.at(540, lerp(700, 1244, p), 1, (1 - p) * 18, () => { D.shape(rect(-250, -22, 500, 46), { fill: C.sun, c: C.orange, w: 9 }); D.text('BACKUP', 0, 78, 54, {}); });
    const g = o.brett ? inout((t - 1.5) / Math.max(1, d - 2)) : 0;
    D.on(-.1, .6, () => D.person('mira', 890, 1246, 1.05, { armL: 40, armR: o.brett ? 60 : 10, look: -1, mood: o.brett ? 'froh' : 'staun', talk: s === 'kind' })); D.on(-.1, .6, () => D.person('papa', lerp(170, 640, g), 1246 - (g > 0 && g < 1 ? 12 : 0), .92, { walk: g > 0 && g < 1, armR: 28, look: 1, mood: o.brett ? 'froh' : 'sorge', talk: s !== 'kind' }));
  };
  F.schlucht = o => o.brett ? [[.5, 'wisch'], [1.2, 'dumpf'], [d1, 'ding']] : [[.1, 'strich'], [.7, 'dumpf']]; const d1 = 2.6;

  S.uhr = (D, t, d, o) => {
    D.on(-.3, .8, () => { D.shape(ell(540, 1060, 330), { c: C.ink, curve: 1, w: 18 }); for (let i = 0; i < 12; i++) { const a = i * .5236; D.line([[540 + Math.sin(a) * 282, 1060 - Math.cos(a) * 282], [540 + Math.sin(a) * 306, 1060 - Math.cos(a) * 306]], { w: 13 }); } });
    const h = (o.std || 3) * inout((t - .4) / Math.max(1, Math.min(2.2, d - 1))); if (h > .05) { D.fill([[540, 1060], ...arc(540, 1060, 262, -90, -90 + h * 30, 12)], o.c || C.red, { gap: 15 }); }
    const a = h * .5236; D.on(0, .4, () => { D.line([[540, 1060], [540, 850]], { w: 16 }); D.line([[540, 1060], [540 + Math.sin(a) * 220, 1060 - Math.cos(a) * 220]], { w: 20 }); }); D.on(.6, .4, () => D.text(o.label || '3 Stunden', 540, 1452, 66, { box: C.sun, max: 860 }));
  };
  F.uhr = (o, d) => [.4, .8, 1.2, 1.6, 2].filter(x => x < d - .6).map(x => [x, 'tick']);

  // Wasserhahn = Einkommen; o.zu dreht ab
  S.hahn = (D, t, d, o) => {
    const zu = o.zu ? clamp((t - 1) / .6) : 0;
    D.on(-.3, .7, () => { D.line([[-20, 860], [360, 860], [440, 880], [450, 960]], { c: C.grey, w: 62, curve: 1 }); D.at(300, 800, 1, zu * 90, () => { D.line([[-74, -34], [74, -34]], { c: C.red, w: 28 }); D.line([[0, -34], [0, 20]], { c: C.red, w: 18 }); }); D.text(o.label || 'Gehalt', 180, 862, 58, { c: C.white, max: 260 }); D.shape([[300, 1230], [610, 1230], [570, 1440], [340, 1440]], { fill: C.sky, c: C.sky, w: 11, gap: 17 }); D.text(o.eimer || 'Familie', 455, 1340, 58, { box: C.white, max: 200 }); });
    for (let i = 0; i < 5; i++) { const q = (t * 1.1 + i / 5) % 1; if (t - q / 1.1 < (o.zu ? 1.2 : 99) && t > .2) D.coin(452, 1000 + q * q * 240, 30); }
    if (o.kosten !== 0) ['Miete', 'Kita', 'Essen'].forEach((s, i) => D.on(.4 + i * .3, .5, () => { D.arrow([620, 1290 + i * 50], [760, 1140 + i * 130], { c: C.red, bend: 10 }); D.text(s, 870, 1140 + i * 130, 54, { max: 200 }); }));
  };
  F.hahn = o => [[.3, 'muenze'], [.7, 'muenze'], ...(o.zu ? [[1.1, 'quietsch'], [1.7, 'dumpf']] : [[1.1, 'muenze'], [1.5, 'muenze']]) ];

  // Fortschrittsbalken: items = [[Text, Prozent]]
  S.laden = (D, t, d, o) => {
    D.on(-.3, .7, () => { D.shape(rect(140, 760, 800, 560), { w: 16 }); D.shape([[70, 1330], [1010, 1330], [960, 1410], [120, 1410]], { c: C.ink, w: 14, fill: C.grey }); });
    o.items.forEach(([s, v], i) => { const y = 860 + i * (440 / o.items.length), t0 = .2 + i * Math.min(1, (d - 1.2) / o.items.length); D.on(t0, .2, () => { D.text(s, 200, y, 50, { align: 'left', max: 470 }); const p = out((t - t0 - .1) / .8); D.line(rect(200, y + 36, 515, 46), { closed: 1, w: 7 }); if (v) D.fill(rect(204, y + 40, 507 * v / 100 * p, 38), C.green, { gap: 12 }); D.text(Math.round(v * p) + ' %', 895, y + 62, 48, { align: 'right', c: v ? C.ink : C.red, font: MONO }); }); });
  };
  F.laden = (o, d) => o.items.map(([, v], i) => [.6 + i * Math.min(1, (d - 1.2) / o.items.length), v ? 'ding' : 'dumpf']);

  // Zwei Dinge nebeneinander: l/r = [Icon, Text]; w = 'l'|'r' bekommt Haken
  S.vs = (D, t, d, o) => {
    [[290, o.l, 0], [790, o.r, .6]].forEach(([x, [ic, tx, k], t0]) => { D.pop(t0, x, 1020, () => D.at(0, Math.sin(t * 2.4 + x) * 9, 1.75, 0, () => I[ic](D))); D.on(t0 + .3, .3, () => D.text(tx, x, 1312, 52, { max: 430, box: C.sun })); if (k) D.on(t0 + .7, .4, () => k === 'v' ? D.tick(x, 1414, 40) : D.cross(x, 1414, 34)); });
    D.on(.3, .5, () => D.line([[540, 780], [540, 1420]], { c: C.line, w: 8 }));
  };
  F.vs = () => [[.05, 'plopp'], [.65, 'plopp'], [1.4, 'haken']];

  // Jobwechsel: Papa läuft von A nach B, der Zettel bleibt
  S.job = (D, t, d, o) => {
    const g = inout((t - .6) / Math.max(1.2, d - 1.6)), b = (x, l, c) => { D.shape(rect(x - 150, 960, 300, 480), { fill: c, c, w: 11, gap: 22 }); for (const i of [0, 1]) for (const j of [0, 1, 2]) D.shape(rect(x - 100 + i * 120, 1080 + j * 110, 70, 64), { w: 6 }); D.text(l, x, 1010, 48, { box: C.white, max: 240 }); };
    D.on(-.3, .7, () => { D.grass(); b(200, 'Alter Job', C.grey); b(880, 'Neuer Job', C.sky); }); D.pop(.2, 250, 860, () => D.at(0, 0, 1, -6, () => { D.paper(0, 0, 220, 130, { w: 8 }); D.text(o.zettel || 'Firmen-BU', 0, 0, 42, { max: 190 }); })); if (g > .8) D.on(d - 1.2, .4, () => D.text('?', 900, 860, 170, { c: C.red }));
    D.on(-.1, .6, () => D.person('papa', lerp(370, 690, g), Y, 1.05, { walk: g > 0 && g < 1, look: 1, armR: 14, mood: g > .9 ? 'staun' : 'froh', hold: () => D.at(20, 60, .55, 0, () => I.koffer(D)) }));
  };
  F.job = () => [[.2, 'plopp'], [.7, 'tick'], [1.05, 'tick'], [1.4, 'tick'], [1.75, 'tick']];

  // Papa auf dem Sofa, Kind bringt Tee
  S.sofa = (D, t, d, o, s) => {
    D.on(-.3, .8, () => { D.line([[40, Y], [1040, Y]], { c: C.brown, w: 10 }); D.shape(rect(80, 1130, 640, 220), { fill: C.orange, c: C.orange, w: 12, gap: 18 }); D.shape(rect(50, 1080, 110, 290), { fill: C.orange, c: C.orange, w: 12 }); D.shape(rect(640, 1080, 110, 290), { fill: C.orange, c: C.orange, w: 12 }); D.shape(rect(740, 760, 230, 200), { fill: C.sky, c: C.brown, w: 13, gap: 24 }); });
    D.on(0, .6, () => { D.at(250, 1130, .98, -74 + Math.sin(t * 1.4) * 1.5, () => D.person('papa', 0, 330, 1.05, { mood: o.mood || 'neutral', talk: s !== 'kind' && o.talk })); D.shape([[260, 1120], [610, 1110], [650, 1350], [250, 1350]], { fill: C.green, c: C.green, w: 10, gap: 18 }); });
    const g = out((t - .3) / 1.4); D.on(-.1, .5, () => D.person('mira', lerp(1010, 850, g), Y, 1.35, { walk: g > .02 && g < .95, armL: 18, look: -1, talk: s === 'kind' })); D.on(0, .5, () => D.at(lerp(860, 700, g), 1040, .7, 0, () => I.tasse(D)));
    if (o.herz) D.pop(1.4, 470, 880, () => I.herz(D));
  };
  F.sofa = o => [[.05, 'strich'], [.5, 'tick'], [.8, 'tick'], [1.1, 'tick'], ...(o.herz ? [[1.4, 'plopp']] : [])];

  S.baby = (D, t, d, o, s) => {
    D.on(-.3, .9, () => deco(D)); D.on(-.1, .7, () => D.person('papa', 230, Y, 1.25, { mood: 'froh', armR: 12, look: 1, talk: s !== 'kind' })); D.on(.1, .7, () => D.person('mama', 870, Y, 1.25, { armL: 12, look: -1 }));
    D.on(.2, .7, () => { const w = Math.sin(t * 2) * 10; D.at(550 + w, 1300, 1.25, 0, () => { D.baby(-10, -70, 1.25); D.shape([[-130, -50], [130, -50], [90, 60], [-90, 60]], { fill: C.sky, c: C.sky, w: 10 }); D.line(arc(-20, -50, 110, 180, 285, 8), { c: C.sky, w: 12, curve: 1 }); for (const x of [-66, 66]) D.shape(ell(x, 90, 24), { c: C.ink, curve: 1, w: 9 }); D.line([[128, -50], [172, -110]], { w: 11 }); }); });
    D.pop(.9, 550, 900, () => D.at(0, 0, .8, 0, () => I.herz(D)));
  };
  F.baby = () => [[.05, 'strich'], [.9, 'plopp'], [1.4, 'ding']];

  // Brief mit Wert
  S.brief = (D, t, d, o) => {
    const p = out((t - .5) / .9); D.on(-.3, .6, () => D.shape(rect(220, 1120, 640, 340), { w: 12, fill: C.sun, c: C.orange, gap: 20 }));
    if (p > 0) D.at(540, lerp(1240, 960, p), 1, -1, () => { D.paper(0, 0, 580, 460, { w: 9 }); D.text(o.titel || 'Renteninformation', 0, -160, 54, { max: 520 }); D.line([[-230, -100], [230, -100]], { c: C.line, w: 7 }); D.text(o.zeile || 'volle Erwerbsminderung', 0, -40, 42, { max: 520, wt: 800 }); D.text(o.v || '?.??? €', 0, 60, 100, { font: MONO, max: 500, c: C.red }); });
    D.on(-.1, .5, () => { D.shape([[220, 1190], [540, 1330], [860, 1190], [860, 1460], [220, 1460]], { w: 12, fill: C.sun, c: C.orange, gap: 20 }); });
    D.on(1.6, .5, () => D.line(ell(540, 1022, 260, 82, 18), { closed: 1, curve: 1, c: C.red, w: 12 }));
  };
  F.brief = () => [[.4, 'blatt'], [1.6, 'strich']];

  S.held = (D, t, d, o, s) => {
    const f = o.fliegt; D.on(-.3, .8, () => { if (f) { D.cloud(190, 1180, 1.1); D.cloud(860, 1400, 1.2); D.sun(900, 800, .6); } else deco(D); });
    D.on(-.1, .7, () => D.at(540, f ? 1375 + Math.sin(t * 2.4) * 26 : Y, 1, f ? 14 + Math.sin(t * 2) * 3 : 0, () => { const w = Math.sin(t * 7) * 22; D.at(0, 0, 1.44, 0, () => D.shape([[-54, -362], [54, -362], [124 + w, -90], [44 + w, -118], [-20 + w, -84], [-108 + w * .6, -104]], { fill: C.red, c: C.red, w: 9 })); D.person('papa', 0, 0, 1.22, { mood: o.mood || 'froh', armL: o.mood === 'sorge' ? -40 : 14, armR: f ? 78 : o.mood === 'sorge' ? -40 : 14, talk: s !== 'kind' }); }));
    if (o.kind) D.on(.2, .6, () => D.person('mira', 890, Y, 1.25, { armL: 58, armR: 58, hop: 1, talk: s === 'kind', look: -1 }));
  };
  F.held = () => [[.1, 'wisch'], [.7, 'ding']];

  // Weg mit Stationen
  S.weg = (D, t, d, o) => {
    const n = o.marks.length, X = i => 170 + i * (740 / Math.max(1, n - 1)), g = clamp(t / Math.max(1, d - .8)) * (n - 1); D.on(-.3, .8, () => { D.line([[0, 1370], [270, 1340], [540, 1380], [810, 1350], [1080, 1370]], { c: C.brown, w: 26, curve: 1 }); D.sun(900, 800, .55); D.cloud(260, 820, .8); });
    o.marks.forEach((m, i) => { const [a, b] = m.split('|'); if (g >= i - .4) D.on(Math.max(0, (i - .4) * (d - .8) / Math.max(1, n - 1)), .4, () => { D.line([[X(i), 1450], [X(i), 1530]], { c: C.brown, w: 12 }); D.text(a, X(i), 1450, 46, { box: i === o.rot ? C.red : C.sun, c: i === o.rot ? C.white : C.ink, max: 220 }); if (b) D.text(b, X(i), 1534, 38, { max: 740 / n + 30, wt: 800, box: C.white }); }); });
    D.on(-.1, .6, () => D.person(o.who || 'papa', 170 + g * 740 / Math.max(1, n - 1), 1364, 1.15, { walk: g < n - 1, look: 1, mood: o.rot !== undefined && Math.round(g) === o.rot ? 'staun' : 'froh', armR: 10 }));
  };
  F.weg = (o, d) => o.marks.map((_, i) => [Math.max(.1, (i - .4) * (d - .8) / Math.max(1, o.marks.length - 1)), 'plopp']);

  S.familie = (D, t, d, o, s) => { D.on(-.3, .9, () => deco(D)); [['papa', 190, 1.2], ['mira', 415, 1.25], ['ben', 625, 1.25], ['mama', 860, 1.2]].forEach(([w, x, k], i) => D.on(-.1 + i * .1, .6, () => D.person(w, x, Y, k, { armL: i ? 24 : -20, armR: i < 3 ? 24 : -20, hop: o.hop, talk: s === 'kind' ? i === 1 : i === 0, mood: o.mood }))); D.pop(.7, 540, 850, () => I.herz(D)); };
  F.familie = () => [[.05, 'strich'], [.7, 'plopp'], [1.1, 'ding']];

  // Rechnung untereinander: rows = [[Text, Wert]], sum = [Text, Wert]
  S.rechnung = (D, t, d, o) => {
    const n = o.rows.length, g = Math.min(130, 480 / n), y0 = 860, st = Math.min(.8, (d - 1.6) / n); D.on(-.3, .7, () => D.paper(540, 1105, 860, 730));
    o.rows.forEach(([a, b], i) => D.on(.15 + i * st, .3, () => { D.text(a, 160, y0 + i * g, 52, { align: 'left', wt: 800, max: 440 }); D.text(typeof b === 'number' ? eur(b) : b, 920, y0 + i * g, 54, { align: 'right', font: MONO, max: 330 }); }));
    if (o.sum) D.on(.3 + n * st, .5, () => { const y = y0 + n * g - 20; D.line([[160, y], [920, y]], { w: 11 }); D.text(o.sum[0], 160, y + 88, 60, { align: 'left', max: 400 }); D.text(typeof o.sum[1] === 'number' ? eur(o.sum[1]) : o.sum[1], 920, y + 88, 82, { align: 'right', c: o.sum[2] ? C.ink : C.red, max: 360 }); });
  };
  F.rechnung = (o, d) => { const st = Math.min(.8, (d - 1.6) / o.rows.length); return [...o.rows.map((_, i) => [.2 + i * st, 'tick']), [.4 + o.rows.length * st, 'dumpf']]; };

  // Bis zu 4 Icons mit Text: list = [[Icon, Text, 'v'|'x'?]]
  S.icons = (D, t, d, o) => {
    const n = o.list.length, two = n === 4, st = Math.min(1, (d - .8) / n);
    o.list.forEach(([ic, tx, k], i) => { const x = two ? (i % 2 ? 790 : 290) : 190 + i * (700 / Math.max(1, n - 1)), y = two ? 900 + (i >> 1) * 330 : 1030, z = two ? 1.02 : 1.2; if (n === 1) return; D.pop(.05 + i * st, x, y, () => D.at(0, Math.sin(t * 2.4 + i * 2) * 8, z, 0, () => I[ic](D))); D.on(.3 + i * st, .3, () => D.text(tx, x, y + (two ? 160 : 220), 44, { max: two ? 430 : 315, box: k === 'x' ? C.red : C.sun, c: k === 'x' ? C.white : C.ink })); });
  };
  F.icons = (o, d) => o.list.map((_, i) => [.1 + i * Math.min(1, (d - .8) / o.list.length), 'plopp']);

  // Kind malt ein Bild
  S.malt = (D, t, d, o, s) => {
    D.on(-.3, .5, () => D.at(560, 1010, 1, -2, () => D.line(rect(-400, -270, 800, 540), { closed: 1, c: C.line, w: 9 }))); const e = Math.max(1.5, d - .8);
    D.on(.1, e * .4, () => D.house(740, 1250, .92, { smoke: 0 })); D.on(e * .3, e * .3, () => D.person('papa', 320, 1250, .76, { armR: 20, armL: 20 })); D.on(e * .5, e * .3, () => D.person('mira', 500, 1250, .84, { armR: 30, armL: 30 })); D.on(e * .75, e * .25, () => D.at(420, 830, .55, 0, () => I.herz(D)));
    const x = 500 + Math.sin(t * 3.3) * 220, y = 1130 + Math.sin(t * 8) * 70; D.at(x, y, 1.1, 0, () => I.stift(D)); if (o.label) D.pop(1, 540, 1420, () => D.text(o.label, 0, 0, 52, { font: KID, c: C.sky }));
  };
  F.malt = (o, d) => [0, .6, 1.2, 1.8, 2.4].filter(x => x < d - .5).map(x => [x, 'strich']);

  // ---------- Abschluss-Karten ----------
  S.cta = (D, t, d, o) => {
    const k = o.k, wort = { check: 'CHECK', ordner: 'ORDNER' }[k];
    if (wort) {
      D.on(-.3, .6, () => D.at(300, 1010, 1.5, -5 + Math.sin(t * 2) * 2, () => { if (k === 'ordner') I.ordner(D); else { D.shape(rect(-86, -150, 172, 310), { w: 11 }); D.text('Eure Lücke', 0, -92, 28, {}); D.text('−?.??? €', 0, -30, 38, { c: C.red, max: 145 }); D.tick(-10, 62, 32); } }));
      D.pop(.4, 730, 980, () => { D.shape([[-210, -110], [210, -110], [210, 80], [-60, 80], [-120, 150], [-110, 80], [-210, 80]], { w: 10 }); const n = Math.floor(clamp((t - .7) / .7) * wort.length); D.text(wort.slice(0, n) + (t % .6 < .3 ? '|' : ''), 0, -14, 92, { c: C.sky, max: 370 }); });
      D.on(1.3, .4, () => D.text('oder Link in der Bio', 540, 1330, 56, { box: C.sky, c: C.white }));
      D.on(1.6, .4, () => D.text(k === 'ordner' ? 'Gratis · ohne Anmeldung' : 'Kostenlos · 5 Minuten · ein Nein reicht', 540, 1428, 38, { font: MONO, max: 880 }));
    } else {
      if (k === 'teilen') D.at(lerp(250, 800, inout((t % 2.6) / 2.2)), 1020 - Math.sin((t % 2.6) / 2.6 * 3.1) * 130, 1.6, -14, () => { D.shape([[-110, 0], [110, -80], [20, 84], [-14, 26]], { w: 10 }); D.line([[110, -80], [-14, 26]], { w: 8 }); });
      else if (k === 'speichern') D.pop(.1, 540, 1040, () => D.at(0, Math.sin(t * 4) * 10, 1.6, 0, () => D.shape([[-80, -120], [80, -120], [80, 120], [0, 50], [-80, 120]], { fill: C.sky, c: C.sky, w: 11 })));
      else { D.on(-.2, .5, () => D.person('papa', 380, 1290, 1.02, { armR: 60 + Math.sin(t * 8) * 18, talk: 1 })); D.on(-.1, .5, () => D.person('mira', 690, 1290, 1.1, { armL: 50 + Math.sin(t * 8) * 18, armR: 50 })); }
      D.on(.8, .4, () => D.text({ teilen: 'Teilen', speichern: 'Speichern', folgen: '@backupyourlife folgen' }[k], 540, 1360, 60, { box: C.sky, c: C.white, max: 860 }));
    }
  };
  F.cta = o => (o.k === 'check' || o.k === 'ordner') ? [[0, 'ding'], [.4, 'plopp'], [.75, 'tick'], [.9, 'tick'], [1.05, 'tick'], [1.2, 'tick'], [1.35, 'tick']] : [[0, 'ding'], [.5, 'wisch']];
})(globalThis);
