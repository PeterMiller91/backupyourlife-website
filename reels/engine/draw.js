// backupyourlife Reel-Engine · Wachsmal-Zeichner
// Läuft im Browser (Studio) und in Node (render.mjs). Alles ist eine reine Funktion der Zeit t.
(function (G) {
  const W = 1080, H = 1920, GROUND = 1440;
  const C = { red: '#E8412C', sun: '#FFC531', sky: '#2B59C3', ink: '#1A1A1A', brown: '#7A4A2B', skin: '#A86A44', green: '#7DB249',
    pink: '#D63C8C', purple: '#8B5FBF', orange: '#F08A24', grey: '#9A968D', line: '#BDB9AF', body: '#3A3835', white: '#FFFFFF' };
  const FACT = '"Bricolage Grotesque"', KID = '"Caveat Brush"', MONO = '"IBM Plex Mono"';
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const out = p => 1 - Math.pow(1 - clamp(p), 3);
  const inout = p => { p = clamp(p); return p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; };
  const back = p => { p = clamp(p); const c = 1.9; return 1 + (c + 1) * Math.pow(p - 1, 3) + c * Math.pow(p - 1, 2); };
  const rng = s => { s = (s * 2654435761) >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };

  const ell = (cx, cy, rx, ry = rx, n = 14, a0 = -1.2) => Array.from({ length: n }, (_, i) => { const a = a0 + i / n * Math.PI * 2; return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const arc = (cx, cy, r, a, b, n = 10, ry = r) => Array.from({ length: n + 1 }, (_, i) => { const k = (a + (b - a) * i / n) * Math.PI / 180; return [cx + Math.cos(k) * r, cy + Math.sin(k) * ry]; });
  const heart = (x, y, s) => Array.from({ length: 22 }, (_, i) => { const a = i / 22 * Math.PI * 2; return [x + s * 16 * Math.sin(a) ** 3 / 16, y - s * (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) / 16]; });

  class Pen {
    constructor(ctx, t) { this.x = ctx; this.t = t; this.P = 1; this.n = 0; this.texts = []; this.boil = Math.floor(t * 7) % 3; }
    rnd() { return rng((++this.n) * 131 + this.boil * 7919 + 17); }
    // Element zeichnet sich ab t0 in d Sekunden ein
    on(t0, d, fn, now = this.lt) { const P = this.P, n = this.n; this.P = P * clamp((now - t0) / d); this.n = Math.round(t0 * 997) + 1000; if (this.P > 0) fn(this.P); this.P = P; this.n = n + 1; }
    // Element ploppt auf (Skalierung um x,y)
    pop(t0, x, y, fn, now = this.lt) { const p = (now - t0) / .35; if (p <= 0) return; const n = this.n; this.n = Math.round(t0 * 991) + 5000; this.at(x, y, Math.max(.01, back(p)), 0, fn); this.n = n + 1; }
    at(x, y, s, r, fn) { const c = this.x; c.save(); c.translate(x, y); if (r) c.rotate(r * Math.PI / 180); if (s !== 1) c.scale(s, s); fn(); c.restore(); }
    path(pts, closed, curve, j) {
      const r = this.rnd(), c = this.x, q = pts.map(p => [p[0] + (r() - .5) * j, p[1] + (r() - .5) * j]);
      let len = 0; c.beginPath();
      if (curve) {
        const m = closed ? [...q, q[0], q[1]] : q; c.moveTo(m[0][0], m[0][1]);
        for (let i = 1; i < m.length - 1; i++) { c.quadraticCurveTo(m[i][0], m[i][1], (m[i][0] + m[i + 1][0]) / 2, (m[i][1] + m[i + 1][1]) / 2); len += Math.hypot(m[i][0] - m[i - 1][0], m[i][1] - m[i - 1][1]); }
        const e = m[m.length - 1]; if (!closed) c.lineTo(e[0], e[1]); len += 60;
      } else {
        const m = closed ? [...q, q[0]] : q; c.moveTo(m[0][0], m[0][1]);
        for (let i = 1; i < m.length; i++) {
          const a = m[i - 1], b = m[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.max(1, Math.round(L / 90)); len += L + 8;
          for (let s = 1; s <= k; s++) { const f = s / k, w = s === k ? 0 : j * .55; c.lineTo(lerp(a[0], b[0], f) + (r() - .5) * w, lerp(a[1], b[1], f) + (r() - .5) * w); }
        }
      }
      return len;
    }
    line(pts, o = {}) {
      const c = this.x, P = clamp(this.P * 1.5); if (P <= 0) return;
      c.save(); c.strokeStyle = o.c || C.ink; c.lineCap = c.lineJoin = 'round';
      for (let k = 0; k < (o.thin ? 1 : 2); k++) {
        c.lineWidth = (o.w || 9) * (k ? .7 : 1); c.globalAlpha = (o.a || 1) * (k ? .75 : .95);
        const L = this.path(pts, o.closed, o.curve, o.j ?? 5); if (P < 1) c.setLineDash([L * P, L * 2]); c.stroke();
      }
      c.restore();
    }
    // Schraffur wie mit Wachsmalstift ausgemalt
    fill(pts, col, o = {}) {
      const P = clamp(this.P * 2 - .7); if (P <= 0) return; const c = this.x, r = this.rnd();
      c.save(); this.path(pts, true, o.curve, 2); c.clip(); c.globalAlpha = .5 * P; c.fillStyle = col; c.fill();
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y] of pts) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      const R = Math.hypot(x1 - x0, y1 - y0) / 2 + 12, g = o.gap || 13, N = Math.ceil(2 * R / g);
      c.translate((x0 + x1) / 2, (y0 + y1) / 2); c.rotate((o.ang ?? -62) * Math.PI / 180); c.beginPath(); c.moveTo(-R, -R);
      for (let i = 0; i <= N * P; i++) c.lineTo(i % 2 ? -R : R, -R + i * g + (r() - .5) * g * .9);
      c.globalAlpha = o.a || .92; c.strokeStyle = col; c.lineWidth = g * .82; c.lineJoin = 'round'; c.stroke(); c.restore();
    }
    shape(pts, o = {}) { if (o.bg !== 0) { const c = this.x; c.save(); c.globalAlpha = clamp(this.P * 3); c.fillStyle = '#fff'; this.path(pts, true, o.curve, 0); c.fill(); c.restore(); } if (o.fill) this.fill(pts, o.fill, o); this.line(pts, { ...o, closed: true }); }
    text(s, x, y, size, o = {}) {
      if (this.P <= 0) return; const m = this.x.getTransform(); this.texts.push({ s: String(s), x, y, size, o, m, a: clamp(this.P * 2) * (o.a ?? 1) });
    }
    flush(c) {
      for (const q of this.texts) {
        const o = q.o; c.save(); c.setTransform(q.m); c.translate(q.x, q.y); if (o.rot) c.rotate(o.rot * Math.PI / 180);
        c.globalAlpha = q.a; let size = q.size; const f = z => `${o.font === KID || o.font === MONO ? (o.font === MONO ? 500 : 400) : (o.wt || 800)} ${z}px ${o.font || FACT}`;
        c.font = f(size); if (o.max) { const w = c.measureText(q.s).width; if (w > o.max) { size *= o.max / w; c.font = f(size); } }
        const w = c.measureText(q.s).width; c.textBaseline = 'middle'; c.textAlign = 'left';
        const x = o.align === 'left' ? 0 : o.align === 'right' ? -w : -w / 2;
        if (o.box) { c.fillStyle = o.box; const p = size * .32; c.beginPath(); c.roundRect(x - p, -size * .72, w + 2 * p, size * 1.4, o.r ?? size * .7); c.fill(); }
        c.fillStyle = o.c || C.ink; c.fillText(q.s, x, 0); c.restore();
      }
      this.texts = [];
    }

    // ---------- Figuren (Ursprung = Füße) ----------
    // o: mood froh|neutral|sorge|staun, talk, armL/armR in Grad (0 = waagerecht, 90 = oben), walk, sit
    person(who, x, y, s, o = {}) {
      const L = { papa: { hair: C.brown, top: C.sky, leg: C.ink, h: 1.18 }, mama: { hair: C.brown, dress: C.green, h: 1.08 }, mira: { hair: C.sun, dress: C.pink, h: .74 }, ben: { hair: C.orange, top: C.red, leg: C.sky, h: .7 }, max: { hair: C.ink, top: C.orange, leg: C.brown, h: 1.14 } }[who] || {};
      const t = this.t, bob = Math.sin(t * 3.2 + x) * 4, k = s * L.h, wk = o.walk ? Math.sin(t * 9) * 26 : 0, hop = o.hop ? -Math.abs(Math.sin(t * 6 + x)) * 46 : 0;
      this.at(x, y + hop, k, o.rot || 0, () => {
        const top = -330 + (o.walk ? Math.abs(wk) * .15 : 0), leg = L.leg || C.skin, lw = L.leg ? 24 : 13;
        const hip = -128, a = (d, sd) => { const r = d * Math.PI / 180; return [sd * (62 + Math.cos(r) * 118), top + 46 - Math.sin(r) * 118]; };
        for (const sd of [-1, 1]) { this.line([[sd * 27, hip], [sd * 30 + sd * wk, -8]], { c: leg, w: lw, j: 4 }); this.line([[sd * 30 + sd * wk, -5], [sd * 66 + sd * wk, -3]], { c: C.ink, w: 17, j: 4 }); }
        const arms = () => { for (const [sd, d] of [[-1, o.armL ?? -38], [1, o.armR ?? -38]]) {
          const h = a(d, sd), e = [sd * 62, top + 46]; this.line([e, [lerp(e[0], h[0], .5), lerp(e[1], h[1], .5) + 5], h], { c: L.top && who !== 'mira' ? L.top : C.skin, w: L.top ? 19 : 12, curve: 1, j: 4 });
          const r = Math.atan2(h[1] - e[1], h[0] - e[0]); for (const f of [-.6, 0, .6]) this.line([h, [h[0] + Math.cos(r + f) * 27, h[1] + Math.sin(r + f) * 27]], { c: C.skin, w: 7, j: 2, thin: 1 });
        } };
        arms();
        if (L.dress) this.shape([[-36, top + 14], [36, top + 14], [92, hip + 24], [-92, hip + 24]], { fill: L.dress, c: L.dress, w: 9 });
        else this.shape([[-60, top + 14], [60, top + 14], [64, hip + 16], [-64, hip + 16]], { fill: L.top, c: L.top, w: 9 });
        // Kopf
        const hy = top - 66 + bob * .5, tilt = (o.tilt || 0) + Math.sin(t * 1.7 + x) * 2;
        this.at(0, hy, 1, tilt, () => {
          if (who === 'mira' || who === 'mama') for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) this.line([[sd * (18 + i * 12), -72 + i * 9], [sd * (76 + i * 8), -18 + i * 10], [sd * (86 + i * 7), (who === 'mama' ? 92 : 66) + i * 4]], { c: L.hair, w: 14, curve: 1 });
          this.shape(ell(0, 0, 80, 78), { curve: 1, c: C.skin, w: 8 });
          if (who === 'mira' || who === 'mama') this.line([[-76, -22], [-48, -66], [0, -84], [48, -66], [76, -22], [30, -58], [-10, -64], [-52, -44]], { c: L.hair, w: 18, curve: 1 });
          else { const n = 11, h = []; for (let i = 0; i <= n; i++) { const g = (200 + i / n * 140) * Math.PI / 180; h.push([Math.cos(g) * 78, Math.sin(g) * 76]); h.push([Math.cos(g + .1) * 112, Math.sin(g + .1) * 110]); } this.line(h, { c: L.hair, w: 11, j: 8 }); }
          const lx = (o.look || 0) * 12, blink = (t + x * .013) % 3.4 < .12, m = o.mood || 'froh';
          for (const sd of [-1, 1]) blink ? this.line([[sd * 28 - 9 + lx, -10], [sd * 28 + 9 + lx, -10]], { w: 6, c: C.brown, thin: 1, j: 2 }) : this.fill(ell(sd * 28 + lx, -10, m === 'staun' ? 13 : 9, m === 'staun' ? 15 : 11, 8), C.ink, { gap: 5, curve: 1 });
          if (m === 'sorge') for (const sd of [-1, 1]) this.line([[sd * 14 + lx, -40], [sd * 42 + lx, -30]], { w: 6, c: L.hair, thin: 1, j: 2 });
          if (m === 'staun') for (const sd of [-1, 1]) this.line([[sd * 16 + lx, -40], [sd * 40 + lx, -42]], { w: 6, c: L.hair, thin: 1, j: 2 });
          const op = o.talk ? Math.abs(Math.sin(t * 13) * Math.sin(t * 7.3 + 1)) : 0;
          if (o.talk && op > .18) this.shape(ell(lx, 30, 22, 7 + op * 17, 10), { fill: C.red, c: C.red, w: 5, curve: 1, gap: 7, j: 2 });
          else if (m === 'staun') this.line(ell(lx, 34, 13, 16, 9), { closed: 1, curve: 1, c: C.red, w: 7, j: 2 });
          else if (m === 'sorge') this.line(arc(lx, 52, 26, 215, 325, 6, 17), { c: C.red, w: 8, curve: 1, j: 2 });
          else if (m === 'neutral') this.line([[lx - 22, 32], [lx + 22, 31]], { c: C.red, w: 8, j: 3 });
          else this.line(arc(lx, 12, 40, 20, 160, 8, 32), { c: C.red, w: 8, curve: 1, j: 2 });
        });
        if (o.hold) { const h = a(o.armR ?? -38, 1); this.at(h[0], h[1], 1 / L.h, 0, o.hold); }
      });
    }
    baby(x, y, s) { this.at(x, y, s, Math.sin(this.t * 2) * 3, () => { this.shape(ell(0, -10, 42, 40), { curve: 1, c: C.skin, w: 7 }); this.line([[-6, -52], [4, -66], [12, -52]], { c: C.brown, w: 7, curve: 1 }); for (const q of [-14, 14]) this.fill(ell(q, -14, 5, 6, 7), C.ink, { gap: 4 }); this.line(arc(0, -4, 18, 20, 160, 6, 14), { c: C.red, w: 6, curve: 1 }); }); }
    sun(x, y, s) { const t = this.t; this.at(x, y, s, 0, () => { for (let i = 0; i < 11; i++) { const a = i / 11 * 6.283 + Math.sin(t) * .06, l = 150 + (i % 2) * 34; this.line([[Math.cos(a) * 104, Math.sin(a) * 104], [Math.cos(a) * l, Math.sin(a) * l]], { c: C.sun, w: 11 }); } this.shape(ell(0, 0, 82), { fill: C.sun, c: C.sun, curve: 1, w: 9 }); for (const q of [-26, 26]) this.fill(ell(q, -12, 8, 10, 8), C.orange, { gap: 5 }); this.line(arc(0, 4, 38, 20, 160, 7, 30), { c: C.orange, w: 8, curve: 1 }); }); }
    cloud(x, y, s, c = C.sky) { this.at(x + Math.sin(this.t * .6) * 14, y, s, 0, () => this.line(Array.from({ length: 26 }, (_, i) => [-120 + i * 9.6 + (i % 2) * 14, (i % 2 ? 32 : -32) * (1 - Math.abs(i - 13) / 17)]), { c, w: 10, curve: 1, a: .8 })); }
    grass() { const r = rng(5), z = []; for (let i = 0; i <= 74; i++) z.push([-20 + i * 15.4, GROUND + 26 + (i % 2 ? -1 : 1) * (15 + r() * 17)]); this.line(z, { c: C.green, w: 9, a: .8, j: 5 }); }
    flower(x, y, s, c = C.purple) { this.at(x, y, s, Math.sin(this.t * 1.5 + x) * 4, () => { this.line([[0, 0], [3, -60], [0, -112]], { c: C.green, w: 8, curve: 1 }); for (let i = 0; i < 5; i++) { const a = i * 1.257; this.line(ell(Math.cos(a) * 24, -132 + Math.sin(a) * 24, 14, 14, 8), { closed: 1, curve: 1, c, w: 8 }); } this.fill(ell(0, -132, 13), C.sun, { gap: 6 }); }); }
    house(x, y, s, o = {}) { this.at(x, y, s, 0, () => {
      this.shape(rect(-150, -240, 300, 240), { c: C.purple, w: 11 }); this.shape([[112, -330], [150, -330], [150, -430], [112, -430]], { c: C.red, w: 9, fill: C.red });
      this.shape([[-200, -236], [0, -420], [200, -236]], { fill: o.roof || C.red, c: o.roof || C.red, w: 11 });
      this.shape(rect(-112, -190, 84, 74), { fill: C.sky, c: C.sky, w: 8, gap: 18 }); this.shape(rect(28, -140, 76, 140), { fill: C.brown, c: C.brown, w: 8 });
      if (o.smoke !== 0) for (let i = 0; i < 3; i++) { const q = (this.t * .5 + i / 3) % 1; this.line(ell(131 + Math.sin(q * 5) * 18, -450 - q * 130, 14 + q * 20, 12 + q * 14, 8), { closed: 1, curve: 1, c: C.grey, w: 6, a: 1 - q, thin: 1 }); }
    }); }
    coin(x, y, r = 34) { this.shape(ell(x, y, r, r, 10), { fill: C.sun, c: C.orange, w: 6, curve: 1, gap: 9, j: 3 }); this.text('€', x, y + 1, r * 1.15, { c: C.ink }); }
    paper(x, y, w, h, o = {}) { this.shape(rect(x - w / 2, y - h / 2, w, h), { c: o.c || C.ink, w: o.w || 9 }); }
    tick(x, y, s, c = C.green) { this.line([[x - s, y], [x - s * .25, y + s * .75], [x + s * 1.2, y - s]], { c, w: s * .5 }); }
    cross(x, y, s, c = C.red) { this.line([[x - s, y - s], [x + s, y + s]], { c, w: s * .5 }); this.line([[x + s, y - s], [x - s, y + s]], { c, w: s * .5 }); }
    arrow(a, b, o = {}) { const g = Math.atan2(b[1] - a[1], b[0] - a[0]), k = o.k || 38; this.line([a, [(a[0] + b[0]) / 2 + (o.bend || 0), (a[1] + b[1]) / 2 - (o.bend || 0)], b], { c: C.red, w: 11, curve: 1, ...o }); if (this.P > .6) this.line([[b[0] - Math.cos(g - .55) * k, b[1] - Math.sin(g - .55) * k], b, [b[0] - Math.cos(g + .55) * k, b[1] - Math.sin(g + .55) * k]], { c: C.red, w: 11, ...o, curve: 0 }); }
  }
  G.BYL = { W, H, GROUND, C, FACT, KID, MONO, clamp, lerp, out, inout, back, rng, ell, rect, arc, heart, Pen, scenes: {}, sfx: {} };
})(globalThis);
