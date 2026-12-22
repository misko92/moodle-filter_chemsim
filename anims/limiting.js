// Limiting reactant with molecules: 6 H2 + 4 O2. There is more H2, and it still runs out first.
"use strict";
ChemAnim.define("limiting", {
  width: 1280, height: 592, duration: 48,
  EVENTS: [14, 19.5, 25], OUT: 31, TABLE: 38,
  H2: [[90, 90], [300, 75], [545, 80], [690, 225], [80, 340], [215, 520]], O2: [[165, 205], [420, 515], [600, 490], [690, 370]],
  note: {en: "A real sample has an enormous number of molecules, and real reactions happen in several small steps. The counting works the same way with moles.",
    es: "Una muestra real tiene una cantidad enorme de moléculas y las reacciones reales ocurren en varios pasos pequeños. Con moles se cuenta de la misma manera."},
  steps: [
    {t: 0, label: {en: "Count", es: "Contar"}, text: {en: "The box starts with <b>6 H₂</b> molecules and <b>4 O₂</b> molecules. Which one will run out first?", es: "La caja empieza con <b>6 moléculas de H₂</b> y <b>4 de O₂</b>. ¿Cuál se acabará primero?"}},
    {t: 6, label: {en: "The recipe", es: "La receta"}, text: {en: "The balanced equation is the recipe: every <b>1 O₂</b> needs <b>2 H₂</b>, and together they make 2 H₂O.", es: "La ecuación balanceada es la receta: cada <b>O₂</b> necesita <b>2 H₂</b>, y juntos forman 2 H₂O."}},
    {t: 14, label: {en: "React", es: "Reaccionar"}, text: {en: "Each time, 2 H₂ and 1 O₂ are used up and 2 H₂O form. The atoms are only rearranged: none appear or disappear.", es: "Cada vez se consumen 2 H₂ y 1 O₂ y se forman 2 H₂O. Los átomos solo se reorganizan: ninguno aparece ni desaparece."}},
    {t: 31, label: {en: "One runs out", es: "Uno se acaba"}, text: {en: "The H₂ is gone, so the reaction stops. H₂ is the <b>limiting reactant</b>. The O₂ left over is the <b>excess reactant</b>.", es: "El H₂ se acabó, así que la reacción se detiene. El H₂ es el <b>reactivo limitante</b>. El O₂ que sobra es el <b>reactivo en exceso</b>."}},
    {t: 38, label: {en: "The table", es: "La tabla"}, text: {en: "There was more H₂ than O₂ at the start, but H₂ still ran out first because it is used up <b>twice as fast</b>. Always compare using the recipe, not just the amounts.", es: "Al principio había más H₂ que O₂, pero el H₂ se acabó primero porque se consume <b>el doble de rápido</b>. Compara siempre usando la receta, no solo las cantidades."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, Z = 1.4, big = list => list.forEach(([el, x, y]) => C.atoms(g, [[el, 0, 0]], x, y, 0, Z)), mix = (a, b, u) => a + (b - a) * u, X = 385, Y = 300;
    C.panel(g, 0, 0, 780, 592, () => {
      g.fillStyle = "#eff6ff"; g.fillRect(0, 0, 780, 592);
      const home = (p, n, k = 22) => { const d = C.drift(n, t, k); return [p[0] + d.x, p[1] + d.y]; };
      const pair = (el, half, p, n) => { const [x, y] = home(p, n), a = n * 1.9 + t * (n % 2 ? .35 : -.3); return [[el, x - half * Math.cos(a), y - half * Math.sin(a)], [el, x + half * Math.cos(a), y + half * Math.sin(a)]]; };
      const last = pair("O", 22, this.O2[3], 9), left = ease(t, this.OUT + .5, this.OUT + 1.5);
      if (left) C.fade(g, left, () => { const [x, y] = home(this.O2[3], 9); C.ball(g, x, y, 62, "#fef08a", "#ca8a04"); });
      big(last);
      this.EVENTS.map((T, e) => [T, e]).sort((a, b) => (t >= a[0] ? 1 : 0) - (t >= b[0] ? 1 : 0)).forEach(([T, e]) => {
        const come = ease(t, T, T + 2), swap = ease(t, T + 2, T + 3), go = ease(t, T + 3.2, T + 5);
        const from = [...pair("H", 15, this.H2[2 * e], 2 * e), ...pair("H", 15, this.H2[2 * e + 1], 2 * e + 1), ...pair("O", 22, this.O2[e], 6 + e)];
        const meet = [[X - 75, Y - 15], [X - 75, Y + 15], [X + 75, Y - 15], [X + 75, Y + 15], [X - 22, Y], [X + 22, Y]];
        const w = (x, y, s, k) => k ? [x + s * 17, y + (k > 1 ? 21 : -21)] : [x, y];     // a bent water: O, then its two H
        const ends = [[X - 58, -1, 1], [X - 58, -1, 2], [X + 58, 1, 1], [X + 58, 1, 2], [X - 58, -1, 0], [X + 58, 1, 0]];
        const atoms = from.map(([el, x, y], i) => {
          const [ox, s, k] = ends[i], p = home(this.H2[2 * e + (s > 0 ? 1 : 0)], 20 + 2 * e + (s > 0 ? 1 : 0)), [ax, ay] = w(ox, Y, s, k), [bx, by] = w(p[0], p[1], s, k);
          const mx = mix(x, meet[i][0], come), my = mix(y, meet[i][1], come);
          return [el, mix(mix(mx, ax, swap), bx, go), mix(mix(my, ay, swap), by, go)];
        });
        if (swap > 0 && swap < 1) C.fade(g, Math.sin(Math.PI * swap) * .8, () => C.ball(g, X, Y, 125, "#fde68a"));
        big([...atoms.slice(4), ...atoms.slice(0, 4)]);
      });
    });
    const done = this.EVENTS.filter(T => t >= T + 2.5).length, cx = 800;
    C.box(g, cx, 0, 480, 592, "#f8fafc");
    C.text(g, "2 H₂ + O₂ → 2 H₂O", cx + 240, 34, 30);
    const rows = [[[["H", -11, 0], ["H", 11, 0]], "H₂", 6 - 2 * done], [[["O", -16, 0], ["O", 16, 0]], "O₂", 4 - done], [[["O", 0, -5], ["H", -15, 7], ["H", 15, 7]], "H₂O", 2 * done]];
    rows.forEach(([mol, name, n], i) => {
      const y = 98 + i * 62; C.atoms(g, mol, cx + 60, y); C.text(g, name, cx + 110, y, 26, "#1f2937", "left");
      for (let k = 0; k < n; k++) C.box(g, cx + 190 + k * 32, y - 13, 26, 26, ["#e2e8f0", "#ef4444", "#3b82f6"][i], "#475569");
      C.text(g, String(n), cx + 440, y, 32);
    });
    const rec = ease(t, 6, 7) * (1 - ease(t, this.TABLE - .5, this.TABLE));
    C.fade(g, rec, () => {
      C.box(g, cx + 30, 292, 420, 150, "#dbeafe"); C.text(g, say({en: "For each time it happens:", es: "Cada vez que ocurre:"}), cx + 240, 318, 22);
      C.atoms(g, [["H", -11, 0], ["H", 11, 0]], cx + 85, 360); C.atoms(g, [["H", -11, 0], ["H", 11, 0]], cx + 85, 398); C.text(g, "+", cx + 137, 378, 30);
      C.atoms(g, [["O", -16, 0], ["O", 16, 0]], cx + 200, 378); C.arrow(g, cx + 252, 378, cx + 312, 378);
      for (const y of [358, 408]) C.atoms(g, [["O", 0, -5], ["H", -15, 7], ["H", 15, 7]], cx + 370, y, 0, .95);
    });
    C.fade(g, ease(t, this.OUT + .5, this.OUT + 1.5) * (1 - ease(t, this.TABLE - .5, this.TABLE)), () => {
      C.text(g, say({en: "H₂ ran out: limiting", es: "El H₂ se acabó: limitante"}), cx + 240, 488, 26, "#b91c1c"); C.text(g, say({en: "1 O₂ left over: excess", es: "Sobra 1 O₂: en exceso"}), cx + 240, 530, 26, "#a16207");
    });
    C.fade(g, ease(t, this.TABLE, this.TABLE + 1), () => {
      const T = [["", "2 H₂", "+ O₂", "→ 2 H₂O"], [say({en: "Before", es: "Antes"}), "6", "4", "0"], [say({en: "Change", es: "Cambio"}), "−6", "−3", "+6"], [say({en: "After", es: "Después"}), "0", "1", "6"]];
      C.box(g, cx + 20, 470, 440, 50, "#fef08a");
      T.forEach((r, i) => r.forEach((s, k) => C.text(g, s, cx + (k ? 100 + k * 105 : 34), 322 + i * 57 + (i === 3 ? 2 : 0), 25, i === 2 ? "#1d4ed8" : "#1f2937", k ? "center" : "left")));
      g.strokeStyle = "#94a3b8"; g.lineWidth = 2; g.beginPath(); g.moveTo(cx + 20, 350); g.lineTo(cx + 460, 350); g.stroke();
      C.text(g, say({en: "H₂ limits, O₂ is in excess", es: "El H₂ limita, el O₂ sobra"}), cx + 240, 558, 24, "#b91c1c");
    });
  }
});
