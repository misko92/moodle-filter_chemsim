// Saturated AgCl, then NaCl is added: the extra Cl- pushes Ag+ out of solution.
"use strict";
ChemAnim.define("commonion", {
  width: 1280, height: 592, duration: 48, ADD: 10, SHIFT: 19, NEW: 31, SUM: 38,
  note: {en: "Ion counts are not to scale: the real drop in Ag⁺ is much bigger than the picture shows. Kₛₚ of AgCl = 1.8 × 10⁻¹⁰ at 25 °C. Water is left out.", es: "Las cantidades de iones no están a escala: la disminución real de Ag⁺ es mucho mayor que en el dibujo. Kₛₚ del AgCl = 1.8 × 10⁻¹⁰ a 25 °C. No se muestra el agua."},
  steps: [
    {t: 0, label: {en: "Saturated AgCl", es: "AgCl saturado"}, text: {en: "Solid AgCl sits in water. A tiny amount dissolves, and ions leave and rejoin the solid at the <b>same rate</b>. This is equilibrium: <b>Q = Kₛₚ</b>.", es: "Hay AgCl sólido en agua. Se disuelve una cantidad muy pequeña, y los iones salen del sólido y vuelven a él con la <b>misma rapidez</b>. Es el equilibrio: <b>Q = Kₛₚ</b>."}},
    {t: 10, label: {en: "Add NaCl", es: "Agregar NaCl"}, text: {en: "NaCl dissolves completely and adds a lot of <b>Cl⁻</b>. AgCl also makes Cl⁻, so it is a <b>common ion</b>. Now [Ag⁺][Cl⁻] is too big: <b>Q > Kₛₚ</b>.", es: "El NaCl se disuelve por completo y agrega mucho <b>Cl⁻</b>. El AgCl también produce Cl⁻, así que es un <b>ion común</b>. Ahora [Ag⁺][Cl⁻] es demasiado grande: <b>Q > Kₛₚ</b>."}},
    {t: 19, label: {en: "Shift to the solid", es: "Se desplaza al sólido"}, text: {en: "With so much Cl⁻ around, Ag⁺ ions get caught more often. More AgCl <b>precipitates</b>, and [Ag⁺] drops until Q = Kₛₚ again. Na⁺ just stays in solution.", es: "Con tanto Cl⁻, los iones Ag⁺ quedan atrapados más seguido. <b>Precipita</b> más AgCl y [Ag⁺] baja hasta que otra vez Q = Kₛₚ. El Na⁺ se queda en la solución."}},
    {t: 31, label: {en: "New equilibrium", es: "Nuevo equilibrio"}, text: {en: "Balanced again, but with <b>less Ag⁺</b> and more Cl⁻. <b>Kₛₚ did not change</b>, because the temperature did not change.", es: "Otra vez en equilibrio, pero con <b>menos Ag⁺</b> y más Cl⁻. <b>Kₛₚ no cambió</b>, porque la temperatura no cambió."}},
    {t: 38, label: {en: "Less soluble", es: "Menos soluble"}, text: {en: "AgCl is far <b>less soluble</b> in 0.10 M NaCl than in pure water, about 7000 times less. That is the <b>common ion effect</b>.", es: "El AgCl es mucho <b>menos soluble</b> en NaCl 0.10 M que en agua pura, unas 7000 veces menos. Ese es el <b>efecto del ion común</b>."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, A = this.ADD, H = this.SHIFT;
    C.panel(g, 0, 0, 740, 592, () => {
      C.bg(g, 740, 592); C.beaker(g, 30, 70, 680, 500, 110, "#e0f2fe"); const S = 41, sx = i => 370 + (i - 5.5) * S, sy = r => 548 - r * S;
      for (let r = 0; r < 3; r++) for (let i = 0; i < 12; i++) if (r < 2 || (i > 2 && i < 9)) C.ion(g, {type: (i + r) % 2 ? "Cl" : "Ag", x: sx(i), y: sy(r)});
      const free = (n, x, y) => { const d = C.drift(n, t, 17); return [x + d.x, y + d.y]; };
      // one pair trades places with the solid the whole time
      const trade = (n, type, x, y, i, r, off) => { const c = ((t + off) % 9) / 9, s = c < .3 ? 0 : c < .5 ? ease(c, .3, .5) : c < .75 ? 1 : 1 - ease(c, .75, .95), [fx, fy] = free(n, x, y); C.ion(g, {type, x: fx + (sx(i) - fx) * s, y: fy + (sy(r) - fy) * s}); };
      trade(1, "Ag", 110, 330, 2, 2, 0); trade(2, "Cl", 190, 380, 1, 2, .8);
      // three Ag+ in solution are caught one after another, each with a Cl-
      const caught = [["Ag", 280, 190, 5, 3], ["Cl", 330, 300, 4, 3], ["Ag", 480, 240, 7, 3], ["Cl", 560, 340, 6, 3], ["Ag", 620, 170, 10, 2], ["Cl", 420, 160, 9, 2]]; caught.forEach(([type, x, y, i, r], n) => { const k = Math.floor(n / 2), s = ease(t, H + 1 + k * 3.2, H + 3.6 + k * 3.2), [fx, fy] = free(n + 5, x, y); C.ion(g, {type, x: fx + (sx(i) - fx) * s, y: fy + (sy(r) - fy) * s}); });
      const N = [[150, 200], [250, 300], [390, 240], [540, 180], [615, 285], [600, 420], [90, 230], [450, 350]]; N.forEach(([x, y], n) => { for (const [type, dx, dy] of [["Na", 0, 0], ["Cl", 42, 38]]) { const s = ease(t, A + 1 + n * .4, A + 4 + n * .4), [fx, fy] = free(n * 2 + (dx ? 21 : 20), x + dx, y + dy), x0 = 370 + (dx ? 22 : -14), y0 = -30 - n * 4; if (s > 0) C.ion(g, {type, x: x0 + (fx - x0) * s, y: y0 + (fy - y0) * s}); } });
      C.cap(g, t, A, H, say({en: "+ NaCl", es: "+ NaCl"}), 490, 38, 32, "#166534"); C.cap(g, t, H + 1, this.NEW, say({en: "more AgCl(s) forms", es: "se forma más AgCl(s)"}), 370, 38, 28, "#b91c1c"); C.cap(g, t, 0, A, "AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)", 370, 38, 29); C.cap(g, t, this.NEW, 999, "AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)", 370, 38, 29);
    });
    C.panel(g, 760, 0, 520, 592, () => {
      C.bg(g, 520, 592); const up = ease(t, A + 1, A + 5), down = ease(t, H + 1, H + 10), y0 = 330, bar = (x, h, fill, s, col) => { C.box(g, x, y0 - h, 110, h, fill, col); C.text(g, s, x + 55, y0 + 28, 29, col); }; C.text(g, say({en: "In solution (not to scale)", es: "En solución (no a escala)"}), 260, 32, 24, "#1f2937", "center", 500); g.fillStyle = "#475569"; g.fillRect(40, y0, 440, 3); bar(100, 100 - 72 * down, "#94a3b8", "[Ag⁺]", "#334155"); bar(310, 100 + 155 * up - 12 * down, "#22c55e", "[Cl⁻]", "#166534");
      const big = t > A + 2 && t < this.NEW; C.box(g, 14, 378, 492, 76, big ? "#fee2e2" : "#dcfce7"); C.text(g, big ? "Q > Kₛₚ" : "Q = Kₛₚ", 145, 416, 34, big ? "#b91c1c" : "#166534"); C.text(g, say(big ? {en: "shifts to solid", es: "va hacia el sólido"} : {en: "equilibrium", es: "equilibrio"}), 370, 416, 25, "#1f2937", "center", 240);
      C.fade(g, ease(t, this.SUM, this.SUM + 1), () => { C.box(g, 14, 466, 492, 114, "#fef9c3"); C.text(g, say({en: "AgCl that dissolves:", es: "AgCl que se disuelve:"}), 260, 486, 21, "#854d0e"); C.text(g, say({en: "pure water", es: "agua pura"}), 34, 520, 22, "#1f2937", "left"); C.text(g, "1.3 × 10⁻⁵ M", 486, 520, 26, "#1f2937", "right"); C.text(g, "0.10 M NaCl", 34, 556, 22, "#b91c1c", "left"); C.text(g, "1.8 × 10⁻⁹ M", 486, 556, 26, "#b91c1c", "right"); });
    });
  }
});
