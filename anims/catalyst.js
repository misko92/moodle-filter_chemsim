// C2H4 + H2 on a nickel surface: both stick, the H-H bond breaks, H atoms add one at a time, C2H6 leaves.
"use strict";
ChemAnim.define("catalyst", {
  width: 1280, height: 592, duration: 50, H2: 8, STICK: 16, ADD: 23, OFF: 32, WHY: 39,
  note: {en: "Simplified. The energy diagram is not drawn to scale, and a real path on the surface has several small hills instead of one.", es: "Simplificado. El diagrama de energía no está a escala, y el camino real en la superficie tiene varias cimas pequeñas en vez de una."},
  steps: [
    {t: 0, label: {en: "The reaction", es: "La reacción"}, text: {en: "C₂H₄ + H₂ → C₂H₆. In the gas alone this is extremely slow, because the strong H–H bond is hard to break. A <b>nickel surface</b> gives the reaction another way to go.", es: "C₂H₄ + H₂ → C₂H₆. Solo en el gas es extremadamente lenta, porque el enlace H–H es fuerte y difícil de romper. Una <b>superficie de níquel</b> le da otro camino."}},
    {t: 8, label: {en: "H₂ sticks and splits", es: "El H₂ se pega y se separa"}, text: {en: "H₂ lands on the nickel. As each H atom bonds to the metal, the <b>H–H bond breaks</b>. Now there are single H atoms sitting on the surface.", es: "El H₂ llega al níquel. Al enlazarse cada átomo de H con el metal, se <b>rompe el enlace H–H</b>. Ahora hay átomos de H sueltos sobre la superficie."}},
    {t: 16, label: {en: "C₂H₄ sticks", es: "El C₂H₄ se pega"}, text: {en: "C₂H₄ lands nearby. Its electrons bond with the metal, which <b>weakens the C=C double bond</b> and holds the molecule in the right position.", es: "El C₂H₄ llega cerca. Sus electrones se enlazan con el metal, lo que <b>debilita el doble enlace C=C</b> y mantiene la molécula en la posición correcta."}},
    {t: 23, label: {en: "H atoms add", es: "Se agregan los H"}, text: {en: "One H atom slides over and bonds to a carbon, then the other H does the same. The double bond is now a <b>single bond</b>.", es: "Un átomo de H se desliza y se enlaza con un carbono, y luego el otro hace lo mismo. El doble enlace ahora es <b>sencillo</b>."}},
    {t: 32, label: {en: "Product leaves", es: "Sale el producto"}, text: {en: "C₂H₆ does not hold on to the metal, so it floats away. The nickel is <b>exactly as it was</b>, ready for the next molecules. A catalyst is <b>not used up</b>.", es: "El C₂H₆ no se queda pegado al metal, así que se aleja. El níquel queda <b>igual que antes</b>, listo para las siguientes moléculas. Un catalizador <b>no se consume</b>."}},
    {t: 39, label: {en: "Lower hill", es: "Cima más baja"}, text: {en: "The new path has a lower <b>activation energy</b>, so more collisions succeed. The reactants and products are the same, so <b>ΔH does not change</b>.", es: "El nuevo camino tiene menor <b>energía de activación</b>, así que más choques tienen éxito. Los reactivos y productos son los mismos, así que <b>ΔH no cambia</b>."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, K = 1.45;
    C.panel(g, 0, 0, 760, 592, () => {
      C.bg(g, 760, 592, "#f0f9ff"); const top = 400, S = 64;
      for (let r = 2; r >= 0; r--) for (let i = -1; i < 13; i++) C.chip(g, "Ni", 28 + i * S + (r % 2 ? S / 2 : 0), top + 42 + r * 56, 33, "#a8a29e", "#57534e", "#1c1917");
      const a = this.H2, b = this.STICK, c = this.ADD, o = this.OFF, up = ease(t, o + 1, o + 5), y0 = top - 12, d1 = C.drift(1, t, 7), d2 = C.drift(2, t, 7), f1 = 1 - ease(t, a + 1, a + 3), f2 = 1 - ease(t, b + 1, b + 3.5), f3 = up;
      // carbon pair
      const [cx, cy] = C.key(t, [[b + 1, 250, 190], [b + 3.5, 412, y0 - 30], [o + 1, 412, y0 - 30], [o + 5, 380, 170]]), X = cx + d2.x * (f2 + f3), Y = cy + d2.y * (f2 + f3), add1 = ease(t, c + 1.2, c + 3), add2 = ease(t, c + 4.7, c + 6.5), gap = 23 + 3 * Math.max(add1, 0), lift = ease(t, b + 2.5, b + 3.5);
      const h1 = C.key(t, [[a + 1, 560, 150], [a + 3, 560, y0 - 6], [a + 3.6, 560, y0 - 6], [a + 5.2, 540, y0 - 6]]), h2 = C.key(t, [[a + 1, 592, 150], [a + 3, 592, y0 - 6], [a + 3.6, 592, y0 - 6], [a + 5.2, 668, y0 - 6], [c + 3, 668, y0 - 6], [c + 4.7, 668, y0 - 6]]);
      const Hs = (x, y) => C.atoms(g, [["H", 0, 0]], x, y, 0, K), glow = Math.sin(Math.PI * ease(t, a + 3, a + 5.2)); if (glow > .05) C.fade(g, glow, () => C.ball(g, 590, y0 - 6, 60, "#fef08a"));
      // each C has two H; the added H goes to the lower outside of a carbon, so the others tip up
      const Lx = X - gap, Rx = X + gap, tip = (s, ad) => [[s * 26, -26 - 6 * lift], [s * (38 - 34 * ad), 20 - 26 * lift - 18 * ad]];
      for (const [px, s, ad] of [[Lx, -1, add2], [Rx, 1, add1]]) for (const [hx, hy] of tip(s, ad)) Hs(px + hx * 1.15, Y + hy * 1.15);
      const to = (h, tx, ty, s, n) => { const w = ease(t, n, n + 1.8); return [h[0] + d1.x * f1 + (tx - h[0]) * w, h[1] + d1.y * f1 + (ty - h[1]) * w - 0 * s]; };
      const A = to(h1, Rx + 38, Y + 18, 1, c + 1.2), B0 = to(h2, Lx - 38, Y + 18, 1, c + 4.7), hop = Math.sin(Math.PI * ease(t, c + 4.7, c + 6.5)) * 105, B = [B0[0], B0[1] - hop]; C.atoms(g, [["C", 0, 0]], Lx, Y, 0, K); C.atoms(g, [["C", 0, 0]], Rx, Y, 0, K); Hs(...A); Hs(...B);
      C.fade(g, 1 - ease(t, a + 2, a + 3), () => C.text(g, "H₂", 576 + d1.x, 100, 28, "#475569")); C.fade(g, 1 - ease(t, b + 2, b + 3), () => C.text(g, "C₂H₄", X, Y - 72, 28, "#475569")); C.fade(g, ease(t, o + 3, o + 4), () => C.text(g, "C₂H₆", X, Y - 76, 30, "#166534"));
      const cap = (p, q, s, col = "#1f2937") => C.cap(g, t, p, q, say(s), 380, 36, 28, col, 740); cap(0, a, {en: "C₂H₄ and H₂ above a nickel surface", es: "C₂H₄ y H₂ sobre una superficie de níquel"}); cap(a + 3, b, {en: "the H–H bond breaks", es: "se rompe el enlace H–H"}, "#b91c1c"); cap(b + 2.5, c, {en: "the C=C bond is weakened", es: "el enlace C=C se debilita"}, "#b45309"); cap(c + 1, o, {en: "H adds to each C", es: "se agrega un H a cada C"}, "#1d4ed8"); cap(o + 1, 999, {en: "the surface is ready to go again", es: "la superficie queda lista otra vez"}, "#166534");
    });
    C.panel(g, 780, 0, 500, 592, () => {
      C.bg(g, 500, 592); C.text(g, say({en: "Energy diagram", es: "Diagrama de energía"}), 270, 32, 27); C.arrow(g, 48, 540, 48, 66, "#475569", 4); C.arrow(g, 46, 540, 490, 540, "#475569", 4); C.text(g, say({en: "reaction progress", es: "avance de la reacción"}), 270, 566, 21, "#475569"); g.save(); g.translate(23, 300); g.rotate(-Math.PI / 2); C.text(g, say({en: "potential energy", es: "energía potencial"}), 0, 0, 21, "#475569"); g.restore();
      const X = q => 62 + 415 * q, r = 330, p = 460, hill = (q, top) => q < .5 ? r + (top - r) * ease(q, .12, .5) : top + (p - top) * ease(q, .5, .88), curve = top => { g.beginPath(); for (let q = 0; q <= 1.001; q += .02) { if (q) g.lineTo(X(q), hill(q, top)); else g.moveTo(X(q), hill(q, top)); } g.stroke(); };
      g.strokeStyle = "#b91c1c"; g.lineWidth = 5; curve(95); C.text(g, say({en: "no catalyst", es: "sin catalizador"}), 405, 110, 22, "#b91c1c"); C.fade(g, ease(t, this.H2, this.H2 + 1), () => { g.strokeStyle = "#15803d"; g.lineWidth = 5; curve(235); C.text(g, say({en: "on nickel", es: "con níquel"}), 270, 298, 22, "#15803d"); });
      C.text(g, "C₂H₄ + H₂", 122, r + 28, 21); C.text(g, "C₂H₆", 445, p + 28, 21); const q = .05 + .45 * ease(t, this.H2 + 1, this.ADD + 2) + .43 * ease(t, this.ADD + 2, this.OFF + 1); C.ball(g, X(q), hill(q, 235) - 15, 13, "#f59e0b", "#92400e");
      C.fade(g, ease(t, this.WHY, this.WHY + 1), () => { C.dash(g, 130, 95, 270, 95, "#94a3b8", 2); C.arrow(g, 100, r - 5, 100, 100, "#b91c1c", 5); C.arrow(g, 140, r - 5, 140, 240, "#15803d", 5); C.dash(g, 62, 235, 270, 235, "#94a3b8", 2); C.dash(g, 62, 95, 270, 95, "#94a3b8", 2); C.dash(g, 62, r, 477, r, "#475569", 2); C.arrow(g, 465, r, 465, p - 5, "#475569", 5); C.text(g, say({en: "same ΔH", es: "mismo ΔH"}), 300, r + 66, 22, "#475569"); C.text(g, "Eₐ", 78, 170, 24, "#b91c1c"); C.text(g, "Eₐ", 121, 292, 21, "#15803d"); });
    });
  }
});
