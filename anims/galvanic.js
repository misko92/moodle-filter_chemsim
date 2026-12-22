// A zinc-copper galvanic cell: oxidation at the anode, electrons through the wire, reduction at the cathode, ions through the salt bridge.
"use strict";
ChemAnim.define("galvanic", {
  width: 1280, height: 592, duration: 66,
  OX: 8, WIRE: 18, RED: 27, SALT: 37, ALL: 49, EVERY: 6, TRIP: 8,
  note: {en: "Only a few particles are drawn, and water and the other NO₃⁻ ions are left out. In a real cell, an enormous number of atoms and electrons react at the same time.",
    es: "Solo se dibujan unas pocas partículas y no se muestran el agua ni los demás iones NO₃⁻. En una celda real reacciona a la vez una cantidad enorme de átomos y electrones."},
  steps: [
    {t: 0, label: {en: "The parts", es: "Las partes"}, text: {en: "Zn metal sits in a solution of Zn²⁺, and Cu metal sits in a solution of Cu²⁺. A <b>wire</b> connects the metals and a <b>salt bridge</b> connects the solutions.", es: "El Zn metálico está en una solución de Zn²⁺ y el Cu metálico en una de Cu²⁺. Un <b>cable</b> conecta los metales y un <b>puente salino</b> conecta las soluciones."}},
    {t: 8, label: {en: "Anode: oxidation", es: "Ánodo: oxidación"}, text: {en: "Zn gives up electrons more easily than Cu. A Zn atom leaves 2 electrons in the metal and goes into the solution as <b>Zn²⁺</b>. Losing electrons is <b>oxidation</b>, and it happens at the <b>anode</b>.", es: "El Zn cede electrones más fácilmente que el Cu. Un átomo de Zn deja 2 electrones en el metal y pasa a la solución como <b>Zn²⁺</b>. Perder electrones es <b>oxidación</b> y ocurre en el <b>ánodo</b>."}},
    {t: 18, label: {en: "Through the wire", es: "Por el cable"}, text: {en: "The electrons travel through the <b>wire</b> from the anode to the cathode. This flow can light a bulb. Electrons never travel through the solution.", es: "Los electrones viajan por el <b>cable</b> del ánodo al cátodo. Este flujo puede encender una bombilla. Los electrones nunca viajan por la solución."}},
    {t: 27, label: {en: "Cathode: reduction", es: "Cátodo: reducción"}, text: {en: "At the <b>cathode</b>, a Cu²⁺ ion from the solution takes 2 electrons and becomes a Cu atom on the metal. Gaining electrons is <b>reduction</b>.", es: "En el <b>cátodo</b>, un ion Cu²⁺ de la solución toma 2 electrones y se convierte en un átomo de Cu sobre el metal. Ganar electrones es <b>reducción</b>."}},
    {t: 37, label: {en: "Salt bridge", es: "Puente salino"}, text: {en: "The Zn side is gaining positive ions and the Cu side is losing them. <b>NO₃⁻</b> moves toward the anode and <b>K⁺</b> toward the cathode, so both solutions stay neutral. Without this, the cell stops.", es: "El lado del Zn gana iones positivos y el lado del Cu los pierde. El <b>NO₃⁻</b> va hacia el ánodo y el <b>K⁺</b> hacia el cátodo, así las dos soluciones siguen neutras. Sin esto, la celda se detiene."}},
    {t: 49, label: {en: "All together", es: "Todo junto"}, text: {en: "It all happens at once. The Zn anode gets <b>smaller</b>, the Cu cathode gets <b>bigger</b>, and the blue Cu²⁺ solution fades.", es: "Todo ocurre a la vez. El ánodo de Zn se hace <b>más pequeño</b>, el cátodo de Cu <b>más grande</b> y el azul de la solución de Cu²⁺ se aclara."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, prog = Math.max(0, Math.min(1, (t - this.OX) / (this.duration - this.OX)));
    const metal = (x, y, s) => { const zn = s[0] === "Z"; C.ball(g, x, y, 20, zn ? "#cbd5e1" : "#d97706", zn ? "#334155" : "#7c2d12"); C.mark(g, s, x, y, s.length > 2 ? 14 : 17, zn ? "#0f172a" : "#fff"); };
    C.panel(g, 0, 0, 900, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 900, 592);
      g.fillStyle = "#e2e8f0"; g.fillRect(42, 300, 316, 268); g.fillStyle = `rgba(59,130,246,${.6 - .38 * prog})`; g.fillRect(542, 300, 316, 268);
      g.strokeStyle = "#64748b"; g.lineWidth = 5; g.lineJoin = "round"; for (const x of [40, 540]) { g.beginPath(); g.moveTo(x, 262); g.lineTo(x, 570); g.lineTo(x + 320, 570); g.lineTo(x + 320, 262); g.stroke(); }
      for (const [w, c] of [[58, "#64748b"], [50, "#fef9c3"]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(312, 388); g.lineTo(312, 236); g.lineTo(588, 236); g.lineTo(588, 388); g.stroke(); }
      C.text(g, say({en: "salt bridge (KNO₃)", es: "puente salino (KNO₃)"}), 450, 190, 21, "#854d0e");
      const wire = [[125, 206], [125, 74], [775, 74], [775, 206]]; g.strokeStyle = "#1f2937"; g.lineWidth = 6; g.beginPath(); wire.forEach((p, i) => { if (i) g.lineTo(...p); else g.moveTo(...p); }); g.stroke();
      const lit = ease(t, this.WIRE + 3, this.WIRE + 5); if (lit) { const s = g.createRadialGradient(450, 74, 10, 450, 74, 95); s.addColorStop(0, `rgba(250,204,21,${.9 * lit})`); s.addColorStop(1, "rgba(250,204,21,0)"); g.fillStyle = s; g.fillRect(350, 0, 200, 170); }
      C.ball(g, 450, 74, 30, lit > .3 ? "#fde047" : "#e2e8f0", "#475569"); g.strokeStyle = lit > .3 ? "#b45309" : "#64748b"; g.lineWidth = 3; g.beginPath(); [[436, 84], [442, 62], [450, 80], [458, 62], [464, 84]].forEach((p, i) => { if (i) g.lineTo(...p); else g.moveTo(...p); }); g.stroke();
      // electrodes: the zinc wears away, the copper grows
      const wz = 80 - 26 * prog, wc = 66 + 26 * prog, ez = 125 + wz / 2, ec = 775 - wc / 2;
      C.box(g, 125 - wz / 2, 205, wz, 310, "#94a3b8", "#334155"); C.box(g, 775 - wc / 2, 205, wc, 310, "#b45309", "#7c2d12"); C.text(g, "Zn", 125, 262, 30, "#0f172a"); C.text(g, "Cu", 775, 262, 30, "#fff");
      const zslot = n => { const d = C.drift(n, t, 4); return [192 + 46 * (n % 4) + d.x, 432 + 52 * Math.floor(n / 4) + d.y]; }, late = [];
      for (const n of [3, 6, 9]) metal(...zslot(n), "Zn²⁺");
      // eight rounds: Zn leaves, its two electrons go through the wire, one Cu2+ from the solution becomes Cu
      for (let j = 0; j < 8; j++) {
        const a = this.OX + 1 + j * this.EVERY, y = 340 + (j * 67) % 150, y2 = 340 + (j * 59) % 150, start = Math.max(a + 1.5, this.WIRE + .5 + j * 1.2), take = Math.max(start + this.TRIP, this.RED + 1.5 + j * 1.2);
        if (t > a) {
          const u = ease(t, a + 1.2, a + 3.4), [x1, y1] = zslot([0, 8, 5, 10, 2, 7, 4, 1][j]); C.fade(g, ease(t, a, a + .5), () => metal(ez - 12 + (x1 - ez + 12) * u, y + (y1 - y) * u, u > .1 ? "Zn²⁺" : "Zn"));
          const Q = [[125, y], ...wire, [775, y2]], len = Q.slice(1).map((p, i) => Math.hypot(p[0] - Q[i][0], p[1] - Q[i][1])), sum = len.reduce((p, q) => p + q, 0);
          const at = D => { for (let i = 0; i < len.length; i++) { if (D <= len[i]) return [Q[i][0] + (Q[i + 1][0] - Q[i][0]) * D / len[i], Q[i][1] + (Q[i + 1][1] - Q[i][1]) * D / len[i]]; D -= len[i]; } return Q[Q.length - 1]; };
          if (t < take + .5) for (const k of [0, 1]) late.push(() => { const go = Math.max(0, Math.min(1, (t - start) / this.TRIP)), D = Math.max(0, Math.min(sum, go * (sum + 30) - k * 30)), [x, yy] = at(D), side = D < 1 || D > sum - 1 ? (k ? 14 : -14) : 0; C.fade(g, ease(t, a + 1, a + 1.6), () => { C.ball(g, x + side, yy, 13, "#facc15", "#854d0e"); C.mark(g, "e⁻", x + side, yy, 14, "#1f2937"); }); });
        }
        const u = ease(t, take - 2, take), d = C.drift(j + 30, t, 5), x0 = 618 + 58 * (j % 2) + d.x, y0 = 420 + 41 * Math.floor(j / 2) + d.y;
        if (t < take + 3) C.fade(g, 1 - ease(t, take + 2, take + 3), () => metal(x0 + (ec + 4 - x0) * u, y0 + (y2 - y0) * u, t > take + .3 ? "Cu" : "Cu²⁺"));
      }
      late.forEach(f => f());
      // salt bridge ions: NO3- toward the anode, K+ toward the cathode
      for (let j = 0; j < 6; j++) {
        const s0 = this.SALT + 1 + j * 4.7, s = ease(t, s0, s0 + 5), w = 2.5 * Math.sin(t * 2 + j * 2), out = 1 - ease(t, s0 + 5.5, s0 + 7), go = (x0, cx) => { const L = Math.abs(cx - x0), D = s * (L + 175); return D < L ? [x0 + Math.sign(cx - x0) * D, 236] : [cx, 236 + D - L]; };
        const a = go(345 + j * 38, 312), b = go(555 - j * 38, 588); C.fade(g, out, () => { C.pill(g, "NO₃⁻", a[0], a[1] - (s < .5 ? 11 : 0) + w, "#dc2626", "#fff", 13); C.pill(g, "K⁺", b[0], b[1] + (s < .5 ? 12 : 0) - w, "#7c3aed", "#fff", 13); });
      }
      C.fade(g, ease(t, this.OX, this.OX + 1), () => C.text(g, say({en: "ANODE", es: "ÁNODO"}), 62, 172, 23, "#1d4ed8", "center")); C.fade(g, ease(t, this.RED, this.RED + 1), () => C.text(g, say({en: "CATHODE", es: "CÁTODO"}), 838, 172, 23, "#b91c1c", "center"));
      C.fade(g, ease(t, this.WIRE, this.WIRE + 1), () => { C.arrow(g, 570, 36, 700, 36, "#a16207", 6); C.text(g, "e⁻", 545, 36, 26, "#a16207"); });
    });
    C.panel(g, 916, 0, 364, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 364, 592);
      const card = (y, h, from, fill, col, head, eq, sub) => C.fade(g, ease(t, from, from + 1), () => { C.box(g, 10, y, 344, h, fill); C.text(g, head, 182, y + 26, 22, col, "center", 328); C.text(g, eq, 182, y + 60, 25, "#1f2937", "center", 328); if (sub) C.text(g, sub, 182, y + 93, 20, "#475569", "center", 328); });
      card(14, 116, this.OX, "#dbeafe", "#1d4ed8", say({en: "Anode: oxidation", es: "Ánodo: oxidación"}), "Zn → Zn²⁺ + 2 e⁻", say({en: "loses electrons", es: "pierde electrones"}));
      card(142, 84, this.WIRE, "#fef9c3", "#a16207", say({en: "Wire: electrons only", es: "Cable: solo electrones"}), say({en: "e⁻ from Zn to Cu", es: "e⁻ del Zn al Cu"}));
      card(238, 116, this.RED, "#fee2e2", "#b91c1c", say({en: "Cathode: reduction", es: "Cátodo: reducción"}), "Cu²⁺ + 2 e⁻ → Cu", say({en: "gains electrons", es: "gana electrones"}));
      card(366, 84, this.SALT, "#fef9c3", "#854d0e", say({en: "Salt bridge: ions only", es: "Puente salino: solo iones"}), "← NO₃⁻     K⁺ →");
      card(462, 120, this.ALL, "#dcfce7", "#166534", say({en: "Overall", es: "En total"}), "Zn + Cu²⁺ → Zn²⁺ + Cu", "E° = +1.10 V");
    });
  }
});
