// Cu metal in AgNO3(aq): two Ag+ ions each take one electron from a copper atom and become silver atoms on the copper,
// and that copper atom leaves as Cu2+, so the solution turns blue. 5 rounds: 10 Ag formed, 5 Cu2+ formed (2 : 1).
// The ions in the solution sit on a grid whose rows line up with the rows of metal atoms, so every particle that moves
// travels along its own row through places that are empty by then: nothing overlaps.
"use strict";
(() => {
  const C = ChemAnim, ease = C.ease, D = 52, IN = 7, EL = 12, OUT = 18, MORE = 24, SUM = 41;
  const Y = r => 34 + r * 65.5, cuX = (c, r) => 34 + c * 62 + (r % 2 ? 4 : -4);
  const SX = [380, 472, 564, 656, 748], LX = [218, 272, 326];       // solution columns; silver layers in front of the copper
  // a round: giving Cu [column, row]; two Ag+ [row, layer, start column]; column where the Cu2+ ends up (in the giver's row)
  const plan = [
    [[2, 3], [[2, 0, 0], [4, 0, 0]], 3], [[2, 6], [[5, 0, 0], [7, 0, 0]], 1], [[1, 3], [[2, 1, 1], [4, 1, 1]], 2],
    [[2, 0], [[1, 0, 0], [5, 1, 1]], 1], [[1, 6], [[7, 1, 1], [2, 2, 2]], 0]
  ];
  // times: arrival start + length, electrons start + length, leaving start + length
  const R = plan.map(([give, ag, dest], i) => {
    const a = i ? MORE + .5 + (i - 1) * 3.4 : IN + .5;
    return i ? {give, ag, dest, a, ar: 1.5, b: a + 1.5, eT: 1.1, c: a + 2.9, out: 2.4} : {give, ag, dest, a, ar: 3, b: EL + .8, eT: 1.8, c: OUT + .5, out: 3};
  });
  // the middle (under the figure's play button) stays empty at the start; Cu2+ ions move in there later
  const NO3 = [[2, 0], [4, 0], [1, 1], [3, 1], [3, 2], [4, 3], [4, 5], [2, 6], [3, 7], [4, 7]];
  const LAST = R[R.length - 1].c + R[R.length - 1].out;
  const hit = (r, k) => r.b + r.eT * (.8 + k * .14);                  // when electron k reaches its Ag+
  const cuIon = r => t => t > r.b + .35 * r.eT;                       // the copper atom has given both electrons away

  const cu = (g, x, y) => C.chip(g, "Cu", x, y, 27, "#b87333", "#7c2d12");
  const cu2 = (g, x, y) => C.chip(g, "Cu²⁺", x, y, 25, "#2563eb", "#1e3a8a");
  const agi = (g, x, y) => C.chip(g, "Ag⁺", x, y, 23, "#64748b", "#1e293b");
  const ag = (g, x, y) => C.chip(g, "Ag", x, y, 26, "#e2e8f0", "#475569", "#1f2937");
  const no3 = (g, x, y) => C.pill(g, "NO₃⁻", x, y, "#fde047", "#1f2937", 19);
  const el = (g, x, y) => C.chip(g, "e⁻", x, y, 16, "#facc15", "#854d0e", "#1f2937");

  function solution(g, t, fig) {
    const blue = .075 * R.reduce((s, r) => s + ease(t, r.c, r.c + r.out), 0);
    C.bg(g, 800, 592, "#f8fafc"); g.fillStyle = `rgba(59,130,246,${blue})`; g.fillRect(190, 0, 610, 592);
    g.fillStyle = "#e9c9a6"; g.fillRect(0, 0, 192, 592);
    const gone = (c, r) => R.some(x => x.give[0] === c && x.give[1] === r);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 3; c++) if (!gone(c, r)) cu(g, cuX(c, r), Y(r));
    NO3.forEach(([c, r], i) => { const d = C.drift(i + 40, t, 6); no3(g, SX[c] + d.x, Y(r) + d.y); });
    // glows behind the giving copper atom and the two Ag+ while the electrons move
    R.forEach(r => { const w = Math.sin(Math.PI * ease(t, r.b - .2, r.b + r.eT + .3)); if (w > .05) C.fade(g, w * .9, () => {
      C.ball(g, cuX(...r.give), Y(r.give[1]), 42, "#fef08a"); for (const [row, L] of r.ag) C.ball(g, LX[L], Y(row), 40, "#fef08a"); }); });
    R.forEach((r, i) => {
      r.ag.forEach(([row, L, sc], k) => {
        const s = ease(t, r.a + k * .3, r.a + r.ar + k * .3), d = C.drift(i * 2 + k, t, 6), x = SX[sc] + d.x * (1 - s) + (LX[L] - SX[sc]) * s, y = Y(row) + d.y * (1 - s);
        (t > hit(r, k) ? ag : agi)(g, x, y);
      });
      const [gc, gr] = r.give, u = ease(t, r.c, r.c + r.out), d = C.drift(i + 20, t, 6), x0 = cuX(gc, gr), x = x0 + (SX[r.dest] - x0) * u + d.x * u, y = Y(gr) + d.y * u;
      (cuIon(r)(t) ? cu2 : cu)(g, x, y);
    });
    // the electrons, on top: from the copper atom, one to each Ag+
    R.forEach(r => { if (t < r.b || t > hit(r, 1) + .05) return; r.ag.forEach(([row, L], k) => {
      const a = r.b + k * .14 * r.eT; if (t > hit(r, k)) return; const q = ease(t, a, hit(r, k)), x1 = cuX(...r.give), y1 = Y(r.give[1]), x2 = LX[L], y2 = Y(row);
      el(g, x1 + (x2 - x1) * q, y1 + (y2 - y1) * q - Math.sin(Math.PI * q) * 22 * (y2 > y1 ? -1 : 1)); }); });
    C.pill(g, "copper metal", 96, 565, "#fff", "#7c2d12", 20);
    C.fade(g, ease(t, R[2].b + 1, R[2].b + 2), () => C.pill(g, "silver crystals", 300, 565, "#fff", "#334155", 20));
    const sw = ease(t, LAST - .4, LAST + .6);
    C.fade(g, 1 - sw, () => C.pill(g, "AgNO₃(aq)", 690, 565, "#fff", "#1f2937", 22));
    C.fade(g, sw, () => C.pill(g, "Cu(NO₃)₂(aq)", 670, 565, "#fff", "#1d4ed8", 22));
  }

  function side(g, t) {
    C.bg(g, 460, 592);
    const glow = ease(t, SUM, SUM + 1);
    C.box(g, 14, 14, 432, 136, "#dcfce7", glow > 0 ? `rgba(22,101,52,${glow})` : null);
    if (glow > 0) { g.lineWidth = 4; g.stroke(); }
    C.text(g, "The reaction", 230, 40, 22, "#166534");
    C.text(g, "Cu(s) + 2 AgNO₃(aq) →", 230, 82, 26); C.text(g, "2 Ag(s) + Cu(NO₃)₂(aq)", 230, 122, 26);
    C.box(g, 14, 164, 432, 166, "#fff", "#94a3b8");
    C.text(g, "Count so far", 230, 188, 22, "#475569");
    const nAg = R.reduce((s, r) => s + (t > hit(r, 0)) + (t > hit(r, 1)), 0), nCu = R.filter(r => cuIon(r)(t)).length;
    C.text(g, "Ag atoms formed", 34, 226, 23, "#475569", "left", 320); C.text(g, nAg, 415, 226, 30);
    C.text(g, "Cu²⁺ ions formed", 34, 266, 23, "#1d4ed8", "left", 320); C.text(g, nCu, 415, 266, 30);
    const one = ease(t, hit(R[0], 1) + .3, hit(R[0], 1) + 1.1);
    C.fade(g, one * (1 - glow), () => C.text(g, "2 Ag for every 1 Cu²⁺", 230, 306, 22, "#166534"));
    C.fade(g, glow, () => C.text(g, "2 : 1, just like in the equation", 230, 306, 22, "#166534"));
    // a key to the particles, then (at the end) the idea
    C.fade(g, 1 - glow, () => {
      C.box(g, 14, 344, 432, 234, "#fff", "#94a3b8"); C.text(g, "Key", 230, 368, 22, "#475569");
      const K = [[agi, "Ag⁺ ion"], [no3, "NO₃⁻ ion"], [cu, "Cu atom"], [ag, "Ag atom"], [cu2, "Cu²⁺ ion"], [el, "electron"]];
      K.forEach(([f, s], i) => { const x = 58 + (i % 2) * 214, y = 412 + Math.floor(i / 2) * 58; f(g, x, y); C.text(g, s, x + 40, y, 22, "#1f2937", "left", 150); });
    });
    C.fade(g, glow, () => {
      C.box(g, 14, 344, 432, 234, "#fef3c7", "#b45309"); C.text(g, "Why?", 230, 372, 22, "#92400e");
      ["Copper is more reactive than", "silver, so copper replaces", "silver in the compound."].forEach((s, i) => C.text(g, s, 230, 414 + i * 38, 24, "#1f2937", "center", 410));
      C.text(g, "The NO₃⁻ ions do not change.", 230, 546, 22, "#475569", "center", 410);
    });
  }

  ChemAnim.define("cusilver", {
    width: 1280, height: 592, duration: D, poster: 44,
    note: {en: "Water is left out, and only the edge of the copper is shown."},
    steps: [
      {t: 0, label: {en: "Copper in silver nitrate"}, text: {en: "A piece of copper metal sits in colorless AgNO₃(aq). The solution has silver ions (<b>Ag⁺</b>) and nitrate ions (<b>NO₃⁻</b>). This is a close-up of the copper's surface."}},
      {t: IN, label: {en: "Ag⁺ arrives"}, text: {en: "Two Ag⁺ ions bump into the copper. Copper is <b>more reactive</b> than silver, so the copper will give its electrons to the silver ions."}},
      {t: EL, label: {en: "Electrons move"}, text: {en: "One copper atom gives away <b>2 electrons</b>: <b>one to each Ag⁺ ion</b>. Each Ag⁺ becomes a neutral silver atom (<b>Ag</b>) that stays on the copper."}},
      {t: OUT, label: {en: "Cu²⁺ leaves"}, text: {en: "The copper atom that gave away 2 electrons is now a <b>Cu²⁺</b> ion. It leaves the metal and goes into the solution. 2 Ag atoms formed, 1 Cu²⁺ ion formed."}},
      {t: MORE, label: {en: "Again and again"}, text: {en: "This keeps happening. <b>Silver crystals</b> grow on the copper, and the solution slowly turns <b>blue</b> from the Cu²⁺ ions. The NO₃⁻ ions do not change."}},
      {t: SUM, label: {en: "The equation"}, text: {en: "Copper has replaced silver in the compound. The count is <b>2 Ag : 1 Cu²⁺</b>, just like <b>2 Ag(s)</b> and <b>1 Cu(NO₃)₂(aq)</b> in Cu(s) + 2 AgNO₃(aq) → 2 Ag(s) + Cu(NO₃)₂(aq)."}}
    ],
    draw(g, t, say, fig) {
      C.panel(g, 0, 0, 800, 592, () => solution(g, t, fig));
      C.panel(g, 820, 0, 460, 592, () => side(g, t));
      // figure mode starts over: blend into the first picture
      if (fig && t > D - 1.2) C.fade(g, ease(t, D - 1.2, D - .05), () => this.draw(g, 0, say, false));
    }
  });
})();
