// Collision theory: CO + NO2 -> CO2 + NO. A collision needs enough energy and the right orientation.
"use strict";
ChemAnim.define("collisions", {
  width: 1280, height: 592, duration: 54,
  // [start, energy of the collision (fraction of the hill), right orientation]
  TRIES: [[8, .55, true], [19, 1.25, false], [30, 1.25, true]], SUM: 43,
  note: {en: "The energy diagram is not drawn to scale. The energy of a collision comes from how fast the molecules are moving when they hit.",
    es: "El diagrama de energía no está a escala. La energía de un choque depende de la rapidez con que se mueven las moléculas al chocar."},
  steps: [
    {t: 0, label: {en: "The reaction", es: "La reacción"}, text: {en: "For CO to react with NO₂, they have to collide. But most collisions do <b>nothing</b>. A collision has to pass two tests: enough <b>energy</b> and the right <b>orientation</b>.", es: "Para que el CO reaccione con el NO₂, tienen que chocar. Pero la mayoría de los choques no producen <b>nada</b>. Un choque debe cumplir dos condiciones: suficiente <b>energía</b> y la <b>orientación</b> correcta."}},
    {t: 8, label: {en: "Too slow", es: "Muy lento"}, text: {en: "The molecules are lined up correctly but moving <b>too slowly</b>. The collision has less than the <b>activation energy</b> (Eₐ), so it cannot get over the hill. They bounce apart unchanged.", es: "Las moléculas están bien orientadas, pero se mueven <b>muy lento</b>. El choque tiene menos que la <b>energía de activación</b> (Eₐ), así que no puede pasar la cima. Rebotan sin cambiar."}},
    {t: 19, label: {en: "Wrong way around", es: "Mal orientadas"}, text: {en: "Now they are fast enough, but the <b>O</b> end of CO hits instead of the C end. A new C–O bond cannot form this way. They bounce apart unchanged.", es: "Ahora van bastante rápido, pero choca el extremo del <b>O</b> del CO en vez del extremo del C. Así no se puede formar un nuevo enlace C–O. Rebotan sin cambiar."}},
    {t: 30, label: {en: "It works", es: "Funciona"}, text: {en: "Fast enough <b>and</b> C hits O. At the top of the hill is the <b>transition state</b>: the old N–O bond is breaking while the new C–O bond forms. Then CO₂ and NO fly apart.", es: "Con suficiente rapidez <b>y</b> el C choca con el O. En la cima está el <b>estado de transición</b>: el enlace N–O se rompe mientras se forma el nuevo enlace C–O. Luego se separan CO₂ y NO."}},
    {t: 43, label: {en: "Why rate changes", es: "Por qué cambia la rapidez"}, text: {en: "Only collisions that pass <b>both</b> tests react. <b>Higher temperature</b> gives more collisions enough energy. <b>Higher concentration</b> gives more collisions. A <b>catalyst</b> lowers the hill.", es: "Solo reaccionan los choques que cumplen <b>ambas</b> condiciones. <b>Más temperatura</b> da a más choques la energía suficiente. <b>Más concentración</b> produce más choques. Un <b>catalizador</b> baja la cima."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, K = 1.9, Y = 290;
    let k = -1; this.TRIES.forEach((a, i) => { if (t >= a[0]) k = i; });
    const [T, E, right] = k < 0 ? [0, 0, true] : this.TRIES[k], u = k < 0 ? 0 : t - T, hit = E < 1 ? 5.1 : 3.8, react = E > 1 && right, hold = react ? 3.4 : .15;
    const CO = right ? [["O", -14, 0], ["C", 14, 0]] : [["C", -14, 0], ["O", 14, 0]], NO2 = [["O", -25, 0], ["N", 0, 8], ["O", 25, 0]];
    C.panel(g, 0, 0, 740, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 740, 592);
      C.text(g, "CO + NO₂ → CO₂ + NO", 370, 36, 32);
      const L = 304, N = 432, come = k < 0 ? 0 : Math.max(0, Math.min(1, (u - 1) / (hit - 1))), away = Math.max(0, u - hit - hold), out = Math.min(150, away * 150 / (hit - 1));
      const xl = L - 150 * (1 - come) - out, xr = N + 150 * (1 - come) + out, wob = k < 0 ? 5 * Math.sin(t * 1.6) : 0, during = react && u > hit && u < hit + hold, after = react && u >= hit + hold;
      if (during) C.fade(g, ease(u, hit, hit + .5) * (1 - ease(u, hit + hold - .6, hit + hold)), () => { C.ball(g, 370, Y, 170, "#fef3c7"); C.text(g, say({en: "transition state", es: "estado de transición"}), 370, 126, 27, "#b45309"); });
      if (react && u > hit) {                              // the O in the middle changes partners while the molecules touch
        const s = ease(u, hit + .7, hit + hold - .5), old = N - 25 * K, fresh = L + 40 * K, ox = old + (fresh - old) * s - out, cx = xl + 14 * K, nx = xr + 14 * s;
        C.atoms(g, [["O", -14, 0], ["C", 14, 0]], xl, Y, 0, K); C.atoms(g, [["O", 25, 0], ["N", 0, 8 * (1 - s)]], nx, Y, 0, K); C.atoms(g, [["O", 0, 0]], ox, Y, 0, K);
        if (during) C.fade(g, 1 - Math.abs(2 * ease(u, hit + .2, hit + hold - .2) - 1), () => { C.text(g, say({en: "C–O forming", es: "C–O se forma"}), 300, Y + 66, 21, "#15803d"); C.text(g, say({en: "N–O breaking", es: "N–O se rompe"}), 446, Y + 92, 21, "#b91c1c"); });
      } else { C.atoms(g, CO, xl, Y + wob, 0, K); C.atoms(g, NO2, xr, Y - wob, 0, K); }
      if (!during) { C.text(g, after ? "CO₂" : "CO", xl + (after ? 26 : 0), Y - 84, 28, "#475569"); C.text(g, after ? "NO" : "NO₂", xr + (after ? 36 : 0), Y - 84, 28, "#475569"); }
      if (k >= 0 && u > .3 && u < hit - .1) { const A = E > 1 ? 105 : 48, c = E > 1 ? "#b91c1c" : "#2563eb", s = say(E > 1 ? {en: "fast", es: "rápido"} : {en: "slow", es: "lento"}); C.arrow(g, xl - 40 - A / 2, Y + 78, xl - 40 + A / 2, Y + 78, c, 6); C.arrow(g, xr + 40 + A / 2, Y + 78, xr + 40 - A / 2, Y + 78, c, 6); C.text(g, s, xl - 40, Y + 108, 23, c); C.text(g, s, xr + 40, Y + 108, 23, c); }
      if (k >= 0 && !react && u > hit && u < hit + 1) C.fade(g, 1 - ease(u, hit, hit + 1), () => C.text(g, "✶", 368, Y - 60, 50, "#f59e0b"));
      const test = (y, s, ok, when) => { C.box(g, 90, y - 22, 560, 44, "#fff", "#cbd5e1"); C.text(g, s, 112, y, 24, "#1f2937", "left"); C.fade(g, when, () => C.text(g, ok ? "✓" : "✗", 620, y, 34, ok ? "#15803d" : "#b91c1c")); };
      test(498, say({en: "Enough energy?", es: "¿Suficiente energía?"}), E > 1, k < 0 ? 0 : ease(u, hit - .2, hit + .4)); test(552, say({en: "Right orientation?", es: "¿Orientación correcta?"}), right, k < 0 ? 0 : ease(u, hit + .3, hit + .9));
    });
    C.panel(g, 760, 0, 520, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 520, 592);
      const X = q => 70 + 420 * q, r = 370, p = 480, hill = (q, top) => q < .5 ? r + (top - r) * ease(q, .12, .5) : top + (p - top) * ease(q, .5, .88);
      const curve = top => { g.beginPath(); for (let q = 0; q <= 1.001; q += .02) { if (q) g.lineTo(X(q), hill(q, top)); else g.moveTo(X(q), hill(q, top)); } g.stroke(); };
      C.text(g, say({en: "Energy diagram", es: "Diagrama de energía"}), 280, 34, 27);
      C.arrow(g, 50, 550, 50, 70, "#475569", 4); C.arrow(g, 48, 550, 500, 550, "#475569", 4);
      g.save(); g.translate(24, 310); g.rotate(-Math.PI / 2); C.text(g, say({en: "potential energy", es: "energía potencial"}), 0, 0, 21, "#475569"); g.restore();
      C.text(g, say({en: "reaction progress", es: "avance de la reacción"}), 280, 574, 21, "#475569");
      C.fade(g, ease(t, this.SUM + 5, this.SUM + 6.5), () => { g.strokeStyle = "#15803d"; g.lineWidth = 4; g.setLineDash([9, 6]); curve(235); g.setLineDash([]); C.text(g, say({en: "with a catalyst", es: "con catalizador"}), 432, 215, 20, "#15803d"); });
      g.strokeStyle = "#1f2937"; g.lineWidth = 5; curve(130);
      C.text(g, "CO + NO₂", 122, r + 30, 22); C.text(g, "CO₂ + NO", 442, p + 30, 22);
      C.dash(g, 70, r, 215, r, "#94a3b8", 2); C.dash(g, 130, 130, 280, 130, "#94a3b8", 2); C.arrow(g, 150, r - 4, 150, 133, "#7c3aed", 4); C.text(g, "Eₐ", 122, 296, 28, "#6d28d9");
      if (k >= 0 && t < this.SUM) {                          // the energy of this collision, and how far up the hill it gets
        const lev = r - 240 * E, c = E > 1 ? "#b91c1c" : "#2563eb"; C.fade(g, ease(u, .3, 1.2), () => { C.dash(g, 70, lev, 500, lev, c, 4, [12, 7]); C.text(g, say({en: "this collision", es: "este choque"}), 498, E > 1 ? lev + 20 : lev - 16, 21, c, "right"); });
        const q = react ? .06 + .44 * ease(u, 1.5, hit + 1.6) + .44 * ease(u, hit + 1.7, hit + hold + 1.5) : .06 + ((E < 1 ? .32 : .4) - .06) * (ease(u, 1.5, hit) - ease(u, hit + .1, hit * 1.9));
        C.ball(g, X(q), hill(q, 130) - 15, 14, "#f59e0b", "#92400e");
      }
    });
  }
});
