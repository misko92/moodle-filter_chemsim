// Strong electrolyte, nonelectrolyte and weak electrolyte in the same light bulb circuit.
"use strict";
ChemAnim.define("electrolytes", {
  width: 1280, height: 592, duration: 52,
  ADD: [8, 18, 27], ALL: 39,
  note: {en: "Water molecules are not drawn. In real acetic acid even fewer molecules are ionized, about 1 in 100. Reactions at the metal strips are left out.",
    es: "No se dibujan las moléculas de agua. En el ácido acético real se ionizan aún menos moléculas, alrededor de 1 de cada 100. No se muestran las reacciones en las láminas de metal."},
  steps: [
    {t: 0, label: {en: "The circuit", es: "El circuito"}, text: {en: "Each bulb lights only if <b>charged particles</b> can move through the liquid to complete the circuit. Pure water has almost none, so all three are off.", es: "Cada bombilla se enciende solo si hay <b>partículas con carga</b> que se muevan por el líquido y completen el circuito. El agua pura casi no tiene, así que las tres están apagadas."}},
    {t: 8, label: {en: "NaCl", es: "NaCl"}, text: {en: "NaCl separates completely into <b>Na⁺ and Cl⁻ ions</b>. The many ions move toward the opposite charge and carry the current: <b>bright</b>. NaCl is a <b>strong electrolyte</b>.", es: "El NaCl se separa por completo en <b>iones Na⁺ y Cl⁻</b>. Los muchos iones se mueven hacia la carga opuesta y conducen la corriente: <b>brillante</b>. El NaCl es un <b>electrolito fuerte</b>."}},
    {t: 18, label: {en: "Sugar", es: "Azúcar"}, text: {en: "Sugar dissolves, but as <b>whole molecules</b> with no charge. Nothing carries the current: <b>off</b>. Sugar is a <b>nonelectrolyte</b>.", es: "El azúcar se disuelve, pero como <b>moléculas enteras</b> sin carga. Nada conduce la corriente: <b>apagada</b>. El azúcar es un <b>no electrolito</b>."}},
    {t: 27, label: {en: "Acetic acid", es: "Ácido acético"}, text: {en: "Most acetic acid molecules stay whole, and only a <b>few</b> split into ions. A few ions carry a little current: <b>dim</b>. It is a <b>weak electrolyte</b>.", es: "La mayoría de las moléculas de ácido acético quedan enteras y solo <b>unas pocas</b> se separan en iones. Pocos iones conducen poca corriente: <b>tenue</b>. Es un <b>electrolito débil</b>."}},
    {t: 39, label: {en: "Compare", es: "Comparar"}, text: {en: "All three <b>dissolved</b>. What matters for the bulb is <b>how many ions</b> are in the water, not how much dissolved.", es: "Las tres sustancias se <b>disolvieron</b>. Lo que importa para la bombilla es <b>cuántos iones</b> hay en el agua, no cuánto se disolvió."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, now = t >= this.ALL ? -1 : t >= 27 ? 2 : t >= 18 ? 1 : t >= 8 ? 0 : -1;
    const kinds = [
      {name: "NaCl", b: .95, sum: {en: "strong electrolyte", es: "electrolito fuerte"}, sub: {en: "all ions", es: "todo en iones"}},
      {name: say({en: "Sugar, C₁₂H₂₂O₁₁", es: "Azúcar, C₁₂H₂₂O₁₁"}), b: 0, sum: {en: "nonelectrolyte", es: "no electrolito"}, sub: {en: "no ions", es: "sin iones"}},
      {name: say({en: "Acetic acid, CH₃COOH", es: "Ácido acético, CH₃COOH"}), b: .3, sum: {en: "weak electrolyte", es: "electrolito débil"}, sub: {en: "a few ions", es: "pocos iones"}}];
    kinds.forEach((k, i) => C.panel(g, i * 433, 0, 414, 592, () => {
      const T = this.ADD[i], mix = ease(t, T + 1, T + 4), light = k.b * ease(t, T + (i === 2 ? 5 : 3), T + (i === 2 ? 6.5 : 5)), run = ease(t, T + 3.5, T + 10);
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 414, 592);
      // glow, bulb, wires, battery
      if (light) { const r = 40 + 85 * light, s = g.createRadialGradient(207, 98, 10, 207, 98, r); s.addColorStop(0, "rgba(250,204,21," + (.35 + .6 * light) + ")"); s.addColorStop(1, "rgba(250,204,21,0)"); g.fillStyle = s; g.fillRect(207 - r, 98 - r, 2 * r, 2 * r); }
      g.strokeStyle = "#334155"; g.lineWidth = 5; g.lineJoin = "round";
      g.beginPath(); g.moveTo(92, 250); g.lineTo(92, 132); g.lineTo(196, 132); g.moveTo(218, 132); g.lineTo(322, 132); g.lineTo(322, 250); g.stroke();
      C.box(g, 192, 122, 30, 22, "#94a3b8", "#475569"); C.ball(g, 207, 96, 29, light ? "rgb(254," + Math.round(249 - 30 * light) + "," + Math.round(220 - 150 * light) + ")" : "#e2e8f0", "#475569");
      g.strokeStyle = light ? "#b45309" : "#64748b"; g.lineWidth = 2.5; g.beginPath(); g.moveTo(199, 120); g.lineTo(197, 98); g.lineTo(204, 88); g.lineTo(210, 98); g.lineTo(217, 88); g.lineTo(215, 120); g.stroke();
      C.box(g, 70, 168, 44, 54, "#1f2937"); C.text(g, "+", 92, 207, 26, "#fca5a5"); C.text(g, "−", 92, 180, 26, "#93c5fd");
      C.text(g, k.name, 207, 24, 24, "#1f2937", "center", 400);
      // beaker
      g.fillStyle = "#e0f2fe"; g.fillRect(30, 278, 354, 236); g.strokeStyle = "#64748b"; g.lineWidth = 5; g.beginPath(); g.moveTo(28, 254); g.lineTo(28, 516); g.lineTo(386, 516); g.lineTo(386, 254); g.stroke();
      for (const [x, s, c] of [[92, "+", "#b91c1c"], [322, "−", "#1d4ed8"]]) { g.fillStyle = "#94a3b8"; g.fillRect(x - 11, 244, 22, 210); g.strokeStyle = "#475569"; g.lineWidth = 2; g.strokeRect(x - 11, 244, 22, 210); C.text(g, s, x + (x < 200 ? -30 : 30), 262, 32, c); }
      // what was added: starts as a small pile, then spreads out
      const show = ease(t, T, T + .6), place = (n, cols, rows, px, py) => {
        const c = n % cols, r = Math.floor(n / cols), d = C.drift(n + 17 * i, t, 9), hx = 52 + (c + .5) * 310 / cols, hy = 290 + (r + .5) * 218 / rows;
        const sx = 207 + (c - (cols - 1) / 2) * px, sy = 494 - (rows - 1 - r) * py; return [sx + (hx + d.x - sx) * mix, sy + (hy + d.y - sy) * mix];
      };
      if (show) C.fade(g, show, () => {
        if (i === 0) for (let n = 0; n < 16; n++) {      // starts as a crystal; Na⁺ and Cl⁻ then spread into alternate rows, so they can pass each other
          const na = (n + Math.floor(n / 4)) % 2 === 0, m = n >> 1, d = C.drift(n, t, 7), sx = 207 + (n % 4 - 1.5) * 39, sy = 486 - (3 - Math.floor(n / 4)) * 39;
          const hx = 70 + (m % 4) * 78 + (na ? 8 : 24) + d.x + 26 * run * (na ? 1 : -1), hy = 310 + (Math.floor(m / 4) * 2 + (na ? 0 : 1)) * 55 + d.y;
          C.ion(g, {type: na ? "Na" : "Cl", x: sx + (hx - sx) * mix, y: sy + (hy - sy) * mix});
        }
        if (i === 1) for (let n = 0; n < 10; n++) { const [x, y] = place(n, 2, 5, 118, 30); C.pill(g, "C₁₂H₂₂O₁₁", x, y, "#f59e0b", "#1f2937", 16); }
        if (i === 2) for (let n = 0; n < 10; n++) {
          const [x, y] = place(n, 2, 5, 112, 30), split = n === 5 ? ease(t, T + 4.5, T + 6) : 0;
          if (!split) C.pill(g, "CH₃COOH", x, y, "#fed7aa", "#1f2937", 16);
          else { const s = 26 * run; C.pill(g, "CH₃COO⁻", x - 22 * split - s, y, "#dc2626", "#fff", 16); C.ball(g, x + 46 * split + s * .5, y, 17, "#fff", "#1f2937"); C.mark(g, "H⁺", x + 46 * split + s * .5, y, 16, "#1f2937"); }
        }
      });
      const s = ease(t, T + 5.5, T + 6.5);
      C.fade(g, s, () => { C.text(g, say(k.sum), 207, 542, 25, ["#b45309", "#475569", "#a16207"][i]); C.text(g, say(k.sub), 207, 572, 20, "#475569"); });
      const veil = now < 0 ? 0 : i > now ? .55 : i < now ? .3 : 0; if (veil) { g.globalAlpha = veil; g.fillStyle = "#fff"; g.fillRect(0, 0, 414, 592); g.globalAlpha = 1; }
    }));
  }
});
