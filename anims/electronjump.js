// A hydrogen atom absorbs a photon, the electron moves up, then falls back and gives off light.
"use strict";
ChemAnim.define("electronjump", {
  width: 1280, height: 592, duration: 52,
  // [time of the jump, from level, to level, wavelength in nm, color]
  JUMPS: [[11, 1, 3, 103, "#7c3aed"], [20, 3, 2, 656, "#dc2626"], [25, 2, 1, 122, "#7c3aed"], [32, 1, 4, 97, "#7c3aed"], [36, 4, 2, 486, "#0891b2"], [40, 2, 1, 122, "#7c3aed"]], SUM: 43,
  note: {en: "This is the Bohr model. It gives the right energies for hydrogen, but real electrons are in orbitals, not on circular paths. Not drawn to scale.",
    es: "Este es el modelo de Bohr. Da las energías correctas para el hidrógeno, pero los electrones reales están en orbitales, no en trayectorias circulares. No está a escala."},
  steps: [
    {t: 0, label: {en: "Ground state", es: "Estado fundamental"}, text: {en: "The electron in a hydrogen atom can only have certain energies, called <b>energy levels</b>. It starts in the lowest one, <b>n = 1</b>, the ground state.", es: "El electrón de un átomo de hidrógeno solo puede tener ciertas energías, llamadas <b>niveles de energía</b>. Empieza en el más bajo, <b>n = 1</b>, el estado fundamental."}},
    {t: 8, label: {en: "Absorb: jump up", es: "Absorbe: sube"}, text: {en: "A photon with exactly the right energy is <b>absorbed</b>. The electron jumps up to a higher level. The atom is now <b>excited</b>.", es: "Se <b>absorbe</b> un fotón con exactamente la energía necesaria. El electrón sube a un nivel más alto. Ahora el átomo está <b>excitado</b>."}},
    {t: 17, label: {en: "Fall: give off light", es: "Baja: emite luz"}, text: {en: "The electron falls back down. Each fall <b>gives off one photon</b>, and its energy equals the gap between the two levels. The fall from 3 to 2 is red light.", es: "El electrón vuelve a bajar. En cada caída <b>emite un fotón</b> cuya energía es igual a la diferencia entre los dos niveles. La caída de 3 a 2 es luz roja."}},
    {t: 29, label: {en: "A different gap", es: "Otra diferencia"}, text: {en: "From n = 4 to n = 2 is a <b>bigger drop</b>, so the photon has more energy and a <b>shorter wavelength</b>: blue-green instead of red.", es: "De n = 4 a n = 2 la <b>caída es mayor</b>, así que el fotón tiene más energía y una <b>longitud de onda más corta</b>: azul verdoso en vez de rojo."}},
    {t: 43, label: {en: "Line spectrum", es: "Espectro de líneas"}, text: {en: "Only certain levels exist, so only certain drops are possible. That is why hydrogen gives off a few <b>separate lines</b> of color instead of a full rainbow.", es: "Solo existen ciertos niveles, así que solo son posibles ciertas caídas. Por eso el hidrógeno emite unas pocas <b>líneas separadas</b> de color en vez de un arcoíris completo."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, R = [0, 52, 108, 175, 250], J = this.JUMPS;
    let lev = 1, y = 1; J.forEach(j => { const s = ease(t, j[0], j[0] + .7); if (t >= j[0]) { lev = j[1] + (j[2] - j[1]) * s; y = [j[1], j[2], s]; } });
    const r = q => { const a = Math.floor(q), b = Math.min(4, a + 1); return R[a] + (R[b] - R[a]) * (q - a); }, spot = (time, q) => [320 + r(q) * Math.cos(-time * .9), 296 + r(q) * Math.sin(-time * .9)];
    const wave = (x, yy, dir, len, L, col) => { g.strokeStyle = col; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= len; i += 2) { const px = x + dir * i, py = yy + 13 * Math.sin(i / L * 2 * Math.PI) * Math.sin(Math.PI * i / len); if (i) g.lineTo(px, py); else g.moveTo(px, py); } g.stroke(); };
    C.panel(g, 0, 0, 640, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 640, 592);
      for (let n = 4; n; n--) { g.strokeStyle = Math.abs(lev - n) < .05 ? "#1d4ed8" : "#94a3b8"; g.lineWidth = Math.abs(lev - n) < .05 ? 4 : 2; g.beginPath(); g.arc(320, 296, R[n], 0, 7); g.stroke(); }
      for (let n = 1; n < 5; n++) { g.fillStyle = "#f8fafc"; g.fillRect(320 - 27, 296 + R[n] - 12, 54, 24); C.text(g, "n = " + n, 320, 296 + R[n], 19, "#475569"); }
      C.ball(g, 320, 296, 22, "#dc2626", "#7f1d1d"); C.mark(g, "+", 320, 296, 28, "#fff");
      const [x, ey] = spot(t, lev);
      for (const [a, from, to, nm, col] of J) {
        const L = nm > 600 ? 40 : nm > 400 ? 30 : 15, [px, py] = spot(a, from);
        if (to > from && t > a - 2 && t < a + .2) { const head = 0 + (px) * Math.min(1, (t - a + 2) / 2); wave(head, py, -1, 110, L, col); C.text(g, nm + " nm (UV)", Math.max(80, head - 60), py - 34, 22, col); }
        if (to < from && t > a + .3 && t < a + 3.2) { const u = (t - a - .3) / 2.4, [qx, qy] = spot(a + .7, to), tail = qx + (700 - qx) * u; C.fade(g, 1 - ease(u, 1, 1.2), () => { wave(tail, qy, 1, 110, L, col); C.text(g, nm + " nm" + (nm < 380 ? " (UV)" : ""), Math.min(560, tail + 60), qy - 34, 22, col); }); }
      }
      C.ball(g, x, ey, 14, "#facc15", "#854d0e"); C.mark(g, "e⁻", x, ey, 15, "#1f2937");
    });
    C.panel(g, 660, 0, 620, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 620, 592);
      const Y = [0, 400, 220, 130, 75], h = q => { const a = Math.floor(q), b = Math.min(4, a + 1); return Y[a] + (Y[b] - Y[a]) * (q - a); };
      C.text(g, say({en: "Energy levels of hydrogen", es: "Niveles de energía del hidrógeno"}), 310, 28, 25);
      C.arrow(g, 40, 420, 40, 60, "#475569", 4); g.save(); g.translate(20, 240); g.rotate(-Math.PI / 2); C.text(g, say({en: "energy", es: "energía"}), 0, 0, 21, "#475569"); g.restore();
      for (let n = 1; n < 5; n++) { g.fillStyle = "#1f2937"; g.fillRect(70, Y[n] - 2, 440, 4); C.text(g, "n = " + n, 560, Y[n], 23); }
      J.forEach(([a, from, to, nm, col], i) => { const s = ease(t, a, a + .7), x = 115 + i * 70; if (s > .02) C.fade(g, t > a + 5 && t < this.SUM ? .4 : 1, () => C.arrow(g, x, Y[from] + (to > from ? -4 : 4), x, Y[from] + (Y[to] - Y[from]) * s + (to > from ? 4 : -4), col, 6)); });
      C.ball(g, 88, h(lev) - 14, 13, "#facc15", "#854d0e");
      C.text(g, say({en: "Light given off that we can see", es: "Luz emitida que podemos ver"}), 310, 452, 22);
      g.fillStyle = "#0f172a"; g.fillRect(50, 474, 520, 66); const X = nm => 50 + (nm - 400) / 300 * 520;
      for (const nm of [400, 500, 600, 700]) C.text(g, nm + (nm === 700 ? " nm" : ""), Math.min(552, X(nm) + (nm === 400 ? 12 : 0)), 562, 20, "#475569");
      for (const [a, , to, nm, col] of J) if (nm > 380) C.fade(g, ease(t, a + 1.5, a + 2.5), () => { g.fillStyle = nm > 600 ? "#ef4444" : "#22d3ee"; g.fillRect(X(nm) - 4, 474, 8, 66); });
      for (const [nm, col, w] of [[434, "#6366f1", 5], [410, "#8b5cf6", 5]]) C.fade(g, ease(t, this.SUM + 2, this.SUM + 3), () => { g.fillStyle = col; g.fillRect(X(nm) - w / 2, 474, w, 66); });
    });
  }
});
