// Four electron groups, three shapes: CH4 (AB4), NH3 (AB3E) and H2O (AB2E2). Lone pairs take up space and squeeze the
// bond angles, but the shape names only the atoms, so the lone-pair lobes fade out to show the shape.
// With figure=1 (a figure in a book page) it loops: no step focus.
"use strict";
ChemAnim.define("lonepairs", {
  width: 1280, height: 600, duration: 51, poster: 23, loop: true, S: [0, 17, 34],
  note: {en: "The molecule turns slowly so you can see it in 3D. The purple lobes are lone pairs. Bond angles are measured values.", es: "La molécula gira lentamente para verla en 3D. Los lóbulos morados son pares solitarios. Los ángulos de enlace son valores medidos."},
  steps: [
    {t: 0, label: {en: "AB₄: tetrahedral", es: "AB₄: tetraédrica"}, text: {en: "CH₄ has <b>4 electron groups</b> around C, and all 4 are bonds. They spread out to the corners of a tetrahedron: <b>tetrahedral</b>, 109.5°.", es: "El CH₄ tiene <b>4 grupos de electrones</b> alrededor del C, y los 4 son enlaces. Se separan hacia las esquinas de un tetraedro: <b>tetraédrica</b>, 109.5°."}},
    {t: 17, label: {en: "AB₃E: trigonal pyramidal", es: "AB₃E: piramidal trigonal"}, text: {en: "NH₃ also has 4 electron groups, but one is a <b>lone pair</b> (E). It takes up a little more space and squeezes the bonds to about 107°. The shape names only the atoms: <b>trigonal pyramidal</b>.", es: "El NH₃ también tiene 4 grupos de electrones, pero uno es un <b>par solitario</b> (E). Ocupa un poco más de espacio y junta los enlaces a unos 107°. La forma solo nombra los átomos: <b>piramidal trigonal</b>."}},
    {t: 34, label: {en: "AB₂E₂: bent", es: "AB₂E₂: angular"}, text: {en: "H₂O has 4 electron groups too: 2 bonds and <b>2 lone pairs</b>. The angle is squeezed to about 104.5°. Without the lone pairs, the atoms form a <b>bent</b> shape.", es: "El H₂O también tiene 4 grupos de electrones: 2 enlaces y <b>2 pares solitarios</b>. El ángulo se reduce a unos 104.5°. Sin los pares solitarios, los átomos forman una figura <b>angular</b>."}}
  ],
  // the four directions of each stage (unit vectors, y up, z toward you) and which of them are lone pairs
  geo() {
    if (this.G) return this.G;
    const A = Math.acos(-1 / 3), e = [[0, 1, 0], ...[0, 1, 2].map(i => [Math.sin(A) * Math.cos(i * 2.0944), Math.cos(A), Math.sin(A) * Math.sin(i * 2.0944)])];
    const nrm = v => { const l = Math.hypot(...v); return v.map(u => u / l); }, sub = (a, b, k) => a.map((u, i) => u - k * b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const solve = (f, want) => { let a = 0, b = 2; for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (f(m) > want) a = m; else b = m; } return (a + b) / 2; };   // f falls as k grows
    const ang = (u, v) => Math.acos(dot(u, v)) * 180 / Math.PI;
    const l1 = solve(k => ang(nrm(sub(e[1], e[0], k)), nrm(sub(e[2], e[0], k))), 107);
    const e01 = e[0].map((u, i) => u + e[1][i]);
    const l2 = solve(k => ang(nrm(sub(e[2], e01, k)), nrm(sub(e[3], e01, k))), 104.5);
    const d01 = e[0].map((u, i) => u - e[1][i]), m2 = solve(k => -ang(nrm(sub(e[0], d01, -k)), nrm(sub(e[1], d01, k))), -115);   // the two lone pairs spread apart a little
    return this.G = [
      {d: e, lp: [0, 0, 0, 0]},
      {d: [e[0], ...[1, 2, 3].map(i => nrm(sub(e[i], e[0], l1)))], lp: [1, 0, 0, 0]},
      {d: [nrm(sub(e[0], d01, -m2)), nrm(sub(e[1], d01, m2)), nrm(sub(e[2], e01, l2)), nrm(sub(e[3], e01, l2))], lp: [1, 1, 0, 0]}
    ];
  },
  draw(g, t, say, fig) {
    const C = ChemAnim, ease = C.ease, D = this.duration, G = this.geo(), S = this.S;
    const tt = fig ? t % D : Math.min(t, D - .001), k = tt < S[1] ? 0 : tt < S[2] ? 1 : 2, u = tt - S[k];
    const w = k ? ease(u, .3, 2.8) : 1;                                     // change from the stage before
    const prev = G[Math.max(0, k - 1)], cur = G[k];
    const dirs = cur.d.map((v, i) => { const m = v.map((x, j) => prev.d[i][j] + (x - prev.d[i][j]) * w), l = Math.hypot(...m); return m.map(x => x / l); });
    const lp = cur.lp.map((x, i) => prev.lp[i] + (x - prev.lp[i]) * w);
    const rho = (k === 2 ? w : 0) * Math.atan2(Math.sqrt(8 / 9) * 1, 1 - 1 / 3);   // stage 3 turns so its lone pairs point up
    const show = k ? 1 - ease(u, 7.5, 9) + ease(u, 13.2, 14.7) : 1;        // lone pairs fade out, then back
    const hidden = k ? ease(u, 8.6, 9.4) * (1 - ease(u, 13, 13.6)) : 0;
    const lpc = ["#c4b5fd", "#5b21b6"], AB = ["AB₄", "AB₃E", "AB₂E₂"], EX = ["CH₄", "NH₃", "H₂O"], ANG = ["109.5°", "107°", "104.5°"], CEN = ["C", "N", "O"];
    const SHAPE = [{en: "tetrahedral", es: "tetraédrica"}, {en: "trigonal pyramidal", es: "piramidal trigonal"}, {en: "bent", es: "angular"}];
    const GROUPS = [{en: "4 bonds, 0 lone pairs", es: "4 enlaces, 0 pares solitarios"}, {en: "3 bonds, 1 lone pair", es: "3 enlaces, 1 par solitario"}, {en: "2 bonds, 2 lone pairs", es: "2 enlaces, 2 pares solitarios"}];
    let alpha = 1;
    if (fig) alpha = (t >= D ? ease(tt, 0, 1) : 1) * (1 - ease(tt, D - 1.4, D - .2));
    C.bg(g, 1280, 600, "#fff");
    C.fade(g, alpha, () => {
      // ---- the molecule, turning
      C.panel(g, 0, 0, 760, 600, () => {
        C.bg(g, 760, 600, "#f8fafc");
        // it rocks to and fro (±15°) around a view where no atom hides behind another. It starts
        // (t = 0, 17, 34, 51: whole rocking periods) at the edge of the swing: a tripod view with one bond toward you, never the flat "plus sign"
        const cx = 380, cy = 290, L = 212, w2 = k === 2 ? w : 0, spin = (30 + 30 * w2) * Math.PI / 180 - .26 * Math.cos(t * 2 * Math.PI / 8.5), tilt = .4;
        const view = v => {
          const x0 = v[0] * Math.cos(rho) - v[1] * Math.sin(rho), y0 = v[0] * Math.sin(rho) + v[1] * Math.cos(rho), z0 = v[2];
          const x1 = x0 * Math.cos(spin) + z0 * Math.sin(spin), z1 = -x0 * Math.sin(spin) + z0 * Math.cos(spin);
          const y2 = y0 * Math.cos(tilt) - z1 * Math.sin(tilt), z2 = y0 * Math.sin(tilt) + z1 * Math.cos(tilt), p = 1000 / (1000 - z2 * L);
          return {x: cx + x1 * L * p, y: cy - y2 * L * p, z: z2, p, fx: x1, fy: -y2};
        };
        const shade = (x, y, r, fill, edge) => { C.ball(g, x, y, r, fill, edge); C.fade(g, .5, () => C.ball(g, x - r * .32, y - r * .32, r * .3, "#fff")); };
        const items = dirs.map((v, i) => ({i, v: view(v), z: view(v).z}));
        items.sort((a, b) => a.z - b.z);
        const center = () => { const E = C.ELEMENTS; for (let j = 0; j < 3; j++) { const a = j === k ? w : j === k - 1 ? 1 - w : 0; if (a > 0) C.fade(g, a, () => { shade(cx, cy, 38, E[CEN[j]][0], E[CEN[j]][1]); C.mark(g, CEN[j], cx, cy, 34, E[CEN[j]][2]); }); } };
        let core = false;
        for (const it of items) {
          if (!core && it.z > 0) { center(); core = true; }
          const f = lp[it.i], P = it.v, a = Math.atan2(P.y - cy, P.x - cx), len = Math.hypot(P.x - cx, P.y - cy) / L;
          // a bond or lobe in front comes out of the front of the central atom, so it does not cover its letter
          const x0 = it.z > 0 ? cx + 38 * P.fx : cx, y0 = it.z > 0 ? cy + 38 * P.fy : cy;
          if (f < 1) C.fade(g, 1 - f, () => {      // bond and H atom
            g.lineCap = "round"; g.strokeStyle = "#475569"; g.lineWidth = 17 * P.p; g.beginPath(); g.moveTo(x0, y0); g.lineTo(P.x, P.y); g.stroke();
            g.strokeStyle = "#cbd5e1"; g.lineWidth = 9 * P.p; g.beginPath(); g.moveTo(x0, y0); g.lineTo(P.x, P.y); g.stroke();
            shade(P.x, P.y, 25 * P.p, "#ffffff", "#64748b"); C.mark(g, "H", P.x, P.y, 24 * P.p, "#1f2937");
          });
          if (f > 0 && show > 0) C.fade(g, f * show * .85, () => {      // lone pair: a slightly bigger lobe with its two electrons
            const ll = Math.max(36, 160 * len - Math.hypot(x0 - cx, y0 - cy)), ww = 48 * P.p;
            C.lobe(g, x0, y0, a, ll, ww, lpc[0], lpc[1]);
            for (const s of [-1, 1]) C.ball(g, x0 + Math.cos(a) * ll * .62 - Math.sin(a) * s * 13 * P.p, y0 + Math.sin(a) * ll * .62 + Math.cos(a) * s * 13 * P.p, 6.5 * P.p, "#4c1d95");
          });
        }
        if (!core) center();
        // the bond angle, as an arc between two bonds
        const arc = (i, j, a) => C.fade(g, a, () => {
          g.strokeStyle = "#ea580c"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath();
          for (let s = 0; s <= 20; s++) { const q = s / 20, m = dirs[i].map((x, n) => x * (1 - q) + dirs[j][n] * q), l = Math.hypot(...m), P = view(m.map(x => x / l * .44)); if (s) g.lineTo(P.x, P.y); else g.moveTo(P.x, P.y); }
          g.stroke();
        });
        if (k < 2) arc(1, 2, 1); else { arc(1, 2, 1 - ease(u, .3, 1.2)); arc(2, 3, ease(u, 1.8, 2.8)); }
        if (k) C.cap(g, tt, S[k] + 8.6, S[k] + 13.6, say({en: "Hide the lone pairs: the shape names only the atoms", es: "Sin los pares solitarios: la forma solo nombra los átomos"}), 380, 566, 25, lpc[1], 730);
      });
      // ---- what it is called (the top right corner stays clear for the figure's play button)
      C.panel(g, 770, 0, 510, 600, () => {
        C.bg(g, 510, 600, "#fff");
        AB.forEach((s, j) => { const x = 18 + j * 135, on = j === k ? w : j === k - 1 ? 1 - w : 0; C.box(g, x, 20, 125, 54, on > .5 ? "#1e3a8a" : "#f1f5f9", "#1e3a8a"); C.text(g, s, x + 62.5, 48, 28, on > .5 ? "#fff" : "#1e3a8a"); });
        C.text(g, say({en: "4 electron groups", es: "4 grupos de electrones"}), 255, 118, 27, "#475569");
        const card = (j, a) => C.fade(g, a, () => {
          C.text(g, say(GROUPS[j]), 255, 160, 27, "#1f2937", "center", 480);
          C.text(g, AB[j], 255, 238, 64, "#1e3a8a");
          const hl = j === k ? hidden : 0;
          if (hl > 0) C.fade(g, hl, () => C.box(g, 20, 286, 470, 68, "#ede9fe", lpc[1]));
          C.text(g, say(SHAPE[j]), 255, 321, 40, "#1d4ed8", "center", 450);
          C.text(g, (j ? say({en: "about ", es: "unos "}) : "") + ANG[j], 255, 396, 36, "#ea580c");
          C.text(g, say({en: "example: ", es: "ejemplo: "}) + EX[j], 255, 456, 30, "#1f2937");
        });
        if (k && w < 1) { card(k - 1, 1 - ease(u, .3, 1.3)); card(k, ease(u, 1.2, 2.4)); } else card(k, 1);
        // key: A = central atom, B = bonded atom, E = lone pair
        g.strokeStyle = "#e2e8f0"; g.lineWidth = 2; g.beginPath(); g.moveTo(20, 500); g.lineTo(490, 500); g.stroke();
        C.text(g, say({en: "A = central atom   B = bonded atom", es: "A = átomo central   B = átomo enlazado"}), 255, 530, 24, "#475569", "center", 480);
        C.lobe(g, 120, 568, 0, 46, 15, lpc[0], lpc[1]); C.text(g, say({en: "E = lone pair", es: "E = par solitario"}), 182, 568, 24, lpc[1], "left");
      });
    });
  }
});
