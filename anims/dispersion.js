// London dispersion forces: a chance shift in one electron cloud makes a temporary dipole, which induces one in the neighbor.
"use strict";
ChemAnim.define("dispersion", {
  width: 1280, height: 592, duration: 50, SHIFT: 8, IND: 16, PULL: 25, BIG: 36,
  note: {en: "Real electron clouds shift back and forth an enormous number of times each second. It is slowed down here so you can see it.", es: "Las nubes de electrones reales se desplazan de un lado a otro una cantidad enorme de veces por segundo. Aquí se muestra en cámara lenta."},
  steps: [
    {t: 0, label: {en: "Nonpolar atoms", es: "Átomos no polares"}, text: {en: "Two argon atoms. On average the electrons are spread evenly, so neither atom has a positive or a negative side. Why would they attract at all?", es: "Dos átomos de argón. En promedio, los electrones están repartidos por igual, así que ningún átomo tiene un lado positivo o negativo. ¿Por qué habrían de atraerse?"}},
    {t: 8, label: {en: "A chance shift", es: "Un cambio al azar"}, text: {en: "Electrons are always moving. For an instant, more of them happen to be on one side. That side is <b>δ−</b> and the other is <b>δ+</b>: a <b>temporary dipole</b>.", es: "Los electrones siempre se mueven. Por un instante, hay más de ellos en un lado. Ese lado es <b>δ−</b> y el otro es <b>δ+</b>: un <b>dipolo temporal</b>."}},
    {t: 16, label: {en: "The neighbor reacts", es: "El vecino responde"}, text: {en: "The δ− side pushes the neighbor's electrons away. Now the neighbor has a dipole too: an <b>induced dipole</b>. Opposite charges face each other.", es: "El lado δ− repele los electrones del vecino. Ahora el vecino también tiene un dipolo: un <b>dipolo inducido</b>. Quedan cargas opuestas frente a frente."}},
    {t: 25, label: {en: "Attraction", es: "Atracción"}, text: {en: "δ− attracts δ+, so the atoms pull together. The clouds keep shifting, but they shift <b>together</b>, so the attraction keeps coming back. This is the <b>London dispersion force</b>.", es: "δ− atrae a δ+, así que los átomos se acercan. Las nubes siguen cambiando, pero cambian <b>juntas</b>, así que la atracción se repite. Esta es la <b>fuerza de dispersión de London</b>."}},
    {t: 36, label: {en: "Bigger cloud, stronger", es: "Nube grande, más fuerza"}, text: {en: "Larger atoms have more electrons, held more loosely, so the cloud shifts more easily: it is more <b>polarizable</b>. Dispersion forces are stronger and the boiling point is higher.", es: "Los átomos más grandes tienen más electrones, sujetos con menos fuerza, así que la nube se desplaza más fácilmente: es más <b>polarizable</b>. La dispersión es más fuerte y el punto de ebullición es más alto."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, win = ease(t, this.PULL, this.PULL + 2), osc = Math.cos((t - this.PULL - 2) * .9), s1 = ease(t, this.SHIFT + 1, this.SHIFT + 3) * (t < this.PULL + 2 ? 1 : osc), s2 = ease(t, this.IND + 1, this.IND + 3) * (t < this.PULL + 2 ? 1 : osc), near = ease(t, this.PULL, this.PULL + 4);
    const atom = (x, y, r, n, s, seed, label) => {           // the cloud and its electrons lean toward the side s (−1 left, +1 right)
      g.save(); const q = g.createLinearGradient(x - r, 0, x + r, 0), L = .30 - .24 * s, D = .30 + .24 * s; q.addColorStop(0, `rgba(59,130,246,${L})`); q.addColorStop(1, `rgba(59,130,246,${D})`); g.fillStyle = q; g.beginPath(); g.ellipse(x + s * r * .1, y, r * 1.04, r, 0, 0, 7); g.fill(); g.strokeStyle = "#60a5fa"; g.lineWidth = 2; g.stroke(); g.restore();
      for (let i = 0; i < n; i++) { const a = i * 2.39996 + C.hash(i + 40 * seed) + t * (.22 + .5 * C.hash(i + 7 + 31 * seed)) * (i % 2 ? 1 : -1), m = r * Math.sqrt((i + 2.2) / (n + 2.2)) * .92; let dx = m * Math.cos(a); const dy = m * Math.sin(a), edge = Math.sqrt(Math.max(0, r * r * .85 - dy * dy)); dx += s * .62 * (edge - s * dx) * (s * dx < 0 ? 1 : .35) * Math.sign(s) * Math.sign(s); C.ball(g, x + dx, y + dy, 7, "#2563eb", "#1e3a8a"); }
      C.ball(g, x, y, 22, "#dc2626", "#7f1d1d"); C.mark(g, label, x, y, 22, "#fff");
      C.fade(g, Math.min(1, Math.abs(s) * 1.3), () => { const p = s > 0 ? 1 : -1; C.text(g, "δ−", x + p * (r - 26), y - r - 12, 34, "#1d4ed8"); C.text(g, "δ+", x - p * (r - 26), y - r - 12, 34, "#b91c1c"); });
    };
    C.panel(g, 0, 0, 840, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 840, 592); const gap = 215 - 72 * near, r = 128; C.text(g, say({en: "Two argon atoms", es: "Dos átomos de argón"}), 420, 36, 30);
      atom(420 - gap, 300, r, 18, s1, 0, "18+"); atom(420 + gap, 300, r, 18, s2, 1, "18+");
      C.fade(g, ease(t, this.IND + 3, this.IND + 4) * (1 - near), () => { C.arrow(g, 330, 480, 400, 480, "#7c3aed", 8); C.arrow(g, 510, 480, 440, 480, "#7c3aed", 8); });
      const cap = (a, b, s, col) => C.fade(g, ease(t, a, a + .8) * (1 - ease(t, b - .6, b)), () => C.text(g, s, 420, 535, 27, col, "center", 800));
      cap(1, this.SHIFT, say({en: "electrons spread evenly", es: "electrones repartidos por igual"}), "#475569"); cap(this.SHIFT + 2, this.IND, say({en: "temporary dipole in the left atom", es: "dipolo temporal en el átomo izquierdo"}), "#1d4ed8"); cap(this.IND + 2, this.PULL, say({en: "induced dipole in the right atom", es: "dipolo inducido en el átomo derecho"}), "#1d4ed8"); cap(this.PULL + 2, 99, say({en: "the dipoles flip together and keep attracting", es: "los dipolos cambian juntos y se siguen atrayendo"}), "#6d28d9");
    });
    C.panel(g, 860, 0, 420, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 420, 592);
      C.text(g, say({en: "Electrons and boiling point", es: "Electrones y ebullición"}), 210, 36, 25, "#1f2937", "center", 400);
      [["He", 2, -269, 24], ["Ar", 18, -186, 50], ["Xe", 54, -108, 74]].forEach(([e, n, bp, r], i) => C.fade(g, ease(t, this.BIG + i * 1.8, this.BIG + 1 + i * 1.8), () => { const y = [115, 255, 440][i], s = (.25 + .3 * i) * Math.cos(t * 1.6 + i), x = 100, q = g.createLinearGradient(x - r, 0, x + r, 0); q.addColorStop(0, `rgba(37,99,235,${.4 - .35 * s})`); q.addColorStop(1, `rgba(37,99,235,${.4 + .35 * s})`); g.fillStyle = q; g.beginPath(); g.ellipse(x + s * r * .15, y, r, r, 0, 0, 7); g.fill(); g.strokeStyle = "#2563eb"; g.lineWidth = 2; g.stroke(); C.text(g, e, x, y, 27); C.text(g, n + " e⁻", 200, y - 18, 25, "#1d4ed8", "left"); C.text(g, say({en: "boils at ", es: "hierve a "}) + (bp + "").replace("-", "−") + " °C", 200, y + 18, 23, "#b91c1c", "left", 215); }));
      C.fade(g, ease(t, this.BIG + 6, this.BIG + 7), () => C.text(g, say({en: "bigger cloud = stronger force", es: "nube más grande = más fuerza"}), 210, 560, 24, "#166534", "center", 400));
    });
  }
});
