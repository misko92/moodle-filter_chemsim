// Gay-Lussac's law: heat gas in a rigid sealed container; the particles speed up (speed ∝ √T) and hit the walls more often and
// harder, so doubling the kelvin temperature (300 K to 600 K) doubles the pressure.
// In a book page (figure=1) it loops: heat, hold, cool.
"use strict";
(() => {
  // ---- gas kit (the same in boyle.js, charles.js and gaylussac.js)
  // One cycle of D seconds: hold, change (3-7 s), hold, change back (13-17 s), hold. The particles move in straight lines and
  // bounce off the walls; each axis is a fold of phase = start + v * integral of (speed factor / room on that axis), so the
  // picture depends on t only, and a smaller box or faster particles mean more hits per second. Speed factor = √(T / 300 K).
  // The box has depth (z): far particles are drawn smaller and paler, so two that cross on screen are passing in front of each other.
  const C = ChemAnim, D = 20, N = 12, V0 = 190, R = 11, DEPTH = 260, SEED = 6355;   // SEED: picked so the first picture has no particles touching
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
  const X = 240, Y = 150, W = 280, H = 250, WALL = 20;                // inside of the steel container
  const temp = u => 300 * (1 + cyc(u)), speed = u => Math.sqrt(temp(u) / 300);
  const box = () => ({x: X, y: Y, w: W, h: H});
  const I = [integral(u => speed(u) / (W - 2 * R)), integral(u => speed(u) / (H - 2 * R)), integral(u => speed(u) / DEPTH)];
  ChemAnim.define("gaylussac", {
    width: 1280, height: 520, duration: D, poster: 10, loop: true,
    note: {en: "A flat picture of a few particles: a real gas has far more, moving in 3-D. Particles that seem to touch are passing in front of each other.", es: "Una imagen plana con pocas partículas: un gas real tiene muchas más, moviéndose en 3D. Las partículas que parecen tocarse pasan una delante de otra."},
    steps: [
      {t: 0, label: {en: "A rigid container", es: "Un recipiente rígido"}, text: {en: "Gas is sealed in a strong steel container. Its walls cannot move, so the <b>volume cannot change</b>.", es: "Hay gas sellado en un recipiente fuerte de acero. Sus paredes no se pueden mover, así que el <b>volumen no puede cambiar</b>."}},
      {t: 3, label: {en: "Heat the gas", es: "Calentar el gas"}, text: {en: "Heating makes the particles move <b>faster</b>. They hit the walls <b>more often</b> and <b>harder</b>.", es: "Al calentar, las partículas se mueven <b>más rápido</b>. Chocan con las paredes <b>más seguido</b> y <b>con más fuerza</b>."}},
      {t: 7, label: {en: "Twice the pressure", es: "El doble de presión"}, text: {en: "From 300 K to 600 K the <b>pressure doubles</b>. (The particles are √2, about 1.4 times, as fast: 1.4 times as many hits, each 1.4 times as hard.)", es: "De 300 K a 600 K la <b>presión se duplica</b>. (Las partículas son √2, unas 1.4 veces, más rápidas: 1.4 veces más choques, cada uno 1.4 veces más fuerte.)"}},
      {t: 13, label: {en: "Let it cool", es: "Dejar enfriar"}, text: {en: "As the gas cools, the particles slow down and the pressure falls back. <b>P goes up and down with T</b> in kelvin.", es: "Al enfriarse el gas, las partículas se vuelven más lentas y la presión baja otra vez. <b>P sube y baja con T</b> en kelvin."}}
    ],
    draw(g, t, say) {
      const u = ((t % D) + D) % D, T = temp(u), P = T / 300, h = cyc(u);
      plate(g, X - 50, X + W + 50, Y + H + WALL, h, u >= 3 && u < 13);
      // thick steel walls, with bolts along the top
      C.box(g, X - WALL, Y - WALL, W + 2 * WALL, H + 2 * WALL, "#64748b", "#334155");
      gas(g, t, I, box, speed, cyc);
      g.strokeStyle = "#334155"; g.lineWidth = 2; g.strokeRect(X, Y, W, H);
      for (let i = 0; i < 6; i++) C.ball(g, X + 20 + i * (W - 40) / 5, Y - WALL / 2, 4.5, "#cbd5e1", "#1f2937");
      gauge(g, X - WALL, 96, Y + H / 2, P, 2.5);
      readout(g, say({en: "V constant", es: "V constante"}), [["P", P.toFixed(2) + " atm", P / 2.5, "#dc2626", .4], ["V", "1.00 L", .4, "#2563eb", .4], ["T", Math.round(T) + " K", T / 750, "#ea580c", .4]],
        say({en: "2 × T (K)  →  2 × P", es: "2 × T (K)  →  2 × P"}), C.ease(u, 7, 8) * (1 - C.ease(u, 12.5, 13.5)));
    }
  });
})();
