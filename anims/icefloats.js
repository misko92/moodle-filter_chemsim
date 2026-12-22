// Water freezes: hydrogen bonds hold the molecules in open six-sided rings, so ice takes up more space and floats.
"use strict";
ChemAnim.define("icefloats", {
  width: 1280, height: 592, duration: 44, FREEZE: 9, RINGS: 20, FLOAT: 31,
  note: {en: "This is a flat picture. In real ice each molecule is hydrogen bonded to four neighbors in 3-D. The change in height is to scale: about 9%.", es: "Esta es una imagen plana. En el hielo real cada molécula forma puentes de hidrógeno con cuatro vecinas en 3D. El cambio de altura está a escala: cerca del 9%."},
  steps: [
    {t: 0, label: {en: "Liquid water", es: "Agua líquida"}, text: {en: "In liquid water, hydrogen bonds keep breaking and re-forming. The molecules slide past each other and can pack <b>close together</b>.", es: "En el agua líquida, los puentes de hidrógeno se rompen y se vuelven a formar. Las moléculas se deslizan y pueden estar <b>muy juntas</b>."}},
    {t: 9, label: {en: "Freezing", es: "Congelación"}, text: {en: "As water cools, the molecules slow down. At 0 °C each one locks into place where its <b>hydrogen bonds</b> line up best.", es: "Al enfriarse el agua, las moléculas se frenan. A 0 °C cada una queda fija donde sus <b>puentes de hidrógeno</b> se alinean mejor."}},
    {t: 20, label: {en: "Open rings", es: "Anillos abiertos"}, text: {en: "The pattern is made of six-sided rings with <b>empty space</b> in the middle. The same molecules now take up more space, so ice is <b>less dense</b>. Most solids do the opposite.", es: "El patrón está hecho de anillos de seis lados con <b>espacio vacío</b> en el centro. Las mismas moléculas ocupan más espacio, así que el hielo es <b>menos denso</b>. La mayoría de los sólidos hace lo contrario."}},
    {t: 31, label: {en: "Ice floats", es: "El hielo flota"}, text: {en: "0.92 g/mL is less than 1.00 g/mL, so ice floats with about <b>92% of it under water</b>. A lake freezes from the top down, and fish can live under the ice.", es: "0.92 g/mL es menos que 1.00 g/mL, así que el hielo flota con cerca del <b>92% bajo el agua</b>. Un lago se congela de arriba hacia abajo y los peces pueden vivir bajo el hielo."}}
  ],
  setupPairs() {
    if (this.P) return this.P; const ice = [], liq = []; const D = 76, W = D * .866;
    for (let r = 0; r < 3; r++) for (let i = 0; i < 10; i++) { const low = (i + r) % 2 === 0; ice.push({x: 103 + i * W, y: 548 - 50 - (2 - r) * 1.5 * D + (low ? D / 4 : -D / 4) + 10, low, i, r}); }
    for (let n = 0; n < 30; n++) { const r = Math.floor(n / 8), c = n % 8, m = r === 3 ? 6 : 8; liq.push({x: 95 + (c + .5) * 606 / m + 20 * (ChemAnim.hash(n) - .5), y: 526 - r * 76 + 22 * (ChemAnim.hash(n + 50) - .5)}); }
    const left = liq.slice(); for (const p of [...ice].sort((a, b) => b.y - a.y)) { let b = 0; left.forEach((q, k) => { if ((q.x - p.x) ** 2 + 3 * (q.y - p.y) ** 2 < (left[b].x - p.x) ** 2 + 3 * (left[b].y - p.y) ** 2) b = k; }); p.q = left.splice(b, 1)[0]; } return this.P = ice;
  },
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, P = this.setupPairs(), F = this.FREEZE, all = ease(t, F + 1, F + 9), H = [["O", 0, 0]];
    const temp = t < F ? 20 : Math.max(0, 20 - (t - F) * 14), top = 254 - 27 * all;
    C.panel(g, 0, 0, 800, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 800, 592); C.fade(g, 1 - ease(t, this.FLOAT - .5, this.FLOAT + .5), () => {
        g.fillStyle = all > .9 ? "#e0f2fe" : "#bae6fd"; g.fillRect(63, top, 674, 568 - top); g.strokeStyle = "#64748b"; g.lineWidth = 6; g.beginPath(); g.moveTo(60, 130); g.lineTo(60, 571); g.lineTo(740, 571); g.lineTo(740, 130); g.stroke();
        const pos = P.map((p, n) => { const s = ease(t, F + 1.5 + n % 7 * .7, F + 4 + n % 7 * .7), d = C.drift(n, t * 1.2, 15 * (1 - s)), v = 1.3 * s; return {x: p.q.x + (p.x - p.q.x) * s + d.x + v * Math.sin(t * 9 + n), y: p.q.y + (p.y - p.q.y) * s + d.y + v * Math.cos(t * 8 + n), s, p}; });
        C.fade(g, ease(t, this.RINGS, this.RINGS + 1), () => { for (const r of [0, 1]) for (const i of [1, 3, 5, 7]) C.ball(g, 103 + (i + r) * 65.8, P[0].y - 19 + 57 + 114 * r, 38, "#fef08a"); });
        for (let a = 0; a < 30; a++) for (let b = a + 1; b < 30; b++) { const A = pos[a], B = pos[b], d = Math.hypot(A.x - B.x, A.y - B.y), near = Math.hypot(A.p.x - B.p.x, A.p.y - B.p.y) < 80, s = Math.min(A.s, B.s); if (near && s > .9) C.dash(g, A.x, A.y, B.x, B.y, "#f97316", 3, [6, 5]); else if (s < .5 && d < 72 && (a + b + Math.floor(t * .7 + a)) % 3 === 0) C.fade(g, .7, () => C.dash(g, A.x, A.y, B.x, B.y, "#f97316", 3, [6, 5])); }
        pos.forEach((q, n) => { const ang = (n * 1.9 + .8 * Math.sin(t * .8 + n)) * (1 - q.s) + (q.p.low ? 0 : 0) * q.s, low = q.p.low, shape = low ? [["H", 3, -15], ["O", 0, 0], ["H", 0, 21]] : [["O", 0, 0], ["H", 17.5, 11], ["H", -17.5, 11]], flat = [["O", 0, 0], ["H", 16, 12], ["H", -16, 12]]; C.atoms(g, q.s > .6 ? shape : flat, q.x, q.y, ang, 1); });
        C.dash(g, 63, 254, 737, 254, "#1d4ed8", 3, [12, 8]); C.fade(g, ease(t, this.RINGS, this.RINGS + 1), () => C.text(g, say({en: "liquid level was here", es: "el líquido llegaba aquí"}), 730, 200, 21, "#1d4ed8", "right"));
        C.text(g, Math.round(temp) + " °C", 110, 60, 36, temp < 1 ? "#1d4ed8" : "#b91c1c"); C.text(g, say(all < .5 ? {en: "liquid water", es: "agua líquida"} : {en: "ice", es: "hielo"}), 400, 60, 32);
      });
      C.fade(g, ease(t, this.FLOAT, this.FLOAT + 1), () => {
        g.fillStyle = "#7dd3fc"; g.fillRect(63, 230, 674, 338); const bob = 3 * Math.sin(t * 1.4), h = 220, yy = 230 - h * .08 + bob; C.box(g, 280, yy, 240, h, "#e0f2fe", "#0369a1"); C.fade(g, .35, () => { g.fillStyle = "#38bdf8"; g.fillRect(280, 230, 240, yy + h - 230); });
        g.strokeStyle = "#64748b"; g.lineWidth = 6; g.beginPath(); g.moveTo(60, 130); g.lineTo(60, 571); g.lineTo(740, 571); g.lineTo(740, 130); g.stroke(); C.text(g, say({en: "ice", es: "hielo"}), 400, 325, 34, "#075985"); C.text(g, "0.92 g/mL", 400, 365, 26, "#075985"); C.text(g, say({en: "water", es: "agua"}), 630, 450, 32, "#075985"); C.text(g, "1.00 g/mL", 630, 490, 26, "#075985");
        C.text(g, say({en: "8% above", es: "8% arriba"}), 610, 205, 24, "#0369a1"); C.text(g, say({en: "92% below", es: "92% abajo"}), 170, 340, 24, "#075985"); });
    });
    C.panel(g, 820, 0, 460, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 460, 592);
      const card = (y, a, fill, col, h, l1, l2) => C.fade(g, a, () => { C.box(g, 14, y, 432, 150, fill); C.text(g, h, 230, y + 30, 26, col, "center", 415); C.text(g, l1, 230, y + 74, 23, "#1f2937", "center", 415); C.text(g, l2, 230, y + 116, 28, col, "center", 415); });
      card(20, 1, "#dbeafe", "#1d4ed8", say({en: "Liquid", es: "Líquido"}), say({en: "molecules close together", es: "moléculas muy juntas"}), "1.00 g/mL"); card(190, ease(t, this.RINGS, this.RINGS + 1), "#e0f2fe", "#0369a1", say({en: "Ice", es: "Hielo"}), say({en: "open rings, same molecules", es: "anillos abiertos, mismas moléculas"}), "0.92 g/mL");
      card(360, ease(t, this.FLOAT + 1, this.FLOAT + 2), "#dcfce7", "#166534", say({en: "Less dense, so it floats", es: "Menos denso: flota"}), say({en: "same mass, about 9% more volume", es: "misma masa, cerca de 9% más volumen"}), "0.92 < 1.00");
      g.strokeStyle = "#f97316"; C.dash(g, 60, 550, 130, 550, "#f97316", 4, [7, 6]); C.text(g, say({en: "hydrogen bond", es: "puente de hidrógeno"}), 145, 550, 23, "#c2410c", "left");
    });
  }
});
