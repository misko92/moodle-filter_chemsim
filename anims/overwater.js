// Collecting H2 over water: the gas in the tube is H2 plus a little water vapor, so subtract the vapor pressure.
"use strict";
ChemAnim.define("overwater", {
  width: 1280, height: 592, duration: 48, GO: 8, VAP: 21, LEVEL: 31, SUM: 39,
  note: {en: "At 25 °C the vapor pressure of water is 23.8 torr, about 1 of every 32 gas molecules here, so one H₂O is drawn with 31 H₂.", es: "A 25 °C la presión de vapor del agua es 23.8 torr, cerca de 1 de cada 32 moléculas de este gas, así que se dibuja una de H₂O con 31 de H₂."},
  steps: [
    {t: 0, label: {en: "The setup", es: "El montaje"}, text: {en: "A tube full of water is turned upside down in a tub of water. Hydrogen from a reaction will bubble up into it.", es: "Un tubo lleno de agua se coloca boca abajo en un recipiente con agua. El hidrógeno de una reacción subirá en burbujas hacia el tubo."}},
    {t: 8, label: {en: "Gas pushes water out", es: "El gas empuja el agua"}, text: {en: "H₂ barely dissolves in water, so the bubbles rise to the top. The gas pushes the water down and out of the tube. The space it fills is the <b>gas volume</b>.", es: "El H₂ casi no se disuelve en agua, así que las burbujas suben. El gas empuja el agua hacia abajo y fuera del tubo. El espacio que ocupa es el <b>volumen del gas</b>."}},
    {t: 21, label: {en: "Water vapor joins", es: "Se suma vapor de agua"}, text: {en: "Some water molecules <b>evaporate</b> into the gas. The tube does not hold pure H₂. It holds H₂ <b>and</b> H₂O(g).", es: "Algunas moléculas de agua se <b>evaporan</b> y pasan al gas. El tubo no contiene H₂ puro. Contiene H₂ <b>y</b> H₂O(g)."}},
    {t: 31, label: {en: "Total pressure", es: "Presión total"}, text: {en: "When the water levels inside and outside match, the total pressure inside equals the <b>air pressure</b> outside: 755.0 torr. By <b>Dalton's law</b>, that is P(H₂) + P(H₂O).", es: "Cuando el nivel del agua es igual adentro y afuera, la presión total adentro es igual a la <b>presión del aire</b>: 755.0 torr. Por la <b>ley de Dalton</b>, eso es P(H₂) + P(H₂O)."}},
    {t: 39, label: {en: "Subtract the water", es: "Restar el agua"}, text: {en: "Subtract the vapor pressure of water to get the pressure of the <b>dry H₂</b>. Use that number, not 755.0, in PV = nRT.", es: "Resta la presión de vapor del agua para obtener la presión del <b>H₂ seco</b>. Usa ese número, no 755.0, en PV = nRT."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, fill = Math.max(0, Math.min(1, (t - this.GO - 1.5) / 10)), top = 60, W = 430, lev = top + (W - top) * fill;
    C.panel(g, 0, 0, 760, 592, () => {
      C.bg(g, 760, 592); C.beaker(g, 200, 380, 530, 185, W, "#bae6fd");
      g.fillStyle = "#bae6fd"; g.fillRect(420, top, 200, 452); g.fillStyle = "#fef9c3"; g.fillRect(420, top, 200, lev - top);
      // delivery tube from the flask
      const tube = [[92, 330], [92, 285], [170, 285], [170, 545], [520, 545], [520, 520]]; for (const [w, c] of [[24, "#64748b"], [16, "#f1f5f9"]]) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = "butt"; g.lineJoin = "round"; g.beginPath(); tube.forEach((p, i) => { if (i) g.lineTo(...p); else g.moveTo(...p); }); g.stroke(); }
      g.fillStyle = "#fff"; g.strokeStyle = "#64748b"; g.lineWidth = 5; g.beginPath(); g.moveTo(74, 330); g.lineTo(74, 420); g.lineTo(22, 550); g.lineTo(162, 550); g.lineTo(110, 420); g.lineTo(110, 330); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#e0e7ff"; g.beginPath(); g.moveTo(45, 500); g.lineTo(26, 547); g.lineTo(158, 547); g.lineTo(139, 500); g.fill();
      if (t > this.GO && t < this.GO + 12) for (let i = 0; i < 6; i++) C.ball(g, 50 + i * 17, 540 - ((t * 45 + i * 23) % 42), 5, "#fff", "#6366f1"); C.text(g, say({en: "Mg + HCl", es: "Mg + HCl"}), 92, 576, 21, "#4338ca");
      g.strokeStyle = "#64748b"; g.lineWidth = 6; g.beginPath(); g.moveTo(417, 512); g.lineTo(417, top + 10); g.quadraticCurveTo(417, top - 3, 430, top - 3); g.lineTo(610, top - 3); g.quadraticCurveTo(623, top - 3, 623, top + 10); g.lineTo(623, 512); g.stroke();
      const h2 = (x, y, a) => C.atoms(g, [["H", -8, 0], ["H", 8, 0]], x, y, a, .62);
      for (let n = 0; n < 31; n++) { const at = this.GO + 1.2 + n * .32, u = t - at; if (u < 0) continue; const rise = Math.min(1, u / 1.3), d = C.drift(n, t * 2.2, 15), hx = 440 + (n % 6) * 32 + (Math.floor(n / 6) % 2) * 8, hy = top + 22 + Math.floor(n / 6) * ((lev - top - 34) / 5.6), y0 = 515 - 515 * 0, y = y0 + (Math.max(top + 16, Math.min(lev - 14, hy + d.y)) - y0) * ease(rise, 0, 1), x = 520 + (Math.max(436, Math.min(604, hx + d.x)) - 520) * ease(rise, .2, 1); if (y > lev) C.ball(g, x, y, 15, "#fff", "#38bdf8"); h2(x, y, n + t); }
      const v = ease(t, this.VAP + 1.5, this.VAP + 5), d = C.drift(77, t * 1.6, 34); if (v > 0) { const x = 520 + d.x * v, y = lev + 8 - (lev - top) * .45 * v + d.y * v; C.ball(g, x, y - 2, 24, "#fde047", "#ca8a04"); C.atoms(g, [["O", 0, -4], ["H", -14, 7], ["H", 14, 7]], x, y, 0, .85); }
      C.fade(g, ease(t, this.LEVEL, this.LEVEL + 1), () => { C.dash(g, 200, W, 730, W, "#1d4ed8", 4, [12, 7]); C.text(g, say({en: "levels match", es: "niveles iguales"}), 310, W - 22, 23, "#1d4ed8"); for (const x of [260, 360, 680]) C.arrow(g, x, 290, x, 375, "#7c3aed", 8); C.text(g, say({en: "air: 755.0 torr", es: "aire: 755.0 torr"}), 312, 262, 24, "#6d28d9"); });
      C.text(g, "25 °C", 690, 40, 28, "#b91c1c"); C.fade(g, ease(t, this.VAP, this.VAP + 1), () => C.text(g, "H₂ + H₂O(g)", 520, 26, 25)); C.fade(g, ease(t, this.GO + 4, this.GO + 5) * (1 - ease(t, this.VAP - .8, this.VAP)), () => C.text(g, "H₂", 520, 26, 25));
    });
    C.panel(g, 780, 0, 500, 592, () => {
      C.bg(g, 500, 592); C.text(g, say({en: "Pressure in the tube", es: "Presión en el tubo"}), 250, 32, 27); const H = 330, y0 = 405, a = ease(t, this.LEVEL, this.LEVEL + 1), b = ease(t, this.LEVEL + 3, this.LEVEL + 5);
      C.fade(g, a, () => { C.box(g, 60, y0 - H, 130, H, "#c4b5fd", "#6d28d9"); C.text(g, "755.0", 125, y0 - H / 2 - 16, 30); C.text(g, "torr", 125, y0 - H / 2 + 18, 24); C.text(g, say({en: "total", es: "total"}), 125, y0 + 26, 25, "#6d28d9"); }); C.fade(g, b, () => { const w = H * 23.8 / 755; C.text(g, "=", 235, y0 - H / 2, 44); C.box(g, 280, y0 - H + w, 130, H - w, "#e2e8f0", "#475569"); C.box(g, 280, y0 - H, 130, w, "#f87171", "#b91c1c"); C.text(g, "H₂", 345, y0 - H / 2, 34); C.text(g, "H₂O", 455, y0 - H + 6, 26, "#b91c1c"); C.text(g, "23.8", 455, y0 - H + 36, 24, "#b91c1c"); C.text(g, say({en: "parts", es: "partes"}), 345, y0 + 26, 25, "#475569"); });
      C.card(g, ease(t, this.SUM, this.SUM + 1), 14, 460, 472, 110, "#dcfce7", "#166534", say({en: "Dry hydrogen", es: "Hidrógeno seco"}), "P(H₂) = 755.0 − 23.8 = 731.2 torr");
    });
  }
});
