// Strong and weak acid at the same concentration: every HCl ionizes, only about 1 in 12 HF does.
"use strict";
ChemAnim.define("acids", {
  width: 1280, height: 592, duration: 58,
  GIVE: 8, HCL: 18, HF: 27, BACK: 36, SUM: 46, ORDER: [5, 0, 10, 3, 8, 6, 1, 11, 4, 9, 2, 7],
  note: {en: "Water molecules that did not react are left out of the beakers. About 8% of the HF is ionized in a 0.10 M solution, which is 1 of every 12 molecules.",
    es: "En los vasos no se muestran las moléculas de agua que no reaccionaron. En una solución 0.10 M se ioniza cerca del 8% del HF, es decir, 1 de cada 12 moléculas."},
  steps: [
    {t: 0, label: {en: "Same amount", es: "Misma cantidad"}, text: {en: "Both beakers start with the <b>same number</b> of acid molecules in the same volume, so both are 0.10 M. The only difference is which acid it is.", es: "Los dos vasos empiezan con el <b>mismo número</b> de moléculas de ácido en el mismo volumen, así que ambos son 0.10 M. La única diferencia es el ácido."}},
    {t: 8, label: {en: "Acids give H⁺", es: "Los ácidos ceden H⁺"}, text: {en: "An acid gives an <b>H⁺</b> to a water molecule. That makes <b>H₃O⁺</b> (hydronium) and leaves a negative ion behind.", es: "Un ácido cede un <b>H⁺</b> a una molécula de agua. Así se forma <b>H₃O⁺</b> (hidronio) y queda un ion negativo."}},
    {t: 18, label: {en: "HCl: all", es: "HCl: todas"}, text: {en: "<b>Every</b> HCl molecule gives away its H⁺. No HCl molecules are left. That is a <b>strong acid</b>, and we write it with a one-way arrow.", es: "<b>Todas</b> las moléculas de HCl ceden su H⁺. No queda ninguna molécula de HCl. Eso es un <b>ácido fuerte</b> y se escribe con una sola flecha."}},
    {t: 27, label: {en: "HF: a few", es: "HF: unas pocas"}, text: {en: "Only about <b>1 out of 12</b> HF molecules gives away its H⁺. The rest stay as HF. That is a <b>weak acid</b>.", es: "Solo alrededor de <b>1 de cada 12</b> moléculas de HF cede su H⁺. Las demás siguen como HF. Eso es un <b>ácido débil</b>."}},
    {t: 36, label: {en: "Equilibrium", es: "Equilibrio"}, text: {en: "It is not always the same molecule. One F⁻ takes an H⁺ back while a different HF gives one away. The number of ions stays the same: <b>equilibrium</b>, with a double arrow.", es: "No siempre es la misma molécula. Un F⁻ recupera un H⁺ mientras otra molécula de HF cede el suyo. El número de iones no cambia: <b>equilibrio</b>, con doble flecha."}},
    {t: 46, label: {en: "Compare", es: "Comparar"}, text: {en: "Same concentration, very different pH. <b>Strong</b> and <b>weak</b> describe how much of the acid ionizes, <b>not</b> how concentrated it is.", es: "Misma concentración, pH muy diferente. <b>Fuerte</b> y <b>débil</b> indican cuánto se ioniza el ácido, <b>no</b> qué tan concentrado está."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease;
    const hydronium = (x, y, k) => C.atoms(g, [["O", 0, 0], ["H", -18, 9], ["H", 18, 9], ["H", 0, -20]], x, y, 0, k);
    const beaker = (x0, el, i) => C.panel(g, x0, 0, 400, 592, () => {
      const strong = !i, half = el === "Cl" ? 25 : 19, col = strong ? "#166534" : "#4d7c0f";
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 400, 592);
      C.text(g, say(strong ? {en: "0.10 M HCl", es: "HCl 0.10 M"} : {en: "0.10 M HF", es: "HF 0.10 M"}), 200, 28, 30);
      g.fillStyle = "#e0f2fe"; g.fillRect(16, 72, 368, 404); g.strokeStyle = "#64748b"; g.lineWidth = 5; g.beginPath(); g.moveTo(14, 54); g.lineTo(14, 478); g.lineTo(386, 478); g.lineTo(386, 54); g.stroke();
      let ions = 0;
      for (let n = 0; n < 12; n++) {
        const d = C.drift(n + 20 * i, t, 9), x = 86 + (n % 3) * 117 + d.x, y = 126 + Math.floor(n / 3) * 98 + d.y, r = this.ORDER.indexOf(n);
        let s = 0;                                         // 0 = whole molecule, 1 = ionized
        if (strong) s = ease(t, this.HCL + 1 + r * .42, this.HCL + 2.2 + r * .42);
        else if (n === 4) s = ease(t, this.HF + 2, this.HF + 3.5) - ease(t, this.BACK + 2, this.BACK + 3.5) + ease(t, this.BACK + 8.2, this.BACK + 9.4);
        else if (n === 7) s = ease(t, this.BACK + 2, this.BACK + 3.5) - ease(t, this.BACK + 8.2, this.BACK + 9.4);
        if (s >= .5) ions++;
        if (!strong && s > 0) C.fade(g, s, () => C.ball(g, x, y, 54, "#fef08a"));
        if (s < .5) C.atoms(g, [[el, -6 - 8 * s, 0], ["H", half + 26 * s, 0]], x, y);
        else { const q = 2 * (s - .5); C.atoms(g, [[el, 0, 0]], x - 10 - 20 * q, y); C.fade(g, q, () => { hydronium(x + 26, y, .85); C.text(g, "−", x - 30 + half * .9, y - 22, 28, "#b91c1c"); C.text(g, "+", x + 48, y - 18, 26, "#1d4ed8"); }); }
      }
      const when = strong ? this.HCL : this.HF;
      C.fade(g, ease(t, when, when + 1), () => C.text(g, say({en: ions + " of 12 ionized", es: ions + " de 12 ionizadas"}), 200, 508, 25, col));
      C.fade(g, ease(t, this.SUM, this.SUM + 1), () => C.text(g, strong ? "pH = 1.00" : "pH ≈ 2.1", 200, 558, 36, strong ? "#b91c1c" : "#c2410c"));
      if ((strong && t >= this.HF && t < this.SUM) || (!strong && t >= this.HCL && t < this.HF)) { g.globalAlpha = .55; g.fillStyle = "#fff"; g.fillRect(0, 0, 400, 592); g.globalAlpha = 1; }
    });
    beaker(0, "Cl", 0); beaker(414, "F", 1);
    C.panel(g, 828, 0, 452, 592, () => {                    // what one molecule does, and the equations
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 452, 592);
      C.text(g, say({en: "Close-up: giving H⁺ to water", es: "Acercamiento: ceder H⁺ al agua"}), 226, 28, 23, "#1f2937", "center", 436);
      g.fillStyle = "#e0f2fe"; g.fillRect(14, 54, 424, 210);
      const u = ease(t, this.GIVE + 2, this.GIVE + 5), k = 1.8, xa = 112 - 14 * u, xw = 320 + 10 * u, y = 142;
      if (u > .02 && u < .98) C.fade(g, .8, () => C.ball(g, 215, y, 70, "#fef08a"));
      C.atoms(g, [["O", 0, 0], ["H", 14, -18], ["H", 14, 18]], xw, y, 0, k); C.atoms(g, [["Cl", 0, 0]], xa, y, 0, k);
      const h0 = xa + 30 * k; C.atoms(g, [["H", 0, 0]], h0 + (xw - 23 * k - h0) * u, y, 0, k);
      C.fade(g, u, () => { C.text(g, "−", xa + 40, y - 46, 38, "#b91c1c"); C.text(g, "+", xw + 62, y - 50, 34, "#1d4ed8"); });
      C.text(g, u < .5 ? "HCl" : "Cl⁻", xa + (u < .5 ? 12 : 0), 236, 27, "#166534"); C.text(g, u < .5 ? "H₂O" : "H₃O⁺", xw, 236, 27, "#b91c1c");
      C.fade(g, ease(t, this.HCL, this.HCL + 1), () => { C.box(g, 14, 284, 424, 92, "#dcfce7"); C.text(g, say({en: "Strong acid: all of it", es: "Ácido fuerte: todo"}), 226, 306, 22, "#166534"); C.text(g, "HCl + H₂O → H₃O⁺ + Cl⁻", 226, 346, 27, "#1f2937", "center", 408); });
      C.fade(g, ease(t, this.HF, this.HF + 1), () => { C.box(g, 14, 390, 424, 92, "#ecfccb"); C.text(g, say({en: "Weak acid: a little of it", es: "Ácido débil: un poco"}), 226, 412, 22, "#4d7c0f"); C.text(g, "HF + H₂O ⇌ H₃O⁺ + F⁻", 226, 452, 27, "#1f2937", "center", 408); });
      C.fade(g, ease(t, this.SUM + 1, this.SUM + 2), () => { C.text(g, say({en: "more H₃O⁺ = lower pH", es: "más H₃O⁺ = menor pH"}), 226, 520, 25, "#1d4ed8"); C.text(g, say({en: "strong ≠ concentrated", es: "fuerte ≠ concentrado"}), 226, 560, 25, "#b91c1c"); });
    });
  }
});
