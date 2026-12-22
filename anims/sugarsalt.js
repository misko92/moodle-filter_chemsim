// Salt comes apart into ions, sugar comes apart into whole molecules.
"use strict";
ChemAnim.define("sugarsalt", {
  width: 1280, height: 592, duration: 46, SALT: 8, SUGAR: 20, SUM: 33,
  note: {en: "Only a few water molecules are drawn, and a sugar molecule is shown as two joined rings instead of all 45 atoms.", es: "Solo se dibujan unas pocas moléculas de agua, y la molécula de azúcar se muestra como dos anillos unidos en vez de sus 45 átomos."},
  steps: [
    {t: 0, label: {en: "Two white solids", es: "Dos sólidos blancos"}, text: {en: "Table salt and table sugar look alike and both dissolve in water. There are <b>8 NaCl units</b> on the left and <b>8 sugar molecules</b> on the right.", es: "La sal y el azúcar de mesa se parecen y ambas se disuelven en agua. Hay <b>8 unidades de NaCl</b> a la izquierda y <b>8 moléculas de azúcar</b> a la derecha."}},
    {t: 8, label: {en: "Salt", es: "Sal"}, text: {en: "NaCl is ionic. Water pulls the crystal apart into separate <b>Na⁺ and Cl⁻ ions</b>. The attraction between ions and water is an <b>ion-dipole</b> force.", es: "El NaCl es iónico. El agua separa el cristal en <b>iones Na⁺ y Cl⁻</b>. La atracción entre los iones y el agua es una fuerza <b>ion-dipolo</b>."}},
    {t: 20, label: {en: "Sugar", es: "Azúcar"}, text: {en: "Sugar is molecular. Water forms <b>hydrogen bonds</b> with it and pulls the molecules away from <b>each other</b>. The covalent bonds <b>inside</b> each molecule do not break.", es: "El azúcar es molecular. El agua forma <b>puentes de hidrógeno</b> con ella y separa las moléculas <b>unas de otras</b>. Los enlaces covalentes <b>dentro</b> de cada molécula no se rompen."}},
    {t: 33, label: {en: "Compare", es: "Comparar"}, text: {en: "8 NaCl made <b>16</b> particles, but 8 sugar molecules are still <b>8</b> particles. Salt water has free ions, so it conducts electricity. Sugar water does not.", es: "8 NaCl formaron <b>16</b> partículas, pero 8 moléculas de azúcar siguen siendo <b>8</b> partículas. El agua con sal tiene iones libres, así que conduce la electricidad. El agua con azúcar no."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease;
    const sugar = (x, y, a, k = 1) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(k, k); for (const [cx, n, r] of [[-22, 6, 21], [23, 5, 20]]) { g.beginPath(); for (let i = 0; i < n; i++) { const q = i / n * 2 * Math.PI + (n === 5 ? Math.PI : 0); g.lineTo(cx + r * Math.cos(q), r * Math.sin(q)); } g.closePath(); g.fillStyle = "#fbbf24"; g.fill(); g.strokeStyle = "#92400e"; g.lineWidth = 3; g.stroke(); } C.ball(g, 1, 0, 6, "#ef4444", "#7f1d1d"); for (const [hx, hy] of [[-34, -25], [-34, 25], [-10, 26], [34, -24], [34, 24]]) C.ball(g, hx, hy, 5.5, "#ef4444", "#7f1d1d"); g.restore(); };
    const waters = (x, y, r, a, n, turn) => C.fade(g, a, () => { for (let i = 0; i < n; i++) { const q = i / n * 2 * Math.PI + turn; C.water(g, {x: x + r * Math.cos(q), y: y + r * Math.sin(q), a: 0}, 0); } });
    const shell = (x, y, r, a, n, turn, out) => C.fade(g, a, () => { for (let i = 0; i < n; i++) { const q = i / n * 2 * Math.PI + turn; C.water(g, {x: x + r * Math.cos(q), y: y + r * Math.sin(q), a: out === undefined ? q + i * 2.1 : out ? q : q + Math.PI}); } });
    const side = (x0, salt) => C.panel(g, x0, 0, 632, 592, () => {
      C.bg(g, 632, 592); const T = salt ? this.SALT : this.SUGAR, sum = ease(t, this.SUM, this.SUM + 1); C.text(g, salt ? "NaCl" : say({en: "Sugar, C₁₂H₂₂O₁₁", es: "Azúcar, C₁₂H₂₂O₁₁"}), 316, 30, 30); C.beaker(g, 20, 62, 592, 440, 86, "#e0f2fe");
      const n = salt ? 16 : 8, order = salt ? [3, 0, 7, 2, 4, 1, 6, 5, 11, 8, 15, 10, 12, 9, 14, 13] : [2, 0, 3, 1, 6, 4, 7, 5];
      for (let w = 0; w < 22; w++) { const d = C.drift(w + 60, t, 12), x = 52 + (w * 137) % 530, y = 118 + (w * 89) % 210; C.fade(g, .85 * (1 - .8 * ease(t, T + 2, T + 8)), () => C.water(g, {x: x + d.x, y: y + d.y, a: w + .4 * Math.sin(t + w)})); }
      for (let i = 0; i < n; i++) {
        const k = order.indexOf(i), s = ease(t, T + 1 + k * (salt ? .45 : .9), T + 3.5 + k * (salt ? .45 : .9)), d = C.drift(i + (salt ? 0 : 30), t, 8), c = i % 4, r = Math.floor(i / 4);
        const [x1, y1, x2, y2] = salt ? [316 + (c - 1.5) * 41, 476 - (3 - r) * 41, 92 + c * 150 + (r % 2 ? 10 : -10), 140 + r * 104] : [316 + (c - 1.5) * 96, 464 - (1 - r) * 60, 118 + c * 134, 185 + r * 190], x = x1 + (x2 + d.x - x1) * s, y = y1 + (y2 + d.y - y1) * s;
        if (salt) { const na = (c + r) % 2 === 0; shell(x, y, na ? 35 : 45, ease(s, .5, 1), na ? 5 : 6, i + t * .15, na); C.ion(g, {type: na ? "Na" : "Cl", x, y}); } else { shell(x, y, 58, ease(s, .5, 1), 6, i + t * .12); sugar(x, y, .5 * Math.sin(t * .5 + i) * s); }
      }
      C.cap(g, t, T + 2, 999, say(salt ? {en: "separate ions", es: "iones separados"} : {en: "separate, whole molecules", es: "moléculas enteras y separadas"}), 316, 526, 25, salt ? "#6d28d9" : "#92400e"); C.fade(g, sum, () => C.text(g, say(salt ? {en: "8 NaCl → 16 particles; conducts", es: "8 NaCl → 16 partículas; conduce"} : {en: "8 sugar → 8 particles; does not conduct", es: "8 de azúcar → 8 partículas; no conduce"}), 316, 565, 25, "#166534", "center", 610));
    });
    side(0, true); side(648, false);
  }
});
