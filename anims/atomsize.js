// Period 3 from Na to Cl: each step adds a proton and an electron in the same shell, so the atom gets smaller.
"use strict";
ChemAnim.define("atomsize", {
  width: 1280, height: 592, duration: 50,
  A: [["Na", 186], ["Mg", 160], ["Al", 143], ["Si", 118], ["P", 110], ["S", 103], ["Cl", 99]], AT: [0, 10, 19, 22, 25, 28, 31], SUM: 36,
  note: {en: "Radii are in picometers (pm) and approximate. The atom is a simplified shell model, and the nucleus is drawn far too big.",
    es: "Los radios están en picómetros (pm) y son aproximados. El átomo es un modelo simple de capas y el núcleo está dibujado demasiado grande."},
  steps: [
    {t: 0, label: {en: "Sodium", es: "Sodio"}, text: {en: "Na has 11 protons. Its 10 inner electrons block, or <b>shield</b>, most of that charge, so its one valence electron feels a pull of only about <b>+1</b>.", es: "El Na tiene 11 protones. Sus 10 electrones internos bloquean, o <b>apantallan</b>, la mayor parte de esa carga, así que su único electrón de valencia siente una atracción de solo cerca de <b>+1</b>."}},
    {t: 8, label: {en: "Add 1 proton + 1 electron", es: "Un protón y un electrón más"}, text: {en: "Mg has one more proton and one more electron. The new electron goes in the <b>same shell</b>, so there is almost no extra shielding. The pull goes up to about <b>+2</b> and the shell moves in.", es: "El Mg tiene un protón y un electrón más. El nuevo electrón entra en la <b>misma capa</b>, así que casi no hay más apantallamiento. La atracción sube a cerca de <b>+2</b> y la capa se acerca."}},
    {t: 18, label: {en: "Across the period", es: "A lo largo del período"}, text: {en: "Keep going to Cl. The inner electrons <b>do not change</b>, but the nucleus keeps getting more positive. All of the valence electrons are pulled in closer.", es: "Seguimos hasta el Cl. Los electrones internos <b>no cambian</b>, pero el núcleo es cada vez más positivo. Todos los electrones de valencia son atraídos más cerca."}},
    {t: 36, label: {en: "Why?", es: "¿Por qué?"}, text: {en: "More electrons does <b>not</b> mean a bigger atom here. Same shell + more protons = <b>stronger pull</b> = <b>smaller atom</b>.", es: "Aquí, más electrones <b>no</b> significa un átomo más grande. Misma capa + más protones = <b>más atracción</b> = <b>átomo más pequeño</b>."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, A = this.A, AT = this.AT; let k = 0; AT.forEach((a, i) => { if (t >= a) k = i; });
    const s = k ? ease(t, AT[k] + 1, AT[k] + 2.4) : 1, r = (k ? A[k - 1][1] + (A[k][1] - A[k - 1][1]) * s : A[0][1]) * 1.4, shown = t < AT[k] + .3 && k ? k - 1 : k, cx = 310, cy = 285;
    C.panel(g, 0, 0, 620, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 620, 592);
      C.fade(g, ease(t, this.SUM, this.SUM + 1), () => { g.setLineDash([10, 8]); g.strokeStyle = "#94a3b8"; g.lineWidth = 3; g.beginPath(); g.arc(cx, cy, A[0][1] * 1.4, 0, 7); g.stroke(); g.setLineDash([]); C.text(g, say({en: "size of Na", es: "tamaño del Na"}), cx, 66, 21, "#64748b"); });
      C.ball(g, cx, cy, r, "#dbeafe", "#1d4ed8");
      const ring = (q, n, col, sp) => { g.strokeStyle = "#94a3b8"; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, q, 0, 7); g.stroke(); for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI + t * sp; C.ball(g, cx + q * Math.cos(a), cy + q * Math.sin(a), 9, col, "#1f2937"); C.mark(g, "−", cx + q * Math.cos(a), cy + q * Math.sin(a), 15, "#fff"); } };
      ring(96, 8, "#64748b", .25); ring(60, 2, "#64748b", -.3);
      C.ball(g, cx, cy, 36, "#dc2626", "#7f1d1d"); C.mark(g, "+" + (11 + shown), cx, cy, 27, "#fff");
      // valence electrons: the new one comes in from outside
      const n = k + 1, inn = k ? ease(t, AT[k] - .1, AT[k] + 1.1) : 1;
      for (let i = 0; i < n; i++) { const now = i / n, old = k && i < k ? i / k : now, a = (old + (now - old) * inn) * 2 * Math.PI - t * .15 - 1, q = i === k && k ? r + 200 * (1 - inn) : r, x = cx + q * Math.cos(a), y = cy + q * Math.sin(a);
        if (inn > .95) C.fade(g, .35 + .09 * k, () => C.arrow(g, x + (cx - x) * 15 / q, y + (cy - y) * 15 / q, x + (cx - x) * (43 + 6 * k) / q, y + (cy - y) * (43 + 6 * k) / q, "#dc2626", 3 + k)); C.ball(g, x, y, 12, "#2563eb", "#1e3a8a"); C.mark(g, "−", x, y, 20, "#fff"); }
      C.text(g, A[shown][0], 60, 46, 50); C.text(g, say({en: (11 + shown) + " protons", es: (11 + shown) + " protones"}), 24, 548, 23, "#b91c1c", "left"); C.text(g, say({en: "10 inner electrons", es: "10 electrones internos"}), 596, 548, 23, "#475569", "right");
    });
    C.panel(g, 640, 0, 640, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 640, 592);
      C.text(g, say({en: "Atomic radius (pm)", es: "Radio atómico (pm)"}), 320, 32, 27); C.text(g, say({en: "Pull felt by each valence electron", es: "Atracción sobre cada electrón de valencia"}), 320, 462, 23, "#b91c1c", "center", 610);
      g.fillStyle = "#475569"; g.fillRect(30, 380, 580, 3);
      A.forEach(([e, pm], i) => { const x = 72 + i * 83, a = i > k ? 0 : i === k && k ? s : 1, h = pm * 1.5 * a; if (a > .02) { C.box(g, x - 30, 380 - h, 60, h, i === shown && t < this.SUM ? "#2563eb" : "#93c5fd", "#1d4ed8"); C.text(g, pm, x, 362 - h, 23); } C.text(g, e, x, 410, 27, i > k ? "#94a3b8" : "#1f2937"); C.fade(g, a, () => C.text(g, "≈ +" + (i + 1), x, 506, 24, "#b91c1c")); });
      C.fade(g, ease(t, this.SUM, this.SUM + 1), () => C.text(g, say({en: "stronger pull → smaller atom", es: "más atracción → átomo más pequeño"}), 320, 558, 26, "#166534", "center", 610));
    });
  }
});
