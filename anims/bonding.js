// Ionic and covalent bonding side by side: Na + Cl (an electron is transferred) and Cl + Cl (a pair is shared).
"use strict";
ChemAnim.define("bonding", {
  width: 1280, height: 592, duration: 60,
  GIVE: 8, IONS: 15, PULL: 22, TWO: 30, SHARE: 38, MANY: 48,
  note: {
    en: "Only valence electrons are drawn, and sizes are approximate. Electrons do not really sit still on circles, and all electrons are identical: the colors only show which atom each one came from.",
    es: "Solo se dibujan los electrones de valencia y los tamaños son aproximados. En realidad los electrones no están quietos sobre círculos y todos son idénticos: los colores solo muestran de qué átomo vino cada uno."
  },
  steps: [
    {t: 0, label: {en: "Valence electrons", es: "Electrones de valencia"}, text: {
      en: "Look at the outer electrons. Na has <b>1 valence electron</b> and Cl has <b>7</b>. Cl needs one more to have a full set of 8.",
      es: "Observa los electrones externos. El Na tiene <b>1 electrón de valencia</b> y el Cl tiene <b>7</b>. Al Cl le falta uno para completar 8."}},
    {t: 8, label: {en: "Transfer", es: "Transferencia"}, text: {
      en: "<b>Metal + nonmetal:</b> Na holds its one valence electron loosely, and Cl attracts it strongly. The electron is <b>transferred</b> from Na to Cl.",
      es: "<b>Metal + no metal:</b> el Na sujeta débilmente su único electrón de valencia y el Cl lo atrae con fuerza. El electrón se <b>transfiere</b> del Na al Cl."}},
    {t: 15, label: {en: "Ions form", es: "Se forman iones"}, text: {
      en: "Na lost an electron, so it is now <b>Na⁺</b> and much smaller. Cl gained an electron, so it is now <b>Cl⁻</b> and larger.",
      es: "El Na perdió un electrón, así que ahora es <b>Na⁺</b> y mucho más pequeño. El Cl ganó un electrón, así que ahora es <b>Cl⁻</b> y más grande."}},
    {t: 22, label: {en: "Ionic bond", es: "Enlace iónico"}, text: {
      en: "Opposite charges attract and pull the ions together. That attraction is the <b>ionic bond</b>. No electrons are shared.",
      es: "Las cargas opuestas se atraen y juntan los iones. Esa atracción es el <b>enlace iónico</b>. No se comparten electrones."}},
    {t: 30, label: {en: "Two nonmetals", es: "Dos no metales"}, text: {
      en: "<b>Nonmetal + nonmetal:</b> both Cl atoms have 7 valence electrons and attract electrons equally strongly. Neither one can take an electron from the other.",
      es: "<b>No metal + no metal:</b> los dos átomos de Cl tienen 7 electrones de valencia y atraen los electrones con la misma fuerza. Ninguno puede quitarle un electrón al otro."}},
    {t: 38, label: {en: "Covalent bond", es: "Enlace covalente"}, text: {
      en: "The atoms move together and <b>share a pair</b> of electrons. Both nuclei attract that pair, and that is the <b>covalent bond</b>. Each Cl now has 8, counting the shared pair.",
      es: "Los átomos se acercan y <b>comparten un par</b> de electrones. Los dos núcleos atraen ese par, y ese es el <b>enlace covalente</b>. Cada Cl tiene ahora 8, contando el par compartido."}},
    {t: 48, label: {en: "Zoom out", es: "Vista amplia"}, text: {
      en: "<b>Ionic:</b> every ion attracts all the opposite ions around it, so they build a <b>crystal</b>. <b>Covalent:</b> the atoms are joined in pairs, so Cl₂ is made of separate <b>molecules</b>.",
      es: "<b>Iónico:</b> cada ion atrae a todos los iones opuestos que lo rodean y forman un <b>cristal</b>. <b>Covalente:</b> los átomos están unidos en pares, así que el Cl₂ está formado por <b>moléculas</b> separadas."}}
  ],

  draw(g, t, say) {
    const ease = (a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
    const many = ease(this.MANY, this.MANY + 1.5);
    const side = (x, name, tint, one, all, off) => ChemAnim.panel(g, x, 0, 630, 592, () => {
      g.fillStyle = tint; g.fillRect(0, 0, 630, 592);
      if (many < 1) { g.globalAlpha = 1; one(); }
      if (many > 0) { g.globalAlpha = many; g.fillStyle = tint; g.fillRect(0, 0, 630, 592); g.globalAlpha = 1; if (many > .5) all(); }
      if (off) { g.globalAlpha = .72 * off; g.fillStyle = "#fff"; g.fillRect(0, 0, 630, 592); g.globalAlpha = 1; }
      ChemAnim.mark(g, name, 315, 30, 26, "#1f2937");
    });
    const right = ease(this.TWO - .5, this.TWO + .5), back = ease(this.MANY - .3, this.MANY + .7);
    side(0, say({en: "Ionic: metal + nonmetal", es: "Iónico: metal + no metal"}), "#f5f3ff", () => this.ionic(g, t, say, ease), () => this.crystal(g, t, say, ease), right - back);
    side(650, say({en: "Covalent: nonmetal + nonmetal", es: "Covalente: no metal + no metal"}), "#f0fdf4", () => this.covalent(g, t, say, ease), () => this.gas(g, t, say, ease), ease(this.GIVE - .5, this.GIVE + .5) - right);
  },

  // outer shell, core (nucleus + inner electrons) and symbol
  atom(g, x, y, r, col, label, dark) {
    g.globalAlpha = .28; ChemAnim.ball(g, x, y, r, col); g.globalAlpha = 1;
    g.beginPath(); g.arc(x, y, r, 0, 7); g.strokeStyle = dark; g.lineWidth = 2.5; g.stroke();
    ChemAnim.ball(g, x, y, 36, col, dark); ChemAnim.mark(g, label, x, y, 28, "#fff");
  },
  electron(g, x, y, col) { ChemAnim.ball(g, x, y, 9.5, col, "#fff"); ChemAnim.mark(g, "−", x, y - 1, 17, "#fff"); },
  gap(g, x, y, a) {                                      // the empty place in a set of 8
    if (a <= 0) return; g.globalAlpha = a; g.beginPath(); g.arc(x, y, 9.5, 0, 7); g.fillStyle = "#fff"; g.fill(); g.setLineDash([4, 3]); g.strokeStyle = "#475569"; g.lineWidth = 2; g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
  },
  // three pairs on a chlorine shell; the fourth place is toward angle "face"
  pairs(g, x, y, r, face, col) {
    for (let k = 1; k < 4; k++) for (const s of [-1, 1]) { const a = face + k * Math.PI / 2 + s * 14 / r; this.electron(g, x + r * Math.cos(a), y + r * Math.sin(a), col); }
  },
  label(g, s, x, y, a = 1, size = 23, col = "#1f2937") { if (a > 0) { g.globalAlpha = a; ChemAnim.mark(g, s, x, y, size, col); g.globalAlpha = 1; } },

  ionic(g, t, say, ease) {
    const go = ease(this.GIVE + 1.5, this.GIVE + 5), ion = ease(this.IONS, this.IONS + 2), near = ease(this.PULL + 1, this.PULL + 4.5);
    const rNa = 102 - 46 * ion, rCl = 78 + 22 * ion, y = 270, gapX = 300 - 141 * near, mid = 315 - 22 * near;
    const xNa = mid - gapX / 2 - 8 * (1 - near), xCl = mid + gapX / 2 + 8 * (1 - near) + 14 * near;
    this.atom(g, xNa, y, rNa, "#8b5cf6", ion > .5 ? "Na⁺" : "Na", "#5b21b6");
    this.atom(g, xCl, y, rCl, "#22c55e", ion > .5 ? "Cl⁻" : "Cl", "#166534");
    this.pairs(g, xCl, y, rCl, Math.PI, "#166534");
    const s = 14 / rCl, at = k => [xCl + rCl * Math.cos(Math.PI + k * s), y + rCl * Math.sin(Math.PI + k * s)];
    this.electron(g, ...at(-1), "#166534"); this.gap(g, ...at(1), 1 - ease(this.GIVE + 4.4, this.GIVE + 5));
    const [ex, ey] = at(1), sx = xNa + 102;
    this.electron(g, sx + (ex - sx) * go, y + (ey - y) * go - 60 * Math.sin(Math.PI * go), "#7c3aed");
    if (go > .02 && go < .98) this.label(g, "e⁻", sx + (ex - sx) * go, y - 28 + (ey - y) * go - 60 * Math.sin(Math.PI * go), 1, 22, "#6d28d9");
    // counts, then charges
    const before = 1 - ease(this.GIVE + 1, this.GIVE + 1.6), n = k => say({en: k === 1 ? "1 valence electron" : k + " valence electrons", es: k === 1 ? "1 electrón de valencia" : k + " electrones de valencia"});
    this.label(g, n(1), xNa - 4, 412, before, 22); this.label(g, n(7), xCl, 412, before, 22);
    const after = ion * (1 - ease(this.PULL, this.PULL + .8));
    this.label(g, say({en: "lost 1 electron", es: "perdió 1 electrón"}), xNa, 412, after, 22); this.label(g, "1+", xNa, 444, after, 28, "#5b21b6");
    this.label(g, say({en: "gained 1 electron: 8", es: "ganó 1 electrón: 8"}), xCl, 412, after, 22); this.label(g, "1−", xCl, 444, after, 28, "#166534");
    if (t > this.PULL && near < .97) {                   // the pull between the ions
      g.strokeStyle = "#dc2626"; g.lineWidth = 5; g.setLineDash([12, 8]); g.beginPath(); g.moveTo(xNa + rNa + 6, y); g.lineTo(xCl - rCl - 14, y); if (xCl - rCl - 14 > xNa + rNa + 10) g.stroke(); g.setLineDash([]);
    }
    const b = ease(this.PULL + 4.3, this.PULL + 5.2);
    this.label(g, say({en: "Ionic bond: + attracts −", es: "Enlace iónico: + atrae −"}), 315, 430, b, 27);
    this.label(g, say({en: "electron transferred", es: "electrón transferido"}), 315, 468, b, 23, "#6d28d9");
  },

  covalent(g, t, say, ease) {
    const near = ease(this.SHARE + .5, this.SHARE + 4), y = 270, r = 78, half = 150 - 88 * near, xa = 315 - half, xb = 315 + half;
    this.atom(g, xa, y, r, "#22c55e", "Cl", "#166534"); this.atom(g, xb, y, r, "#22c55e", "Cl", "#166534");
    this.pairs(g, xa, y, r, 0, "#166534"); this.pairs(g, xb, y, r, Math.PI, "#c2410c");
    const s = 14 / r, dx = r * Math.cos(s), dy = r * Math.sin(s), pair = ease(this.SHARE + 3.8, this.SHARE + 4.6);
    this.gap(g, xa + dx, y + dy, 1 - ease(this.SHARE + 1.5, this.SHARE + 3)); this.gap(g, xb - dx, y - dy, 1 - ease(this.SHARE + 1.5, this.SHARE + 3));
    if (pair) { g.globalAlpha = pair; g.beginPath(); g.ellipse(315, y, 20, 38, 0, 0, 7); g.fillStyle = "#fef08a"; g.fill(); g.strokeStyle = "#ca8a04"; g.lineWidth = 3; g.stroke(); g.globalAlpha = 1; }
    const to = (a, b) => a + (b - a) * near;
    this.electron(g, to(xa + dx, 315), to(y - dy, y - 14), "#166534"); this.electron(g, to(xb - dx, 315), to(y + dy, y + 14), "#c2410c");
    const n = say({en: "7 valence electrons", es: "7 electrones de valencia"}), before = 1 - ease(this.SHARE, this.SHARE + .7);
    this.label(g, n, xa, 412, before, 22); this.label(g, n, xb, 412, before, 22);
    this.label(g, say({en: "Covalent bond: a shared pair", es: "Enlace covalente: un par compartido"}), 315, 430, pair, 27);
    this.label(g, say({en: "each Cl now has 8", es: "cada Cl tiene ahora 8"}), 315, 468, pair, 23, "#166534");
  },

  // many ions: a crystal that builds outward from the first pair
  crystal(g, t, say, ease) {
    const cells = [];
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) cells.push([c, r, Math.hypot(c - 2.5, (r - 2) * 1.01)]);
    cells.sort((a, b) => a[2] - b[2] || a[0] - b[0] || a[1] - b[1]);
    cells.forEach(([c, r, d], n) => {
      const u = n < 2 ? 1 : ease(this.MANY + 1 + n * .13, this.MANY + 2.4 + n * .13); if (!u) return;
      const far = 1 + 1.6 * (1 - u), wob = 1.2 * Math.sin(t * 5 + n * 2.4), x = 315 + (c - 2.5) * 80 * far + wob, y = 278 + (r - 2) * 80 * far + 1.2 * Math.cos(t * 5.6 + n * 1.7);
      const na = (c + r) % 2 === 0; ChemAnim.ball(g, x, y, na ? 28 : 50, na ? "#8b5cf6" : "#22c55e", "#1f2937"); ChemAnim.mark(g, na ? "Na⁺" : "Cl⁻", x, y, na ? 22 : 28, "#fff");
    });
    this.label(g, say({en: "NaCl(s): one large crystal", es: "NaCl(s): un gran cristal"}), 315, 530, 1, 26);
    this.label(g, say({en: "no separate NaCl molecules", es: "no hay moléculas separadas de NaCl"}), 315, 564, 1, 21, "#475569");
  },
  // many molecules: each keeps to its own area, so they never overlap
  gas(g, t, say) {
    for (let n = 0; n < 6; n++) {
      const x = 112 + (n % 3) * 203 + 20 * Math.sin(t * (.9 + n * .13) + n * 2), y = 170 + (n > 2) * 215 + 34 * Math.sin(t * (.75 + n * .11) + n * 1.3), a = n * 1.1 + t * (n % 2 ? .7 : -.55);
      const ux = 33 * Math.cos(a), uy = 33 * Math.sin(a);
      for (const s of [-1, 1]) ChemAnim.ball(g, x + s * ux, y + s * uy, 40, "#22c55e", "#1f2937");
      // redraw without the inner edge so the two atoms look joined
      g.save(); g.beginPath(); g.arc(x - ux, y - uy, 39.4, 0, 7); g.clip(); ChemAnim.ball(g, x + ux, y + uy, 39.4, "#22c55e"); g.restore();
      for (const s of [-1, 1]) ChemAnim.mark(g, "Cl", x + s * ux, y + s * uy, 26, "#fff");
    }
    this.label(g, say({en: "Cl₂(g): separate molecules", es: "Cl₂(g): moléculas separadas"}), 315, 530, 1, 26);
    this.label(g, say({en: "each one is two Cl atoms sharing a pair", es: "cada una: dos átomos de Cl que comparten un par"}), 315, 564, 1, 21, "#475569");
  }
});
