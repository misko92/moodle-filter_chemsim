// Boyle's law: push the piston in to half the volume at constant temperature; the same particles hit the walls twice as often, so the pressure doubles.
// In a book page (figure=1) it loops: push in, hold, let back out.
"use strict";
(() => {
  // ---- gas kit (the same in boyle.js, charles.js and gaylussac.js)
  // One cycle of D seconds: hold, change (3-7 s), hold, change back (13-17 s), hold. The particles move in straight lines and
  // bounce off the walls; each axis is a fold of phase = start + v * integral of (speed factor / room on that axis), so the
  // picture depends on t only, and a smaller box or faster particles mean more hits per second. Speed factor = √(T / 300 K).
  // The box has depth (z): far particles are drawn smaller and paler, so two that cross on screen are passing in front of each other.
  const C = ChemAnim, D = 20, N = 12, V0 = 190, R = 11, DEPTH = 260, SEED = 1051;   // SEED: picked so the first picture has no particles touching
  const fold = u => { u = ((u % 2) + 2) % 2; return u < 1 ? u : 2 - u; };
  const cyc = u => C.ease(u, 3, 7) - C.ease(u, 13, 17);              // 0 -> 1 -> 0 over the cycle
  const parts = [];
  for (let n = 0; n < N; n++) {
    const a = C.hash(SEED + 8 * n + 0) * 6.283, c = .15 + .7 * C.hash(SEED + 8 * n + 1), s = Math.sqrt(1 - c * c), sp = V0 * (.75 + .5 * C.hash(SEED + 8 * n + 2));
    const vx = sp * s * Math.cos(a), vy = sp * s * Math.sin(a), vz = sp * c * (C.hash(SEED + 8 * n + 3) < .5 ? -1 : 1);
    parts.push({x: 2 * C.hash(SEED + 8 * n + 4), y: 2 * C.hash(SEED + 8 * n + 5), z: 2 * C.hash(SEED + 8 * n + 6), v: [vx, vy, vz]});
  }
  // integral of f(u) over the cycle, as a table, so phase(t) is exact and the same every time; whole cycles repeat it
  const integral = f => { const k = 120, T = new Float64Array(D * k + 1); for (let i = 1; i <= D * k; i++) T[i] = T[i - 1] + (f((i - .5) / k) / k);
    return t => { const c = Math.floor(t / D), u = t - c * D, i = Math.min(D * k - 1, Math.floor(u * k)), r = u * k - i; return c * T[D * k] + T[i] + (T[i + 1] - T[i]) * r; }; };
  const lerp = (a, b, f) => a.map((v, i) => Math.round(v + (b[i] - v) * f)), mix = (a, b, f) => "rgb(" + lerp(a, b, f) + ")";
  // particle colour: blue when cool, through purple, to orange-red at 600 K; pale = lighter
  const hue = h => (217 + 168 * h) % 360, col = (h, pale) => "hsl(" + hue(h) + ",85%," + (56 + 40 * pale) + "%)", edge = h => "hsl(" + hue(h) + ",70%,28%)";
  // the gas: box(u) = {x, y, w, h} inside the walls, speed(u) = speed factor, heat 0..1 colours the particles
  function gas(g, t, I, box, speed, heat) {
    const u = ((t % D) + D) % D, b = box(u), sf = speed(u), L = [b.w - 2 * R, b.h - 2 * R, DEPTH], h = heat(u);
    g.fillStyle = mix([239, 246, 255], [255, 244, 232], h); g.fillRect(b.x, b.y, b.w, b.h);
    const at = (p, tt) => { const z = fold(p.z + p.v[2] * I[2](tt)), r = 7.5 + 3.5 * z; return {z, r, x: b.x + r + fold(p.x + p.v[0] * I[0](tt)) * (b.w - 2 * r), y: b.y + r + fold(p.y + p.v[1] * I[1](tt)) * (b.h - 2 * r)}; };
    const P = parts.map(p => ({p, q: at(p, t)})).sort((a, c) => a.q.z - c.q.z), flash = [];
    for (const {p, q} of P) {
      // short fading trail: how far the particle went in the last 0.1 s
      g.lineCap = "round";
      let prev = q; for (let k = 1; k <= 4; k++) { const o = at(p, t - .035 * k), x = Math.max(b.x + q.r, Math.min(b.x + b.w - q.r, o.x)), y = Math.max(b.y + q.r, Math.min(b.y + b.h - q.r, o.y));
        g.strokeStyle = col(h, .45 + .12 * k); g.lineWidth = q.r * (1.1 - .2 * k); g.beginPath(); g.moveTo(prev.x, prev.y); g.lineTo(x, y); g.stroke(); prev = {x, y}; }
      // wall hits in the last 0.3 s, on the four walls we see
      for (let a = 0; a < 2; a++) {
        const ph = p.x * (a === 0) + p.y * (a === 1) + p.v[a] * I[a](t), k = p.v[a] > 0 ? Math.floor(ph) : Math.ceil(ph), since = Math.abs(ph - k) / (Math.abs(p.v[a]) * sf / L[a]);
        if (since < .3) flash.push({a, hi: Math.abs(k) % 2 === 1, at: a === 0 ? q.y : q.x, f: 1 - since / .3});
      }
    }
    for (const {q} of P) { const deep = (1 - q.z) * .55; C.ball(g, q.x, q.y, q.r, col(h, deep * .75), edge(h)); C.ball(g, q.x - q.r * .33, q.y - q.r * .33, q.r * .3, "rgba(255,255,255,.55)"); }
    // a hit: a short orange glow on the inside of the wall, longer and thicker for a harder (faster) hit
    for (const f of flash) {
      const len = 20 * sf, x = f.a === 0 ? (f.hi ? b.x + b.w - 3 : b.x + 3) : f.at, y = f.a === 1 ? (f.hi ? b.y + b.h - 3 : b.y + 3) : f.at;
      g.strokeStyle = "rgba(234,88,12," + f.f + ")"; g.lineWidth = 6 * sf; g.lineCap = "round"; g.beginPath();
      if (f.a === 0) { g.moveTo(x, Math.max(b.y + 4, y - len)); g.lineTo(x, Math.min(b.y + b.h - 4, y + len)); } else { g.moveTo(Math.max(b.x + 4, x - len), y); g.lineTo(Math.min(b.x + b.w - 4, x + len), y); }
      g.stroke();
    }
    g.lineCap = "butt";
  }
  // a dial gauge (0 to max atm) left of the container, joined to its wall at x0 by a short metal tube
  function gauge(g, x0, cx, cy, P, max) {
    const r = 76, a0 = Math.min(x0, cx + r - 4), a1 = Math.max(x0, cx + r - 4); g.fillStyle = "#94a3b8"; g.strokeStyle = "#475569"; g.lineWidth = 2; g.fillRect(a0, cy - 8, a1 - a0, 16); g.strokeRect(a0, cy - 8, a1 - a0, 16);
    C.ball(g, cx, cy, r, "#475569"); C.ball(g, cx, cy, r - 7, "#fff");
    const ang = v => Math.PI * (.75 + 1.5 * v / max);
    for (let v = 0; v <= max + 1e-9; v += .25) { const a = ang(v), big = Math.abs(v - Math.round(v)) < 1e-6; g.strokeStyle = "#1f2937"; g.lineWidth = big ? 3.5 : 1.5; g.beginPath(); g.moveTo(cx + Math.cos(a) * (r - 10), cy + Math.sin(a) * (r - 10)); g.lineTo(cx + Math.cos(a) * (r - (big ? 24 : 18)), cy + Math.sin(a) * (r - (big ? 24 : 18))); g.stroke();
      if (big) C.text(g, String(v), cx + Math.cos(a) * (r - 38), cy + Math.sin(a) * (r - 40), 25, "#1f2937"); }
    C.text(g, "atm", cx, cy + r - 26, 20, "#475569");
    const a = ang(P); g.strokeStyle = "#dc2626"; g.lineWidth = 4.5; g.lineCap = "round"; g.beginPath(); g.moveTo(cx - Math.cos(a) * 10, cy - Math.sin(a) * 10); g.lineTo(cx + Math.cos(a) * (r - 14), cy + Math.sin(a) * (r - 14)); g.stroke(); g.lineCap = "butt";
    C.ball(g, cx, cy, 7, "#1f2937");
  }
  // a hot plate whose top is at y; heat 0..1 colours the plate, on lights the switch
  function plate(g, x0, x1, y, heat, on) {
    C.box(g, x0, y + 8, x1 - x0, 58, "#e2e8f0", "#64748b");
    g.fillStyle = mix([148, 163, 184], [239, 68, 68], heat); g.strokeStyle = "#475569"; g.lineWidth = 2; g.fillRect(x0 + 14, y, x1 - x0 - 28, 9); g.strokeRect(x0 + 14, y, x1 - x0 - 28, 9);
    C.ball(g, x0 + 40, y + 38, 13, "#94a3b8", "#475569"); g.strokeStyle = "#1f2937"; g.lineWidth = 3; g.beginPath(); g.moveTo(x0 + 40, y + 38); g.lineTo(x0 + 40 + 9 * Math.cos(on ? -.6 : -2.4), y + 38 + 9 * Math.sin(on ? -.6 : -2.4)); g.stroke();
    C.ball(g, x1 - 36, y + 38, 7, on ? "#ef4444" : "#cbd5e1", "#475569");
  }
  // the readout on the right: heading pill, then rows [letter, value text, fraction of the bar, colour], then the rule
  function readout(g, head, rows, rule, show) {
    C.pill(g, head, 1000, 48, "#475569", "#fff", 32);
    rows.forEach(([s, v, f, col, f0], i) => { const y = 138 + i * 102;
      C.text(g, s, 772, y, 52, col); C.text(g, v, 1240, y, 42, "#1f2937", "right");
      g.fillStyle = "#e2e8f0"; g.fillRect(830, y + 36, 410, 18); g.fillStyle = col; g.fillRect(830, y + 36, 410 * f, 18);
      g.fillStyle = "#1f2937"; g.fillRect(830 + 410 * f0 - 1.5, y + 30, 3, 30); });
    C.fade(g, show, () => C.text(g, rule, 1000, 468, 44, "#1f2937", "center", 480));
  }
  const X = 240, W = 280, B = 470, PX = 165, TOPW = 100, ROD = 72;   // inside of the cylinder; 165 px per litre; top of the barrel
  const vol = u => 2 - cyc(u);
  const box = u => { const v = vol(u); return {x: X, y: B - PX * v, w: W, h: PX * v}; };
  const I = [integral(() => 1 / (W - 2 * R)), integral(u => 1 / (PX * vol(u) - 2 * R)), integral(() => 1 / DEPTH)];
  ChemAnim.define("boyle", {
    width: 1280, height: 520, duration: D, poster: 10, loop: true,
    note: {en: "A flat picture of a few particles: a real gas has far more, moving in 3-D. Particles that seem to touch are passing in front of each other.", es: "Una imagen plana con pocas partículas: un gas real tiene muchas más, moviéndose en 3D. Las partículas que parecen tocarse pasan una delante de otra."},
    steps: [
      {t: 0, label: {en: "Sealed cylinder", es: "Cilindro sellado"}, text: {en: "Gas is sealed in a cylinder at a <b>constant temperature</b>. Every time a particle hits a wall it pushes on it. The gauge shows the <b>pressure</b>.", es: "Hay gas sellado en un cilindro a <b>temperatura constante</b>. Cada vez que una partícula choca con una pared, la empuja. El manómetro muestra la <b>presión</b>."}},
      {t: 3, label: {en: "Push the piston in", es: "Empujar el émbolo"}, text: {en: "Push the piston in. The <b>same particles</b> now have less space to move in.", es: "Empuja el émbolo. Las <b>mismas partículas</b> ahora tienen menos espacio para moverse."}},
      {t: 7, label: {en: "Half the volume", es: "La mitad del volumen"}, text: {en: "At <b>half the volume</b> the particles reach a wall twice as often, so the <b>pressure doubles</b>. They are not moving any faster: the temperature did not change.", es: "Con la <b>mitad del volumen</b> las partículas llegan a una pared el doble de veces, así que la <b>presión se duplica</b>. No se mueven más rápido: la temperatura no cambió."}},
      {t: 13, label: {en: "Let it back out", es: "Soltar el émbolo"}, text: {en: "Let the piston back out. More volume means fewer hits each second and a lower pressure. <b>P goes up when V goes down</b>, and the other way around.", es: "Deja que el émbolo regrese. Más volumen significa menos choques por segundo y menos presión. <b>P sube cuando V baja</b>, y al revés."}}
    ],
    draw(g, t, say) {
      const u = ((t % D) + D) % D, v = vol(u), top = B - PX * v, P = 2 / v, hy = top - 24 - ROD;
      // stand under the cylinder
      C.box(g, X - 50, B + 6, W + 100, 22, "#cbd5e1", "#64748b");
      gas(g, t, I, box, () => 1, () => 0);
      // volume marks on the barrel
      for (const m of [.5, 1, 1.5, 2]) { const y = B - PX * m, big = m % 1 === 0; g.fillStyle = "#475569"; g.fillRect(X - 6 - (big ? 22 : 13), y - 1.5, big ? 22 : 13, 3); if (big) C.text(g, m + " L", X - 36, y, 28, "#475569", "right"); }
      // barrel
      g.strokeStyle = "#64748b"; g.lineWidth = 6; g.lineJoin = "round"; g.beginPath(); g.moveTo(X - 16, TOPW); g.lineTo(X - 3, TOPW); g.lineTo(X - 3, B + 3); g.lineTo(X + W + 3, B + 3); g.lineTo(X + W + 3, TOPW); g.lineTo(X + W + 16, TOPW); g.stroke();
      // piston with a rubber seal, rod and handle
      g.fillStyle = "#cbd5e1"; g.strokeStyle = "#475569"; g.lineWidth = 2; g.fillRect(X + W / 2 - 8, hy, 16, ROD); g.strokeRect(X + W / 2 - 8, hy, 16, ROD);
      C.box(g, X + W / 2 - 80, hy - 18, 160, 18, "#94a3b8", "#475569");
      g.fillStyle = "#94a3b8"; g.fillRect(X, top - 24, W, 16); g.strokeRect(X, top - 24, W, 16); g.fillStyle = "#334155"; g.fillRect(X, top - 8, W, 8);
      // the push (in) and the pull (back out), beside the rod
      C.fade(g, C.ease(u, 2.4, 3) * (1 - C.ease(u, 6.6, 7.2)), () => { for (const s of [-1, 1]) C.arrow(g, X + W / 2 + 62 * s, hy + 8, X + W / 2 + 62 * s, hy + ROD - 8, "#1f2937", 7); });
      C.fade(g, C.ease(u, 13, 13.5) * (1 - C.ease(u, 16.6, 17.2)), () => { for (const s of [-1, 1]) C.arrow(g, X + W / 2 + 62 * s, hy + ROD - 8, X + W / 2 + 62 * s, hy + 8, "#1f2937", 7); });
      gauge(g, X - 6, 96, B - 50, P, 2.5);
      readout(g, say({en: "T constant", es: "T constante"}), [["P", P.toFixed(2) + " atm", P / 2.5, "#dc2626", 1 / 2.5], ["V", v.toFixed(2) + " L", v / 2.5, "#2563eb", 2 / 2.5], ["T", "300 K", .4, "#ea580c", .4]],
        say({en: "½ V  →  2 × P", es: "½ V  →  2 × P"}), C.ease(u, 7, 8) * (1 - C.ease(u, 12.5, 13.5)));
    }
  });
})();
