// Temperature and reaction rate: the same gas mixture at a lower and a higher temperature, with the energy distribution under each box.
// The particle motion is a small hard-disc simulation worked out once, the same every time (fixed seed), so draw stays a function of t.
// It repeats every P seconds; the particles fade out and back in at the seam, the curves stay.
"use strict";
ChemAnim.define("temprate", {
  width: 1280, height: 592, duration: 30, poster: 21, loop: true, P: 30,
  HOT: 2,            // the higher temperature, as a multiple of the lower one (kelvin)
  EA: 4,             // activation energy on the curves, in units of kT at the lower temperature
  note: {en: "A flat picture with only a few particles. The curves show a real sample's energies; the shaded part is the share of particles with at least the activation energy.",
    es: "Una imagen plana con pocas partículas. Las curvas muestran las energías de una muestra real; la parte sombreada es la fracción de partículas con al menos la energía de activación."},
  steps: [
    {t: 0, label: {en: "Same mixture", es: "La misma mezcla"}, text: {en: "The same mixture of two gases at a <b>lower</b> and a <b>higher temperature</b>. Blue and green particles react when they collide hard enough.", es: "La misma mezcla de dos gases a <b>menor</b> y a <b>mayor temperatura</b>. Las partículas azules y verdes reaccionan cuando chocan con suficiente fuerza."}},
    {t: 7, label: {en: "More collisions", es: "Más choques"}, text: {en: "At the higher temperature the particles move <b>faster</b>, so they <b>collide more often</b>. Watch the collision counters.", es: "A mayor temperatura las partículas se mueven <b>más rápido</b>, así que <b>chocan más seguido</b>. Mira los contadores de choques."}},
    {t: 14, label: {en: "Enough energy", es: "Suficiente energía"}, text: {en: "Most collisions just bounce. Only a collision with at least the <b>activation energy</b> (Eₐ) reacts and makes product. The shaded part of each curve is the share of particles with that much energy.", es: "La mayoría de los choques solo rebotan. Solo un choque con al menos la <b>energía de activación</b> (Eₐ) reacciona y forma producto. La parte sombreada de cada curva es la fracción de partículas con esa energía."}},
    {t: 22, label: {en: "Faster reaction", es: "Reacción más rápida"}, text: {en: "When hot, the curve is lower and wider: the same number of particles, but a <b>much larger share past Eₐ</b>. More collisions, and more of them successful: the reaction is much faster.", es: "Con calor, la curva es más baja y más ancha: el mismo número de partículas, pero una <b>fracción mucho mayor pasa Eₐ</b>. Más choques, y más de ellos con éxito: la reacción es mucho más rápida."}}
  ],
  // box inside 560 × 184; particles r = 13, product r = 19
  W: 560, H: 184, R: 13, N: 16, SEED: 59, ECOLL: 5,
  sim() {
    if (this._S) return this._S;
    const W = this.W, H = this.H, R = this.R, N = this.N, DT = 1 / 480, FPS = 60, P = this.P, ECOLL = this.ECOLL;
    let seed = this.SEED;
    const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let x = Math.imul(seed ^ seed >>> 15, 1 | seed); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; };
    const gauss = () => { let v = -6; for (let k = 0; k < 12; k++) v += rnd(); return v; };   // only + − × ÷ √ below, so every browser gets the same result
    // 8 × 2 grid with a little jitter, blue and green taking turns
    const start = [];
    for (let i = 0; i < N; i++) { const c = i % 8, r = Math.floor(i / 8); start.push({x: 35 + c * 70 + (rnd() - .5) * 24, y: 50 + r * 84 + (rnd() - .5) * 20, vx: 60 * gauss(), vy: 60 * gauss(), k: (c + r) % 2}); }
    const run = (ps, time, react, rec) => {
      const ev = [], fr = [];
      for (let s = 0, n = Math.round(time / DT); s <= n; s++) {
        const t = s * DT;
        if (rec && s % 8 === 0) fr.push(ps.map(p => [p.x, p.y, p.k]));
        for (const p of ps) {
          p.x += p.vx * DT; p.y += p.vy * DT;
          if (p.x < R) { p.x = R; p.vx = Math.abs(p.vx); } if (p.x > W - R) { p.x = W - R; p.vx = -Math.abs(p.vx); }
          if (p.y < R) { p.y = R; p.vy = Math.abs(p.vy); } if (p.y > H - R) { p.y = H - R; p.vy = -Math.abs(p.vy); }
        }
        for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
          const a = ps[i], b = ps[j], dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy; if (d2 >= 4 * R * R) continue;
          const d = Math.sqrt(d2);
          const nx = dx / d, ny = dy / d, vn = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
          if (vn > 0) {                                        // equal masses: swap the velocity parts along the line between them
            a.vx -= vn * nx; a.vy -= vn * ny; b.vx += vn * nx; b.vy += vn * ny;
            const hit = react && a.k + b.k === 1 && .25 * vn * vn / 3600 > ECOLL;   // a blue and a green, hard enough: both become product
            if (hit) a.k = b.k = 2;
            ev.push([t, a.x + nx * R, a.y + ny * R, hit ? 1 : 0]);
          }
          const o = (2 * R - d) / 2 + .01; a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o;   // never leave them overlapping
        }
      }
      return {ev, fr};
    };
    run(start, 6, false, false);                              // settle into a natural spread of speeds
    const copy = k => start.map(p => ({...p, vx: p.vx * k, vy: p.vy * k}));
    return this._S = [run(copy(1), P, true, true), run(copy(Math.sqrt(this.HOT)), P, true, true)];
  },
  draw(g, t, say, fig) {
    const C = ChemAnim, ease = C.ease, P = this.P, tc = t < P ? Math.max(0, t) : fig ? t % P : P - .001, S = this.sim(), W = this.W, H = this.H, R = this.R;
    const show = fig ? (t < P ? 1 : ease(tc, 0, .8)) * (1 - ease(tc, P - .9, P - .1)) : 1;   // in a book figure the particles fade out and back in at each repeat
    C.bg(g, 1280, 592, "#fff");
    const COL = [["#2563eb", {en: "lower temperature", es: "menor temperatura"}, 1], ["#dc2626", {en: "higher temperature", es: "mayor temperatura"}, this.HOT]];
    COL.forEach(([col, name, kT], b) => {
      const X0 = b * 640, BX = X0 + 40, BY = 50, {ev, fr} = S[b];
      C.text(g, say(name), X0 + 320, 24, 28, col);
      // thermometer beside the title: liquid higher when hot
      const tx = X0 + 320 + (b ? 150 : 142), th = b ? 22 : 10; g.fillStyle = "#e2e8f0"; g.strokeStyle = "#64748b"; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(tx - 5, 4, 10, 32, 5) : g.rect(tx - 5, 4, 10, 32); g.fill(); g.stroke();
      C.ball(g, tx, 38, 8, col, "#64748b"); g.fillStyle = col; g.fillRect(tx - 2.5, 34 - th, 5, th);
      // the box and its particles
      g.fillStyle = "#f8fafc"; g.fillRect(BX, BY, W, H);
      const f = tc * 60, i0 = Math.min(fr.length - 1, Math.floor(f)), i1 = Math.min(fr.length - 1, i0 + 1), u = f - i0;
      C.fade(g, show, () => {
        g.save(); g.beginPath(); g.rect(BX, BY, W, H); g.clip();
        for (const [te, x, y, ok] of ev) if (!ok && tc >= te && tc < te + .3) {   // a collision that only bounces: a small grey spark
          const s = (tc - te) / .3; g.strokeStyle = `rgba(148,163,184,${.6 * (1 - s)})`; g.lineWidth = 2;
          for (let k = 0; k < 4; k++) { const a = k * 1.571 + .785; g.beginPath(); g.moveTo(BX + x + Math.cos(a) * 5, BY + y + Math.sin(a) * 5); g.lineTo(BX + x + Math.cos(a) * (8 + 3 * s), BY + y + Math.sin(a) * (8 + 3 * s)); g.stroke(); }
        }
        for (const [te, x, y, ok] of ev) if (ok && tc >= te - .05 && tc < te + 1.1) {   // a reacting collision: a yellow flash
          const s = Math.max(0, (tc - te) / 1.1), r = 22 + 26 * Math.sqrt(s);
          C.fade(g, 1 - s * s, () => { C.ball(g, BX + x, BY + y, r, "rgba(253,224,71,.75)"); g.strokeStyle = "#f59e0b"; g.lineWidth = 3;
            for (let k = 0; k < 8; k++) { const a = k * .785; g.beginPath(); g.moveTo(BX + x + Math.cos(a) * r * .8, BY + y + Math.sin(a) * r * .8); g.lineTo(BX + x + Math.cos(a) * (r + 10), BY + y + Math.sin(a) * (r + 10)); g.stroke(); } });
        }
        fr[i0].forEach((p, n) => {
          if (!p) return; const q = fr[i1][n], x = BX + p[0] + (q[0] - p[0]) * u, y = BY + p[1] + (q[1] - p[1]) * u;
          this.dot(g, x, y, R, p[2]);
        });
        g.restore();
      });
      g.strokeStyle = "#64748b"; g.lineWidth = 6; g.lineJoin = "round"; g.strokeRect(BX - 3, BY - 3, W + 6, H + 6);
      // counters
      const hits = ev.filter(e => e[0] <= tc).length, made = ev.filter(e => e[3] && e[0] <= tc).length;
      C.fade(g, show, () => {
        C.text(g, say({en: "collisions: ", es: "choques: "}) + hits, X0 + 160, 264, 26, "#475569");
        // blue + green -> two product particles, then the count
        this.dot(g, X0 + 318, 264, 9, 0); C.text(g, "+", X0 + 336, 263, 22, "#475569"); this.dot(g, X0 + 354, 264, 9, 1); C.arrow(g, X0 + 368, 264, X0 + 392, 264, "#475569", 2.5);
        this.dot(g, X0 + 405, 264, 9, 2); this.dot(g, X0 + 425, 264, 9, 2);
        C.text(g, say({en: "reactions: ", es: "reacciones: "}) + made, X0 + 444, 264, 26, "#b45309", "left");
      });
      // energy distribution: f(E) = 2/√π · √E / (kT)^1.5 · e^(−E/kT), the same area under both curves
      const OX = X0 + 74, OY = 556, SX = 40.5, SY = 440, MAXE = 13, Fn = E => 1.1284 * Math.sqrt(E) / kT ** 1.5 * Math.exp(-E / kT);
      const px = E => OX + E * SX, py = v => OY - v * SY, ea = this.EA;
      g.beginPath(); g.moveTo(px(ea), OY); for (let E = ea; E <= MAXE; E += .05) g.lineTo(px(E), py(Fn(E))); g.lineTo(px(MAXE), OY); g.closePath();
      const pulse = ev.some(e => e[3] && tc >= e[0] && tc < e[0] + 1.1) ? show : 0;
      g.fillStyle = pulse ? "#fbbf24" : "#fdba74"; g.fill();
      g.strokeStyle = col; g.lineWidth = 4.5; g.beginPath(); for (let E = 0; E <= MAXE; E += .04) { if (E) g.lineTo(px(E), py(Fn(E))); else g.moveTo(px(E), py(0)); } g.stroke();
      C.arrow(g, OX, OY + 2, OX, 300, "#475569", 3.5); C.arrow(g, OX - 2, OY, X0 + 620, OY, "#475569", 3.5);
      g.save(); g.translate(X0 + 42, 430); g.rotate(-Math.PI / 2); C.text(g, say({en: "number of particles", es: "número de partículas"}), 0, 0, 22, "#475569"); g.restore();
      C.text(g, say({en: "kinetic energy", es: "energía cinética"}), X0 + 330, 578, 22, "#475569");
      C.dash(g, px(ea), OY, px(ea), 318, "#7c3aed", 3, [8, 6]);
      C.text(g, "Eₐ", px(ea) - 10, 326, 26, "#6d28d9", "right");
      // the label points at the shaded tail
      const lx = px(ea) + 30, tip = [px(ea + .75), py(Fn(ea + .75) * .45)];
      C.text(g, say({en: "enough energy", es: "energía suficiente"}), lx, 328, 23, "#c2410c", "left");
      C.text(g, say({en: "to react", es: "para reaccionar"}), lx, 354, 23, "#c2410c", "left");
      C.arrow(g, lx + 40, 368, tip[0] + 6, tip[1] - 8, "#c2410c", 3);
    });
    g.strokeStyle = "#e2e8f0"; g.lineWidth = 2; g.beginPath(); g.moveTo(640, 8); g.lineTo(640, 584); g.stroke();
  },
  // a particle: 0 blue and 1 green react, 2 is product
  KIND: [["#3b82f6", "#1e3a8a"], ["#22c55e", "#166534"], ["#f97316", "#9a3412"]],
  dot(g, x, y, r, k) { ChemAnim.ball(g, x, y, r, this.KIND[k][0], this.KIND[k][1]); ChemAnim.ball(g, x - r * .35, y - r * .35, r * .28, "rgba(255,255,255,.55)"); }
});
