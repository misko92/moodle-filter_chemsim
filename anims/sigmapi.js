// Sigma bonds overlap end to end, pi bonds overlap side by side; a pi bond stops the two atoms from turning.
"use strict";
ChemAnim.define("sigmapi", {
  width: 1280, height: 592, duration: 56, SIG: 9, PI: 19, TURN: 30, SUM: 43,
  note: {en: "Shown for the two carbon atoms in C₂H₄. The bonds from each C to its H atoms are sigma bonds too.", es: "Se muestran los dos átomos de carbono del C₂H₄. Los enlaces de cada C con sus H también son enlaces sigma."},
  steps: [
    {t: 0, label: {en: "Two sp² carbons", es: "Dos carbonos sp²"}, text: {en: "Each carbon in C₂H₄ has three flat <b>sp² hybrids</b> (purple) and one leftover <b>p orbital</b> (blue) that points straight up and down.", es: "Cada carbono del C₂H₄ tiene tres <b>híbridos sp²</b> en un plano (morado) y un <b>orbital p</b> que sobra (azul), hacia arriba y hacia abajo."}},
    {t: 9, label: {en: "Sigma bond", es: "Enlace sigma"}, text: {en: "Two hybrids meet <b>end to end</b>. The electrons are right <b>between</b> the two nuclei. This is a <b>sigma (σ) bond</b>, and every bond has exactly one.", es: "Dos híbridos se encuentran <b>de frente</b>. Los electrones quedan justo <b>entre</b> los dos núcleos. Es un <b>enlace sigma (σ)</b> y cada enlace tiene exactamente uno."}},
    {t: 19, label: {en: "Pi bond", es: "Enlace pi"}, text: {en: "The p orbitals overlap <b>side by side</b>, above and below the line between the nuclei. Together that is <b>one pi (π) bond</b>. It overlaps less, so it is weaker than the sigma bond.", es: "Los orbitales p se solapan <b>de lado</b>, arriba y abajo de la línea entre los núcleos. Juntos forman <b>un enlace pi (π)</b>. Se solapan menos, así que es más débil que el sigma."}},
    {t: 30, label: {en: "Try to turn it", es: "Intentar girarlo"}, text: {en: "Turn one carbon and the p orbitals no longer line up, so the <b>pi bond would break</b>. That takes a lot of energy, so a double bond does <b>not</b> turn freely. A single bond does.", es: "Si un carbono gira, los orbitales p dejan de alinearse y el <b>enlace pi se rompería</b>. Eso requiere mucha energía, así que un doble enlace <b>no</b> gira libremente. Uno sencillo sí."}},
    {t: 43, label: {en: "Counting", es: "Contar"}, text: {en: "The <b>first</b> bond between two atoms is always sigma. Any <b>extra</b> bonds are pi.", es: "El <b>primer</b> enlace entre dos átomos siempre es sigma. Los enlaces <b>extra</b> son pi."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, near = ease(t, this.SIG + 1, this.SIG + 3.5), pi = ease(t, this.PI + 1, this.PI + 3), tw = ease(t, this.TURN + 2, this.TURN + 5) * (1 - ease(t, this.TURN + 8, this.TURN + 11)), ang = tw * Math.PI / 2, over = pi * Math.max(0, Math.cos(ang * 1.25));
    const pc = ["#60a5fa", "#1d4ed8"], hc = ["#a78bfa", "#5b21b6"];
    C.panel(g, 0, 0, 800, 592, () => {
      C.bg(g, 800, 592); const y = 290, xl = 215 + 75 * near, xr = 585 - 75 * near;
      C.fade(g, over, () => { for (const s of [-1, 1]) { g.fillStyle = "#93c5fd"; g.strokeStyle = pc[1]; g.lineWidth = 3; g.beginPath(); g.ellipse(400, y + s * 92, 152, 40, 0, 0, 7); g.fill(); g.stroke(); } });
      for (const [x, s] of [[xl, 1], [xr, -1]]) {
        const cc = s > 0 ? 1 : Math.cos(ang), hid = s > 0 ? 0 : Math.sin(ang);              // the right carbon turns around the bond
        for (const u of [-1, 1]) { const q = .38 + .55 * hid; C.lobe(g, x, y, s > 0 ? Math.PI + u * q : -u * q, 118, 27, hc[0], hc[1]); C.atoms(g, [["H", 0, 0]], x - s * 136 * Math.cos(q), y - u * 136 * Math.sin(q), 0, 1.9); }
        C.lobe(g, x, y, s > 0 ? 0 : Math.PI, 118, 33, hc[0] + "cc", hc[1]);
        for (const u of [-1, 1]) if (Math.abs(cc) > .16) C.lobe(g, x, y, u * Math.PI / 2, 150 * Math.abs(cc), 36, pc[0] + "bb", pc[1]); if (hid > .8) C.ball(g, x, y, 34 * hid, pc[0] + "dd", pc[1]);
        C.atoms(g, [["C", 0, 0]], x, y, 0, 1.15);
      }
      C.fade(g, near, () => { g.fillStyle = "#7c3aed"; g.globalAlpha *= .75; g.beginPath(); g.ellipse(400, y, 42, 23, 0, 0, 7); g.fill(); }); C.fade(g, near, () => C.text(g, "σ", 400, y, 34, "#fff")); C.fade(g, over, () => { C.text(g, "π", 400, y - 92, 34, pc[1]); C.text(g, "π", 400, y + 92, 34, pc[1]); });
      const cap = (a, b, s, col) => C.cap(g, t, a, b, say(s), 400, 540, 28, col, 760);
      cap(.5, this.SIG, {en: "not bonded yet", es: "aún sin enlace"}, "#475569"); cap(this.SIG + 3, this.PI, {en: "sigma: end-to-end overlap", es: "sigma: solapamiento de frente"}, hc[1]); cap(this.PI + 2, this.TURN, {en: "pi: side-by-side overlap, above and below", es: "pi: solapamiento de lado, arriba y abajo"}, pc[1]); cap(this.TURN + 3.5, this.TURN + 9, {en: "no overlap: the pi bond is broken", es: "sin solapamiento: el enlace pi está roto"}, "#b91c1c"); cap(this.TURN + 10.5, this.SUM, {en: "lined up again: the pi bond is back", es: "alineados otra vez: vuelve el enlace pi"}, "#166534"); cap(this.SUM, 999, {en: "C=C is one sigma and one pi", es: "C=C es un sigma y un pi"}, "#1f2937"); C.text(g, "C₂H₄", 400, 42, 34);
    });
    C.panel(g, 820, 0, 460, 592, () => {
      C.bg(g, 460, 592); C.card(g, near, 14, 16, 432, 112, "#ede9fe", hc[1], say({en: "Sigma (σ)", es: "Sigma (σ)"}), say({en: "between the nuclei", es: "entre los núcleos"})); C.card(g, pi, 14, 142, 432, 112, "#dbeafe", pc[1], "Pi (π)", say({en: "above and below", es: "arriba y abajo"}));
      [["C–C", "1 σ", ""], ["C=C", "1 σ", "+ 1 π"], ["C≡C", "1 σ", "+ 2 π"]].forEach(([b, s, p], i) => C.fade(g, ease(t, this.SUM + i * 1.5, this.SUM + 1 + i * 1.5), () => { const y = 280 + i * 102; C.box(g, 14, y, 432, 88, "#fff", "#94a3b8"); C.text(g, b, 90, y + 44, 36); C.text(g, s, 230, y + 44, 34, hc[1]); C.text(g, p, 350, y + 44, 34, pc[1]); }));
    });
  }
});
