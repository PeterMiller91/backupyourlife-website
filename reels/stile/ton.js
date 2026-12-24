// Musik und Geräusche, komplett berechnet (lizenzfrei). Jeder Stil hat seinen eigenen Sound.
export const SR = 44100;
const P2 = Math.PI * 2, ex = (t, k) => Math.exp(-t * k), sn = (f, t) => Math.sin(P2 * f * t), hz = m => 440 * 2 ** ((m - 69) / 12);
const rnd = s => () => { s = (s * 16807) % 2147483647; return s / 1073741823.5 - 1; };
const mk = (d, f) => { const a = new Float32Array(Math.floor(d * SR)); for (let i = 0; i < a.length; i++) a[i] = f(i / SR, i); return a; };
const nz = (d, env, lo, hi, seed) => { const r = rnd(seed); let l = 0, h = 0; return mk(d, t => { l += lo * (r() - l); h += hi * (l - h); return (l - h) * env(t); }); };
const sweep = (f0, f1, d, k, v) => { let ph = 0; return mk(d, t => { ph += P2 * (f1 + (f0 - f1) * ex(t, 18)) / SR; return Math.sin(ph) * ex(t, k) * v; }); };
const sum = (...a) => { const o = new Float32Array(Math.max(...a.map(x => x.length))); a.forEach(x => x.forEach((v, i) => o[i] += v)); return o; };
const sq = (f, t, w = .5) => ((f * t) % 1 < w ? 1 : -1);
export const X = {
  kick: sweep(170, 48, .4, 9, .95), snare: sum(nz(.22, t => ex(t, 20), .8, .1, 3), mk(.14, t => sn(190, t) * ex(t, 26) * .4)), hat: nz(.05, t => ex(t, 80) * .9, 1, .7, 5), clap: nz(.2, t => (t < .03 ? (t * 100 % 1) : 1) * ex(t, 24) * 1.2, .7, .25, 7), rim: mk(.05, t => (sn(1700, t) + sn(820, t)) * ex(t, 90) * .4), shaker: nz(.09, t => Math.sin(Math.min(1, t / .09) * 3.14) * .5, 1, .6, 9),
  plopp: mk(.16, t => sn(320 + 2600 * t, t) * ex(t, 24) * .55), tast: sum(nz(.05, t => ex(t, 90) * .9, .9, .3, 21), mk(.05, t => sn(520, t) * ex(t, 90) * .25)), wumm: sum(sweep(140, 42, .5, 7, .9), nz(.2, t => ex(t, 30) * .5, .5, .1, 23)),
  ding: mk(1.1, t => (sn(1046.5, t) + .6 * sn(1568, t) + .25 * sn(3136, t)) * ex(t, 4.5) * .2), wusch: nz(.45, t => Math.sin(Math.min(1, t / .45) * 3.14) ** 2 * .8, .35, .05, 25), riss: nz(.4, t => (.5 + .5 * Math.sin(t * 160)) * ex(t, 5) * .8, .8, .2, 27),
  muenze: mk(.35, t => (t < .07 ? sq(988, t) : sq(1319, t)) * ex(t, 9) * .1), sprung: mk(.22, t => sq(280 + 1700 * t, t) * ex(t, 9) * .09), fall: mk(.8, t => sq(620 - 640 * t, t) * (1 - t / .8) * .1), aus: mk(1, t => sq([392, 330, 262, 196][Math.min(3, Math.floor(t / .22))], t) * ex(t % .22, 5) * .12), sieg: mk(1, t => sq([523, 659, 784, 1047, 1047][Math.min(4, Math.floor(t / .12))], t) * ex(Math.max(0, t - .48), 5) * .11), klotz: mk(.08, t => sq(180, t) * ex(t, 40) * .2),
  flatter: (() => { const c = nz(.028, t => ex(t, 150), .8, .3, 31), a = new Float32Array(Math.floor(.55 * SR)), r = rnd(33); for (let k = 0; k < 24; k++) { const s = Math.floor((k * .021 + (r() + 1) * .006) * SR); c.forEach((v, i) => { if (s + i < a.length) a[s + i] += v * (.55 + .3 * r()); }); } return a; })(),
  holz: sum(mk(.18, t => (sn(210, t) + .5 * sn(480, t)) * ex(t, 24) * .6), nz(.05, t => ex(t, 70) * .7, .6, .1, 35)), papier: nz(.28, t => Math.sin(Math.min(1, t / .28) * 3.14) * (.6 + .4 * Math.sin(t * 90)) * .6, .7, .25, 37), nachricht: mk(.3, t => (t < .08 ? sn(880, t) : sn(1175, t)) * ex(t % .08 + (t > .08 ? t - .08 : 0), 10) * .28), tief: mk(1.4, t => (sn(55 - 12 * t, t) + .3 * sn(82, t)) * ex(t, 2.4) * .8), herz: mk(.45, t => (sn(60, t) * ex(t, 16) + (t > .19 ? sn(52, t - .19) * ex(t - .19, 16) : 0)) * .9), puls: mk(.5, t => { const s = u => u < 0 ? 0 : (sn(62, u) + .7 * sn(124, u) + .45 * sn(248, u) * ex(u, 12) + .25 * sn(410, u) * ex(u, 30)) * ex(u, 15); return (s(t) + .75 * s(t - .2)) * .6; }), summ: mk(.5, t => (sq(110, t) * .05 + sq(116, t) * .05) * (1 - t / .5)), hoch: mk(1, t => sn(220 + 500 * t * t, t) * t * .12), kreide: nz(.6, t => (.55 + .45 * Math.sin(t * 46)) * Math.min(1, t * 14) * ex(t, 2.5) * .35, .6, .3, 39),
};
const cache = {}, ton = {
  klavier: f => mk(2.8, t => (sn(f, t) + .5 * sn(f * 2.001, t) * ex(t, 1.5) + .22 * sn(f * 3.003, t) * ex(t, 3) + .1 * sn(f * 4.01, t) * ex(t, 5)) * ex(t, 1.5) * Math.min(1, t * 160) * Math.min(1, (2.8 - t) * 6) * .5),
  zupf: f => { const N = Math.round(SR / f), r = rnd(Math.round(f)), b = Float32Array.from({ length: N }, r); for (let i = 1; i < N; i++) b[i] = .5 * b[i] + .5 * b[i - 1]; let p = 0; return mk(1.2, t => { const q = (p + 1) % N, v = b[p]; b[p] = (b[p] + b[q]) * .4975; p = q; return v * Math.min(1, (1.2 - t) * 20); }); },
  marimba: f => mk(.6, t => (sn(f, t) + .35 * sn(f * 3.93, t) * ex(t, 18)) * ex(t, 7) * .7), chip: f => mk(.17, t => sq(f, t, .25) * (1 - t / .17) * .28), chipbass: f => mk(.2, t => (4 * Math.abs(((f * t) % 1) - .5) - 1) * (1 - t / .2) * .8),
  epiano: f => mk(1.1, t => Math.sin(P2 * f * t + 1.6 * ex(t, 5) * sn(f * 2, t)) * ex(t, 2.8) * Math.min(1, t * 200) * .5), bass: f => mk(.42, t => Math.tanh((sn(f, t) + .4 * sn(2 * f, t)) * 1.6) * ex(t, 4.5) * Math.min(1, t * 300) * .75), flaeche: f => mk(2.4, t => (sn(f, t) + sn(f * 1.004, t) + .4 * sn(f * 2.002, t)) * Math.sin(Math.min(1, t / 2.4) * 3.14) * .22), stab: f => mk(.28, t => (((f * t) % 1) - .5 + ((f * 1.007 * t) % 1) - .5) * ex(t, 11) * .45), glocke: f => mk(1.6, t => (sn(f, t) + .5 * sn(2.76 * f, t) * ex(t, 5)) * ex(t, 3) * .4),
};
const note = (i, m) => cache[i + m] ??= ton[i](hz(m));
const add = (o, a, t, g) => { const s = Math.round(t * SR); for (let i = Math.max(0, -s); i < a.length && s + i < o.length; i++) o[s + i] += a[i] * g; };
// Optional: danach = zweite Musik ab Sekunde bis
// m: { bpm, akk: [[…]…], sp: {instr: ['Muster', Oktave, Lautstärke]}, dr: {kick:'x…'}, still: [[von, bis]], ab }
export function mische(T, m, sfx) {
  const o = new Float32Array(Math.ceil(T * SR));
  for (const [m0, von, bis] of m.danach ? [[m, 0, m.bis], [m.danach, m.bis, T]] : [[m, 0, T]]) spiele(o, m0, von, bis, T);
  for (const [t, n, g = 1] of sfx) { if (!X[n]) throw Error('Geräusch fehlt: ' + n); add(o, X[n], t, .5 * g); }
  const f = SR * .7; for (let i = 0; i < f; i++) o[o.length - 1 - i] *= i / f; for (let i = 0; i < o.length; i++) o[i] = Math.tanh(o[i] * 1.15); return o;
}
function spiele(o, m, von, bis, T) {
  const st = 60 / m.bpm / 4, still = t => (m.still || []).some(([a, b]) => t >= a - .01 && t < b - .01);
  for (let k = 0; von + k * st < Math.min(bis - .02, T - .25); k++) { const t = von + k * st + (k % 2 ? st * (m.swing || 0) : 0); if (still(t)) continue; const ak = m.akk[(k >> 4) % m.akk.length];
    for (const [i, [pat, okt, g]] of Object.entries(m.sp)) { const z = pat[k % pat.length], ins = i.replace(/\d$/, ''); if (z === '*') ak.forEach(n => add(o, note(ins, n + okt), t, g)); else if (z !== '.') add(o, note(ins, ak[+z % ak.length] + okt + (+z >= ak.length ? 12 : 0)), t, g); }
    for (const [i, [pat, g]] of Object.entries(m.dr || {})) if (pat[k % pat.length] === 'x' && t >= (m.ab || 0)) add(o, X[i], t, g); }
}
