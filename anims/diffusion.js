// NH3 and HCl start at opposite ends of a tube. The lighter NH3 travels farther before they meet.
"use strict";
ChemAnim.define("diffusion", {
  width: 1280, height: 592, duration: 46, GO: 8, MEET: 22, WHY: 32,
  note: {en: "Air is left out. In a real tube the gases keep bumping into air molecules, so they take minutes to meet, and the ring is only roughly where the speeds predict.", es: "No se muestra el aire. En un tubo real los gases chocan con las moléculas de aire, así que tardan minutos en encontrarse y el anillo queda solo aproximadamente donde predicen las rapideces."},
  steps: [
    {t: 0, label: {en: "The setup", es: "El montaje"}, text: {en: "Cotton soaked in NH₃(aq) is at one end of a glass tube and cotton soaked in HCl(aq) is at the other. Both give off gas at the <b>same temperature</b>. Where will the gases meet?", es: "En un extremo de un tubo de vidrio hay algodón con NH₃(aq) y en el otro algodón con HCl(aq). Ambos sueltan gas a la <b>misma temperatura</b>. ¿Dónde se encontrarán los gases?"}},
    {t: 8, label: {en: "The gases spread", es: "Los gases se dispersan"}, text: {en: "Gas particles move randomly and spread out from where they are crowded. That is <b>diffusion</b>. The NH₃ is getting ahead.", es: "Las partículas de gas se mueven al azar y se alejan de donde hay muchas. Eso es la <b>difusión</b>. El NH₃ se adelanta."}},
    {t: 22, label: {en: "White ring", es: "Anillo blanco"}, text: {en: "Where they meet, they react: NH₃(g) + HCl(g) → NH₄Cl(s), a white solid. The ring is <b>closer to the HCl end</b> because NH₃ traveled farther in the same time.", es: "Donde se encuentran, reaccionan: NH₃(g) + HCl(g) → NH₄Cl(s), un sólido blanco. El anillo está <b>más cerca del HCl</b> porque el NH₃ recorrió más distancia en el mismo tiempo."}},
    {t: 32, label: {en: "Why?", es: "¿Por qué?"}, text: {en: "Same temperature means the same <b>average kinetic energy</b>, ½mv². A lighter molecule has a smaller m, so it must have a <b>larger v</b>.", es: "La misma temperatura significa la misma <b>energía cinética promedio</b>, ½mv². Una molécula más ligera tiene menor m, así que debe tener <b>mayor v</b>."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, A = 110, B = 1170, ring = A + (B - A) * .594, f = Math.max(0, Math.min(1, (t - this.GO - .5) / (this.MEET - this.GO - .5))), seen = ease(t, this.MEET, this.MEET + 4);
    C.panel(g, 0, 0, 1280, 330, () => {
      C.bg(g, 1280, 330); g.fillStyle = "#e0f2fe"; g.strokeStyle = "#64748b"; g.lineWidth = 5; g.beginPath(); g.roundRect(40, 92, 1200, 140, 20); g.fill(); g.stroke();
      const many = (n0, from, dir, front, end, kind) => { for (let n = 0; n < 26; n++) { const lag = C.hash(n + n0), start = from + dir * 14, go = Math.abs(front - from) * (1 - .92 * lag), d = C.drift(n + n0, t * 2.4, 13), x = Math.max(66, Math.min(1214, start + dir * go + d.x * Math.min(1, f * 6))), y = 162 + (C.hash(n * 3 + n0) - .5) * 88 + d.y * .8; C.fade(g, Math.min(1, Math.max(.0, (t - this.GO - .5) / 1.5)), () => { if (dir > 0 ? x > end - 8 : x < end + 8) return; if (kind) C.atoms(g, [["N", 0, 0], ["H", -15, 9], ["H", 15, 9], ["H", 0, -17]], x, y, n, .68); else C.atoms(g, [["Cl", 0, 0], ["H", 24, 0]], x, y, n * 2, .68); }); } };
      many(1, A, 1, A + (ring - A) * f, ring, true); many(60, B, -1, B - (B - ring) * f, ring, false);
      for (const [x, s] of [[70, 0], [1210, 1]]) { for (let i = 0; i < 7; i++) C.ball(g, x + 16 * Math.cos(i * 2.2), 162 + 44 * Math.sin(i * 1.7), 24, "#fff", "#cbd5e1"); C.text(g, s ? "HCl" : "NH₃", x, 162, 24, s ? "#166534" : "#1d4ed8"); }
      C.fade(g, seen, () => { for (let i = 0; i < 46; i++) C.ball(g, ring + 17 * (C.hash(i) - .5) * 2, 100 + 124 * C.hash(i + 70), 7 + 5 * C.hash(i + 9), "#fff", "#cbd5e1"); C.text(g, "NH₄Cl(s)", ring, 66, 28); });
      C.fade(g, ease(t, this.MEET + 2, this.MEET + 3), () => { C.arrow(g, 110, 268, ring - 12, 268, "#1d4ed8", 7); C.arrow(g, 1170, 268, ring + 12, 268, "#166534", 7); C.text(g, say({en: "NH₃ went 59% of the way", es: "el NH₃ recorrió el 59%"}), (110 + ring) / 2, 302, 24, "#1d4ed8"); C.text(g, say({en: "HCl went 41%", es: "el HCl recorrió el 41%"}), (1170 + ring) / 2, 302, 24, "#166534"); });
      C.cap(g, t, 0, this.MEET, say({en: "same temperature at both ends", es: "misma temperatura en ambos extremos"}), 640, 48, 27);
    });
    C.panel(g, 0, 346, 1280, 246, () => {
      C.bg(g, 1280, 246);
      [["NH₃", "17.03 g/mol", 1, "#dbeafe", "#1d4ed8"], ["HCl", "36.46 g/mol", .683, "#dcfce7", "#166534"]].forEach(([n, mm, v, fill, col], i) => { const y = 14 + i * 112; C.box(g, 14, y, 780, 102, fill); C.text(g, n, 80, y + 34, 34, col); C.text(g, mm, 100, y + 76, 24); C.fade(g, ease(t, this.GO, this.GO + 1), () => { C.text(g, say({en: "average speed", es: "rapidez promedio"}), 215, y + 26, 21, "#475569", "left"); C.arrow(g, 215, y + 66, 215 + 540 * v * Math.max(.1, ease(t, this.GO, this.GO + 2)), y + 66, col, 14); }); });
      C.card(g, ease(t, this.WHY, this.WHY + 1), 812, 14, 454, 102, "#fef9c3", "#854d0e", say({en: "Same T = same average KE", es: "Misma T = misma EC promedio"}), "KE = ½mv²"); C.card(g, ease(t, this.WHY + 3, this.WHY + 4), 812, 126, 454, 102, "#fef9c3", "#854d0e", say({en: "NH₃ is 1.46 times as fast", es: "el NH₃ es 1.46 veces más rápido"}), "√(36.46 ÷ 17.03) = 1.46");
    });
  }
});
