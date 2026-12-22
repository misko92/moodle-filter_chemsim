// Zn metal in CuSO4(aq): each Cu2+ takes two electrons from the zinc and plates out, and a Zn2+ leaves.
"use strict";
ChemAnim.define("zinccopper", {
  width: 1280, height: 592, duration: 52, IN: 9, EL: 14, OUT: 21, MORE: 29, SUM: 42,
  note: {en: "Water is left out, and only the edge of the zinc strip is shown.", es: "No se muestra el agua y solo se ve el borde de la lámina de zinc."},
  steps: [
    {t: 0, label: {en: "Zinc in blue solution", es: "Zinc en solución azul"}, text: {en: "A strip of zinc metal sits in blue CuSO₄(aq). The blue color comes from <b>Cu²⁺</b> ions. This is a close-up of the metal's surface.", es: "Una lámina de zinc está en CuSO₄(aq), de color azul. El color viene de los iones <b>Cu²⁺</b>. Este es un acercamiento a la superficie del metal."}},
    {t: 9, label: {en: "Cu²⁺ arrives", es: "Llega el Cu²⁺"}, text: {en: "A Cu²⁺ ion bumps into the zinc. Cu²⁺ attracts electrons more strongly than Zn²⁺ does, so zinc's electrons will move to it.", es: "Un ion Cu²⁺ choca con el zinc. El Cu²⁺ atrae electrones con más fuerza que el Zn²⁺, así que los electrones del zinc pasarán a él."}},
    {t: 14, label: {en: "2 electrons move", es: "Se mueven 2 electrones"}, text: {en: "A Zn atom <b>loses 2 electrons</b> (oxidation) and the Cu²⁺ ion <b>gains 2 electrons</b> (reduction). Cu²⁺ is now a neutral Cu atom, stuck to the surface.", es: "Un átomo de Zn <b>pierde 2 electrones</b> (oxidación) y el ion Cu²⁺ <b>gana 2 electrones</b> (reducción). El Cu²⁺ ahora es un átomo neutro de Cu, pegado a la superficie."}},
    {t: 21, label: {en: "Zn²⁺ leaves", es: "Sale el Zn²⁺"}, text: {en: "The zinc atom that lost its electrons is now <b>Zn²⁺</b>. Water pulls it off the metal and into the solution. One Cu²⁺ out of the solution, one Zn²⁺ in.", es: "El átomo de zinc que perdió sus electrones ahora es <b>Zn²⁺</b>. El agua lo saca del metal hacia la solución. Sale un Cu²⁺ de la solución y entra un Zn²⁺."}},
    {t: 29, label: {en: "Again and again", es: "Una y otra vez"}, text: {en: "This keeps repeating. The strip gets a reddish-brown coat of <b>copper</b>, the zinc is eaten away, and the <b>blue color fades</b>. SO₄²⁻ just watches: it is a <b>spectator ion</b>.", es: "Esto se repite. La lámina se cubre de <b>cobre</b> café rojizo, el zinc se consume y el <b>color azul se aclara</b>. El SO₄²⁻ solo observa: es un <b>ion espectador</b>."}},
    {t: 42, label: {en: "Net ionic equation", es: "Ecuación iónica neta"}, text: {en: "The 2 electrons lost by Zn are the same 2 electrons gained by Cu²⁺, so they cancel. Zn is the <b>reducing agent</b> and Cu²⁺ is the <b>oxidizing agent</b>.", es: "Los 2 electrones que pierde el Zn son los mismos 2 que gana el Cu²⁺, así que se cancelan. El Zn es el <b>agente reductor</b> y el Cu²⁺ es el <b>agente oxidante</b>."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, S = 62, zn = (x, y, s) => C.chip(g, s, x, y, 29, "#cbd5e1", "#334155", "#0f172a"), cu = (x, y, s) => C.chip(g, s, x, y, 27, s === "Cu" ? "#b45309" : "#2563eb", s === "Cu" ? "#7c2d12" : "#1e3a8a");
    // rounds: [start of arrival, start of electron move, start of leaving, row of the Zn that leaves, row where the Cu lands]
    const J = [[this.IN + .5, this.EL + 1, this.OUT + 1, 4, 3], ...[[1, 0], [7, 6], [2, 3, 1], [5, 6, 1], [8, 0, 1]].map(([a, b, l = 0], i) => { const T = this.MORE + .5 + i * 1.7; return [T, T + 1.7, T + 3, a, b, l]; })], done = J.filter(j => t > j[1] + 2).length;
    C.panel(g, 0, 0, 800, 592, () => {
      const blue = .5 - .068 * J.reduce((s, j) => s + ease(t, j[0], j[1] + 2), 0); C.bg(g, 800, 592, "#f8fafc"); g.fillStyle = `rgba(59,130,246,${blue})`; g.fillRect(190, 0, 610, 592); g.fillStyle = "#94a3b8"; g.fillRect(0, 0, 192, 592);
      const Y = r => 34 + r * 65.5;
      for (let r = 0; r < 9; r++) for (let c = 0; c < 3; c++) if (c < 2 || !J.some(j => j[3] === r)) zn(34 + c * S + (r % 2 ? 4 : -4), Y(r), "Zn");
      const so = [[330, 70], [700, 130], [420, 300], [690, 350], [560, 540], [310, 500]]; so.forEach(([x, y], i) => { const d = C.drift(i + 60, t, 12); C.pill(g, "SO₄²⁻", x + d.x, y + d.y, "#fde047", "#1f2937", 20); });
      const start = [[470, 200], [380, 150], [600, 440], [560, 70], [420, 420], [720, 520]], end = [[430, 520], [560, 170], [640, 250], [300, 215], [500, 380], [720, 455]];
      J.forEach(([a, b, c, rz, rc, l = 0], i) => { const cx = 218 + 54 * l;
        const d = C.drift(i, t, 12), s = ease(t, a, b), hit = ease(t, b + 1.4, b + 1.8), x = start[i][0] + d.x + (cx - start[i][0] - d.x) * s, y = start[i][1] + d.y + (Y(rc) - start[i][1] - d.y) * s;
        const u = ease(t, c, c + 2.6), e = C.drift(i + 20, t, 10), zx = 34 + 2 * S + (rz % 2 ? 4 : -4), X = zx + (end[i][0] + e.x - zx) * u, YY = Y(rz) + (end[i][1] + e.y - Y(rz)) * u; if (Math.sin(Math.PI * ease(t, b, b + 1.8)) > .05) C.fade(g, Math.sin(Math.PI * ease(t, b, b + 1.8)), () => { C.ball(g, zx, Y(rz), 44, "#fef08a"); C.ball(g, cx, Y(rc), 44, "#fef08a"); });
        zn(X, YY, t > b + .5 ? "Zn²⁺" : "Zn"); cu(x, y, hit > .5 ? "Cu" : "Cu²⁺");
        if (t > b && t < b + 1.9) for (const k of [0, 1]) { const q = ease(t, b + k * .25, b + 1.5 + k * .25), ex = zx + (cx - zx) * q, ey = Y(rz) + (Y(rc) - Y(rz)) * q - Math.sin(Math.PI * q) * (k ? 26 : -8); C.chip(g, "e⁻", ex, ey, 15, "#facc15", "#854d0e", "#1f2937"); }
      });
      C.pill(g, say({en: "zinc metal", es: "zinc metálico"}), 96, 566, "#fff", "#1f2937", 20); C.pill(g, "CuSO₄(aq)", 700, 28, "#fff", "#1d4ed8", 22);
    });
    C.panel(g, 820, 0, 460, 592, () => {
      C.bg(g, 460, 592); C.card(g, ease(t, this.EL, this.EL + 1), 14, 14, 432, 120, "#fee2e2", "#b91c1c", say({en: "Reduction", es: "Reducción"}), "Cu²⁺ + 2 e⁻ → Cu", say({en: "gains electrons", es: "gana electrones"})); C.card(g, ease(t, this.EL + 1.5, this.EL + 2.5), 14, 146, 432, 120, "#dbeafe", "#1d4ed8", say({en: "Oxidation", es: "Oxidación"}), "Zn → Zn²⁺ + 2 e⁻", say({en: "loses electrons", es: "pierde electrones"}));
      C.fade(g, ease(t, this.OUT, this.OUT + 1), () => { C.box(g, 14, 280, 432, 150, "#fff", "#94a3b8"); C.text(g, say({en: "Count so far", es: "Cuenta hasta ahora"}), 230, 304, 21, "#475569"); C.text(g, say({en: "Cu atoms formed", es: "átomos de Cu formados"}), 34, 344, 23, "#b45309", "left", 320); C.text(g, done, 415, 344, 30); C.text(g, say({en: "Zn²⁺ ions formed", es: "iones Zn²⁺ formados"}), 34, 392, 23, "#334155", "left", 320); C.text(g, J.filter(j => t > j[2] + .5).length, 415, 392, 30); });
      C.card(g, ease(t, this.SUM, this.SUM + 1), 14, 444, 432, 134, "#dcfce7", "#166534", say({en: "Net ionic equation", es: "Ecuación iónica neta"}), "Zn(s) + Cu²⁺(aq) →", "Zn²⁺(aq) + Cu(s)");
    });
  }
});
