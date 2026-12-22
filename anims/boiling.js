// Boiling water: hydrogen bonds between molecules break; the O-H covalent bonds inside the molecules do not.
"use strict";
ChemAnim.define("boiling", {
  width: 1280, height: 592, duration: 52,
  HEAT: 8, BREAK: 15, GAS: 24, WRONG: 34, EQ: 43, K: 1.7,
  note: {en: "This is a flat picture of a few molecules. Real liquid water is three-dimensional, its hydrogen bonds constantly break and re-form, and bubbles form throughout the liquid. Hydrogen bond energy is approximate.",
    es: "Esta es una imagen plana de unas pocas moléculas. El agua líquida real es tridimensional, sus puentes de hidrógeno se rompen y se vuelven a formar todo el tiempo, y se forman burbujas en todo el líquido. La energía del puente de hidrógeno es aproximada."},
  steps: [
    {t: 0, label: {en: "Liquid water", es: "Agua líquida"}, text: {en: "In liquid water, the molecules are held close together by <b>hydrogen bonds</b> (orange): the δ+ H of one molecule is attracted to the δ− O of another.", es: "En el agua líquida, las moléculas se mantienen juntas por <b>puentes de hidrógeno</b> (naranja): el H δ+ de una molécula es atraído por el O δ− de otra."}},
    {t: 8, label: {en: "Add heat", es: "Agregar calor"}, text: {en: "Heating makes the molecules move faster. At 100 °C, the energy goes into <b>pulling molecules apart</b> instead of raising the temperature.", es: "Al calentar, las moléculas se mueven más rápido. A 100 °C, la energía se usa para <b>separar las moléculas</b> en vez de subir la temperatura."}},
    {t: 15, label: {en: "What breaks", es: "Qué se rompe"}, text: {en: "Look at the close-up. The <b>hydrogen bond between</b> the molecules breaks. The <b>covalent O–H bonds inside</b> each molecule hold: they are more than 20 times stronger.", es: "Mira el acercamiento. Se rompe el <b>puente de hidrógeno entre</b> las moléculas. Los <b>enlaces covalentes O–H dentro</b> de cada molécula resisten: son más de 20 veces más fuertes."}},
    {t: 24, label: {en: "Steam", es: "Vapor"}, text: {en: "Whole H₂O molecules escape into the gas. Steam is still H₂O, just with the molecules far apart.", es: "Moléculas enteras de H₂O escapan al gas. El vapor sigue siendo H₂O, solo que con las moléculas muy separadas."}},
    {t: 34, label: {en: "Common mistake", es: "Error común"}, text: {en: "Boiling does <b>not</b> split water into hydrogen and oxygen. That would mean breaking the O–H bonds, which is a chemical change.", es: "Hervir <b>no</b> separa el agua en hidrógeno y oxígeno. Para eso habría que romper los enlaces O–H, y sería un cambio químico."}},
    {t: 43, label: {en: "Physical change", es: "Cambio físico"}, text: {en: "Boiling is a <b>physical change</b>: the same molecules before and after. The stronger the attractions between molecules, the higher the boiling point.", es: "Hervir es un <b>cambio físico</b>: las mismas moléculas antes y después. Cuanto más fuertes son las atracciones entre moléculas, más alto es el punto de ebullición."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, K = this.K, HALF = 52.25 * Math.PI / 180, hot = ease(t, this.HEAT, this.BREAK), W = [];
    for (let r = 0; r < 4; r++) for (let c = 0; c < 8; c++) {
      const n = r * 8 + c, rank = r === 3 ? (c * 5) % 8 : r === 2 && c % 2 ? 8 + (c >> 1) : -1, T = this.BREAK + 1 + rank * 1.5, up = rank < 0 ? 0 : ease(t, T, T + 3.5), d = C.drift(n, t * (1 + hot * 1.2), 3 + 4 * hot), far = C.drift(n + 40, t * 1.5, 22);
      const hx = 96 + c * 75 + 19 * r + d.x, hy = 512 - r * 73 + d.y, gx = 80 + (rank % 4) * 158 + 40 * (Math.floor(rank / 4) % 2) + far.x, gy = 52 + Math.floor(rank / 4) * 92 + far.y * .5;
      W.push({x: hx + (gx - hx) * up, y: hy + (gy - hy) * up, a: HALF + d.x * .02 + up * (n * 1.3 + (t - T) * (n % 2 ? .8 : -.7)), up});
    }
    C.panel(g, 0, 0, 760, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 760, 592);
      const top = 262 + 62 * ease(t, this.BREAK + 2, this.GAS + 8); g.fillStyle = "#e0f2fe"; g.fillRect(26, top, 708, 556 - top);
      g.strokeStyle = "#64748b"; g.lineWidth = 6; g.beginPath(); g.moveTo(24, 230); g.lineTo(24, 558); g.lineTo(736, 558); g.lineTo(736, 230); g.stroke();
      if (hot > 0) for (let k = 0; k < 9; k++) C.fade(g, hot, () => { const h = 22 + 5 * Math.sin(t * 9 + k * 2); g.beginPath(); g.moveTo(70 + k * 78, 592); g.quadraticCurveTo(60 + k * 78, 578, 82 + k * 78, 592 - h); g.quadraticCurveTo(106 + k * 78, 580, 96 + k * 78, 592); g.fillStyle = k % 2 ? "#f97316" : "#fb923c"; g.fill(); });
      g.save(); g.scale(K, K); for (const w of W) C.water(g, {x: w.x / K, y: w.y / K, a: w.a}, false); g.restore();
      for (const w of W) for (const s of [-1, 1]) {
        const hx = w.x + 13.5 * K * Math.cos(w.a + s * HALF), hy = w.y + 13.5 * K * Math.sin(w.a + s * HALF);
        for (const o of W) if (o !== w && w.up < .12 && o.up < .12 && Math.hypot(o.x - hx, o.y - hy) < 66) { const L = Math.hypot(o.x - hx, o.y - hy), ux = (o.x - hx) / L, uy = (o.y - hy) / L; C.dash(g, hx + ux * 11, hy + uy * 11, o.x - ux * 18, o.y - uy * 18, "#ea580c", 4, [6, 4]); }
      }
      C.text(g, Math.round(25 + 75 * hot) + " °C", 690, 40, 30, hot > .98 ? "#b91c1c" : "#1f2937");
    });
    // the close-up
    C.text(g, say({en: "Close-up: two water molecules", es: "Acercamiento: dos moléculas de agua"}), 784, 14, 21, "#1f2937", "left", 496);
    C.panel(g, 784, 30, 496, 290, () => {
      g.fillStyle = "#e0f2fe"; g.fillRect(0, 0, 496, 290);
      const br = ease(t, this.BREAK + 2, this.BREAK + 6), sh = (1 + 2 * hot) * Math.sin(t * 9) * .6, x1 = 128 - 16 * br + sh, x2 = 330 + 60 * br - sh, y2 = 122 - 26 * br, k = 3.4;
      const a = {x: x1 / k, y: 122 / k, a: HALF}, b = {x: x2 / k, y: y2 / k, a: .15 - .5 * br};
      if (br < .35) C.dash(g, x1 + 13.5 * k + 24, 122, x2 - 36, y2, "#ea580c", 7, [11, 8]);
      g.save(); g.scale(k, k); C.water(g, a, true); C.water(g, b, true); g.restore();
      const lab = ease(t, this.BREAK, this.BREAK + 1);
      C.text(g, say(br > .5 ? {en: "hydrogen bond: broken", es: "puente de hidrógeno: roto"} : {en: "hydrogen bond", es: "puente de hidrógeno"}), 248, 24, 21, "#c2410c");
      C.fade(g, lab, () => { C.text(g, say({en: "hydrogen bond: about 20 kJ/mol", es: "puente de hidrógeno: unos 20 kJ/mol"}), 248, 234, 21, "#c2410c"); C.text(g, say({en: "O–H covalent bond: 463 kJ/mol", es: "enlace covalente O–H: 463 kJ/mol"}), 248, 266, 21, "#1d4ed8"); });
    });
    C.panel(g, 784, 336, 496, 256, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 496, 256);
      const h2o = [["O", 0, -5], ["H", -15, 7], ["H", 15, 7]];
      C.fade(g, ease(t, this.GAS, this.GAS + 1), () => {
        C.text(g, "✓", 34, 74, 40, "#15803d"); C.text(g, "H₂O(l) → H₂O(g)", 70, 28, 25, "#15803d", "left");
        C.atoms(g, h2o, 110, 78, 0, 1.2); C.arrow(g, 165, 78, 235, 78, "#15803d"); C.atoms(g, h2o, 290, 78, .5, 1.2); C.text(g, say({en: "same molecule", es: "misma molécula"}), 404, 78, 20, "#15803d", "center", 164);
      });
      C.fade(g, ease(t, this.WRONG, this.WRONG + 1), () => {
        C.text(g, "✗", 34, 196, 40, "#b91c1c"); C.text(g, "2 H₂O → 2 H₂ + O₂", 70, 146, 25, "#b91c1c", "left");
        C.atoms(g, h2o, 100, 202); C.atoms(g, h2o, 160, 202); C.arrow(g, 200, 202, 250, 202, "#b91c1c");
        for (const y of [184, 220]) C.atoms(g, [["H", -11, 0], ["H", 11, 0]], 285, y); C.atoms(g, [["O", -16, 0], ["O", 16, 0]], 375, 202);
        const x = ease(t, this.WRONG + 1.5, this.WRONG + 2.3); g.strokeStyle = "#b91c1c"; g.lineWidth = 6; if (x) { g.beginPath(); g.moveTo(66, 240); g.lineTo(66 + 370 * x, 240 - 80 * x); g.stroke(); }
      });
    });
  }
});
