// Hit a metal and a salt: the metal bends because its electrons move with the ions, the salt shatters because like charges line up.
"use strict";
ChemAnim.define("metals", {
  width: 1280, height: 592, duration: 48, BEND: 9, BREAK: 20, WIRE: 33,
  note: {en: "One flat slice of each solid is shown. Electrons are drawn much larger than they really are.", es: "Se muestra una sola capa plana de cada sólido. Los electrones se dibujan mucho más grandes de lo que son."},
  steps: [
    {t: 0, label: {en: "Two solids", es: "Dos sólidos"}, text: {en: "In a <b>metal</b>, positive ions sit in a <b>sea of electrons</b> that are free to move. In an <b>ionic solid</b>, positive and negative ions alternate and every electron stays with its own ion.", es: "En un <b>metal</b>, los iones positivos están en un <b>mar de electrones</b> que se mueven libremente. En un <b>sólido iónico</b>, los iones positivos y negativos se alternan y cada electrón se queda en su ion."}},
    {t: 9, label: {en: "Hit the metal", es: "Golpear el metal"}, text: {en: "The top layer slides over. The electrons are still all around the ions, so the attraction is <b>still there</b>. The metal changes shape without breaking: it is <b>malleable</b>.", es: "La capa de arriba se desliza. Los electrones siguen rodeando a los iones, así que la atracción <b>continúa</b>. El metal cambia de forma sin romperse: es <b>maleable</b>."}},
    {t: 20, label: {en: "Hit the salt", es: "Golpear la sal"}, text: {en: "The top layer slides over by one ion. Now <b>like charges are next to each other</b>: + above + and − above −. They repel, and the crystal splits. Ionic solids are <b>brittle</b>.", es: "La capa de arriba se desliza un ion. Ahora <b>las cargas iguales quedan juntas</b>: + sobre + y − sobre −. Se repelen y el cristal se parte. Los sólidos iónicos son <b>quebradizos</b>."}},
    {t: 33, label: {en: "Connect a battery", es: "Conectar una batería"}, text: {en: "The metal's free electrons drift toward the + side, so it <b>conducts electricity</b>. The ions in the solid salt are locked in place and there are no free electrons, so it <b>does not conduct</b>.", es: "Los electrones libres del metal se mueven hacia el lado +, así que <b>conduce la electricidad</b>. Los iones de la sal sólida están fijos y no hay electrones libres, así que <b>no conduce</b>."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, S = 82, X0 = 110, Y0 = 220;
    const side = (x0, salt) => C.panel(g, x0, 0, 632, 592, () => {
      const T = salt ? this.BREAK : this.BEND, hit = ease(t, T + 1.5, T + 3), split = salt ? ease(t, T + 5, T + 7) * (1 - ease(t, this.WIRE - 1, this.WIRE)) : 0, slide = S * hit * (1 - ease(t, this.WIRE - 1, this.WIRE)), on = ease(t, this.WIRE + 1, this.WIRE + 2);
      g.fillStyle = salt ? "#faf5ff" : "#eff6ff"; g.fillRect(0, 0, 632, 592); C.text(g, say(salt ? {en: "Ionic solid: NaCl", es: "Sólido iónico: NaCl"} : {en: "Metal: Na", es: "Metal: Na"}), 316, 34, 30);
      const pos = (i, r) => [X0 + i * S + (r ? 0 : slide) + 1.6 * Math.sin(t * 5 + i * 2 + r) + (r ? 0 : split * 18), Y0 + r * S - (r ? 0 : split * 62) + 1.6 * Math.cos(t * 5 + i + r * 3)], plus = (i, r) => !salt || (i + r) % 2 === 0;
      if (!salt) { g.fillStyle = "#bfdbfe"; g.beginPath(); g.roundRect(X0 - 46 + slide, Y0 - 46, S * 4 + 92, S + 6, 24); g.roundRect(X0 - 46, Y0 + S - 50, S * 4 + 92, S * 2 + 92, 24); g.fill(); }
      if (salt) C.fade(g, ease(t, T + 2.8, T + 3.4) * (1 - ease(t, T + 6.5, T + 7.5)), () => { for (let i = 1; i < 5; i++) C.ball(g, X0 + i * S, Y0 + S / 2, 30, "#fca5a5"); });
      for (let r = 0; r < 4; r++) for (let i = 0; i < 5; i++) { const [x, y] = pos(i, r), p = plus(i, r); C.ball(g, x, y, salt ? (p ? 25 : 40) : 27, p ? "#8b5cf6" : "#22c55e", p ? "#5b21b6" : "#166534"); C.mark(g, p ? "Na⁺" : "Cl⁻", x, y, p ? 24 : 32, "#fff"); }
      if (!salt) for (let n = 0; n < 20; n++) {             // free electrons, one for each ion; with the battery they all drift to the + side as well
        const r = n % 4, d = C.drift(n, t * 2.2, 17), W = S * 4 + 76, v = 60 * Math.max(0, t - this.WIRE - 1), x = ((S * Math.floor(n / 4) + 12 + 38 * C.hash(n + 3) + (r % 2) * 30 - v) % W + W) % W, xx = X0 - 38 + x + d.x * .7 + (r ? 0 : slide); C.ball(g, xx, Y0 - S / 2 + 8 + r * S + d.y + 26 * (C.hash(n + 9) - .3) + (r ? 0 : 6), 11, "#facc15", "#854d0e"); C.mark(g, "−", xx, Y0 - S / 2 + 8 + r * S + d.y + 26 * (C.hash(n + 9) - .3) + (r ? 0 : 6), 18, "#1f2937"); }
      const h = ease(t, T, T + 1.5) * (1 - ease(t, T + 3.2, T + 4)); if (h > .02) C.fade(g, h, () => { C.arrow(g, 0 + 0, Y0, 62 + slide * .9, Y0, "#b91c1c", 14); C.text(g, say({en: "push", es: "empuje"}), 40, Y0 - 32, 23, "#b91c1c"); });
      const say1 = (a, b, s, col) => C.fade(g, ease(t, a, a + .8) * (1 - ease(t, b - .6, b)), () => C.text(g, s, 316, 106, 25, col, "center", 600));
      if (!salt) say1(T + 3.5, this.WIRE, say({en: "slides, and still holds together", es: "se desliza y sigue unido"}), "#166534"); else { say1(T + 3, T + 5.6, say({en: "like charges repel", es: "las cargas iguales se repelen"}), "#b91c1c"); say1(T + 6, this.WIRE, say({en: "splits apart", es: "se parte"}), "#b91c1c"); }
      C.fade(g, on, () => { g.strokeStyle = "#1f2937"; g.lineWidth = 5; g.beginPath(); g.moveTo(64, 350); g.lineTo(24, 350); g.lineTo(24, 560); g.lineTo(608, 560); g.lineTo(608, 350); g.lineTo(X0 + S * 4 + 46, 350); g.stroke(); C.box(g, 256, 536, 120, 48, "#1f2937"); C.text(g, "+", 280, 560, 32, "#fca5a5"); C.text(g, "−", 352, 560, 32, "#93c5fd");
        C.text(g, "+", 50, 322, 36, "#b91c1c"); C.text(g, "−", 528, 322, 36, "#1d4ed8"); C.text(g, say(salt ? {en: "does not conduct", es: "no conduce"} : {en: "conducts", es: "conduce"}), 316, 106, 27, salt ? "#b91c1c" : "#166534"); });
    });
    side(0, false); side(648, true);
  }
});
