// sp3, sp2 and sp: how many orbitals mix decides how many hybrids there are and the angle between them.
"use strict";
ChemAnim.define("hybrid", {
  width: 1280, height: 592, duration: 60, AT: [10, 24, 38], SUM: 51, user: [0, 0],
  drag(dx, dy) { this.user[0] += dx * .01; this.user[1] = Math.max(-1.3, Math.min(1.3, this.user[1] + dy * .01)); },
  note: {en: "Hybrid orbitals are a model that explains the shapes we measure. The small back lobe of each hybrid is left out. The picture on the right turns slowly so you can see it in 3D; drag it to turn it yourself.", es: "Los orbitales híbridos son un modelo que explica las formas medidas. No se dibuja el lóbulo pequeño de atrás. La imagen de la derecha gira lentamente para verla en 3D; arrástrala para girarla tú."},
  steps: [
    {t: 0, label: {en: "Before mixing", es: "Antes de mezclar"}, text: {en: "Carbon has one <b>s</b> and three <b>p</b> orbitals in its valence shell. The p orbitals are 90° apart, but the angles in CH₄ are 109.5°. Mixing the orbitals explains this.", es: "El carbono tiene un orbital <b>s</b> y tres <b>p</b> en su capa de valencia. Los orbitales p están a 90°, pero los ángulos del CH₄ son de 109.5°. La mezcla de orbitales lo explica."}},
    {t: 10, label: {en: "sp³", es: "sp³"}, text: {en: "Mix one s with <b>three</b> p. Four orbitals go in, so <b>four</b> equal sp³ hybrids come out. They spread as far apart as possible: a tetrahedron, <b>109.5°</b>.", es: "Se mezcla un s con <b>tres</b> p. Entran cuatro orbitales y salen <b>cuatro</b> híbridos sp³ iguales. Se separan lo más posible: un tetraedro, <b>109.5°</b>."}},
    {t: 24, label: {en: "sp²", es: "sp²"}, text: {en: "Mix one s with <b>two</b> p to get <b>three</b> sp² hybrids, flat and <b>120°</b> apart. One p orbital is <b>left over</b>. It can make a pi bond.", es: "Se mezcla un s con <b>dos</b> p y salen <b>tres</b> híbridos sp², en un plano y a <b>120°</b>. <b>Sobra</b> un orbital p, que puede formar un enlace pi."}},
    {t: 38, label: {en: "sp", es: "sp"}, text: {en: "Mix one s with <b>one</b> p to get <b>two</b> sp hybrids, in a line, <b>180°</b> apart. <b>Two</b> p orbitals are left over, enough for two pi bonds.", es: "Se mezcla un s con <b>un</b> p y salen <b>dos</b> híbridos sp, en línea, a <b>180°</b>. <b>Sobran dos</b> orbitales p, suficientes para dos enlaces pi."}},
    {t: 51, label: {en: "How to tell", es: "Cómo saberlo"}, text: {en: "Count the <b>electron domains</b> around the atom: bonded atoms plus lone pairs. A double or triple bond counts as <b>one</b> domain.", es: "Cuenta las <b>zonas de electrones</b> alrededor del átomo: átomos enlazados más pares libres. Un enlace doble o triple cuenta como <b>una</b> zona."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, AT = this.AT; let k = -1; AT.forEach((a, i) => { if (t >= a) k = i; }); const T = k < 0 ? 0 : AT[k], m = k < 0 ? 0 : ease(t, T + 2, T + 4.5), used = [3, 2, 1][k] || 0, HY = ["sp³", "sp²", "sp"][k];
    const pc = ["#60a5fa", "#1d4ed8"], sc = ["#fca5a5", "#b91c1c"], hc = ["#a78bfa", "#5b21b6"];
    // p orbitals as 3D shapes: x across, y up and down, z toward the viewer (drawn at a slant, a little shorter, front lobe on top)
    const pIcon = (x, y, a) => { const ux = Math.cos(a), uy = Math.sin(a);
      if (Math.abs(a + Math.PI / 4) < .01) { C.lobe3d(g, x, y, ux, uy, 1, 38, 18, pc[0], pc[1]); C.lobe3d(g, x, y, -ux, -uy, 1, 54, 26, pc[0], pc[1]); return; }   // z: the far lobe smaller
      C.lobe3d(g, x, y, -ux, -uy, 1, 50, 23, pc[0], pc[1]); C.lobe3d(g, x, y, ux, uy, 1, 50, 23, pc[0], pc[1]); };
    C.panel(g, 0, 0, 640, 592, () => {
      C.bg(g, 640, 592); C.text(g, say({en: "Atomic orbitals", es: "Orbitales atómicos"}), 320, 30, 26); const X = [90, 243, 396, 549], dir = [0, -Math.PI / 2, -Math.PI / 4];
      const wrap = (i, f) => C.fade(g, k >= 0 && i <= used ? 1 - .75 * m : 1, f); wrap(0, () => { C.orb(g, X[0], 125, 36, sc[0], sc[1]); C.text(g, "s", X[0], 205, 28, sc[1]); }); for (let i = 1; i < 4; i++) wrap(i, () => { pIcon(X[i], 125, dir[i - 1]); C.text(g, "p", X[i], 205, 28, pc[1]); });
      if (k >= 0) {
        const cx = (X[0] + X[used]) / 2; C.fade(g, ease(t, T + .5, T + 1.5), () => { g.strokeStyle = hc[1]; g.lineWidth = 4; g.setLineDash([10, 7]); g.beginPath(); g.roundRect(X[0] - 62, 62, X[used] - X[0] + 124, 168, 20); g.stroke(); g.setLineDash([]); C.arrow(g, cx, 238, cx, 318, hc[1], 8); C.text(g, say({en: "mix", es: "mezclar"}), cx + 60, 276, 25, hc[1]); });
        for (let i = 0; i <= used; i++) C.fade(g, ease(t, T + 3 + i * .3, T + 4 + i * .3), () => { C.lobe3d(g, X[i] - 38, 385, 1, 0, 1, 82, 32, hc[0], hc[1]); C.text(g, HY, X[i], 455, 30, hc[1]); });
        for (let i = used + 1; i < 4; i++) C.fade(g, ease(t, T + 5, T + 6), () => { pIcon(X[i], 385, dir[i - 1]); C.text(g, say({en: "p (left over)", es: "p (sobra)"}), X[i], 455, 22, pc[1], "center", 145); });
        C.fade(g, ease(t, T + 5, T + 6), () => C.text(g, say({en: (used + 1) + " orbitals in → " + (used + 1) + " hybrids out", es: "entran " + (used + 1) + " orbitales → salen " + (used + 1) + " híbridos"}), 320, 535, 26, hc[1], "center", 600));
      }
    });
    C.panel(g, 660, 0, 620, 592, () => {
      C.bg(g, 620, 592); const cx = 310, cy = 290, turn = t * .45 + this.user[0], tilt = .38 + this.user[1], sum = ease(t, this.SUM, this.SUM + 1);
      const view = ([x, y, z]) => { const a = x * Math.cos(turn) + z * Math.sin(turn), b = -x * Math.sin(turn) + z * Math.cos(turn); return [a, y * Math.cos(tilt) - b * Math.sin(tilt), y * Math.sin(tilt) + b * Math.cos(tilt)]; };
      const q = Math.sqrt(8) / 3, h = Math.sqrt(3) / 2, sets = [[[0, -1, 0], [q, 1 / 3, 0], [-q / 2, 1 / 3, q * h], [-q / 2, 1 / 3, -q * h]], [[1, 0, 0], [-.5, 0, h], [-.5, 0, -h]], [[1, 0, 0], [-1, 0, 0]]], ps = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
      const show = (hy, p, a) => C.fade(g, a, () => { const all = [...hy.map(v => [view(v), 1]), ...p.flatMap(v => [[view(v), 0], [view(v.map(u => -u)), 0]])].sort((u, v) => u[0][2] - v[0][2]); let core = false;
        const nuc = () => { core = true; C.orb(g, cx, cy, 15, "#334155"); }; for (const [v, on] of all) { if (!core && v[2] > 0) nuc(); const len = Math.hypot(v[0], v[1]), L = (on ? 175 : 130);
          g.globalAlpha *= on ? .93 : .8; C.lobe3d(g, cx, cy, v[0], v[1], len, L, on ? 48 : 40, on ? hc[0] : pc[0], on ? hc[1] : pc[1]); g.globalAlpha /= on ? .93 : .8; if (on && len > .3 && v[2] > -.3) C.fade(g, a, () => C.text(g, "H C C".split(" ")[k] ? HY : "", cx + v[0] * L * .68, cy + v[1] * L * .68, 22, "#fff")); } if (!core) nuc(); });
      C.fade(g, 1 - sum, () => {
        if (k < 0) { show([], ps, 1); g.globalAlpha *= .85; C.orb(g, cx, cy, 36, sc[0], sc[1]); g.globalAlpha /= .85; C.text(g, say({en: "p orbitals: 90° apart", es: "orbitales p: a 90°"}), 310, 545, 26, pc[1]); }
        else { const s = ease(t, T + 3.5, T + 5.5); if (s < 1) show([], ps, 1 - s); if (s > 0) show(sets[k], ps.slice(1).filter((v, i) => k === 1 ? i === 0 : k === 2), s);
          C.fade(g, s * (1 - sum), () => { C.text(g, say([{en: "tetrahedral", es: "tetraédrica"}, {en: "trigonal planar", es: "trigonal plana"}, {en: "linear", es: "lineal"}][k]) + ", " + ["109.5°", "120°", "180°"][k], 310, 505, 30, hc[1]); C.text(g, say([{en: "example: the C in CH₄", es: "ejemplo: el C del CH₄"}, {en: "example: each C in C₂H₄", es: "ejemplo: cada C del C₂H₄"}, {en: "example: the C in CO₂", es: "ejemplo: el C del CO₂"}][k]), 310, 552, 25, "#475569"); }); }
      });
      C.fade(g, sum, () => { C.text(g, say({en: "Electron domains → hybridization", es: "Zonas de electrones → hibridación"}), 310, 50, 27, "#1f2937", "center", 590); [["4", "sp³", "109.5°", "CH₄, NH₃, H₂O"], ["3", "sp²", "120°", "C₂H₄, SO₂"], ["2", "sp", "180°", "CO₂, C₂H₂"]].forEach((r, i) => { const y = 100 + i * 160; C.box(g, 20, y, 580, 140, "#ede9fe", hc[1]); C.text(g, r[0], 80, y + 70, 56); C.text(g, "→", 150, y + 70, 36, "#475569"); C.text(g, r[1], 225, y + 70, 44, hc[1]); C.text(g, say({en: "ideal ", es: "ideal: "}) + r[2], 450, y + 48, 30); C.text(g, r[3], 450, y + 96, 25, "#475569"); }); });
    });
  }
});
