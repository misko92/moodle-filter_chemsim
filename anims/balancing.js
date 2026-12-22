// CH4 + O2: add whole molecules until both sides have the same atoms, then watch those atoms rearrange.
"use strict";
ChemAnim.define("balancing", {
  width: 1280, height: 592, duration: 50, W2: 10, O2: 19, RUN: 28, BAD: 40,
  note: {en: "One molecule at a time is shown. The coefficients also give the ratio in moles.", es: "Se muestra una molécula a la vez. Los coeficientes también dan la proporción en moles."},
  steps: [
    {t: 0, label: {en: "Not balanced", es: "Sin balancear"}, text: {en: "Methane burns: CH₄ + O₂ → CO₂ + H₂O. Count the atoms. H and O do <b>not match</b>, but atoms cannot appear or disappear.", es: "El metano arde: CH₄ + O₂ → CO₂ + H₂O. Cuenta los átomos. H y O <b>no coinciden</b>, pero los átomos no pueden aparecer ni desaparecer."}},
    {t: 10, label: {en: "Fix H", es: "Arreglar H"}, text: {en: "The left has 4 H and the right has only 2. Add a <b>second H₂O molecule</b>. That is what the coefficient <b>2</b> means. Now H matches, but O does not.", es: "A la izquierda hay 4 H y a la derecha solo 2. Agrega una <b>segunda molécula de H₂O</b>. Eso significa el coeficiente <b>2</b>. Ahora H coincide, pero O no."}},
    {t: 19, label: {en: "Fix O", es: "Arreglar O"}, text: {en: "The right now has 4 O, so the left needs 4 O too. Add a <b>second O₂ molecule</b>. Every element matches: the equation is <b>balanced</b>.", es: "A la derecha ahora hay 4 O, así que a la izquierda también se necesitan 4. Agrega una <b>segunda molécula de O₂</b>. Todos los elementos coinciden: la ecuación está <b>balanceada</b>."}},
    {t: 28, label: {en: "Same atoms, rearranged", es: "Mismos átomos, reordenados"}, text: {en: "In the reaction, bonds break and new ones form. The <b>same 9 atoms</b> end up in new molecules. That is why mass is conserved.", es: "En la reacción se rompen enlaces y se forman otros nuevos. Los <b>mismos 9 átomos</b> terminan en moléculas nuevas. Por eso se conserva la masa."}},
    {t: 40, label: {en: "Never change subscripts", es: "No cambies los subíndices"}, text: {en: "Changing H₂O to H₂O₂ would add an O atom, but H₂O₂ is <b>hydrogen peroxide</b>, a different substance. Only change <b>coefficients</b>.", es: "Cambiar H₂O por H₂O₂ agregaría un átomo de O, pero H₂O₂ es <b>peróxido de hidrógeno</b>, otra sustancia. Solo cambia los <b>coeficientes</b>."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, K = 1.55, w = ease(t, this.W2 + 1, this.W2 + 2.5), o = ease(t, this.O2 + 1, this.O2 + 2.5), run = this.RUN, two = t > this.W2 + 1.8, four = t > this.O2 + 1.8;
    const L = [["C", 170, 215], ["H", 128, 173], ["H", 212, 173], ["H", 128, 257], ["H", 212, 257], ["O", 397, 145], ["O", 443, 145], ["O", 397, 285], ["O", 443, 285]];
    const P = [[850, 215], [1073, 163], [1127, 163], [1073, 303], [1127, 303], [806, 215], [894, 215], [1100, 143], [1100, 283]];
    const atom = (e, x, y) => C.atoms(g, [[e, 0, 0]], x, y, 0, K), order = [5, 6, 7, 8, 0, 1, 2, 3, 4];
    C.panel(g, 0, 0, 1280, 372, () => {
      C.bg(g, 1280, 372); C.text(g, "CH₄ + " + (four ? "2 " : "") + "O₂ → CO₂ + " + (two ? "2 " : "") + "H₂O", 640, 42, 40); C.arrow(g, 560, 215, 700, 215, "#475569", 8);
      const going = t >= run + 1.5;
      for (const i of order) {                                                // left side, then the same atoms on their way to the right
        const late = i > 6 ? o : 1, s = ease(t, run + 1.5 + (i % 3) * .3, run + 5.5 + (i % 3) * .3), [e, x, y] = L[i], d = C.drift(i < 5 ? 1 : i < 7 ? 2 : 3, t, 4), up = Math.sin(Math.PI * s) * (i % 2 ? -45 : 45);
        if (going) C.fade(g, .16, () => atom(e, x, y)); C.fade(g, late, () => atom(e, x + (P[i][0] - x) * s + d.x * (1 - s), y + (P[i][1] - y) * s + up + d.y * (1 - s) - (1 - late) * 60)); }
      if (!going) C.fade(g, 1 - ease(t, run + .3, run + 1.4), () => { for (const i of [5, 6, 0, 7, 1, 2]) atom(L[i][0], ...P[i]); C.fade(g, w * (1 - ease(t, run + .3, run + 1.4)), () => { for (const i of [8, 3, 4]) atom(L[i][0], P[i][0], P[i][1] - (1 - w) * 60); }); });
      for (const [s, x, y, a] of [["CH₄", 170, 330, 1], [(four ? "2 " : "") + "O₂", 420, 345, 1], ["CO₂", 850, 330, 1], [(two ? "2 " : "") + "H₂O", 1100, 350, 1]]) C.fade(g, a, () => C.text(g, s, x, y, 26, "#475569"));
    });
    C.panel(g, 0, 388, 1280, 204, () => {
      C.bg(g, 1280, 204);
      C.fade(g, 1 - ease(t, this.BAD, this.BAD + .7), () => [["C", 1, 1, "#475569"], ["H", 4, two ? 4 : 2, "#64748b"], ["O", four ? 4 : 2, two ? 4 : 3, "#ef4444"]].forEach(([e, a, b, col], i) => {
        const x = 24 + i * 416, ok = a === b; C.box(g, x, 18, 400, 168, ok ? "#dcfce7" : "#fee2e2", ok ? "#16a34a" : "#dc2626"); C.atoms(g, [[e, 0, 0]], x + 56, 102, 0, 1.6);
        C.text(g, say({en: "left", es: "izquierda"}), x + 150, 52, 22, "#475569"); C.text(g, say({en: "right", es: "derecha"}), x + 280, 52, 22, "#475569"); C.text(g, a, x + 150, 114, 58); C.text(g, b, x + 280, 114, 58); C.text(g, ok ? "=" : "≠", x + 215, 114, 44, ok ? "#166534" : "#b91c1c"); C.text(g, ok ? "✓" : "✗", x + 362, 104, 50, ok ? "#166534" : "#b91c1c"); }));
      C.fade(g, ease(t, this.BAD + .4, this.BAD + 1.2), () => {
        C.box(g, 24, 18, 600, 168, "#dcfce7", "#16a34a"); C.text(g, "✓", 70, 100, 54, "#166534"); C.text(g, "2 H₂O", 210, 100, 46); for (const x of [370, 510]) C.atoms(g, [["O", 0, 0], ["H", -17, 12], ["H", 17, 12]], x, 78, 0, 1.4); C.text(g, say({en: "two water molecules", es: "dos moléculas de agua"}), 440, 156, 22, "#166534");
        C.box(g, 656, 18, 600, 168, "#fee2e2", "#dc2626"); C.text(g, "✗", 702, 100, 54, "#b91c1c"); C.text(g, "H₂O₂", 832, 100, 46); C.atoms(g, [["O", -15, 0], ["O", 15, 0], ["H", -28, -20], ["H", 28, 20]], 1060, 78, 0, 1.4); C.text(g, say({en: "a different substance", es: "otra sustancia"}), 1060, 156, 22, "#b91c1c");
      });
    });
  }
});
