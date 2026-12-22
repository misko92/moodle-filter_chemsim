// 100. g of iron at 100.0 °C goes into 100. g of water at 20.0 °C. Heat flows until both are at 27.8 °C.
"use strict";
ChemAnim.define("heatflow", {
  width: 1280, height: 592, duration: 46, DROP: 8, END: 26, SUM: 34, TF: 27.8,
  note: {en: "Assumes no heat is lost to the cup or the air. Specific heats: iron 0.449 J/(g·°C), water 4.18 J/(g·°C).", es: "Se supone que no se pierde calor hacia el vaso ni el aire. Calores específicos: hierro 0.449 J/(g·°C), agua 4.18 J/(g·°C)."},
  steps: [
    {t: 0, label: {en: "Hot and cold", es: "Caliente y frío"}, text: {en: "100. g of iron is at 100.0 °C and 100. g of water is at 20.0 °C. <b>Temperature</b> measures the average kinetic energy of the particles, so the iron atoms are vibrating harder.", es: "100. g de hierro están a 100.0 °C y 100. g de agua a 20.0 °C. La <b>temperatura</b> mide la energía cinética promedio de las partículas, así que los átomos de hierro vibran con más fuerza."}},
    {t: 8, label: {en: "Heat flows", es: "El calor fluye"}, text: {en: "Fast iron atoms bump into slower water molecules and pass energy to them. <b>Heat always flows from hot to cold.</b> The iron slows down and the water speeds up.", es: "Los átomos rápidos de hierro chocan con las moléculas más lentas de agua y les pasan energía. <b>El calor siempre fluye de lo caliente a lo frío.</b> El hierro se frena y el agua se acelera."}},
    {t: 24, label: {en: "Same temperature", es: "Misma temperatura"}, text: {en: "Both reach the <b>same temperature</b>: thermal equilibrium. Particles still bump and trade energy, but there is no more <b>net</b> heat flow.", es: "Ambos llegan a la <b>misma temperatura</b>: equilibrio térmico. Las partículas siguen chocando e intercambiando energía, pero ya no hay flujo <b>neto</b> de calor."}},
    {t: 34, label: {en: "Energy balance", es: "Balance de energía"}, text: {en: "The heat lost by the iron equals the heat gained by the water. Water has a much larger <b>specific heat</b>, so the same energy changes its temperature much less.", es: "El calor que pierde el hierro es igual al que gana el agua. El agua tiene un <b>calor específico</b> mucho mayor, así que la misma energía cambia mucho menos su temperatura."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, T0 = this.DROP + 2, f = q => q < T0 ? 1 : Math.max(0, (Math.exp(-(q - T0) / 3.6) - Math.exp(-(this.END - T0) / 3.6)) / (1 - Math.exp(-(this.END - T0) / 3.6))), iron = q => this.TF + (100 - this.TF) * f(q), water = q => this.TF - (this.TF - 20) * f(q);
    const Ti = iron(t), Tw = water(t), hue = T => { const u = Math.min(1, (T - 20) / 80); return `rgb(${Math.round(90 + 150 * u)},${Math.round(130 - 40 * u)},${Math.round(200 - 150 * u)})`; };
    C.panel(g, 0, 0, 640, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 640, 592); g.fillStyle = "#e0f2fe"; g.fillRect(53, 190, 534, 370); g.strokeStyle = "#64748b"; g.lineWidth = 6; g.beginPath(); g.moveTo(50, 130); g.lineTo(50, 563); g.lineTo(590, 563); g.lineTo(590, 130); g.stroke();
      const by = 110 + 270 * ease(t, this.DROP, T0), bx = 320, amp = T => 1.2 + 4.2 * (T - 15) / 85, flow = t > T0 ? f(t) : 0;
      const spots = []; for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) { const x = 90 + c * 57 + (r % 2 ? 14 : 0), y = 222 + r * 61; const inside = Math.abs(x - bx) < 112 && Math.abs(y - 380) < 100, go = inside ? ease(t, this.DROP + .4, T0 - .3) : 0, e = x < bx ? -1 : 1; spots.push([x + e * go * (125 + 20 * (r % 3) - Math.abs(x - bx)), y + go * 22]); }
      spots.forEach(([x, y], n) => { const speed = 1 + 1.6 * (Tw - 20) / 7.8, amp2 = 7 + 7 * (Tw - 20) / 7.8, d = C.drift(n, t * 1.6, amp2); C.atoms(g, [["O", 0, 0], ["H", 14, -9], ["H", 14, 9]], x + d.x, y + d.y, n * 1.7 + .5 * Math.sin(t * 1.3 + n), .72); });
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const n = r * 4 + c, m = amp(Ti), x = bx - 63 + c * 42 + m * Math.sin(t * 23 + n * 2.1), y = by - 63 + r * 42 + m * Math.cos(t * 27 + n * 1.3); C.ball(g, x, y, 21, hue(Ti), "#1f2937"); C.mark(g, "Fe", x, y, 24, "#fff"); }
      if (flow > .03) C.fade(g, Math.min(1, flow * 1.5), () => { const p = 10 * Math.sin(t * 4), L = 30 + 45 * flow; for (const [dx, dy] of [[1, 0], [-1, 0], [0, -1], [0, 1]]) { const a = 100 + p * .5; C.arrow(g, bx + dx * a, 380 + dy * a, bx + dx * (a + L), 380 + dy * (a + L), "#ea580c", 11); } C.pill(g, say({en: "heat", es: "calor"}), bx, 380, "#fff7ed", "#c2410c", 24); });
      C.text(g, say({en: "iron ", es: "hierro "}) + Ti.toFixed(1) + " °C", t < T0 - .8 ? 520 : 320, t < T0 - .8 ? 90 : 30, 26, "#b91c1c", "center"); C.text(g, say({en: "water ", es: "agua "}) + Tw.toFixed(1) + " °C", 128, 90, 26, "#1d4ed8");
    });
    C.panel(g, 660, 0, 620, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 620, 592); const X = q => 90 + (q - T0 + 2) / (this.END - T0 + 6) * 500, Y = T => 380 - T * 3.1;
      C.text(g, say({en: "Temperature over time", es: "Temperatura en el tiempo"}), 330, 26, 26); C.arrow(g, 90, 382, 90, 44, "#475569", 4); C.arrow(g, 88, 380, 600, 380, "#475569", 4); C.text(g, say({en: "time", es: "tiempo"}), 340, 404, 21, "#475569");
      for (const T of [0, 20, 40, 60, 80, 100]) C.text(g, T, 78, Y(T), 20, "#475569", "right"); C.text(g, "°C", 24, 200, 22, "#475569");
      for (const [fn, col] of [[iron, "#dc2626"], [water, "#2563eb"]]) { g.strokeStyle = col; g.lineWidth = 6; g.beginPath(); const end = Math.max(T0 - 2, Math.min(t, this.END + 3)); for (let q = T0 - 2; q <= end + .01; q += .15) { if (q > T0 - 2) g.lineTo(X(q), Y(fn(q))); else g.moveTo(X(q), Y(fn(q))); } g.stroke(); C.ball(g, X(end), Y(fn(end)), 9, col); }
      C.text(g, say({en: "iron", es: "hierro"}), 235, 105, 24, "#dc2626"); C.text(g, say({en: "water", es: "agua"}), 165, 345, 24, "#2563eb");
      C.fade(g, ease(t, this.END - 1, this.END), () => { C.text(g, say({en: "both 27.8 °C", es: "ambos 27.8 °C"}), 500, 264, 25, "#166534"); });
      C.fade(g, ease(t, this.SUM, this.SUM + 1), () => { C.box(g, 14, 424, 592, 72, "#fee2e2"); C.text(g, say({en: "iron loses: ", es: "el hierro pierde: "}) + "(100. g)(0.449)(−72.2 °C) = −3240 J", 310, 460, 24, "#b91c1c", "center", 575); });
      C.fade(g, ease(t, this.SUM + 2, this.SUM + 3), () => { C.box(g, 14, 508, 592, 72, "#dbeafe"); C.text(g, say({en: "water gains: ", es: "el agua gana: "}) + "(100. g)(4.18)(+7.76 °C) = +3240 J", 310, 544, 24, "#1d4ed8", "center", 575); });
    });
  }
});
