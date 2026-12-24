// Ernste Musik für dramatische Reels: Moll, tiefe Töne, viel Luft. Ab der Lösung ("wende") wird sie wärmer.
// Reel: [Stimmung, Szene, ab der es heller wird ('cta' = erst beim Aufruf), Tonart in Halbtönen]
export const SERIE = { 3: ['uhr', 'cta', 0], 7: ['leise', 3, -2], 32: ['herz', 3, 0], 45: ['uhr', 3, 2], 60: ['herz', 3, -2], 67: ['leise', 2, 0], 87: ['leise', 3, 2], 94: ['uhr', 2, -2] };
export const SKIZZE = { 4: ['herz', 3, 0], 7: ['uhr', 'cta', -2], 12: ['leise', 2, 2], 16: ['herz', 2, -2], 18: ['uhr', 'cta', 2], 25: ['leise', 3, -2], 28: ['herz', 2, 2], 33: ['leise', 'cta', 0], 34: ['uhr', 2, 0], 36: ['leise', 2, -4] };
const MOLL = [[57, 60, 64], [53, 57, 60], [50, 53, 57], [52, 56, 59]], HELL = [[53, 57, 60], [55, 59, 62], [57, 60, 64], [60, 64, 67]];
const FL = { flaeche: ['*.......*.......', -12, .16], flaeche2: ['0.......0.......', -24, .2], flaeche3: ['1.......1.......', 0, .1] };
const ART = {
  herz: { bpm: 66, sp: { ...FL, klavier: ['0.......2.....1.', 0, .3], klavier2: ['....2.......1...', 12, .17] }, dr: { puls: ['x.......x.......', .6] } },
  uhr: { bpm: 60, sp: { ...FL, klavier: ['0.....1.....2...', 0, .28], klavier2: ['..........2.....', 12, .15] }, dr: { rim: ['x...x...x...x...', .22] } },
  leise: { bpm: 63, sp: { ...FL, klavier: ['0...1...2...1...', 0, .32], klavier2: ['0...............', -24, .25], klavier3: ['......2.......1.', 12, .13] }, dr: {} },
};
const VERSPIELT = /^(plopp|ding|muenze|hoch|snare|haken|kreide|rim|tast)$/;
export const duester = (L, plan, eps) => { for (const [nr, [art, szene, ton]] of Object.entries(plan)) { const r = L[nr - 1], p = r.proben, w = (szene === 'cta' ? p.at(-2) : p[szene]) + eps, cta = p.at(-2) + eps, tr = A => A.map(a => a.map(n => n + ton)), a = ART[art];
  r.musik = { ...a, akk: tr(MOLL), still: [[w - .6, w]], bis: w, danach: { bpm: 84, akk: tr(HELL), sp: { klavier: ['0.2.1.2.0.2.1.2.', 0, .2], flaeche: ['*.......*.......', 0, .1], bass: ['0.......0.....0.', -12, .22] }, dr: { shaker: ['....x.......x...', .15] } } };
  r.sfx = [[.02, 'tief', 1], ...r.sfx.filter(([t, n]) => !(t < w && n === 'snare')).map(([t, n, g = 1]) => [t, n, t < w && VERSPIELT.test(n) ? g * .4 : t < cta && n === 'ding' ? g * .6 : g]), ...p.slice(1, -2).map(x => x + eps).filter(x => x < w - .1).map(x => [x, 'tief', .55])]; r.ernst = art; } return L; };
