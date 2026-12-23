// Geräusche und Musik werden berechnet – keine fremden Samples, keine Lizenzfragen
(function (G) {
  const B = G.BYL, SR = 44100, { rng } = B;
  const mk = (d, f) => { const n = Math.floor(d * SR), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = f(i / SR, i); return a; };
  const noise = (d, env, k, seed) => { const r = rng(seed); let l = 0, h = 0; return mk(d, t => { const w = r() * 2 - 1; l += k * (w - l); h += .02 * (l - h); return (l - h) * env(t); }); };
  const sin = (f, t) => Math.sin(6.28318 * f * t), ex = (t, k) => Math.exp(-t * k);
  const X = {
    plopp: mk(.16, t => sin(320 + 2600 * t, t) * ex(t, 26) * .5), tick: mk(.05, t => (sin(1900, t) + .5 * sin(3100, t)) * ex(t, 110) * .3),
    haken: noise(.22, t => (t < .07 ? 1 : t > .09 ? 1.3 : 0) * ex(t, 6) * .8, .5, 11), strich: noise(.5, t => (.5 + .5 * Math.sin(t * 58)) * Math.min(1, t * 20) * ex(t, 4) * .55, .42, 12),
    wisch: noise(.34, t => Math.sin(Math.min(1, t / .34) * 3.14) ** 2 * .5, .22, 13), blatt: noise(.2, t => Math.sin(Math.min(1, t / .2) * 3.14) * .5, .6, 14),
    ding: mk(1, t => (sin(1046.5, t) + .6 * sin(1568, t) + .25 * sin(3136, t)) * ex(t, 5) * .22), muenze: mk(.35, t => (t < .06 ? sin(1318, t) : sin(1760, t)) * ex(t, 11) * .28),
    dumpf: mk(.35, t => sin(110 - 90 * t, t) * ex(t, 11) * .8), quietsch: mk(.35, t => sin(900 + 260 * Math.sin(t * 22), t) * Math.sin(t / .35 * 3.14) * .13),
    stempel: (() => { const a = mk(.4, t => sin(85 - 60 * t, t) * ex(t, 12) * 1.1), n = noise(.4, t => ex(t, 40), .5, 15); for (let i = 0; i < a.length; i++) a[i] += n[i]; return a; })(),
  };
  // Ukulele-artige Zupfbegleitung (Karplus-Strong)
  const pluck = (f, d, seed) => { const N = Math.round(SR / f), r = rng(seed), b = Float32Array.from({ length: N }, () => r() * 2 - 1); for (let i = 1; i < N; i++) b[i] = .5 * b[i] + .5 * b[i - 1]; const o = new Float32Array(Math.floor(d * SR)); let p = 0; for (let i = 0; i < o.length; i++) { const q = (p + 1) % N; o[i] = b[p] * Math.min(1, (o.length - i) / 2000); b[p] = (b[p] + b[q]) * .4975; p = q; } return o; };
  const M = [[[60, 64, 67], [57, 60, 64], [65, 69, 72], [67, 71, 74]], [[65, 69, 72], [60, 64, 67], [62, 65, 69], [60, 64, 67]], [[62, 66, 69], [67, 71, 74], [69, 73, 76], [67, 71, 74]], [[67, 71, 74], [64, 67, 71], [60, 64, 67], [62, 66, 69]], [[57, 60, 64], [65, 69, 72], [60, 64, 67], [67, 71, 74]]], PAT = [[0, 2, 1, 2, 0, 2, 1, 2], [0, 1, 2, 1, 2, 1, 0, 1], [0, -1, 2, 1, -1, 2, 1, 2]], cache = {};
  const add = (o, a, t, g) => { let s = Math.round(t * SR), i = s < 0 ? -s : 0; for (; i < a.length && s + i < o.length; i++) o[s + i] += a[i] * g; };
  // voices: [Float32Array 44,1 kHz | null] je Beat
  B.mix = (tl, day = 1, voices = [], o = {}) => {
    const T = B.total(tl), out = new Float32Array(Math.ceil(T * SR));
    if (o.musik !== false) { const ch = M[day % M.length], pt = PAT[day % PAT.length], st = 60 / (96 + day % 5 * 5) / 2; for (let k = 0; k * st < T - .3; k++) { const c = ch[(k >> 3) % 4], n = pt[k % 8]; if (n >= 0) { const m = c[n] + (day % 2 ? 0 : 0), id = m; cache[id] = cache[id] || pluck(440 * 2 ** ((m - 69) / 12), 1.1, m); add(out, cache[id], k * st, .085); } if (k % 8 === 0) { const m = c[0] - 12; cache[m] = cache[m] || pluck(440 * 2 ** ((m - 69) / 12), 1.1, m); add(out, cache[m], k * st, .13); } } }
    for (const [t, n] of B.events(tl)) if (X[n]) add(out, X[n], t, .34);
    voices.forEach((v, i) => { if (!v || !tl[i]) return; let e = 0, c = 0; for (const s of v) if (Math.abs(s) > .02) { e += s * s; c++; } const g = c ? .17 / Math.sqrt(e / c) : 1; add(out, v, tl[i].t0 + tl[i].lead, g); });
    const f = SR * .6; for (let i = 0; i < f && i < out.length; i++) out[out.length - 1 - i] *= i / f; for (let i = 0; i < out.length; i++) out[i] = Math.tanh(out[i] * 1.1); return out;
  };
  B.SR = SR;
})(globalThis);
