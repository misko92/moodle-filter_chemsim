// VSEPR shapes as ball-and-stick models the reader can turn (drag a molecule, or the arrow keys turn them all).
// Three figures for the book: the five electron-domain geometries (vseprdomains), the shapes from 3 and 4 domains
// (vsepr34) and from 5 and 6 domains (vsepr56). Same layout, angles and labels as the printed figures; real 3D
// directions (ideal VSEPR angles) projected orthographically, angle arcs computed in 3D.
"use strict";
(() => {
  const C = ChemAnim, R = Math.PI / 180;
  const INK = "#1f2933", MUTED = "#5f6b76", ACCENT = "#1d6fa5", RULE = "#d5dbe1", SOFT = "#e9eef3";
  const STICK = "#adb5bd", LOBE = "#f6c177", LOBEEDGE = "#c77d14";
  const COL = {H: "#eef1f4", O: "#e05a5a", N: "#4a73c9", C: "#5c6670", B: "#f0a3a3", F: "#8cc63f", S: "#e9c03a", A: "#7d8a96", X: "#4caf6a"};
  const LBL = {H: INK, B: INK, F: INK, S: INK};
  const unit = v => { const L = Math.hypot(...v); return v.map(c => c / L); };
  const sph = (th, ph) => [Math.sin(th * R) * Math.cos(ph * R), Math.cos(th * R), Math.sin(th * R) * Math.sin(ph * R)];
  const rot = ([x, y, z], yaw, pitch) => {
    const a = yaw * R, p = pitch * R; [x, z] = [x * Math.cos(a) + z * Math.sin(a), -x * Math.sin(a) + z * Math.cos(a)];
    return [x, y * Math.cos(p) - z * Math.sin(p), y * Math.sin(p) + z * Math.cos(p)];
  };
  const shade = (hex, f) => { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).map(v => f > 0 ? v + (255 - v) * f : v * (1 + f)); return `rgb(${c.map(Math.round)})`; };
  const sphere = (g, x, y, r, col, lab, size, fill) => {
    const gr = g.createRadialGradient(x - .3 * r, y - .4 * r, 0, x - .3 * r, y - .4 * r, 1.5 * r);
    gr.addColorStop(0, shade(col, .65)); gr.addColorStop(.55, col); gr.addColorStop(1, shade(col, -.3));
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gr; g.fill();
    if (lab) { g = g.raw || g; g.font = "bold " + size + "px Arial"; g.fillStyle = fill; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillText(lab, x, y + size * .36); }
  };
  const txt = (g, s, x, y, size, col = INK, bold = false, align = "center", italic = false, halo = false) => {
    g.font = (italic ? "italic " : "") + (bold ? "bold " : "") + size + "px Arial"; g.textAlign = align === "start" ? "left" : align; g.textBaseline = "alphabetic";
    if (halo) { g.lineWidth = 5; g.lineJoin = "round"; g.strokeStyle = "#fff"; g.strokeText(s, x, y); }
    g.fillStyle = col; g.fillText(s, x, y);
  };
  // lone-pair balloon from the central atom along p (already turned)
  const lobe = (g, cx, cy, [x, y], L, W) => {
    const pl = Math.hypot(x, y), a = L * .5;
    let half = pl < 1 ? Math.sqrt((a * pl) ** 2 + (W * Math.sqrt(1 - pl * pl)) ** 2) : a; half = Math.max(half, W);
    const ang = pl > 1e-6 ? Math.atan2(-y, x) : 0, mx = cx + x * L * .62, my = cy - y * L * .62;
    g.save(); g.translate(mx, my); g.rotate(-ang); g.beginPath(); g.ellipse(0, 0, half, W, 0, 0, 7); g.restore();
    // shaded like a balloon: light where it faces the upper left, deeper towards the far edge
    const gr = g.createRadialGradient(mx - half * .25, my - W * .45, 0, mx - half * .1, my - W * .2, Math.max(half, W) * 1.25);
    gr.addColorStop(0, "#fff3dc"); gr.addColorStop(.45, LOBE); gr.addColorStop(1, "#d98e2b");
    g.globalAlpha = .8; g.fillStyle = gr; g.fill(); g.globalAlpha = 1; g.strokeStyle = LOBEEDGE; g.lineWidth = 1.5; g.stroke();
    const [ux, uy] = pl > 1e-6 ? [x / pl, -y / pl] : [1, 0], dx = -uy * 4, dy = ux * 4, ex = cx + x * L * .78, ey = cy - y * L * .78;
    const r = g.raw || g;   // the electron dots stay dark on the balloon
    for (const d of [-1, 1]) { r.beginPath(); r.arc(ex + dx * d, ey + dy * d, 2.5, 0, 7); r.fillStyle = INK; r.fill(); }
  };

  // one molecule: central atom at (cx, cy); items [kind, dir, sym, order]
  class Mol {
    constructor(cx, cy, o = {}) {
      Object.assign(this, {cx, cy, central: "A", yaw: 0, pitch: 0, L: 56, rc: 17, ro: 13, lobeL: 48, lobeW: 16, labels: true}, o);
      this.items = []; this.arcs = [];
    }
    atom(d, sym = "X", order = 1) { this.items.push(["atom", unit(d), sym, order]); return this; }
    lone(d) { this.items.push(["lone", unit(d)]); return this; }
    P(d, r, turn) { const [x, y, z] = rot(d, this.yaw + turn[0], this.pitch + turn[1]); return [this.cx + x * r, this.cy - y * r, z]; }
    draw(g, turn) {
      const layers = [];
      for (const [kind, d, sym, order] of this.items) {
        const [x, y, z] = rot(d, this.yaw + turn[0], this.pitch + turn[1]);
        if (kind === "atom") layers.push([z, () => {
          const r = sym === "H" ? this.ro * .78 : this.ro, ex = this.cx + x * this.L, ey = this.cy - y * this.L;
          const nx = -(ey - this.cy), ny = ex - this.cx, nl = Math.hypot(nx, ny) || 1, pl = Math.hypot(x, y);
          // sticks of atoms in front start at the rim of the central sphere, so its symbol stays readable
          const f0 = z > 0 && pl > 1e-6 ? Math.min(this.rc * .9 / (pl * this.L), .9) : 0;
          const bx = this.cx + (ex - this.cx) * f0, by = this.cy + (ey - this.cy) * f0;
          g.strokeStyle = STICK; g.lineCap = "round"; g.lineWidth = order === 1 ? 6 : 3.6;
          for (const o of order === 1 ? [0] : [-3.6, 3.6]) { const ox = nx / nl * o, oy = ny / nl * o; g.beginPath(); g.moveTo(bx + ox, by + oy); g.lineTo(ex + ox, ey + oy); g.stroke(); }
          const lab = this.labels && !"XA".includes(sym) ? sym : null;
          sphere(g, ex, ey, r, COL[sym], lab, r * 1.05, LBL[sym] || "#fff");
        }]);
        else layers.push([z * .6 - 1e-3, () => lobe(g, this.cx, this.cy, [x, y], this.lobeL, this.lobeW)]);
      }
      layers.push([0, () => sphere(g, this.cx, this.cy, this.rc, COL[this.central], this.labels && this.central !== "A" ? this.central : null, this.rc, LBL[this.central] || "#fff")]);
      layers.sort((a, b) => a[0] - b[0]).forEach(l => l[1]());
      for (const a of this.arcs) this.drawArc(g, turn, ...a);
    }
    arc(d1, d2, r, label, o = {}) { this.arcs.push([unit(d1), unit(d2), r, label, o]); return this; }
    drawArc(g, turn, d1, d2, r, label, {lr, dx = 0, dy = 0, size = 14} = {}) {
      const om = Math.acos(Math.max(-1, Math.min(1, d1.reduce((s, a, i) => s + a * d2[i], 0)))), flat = Math.abs(om - Math.PI) < 1e-6;
      g.beginPath();
      for (let k = 0; k <= 24; k++) {
        const t = k / 24, v = flat ? d1.map((a, i) => Math.cos(Math.PI * t) * a + Math.sin(Math.PI * t) * [0, 1, 0][i])
          : d1.map((a, i) => (Math.sin((1 - t) * om) * a + Math.sin(t * om) * d2[i]) / Math.sin(om));
        const [x, y] = this.P(v, r, turn); if (k) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.strokeStyle = ACCENT; g.lineWidth = 1.8; g.stroke();
      const [x, y] = this.P(flat ? [0, 1, 0] : unit(d1.map((a, i) => a + d2[i])), lr || r + 15, turn);
      txt(g, label, x + dx, y + 5 + dy, size, ACCENT, true, "center", false, true);
    }
  }

  // shared behaviour: each molecule has its own turn; a drag turns the one nearest to where it started
  function figure(name, W, H, build, extra) {
    const mols = build(), turn = mols.map(() => [0, 0]), K = 1280 / W;
    const say0 = s => s;
    C.define(name, {
      width: 1280, height: Math.round(H * K), duration: 60, loop: true, still: true,
      note: {en: "Drag a molecule to turn it, or use the arrow keys to turn them all.", es: "Arrastra una molécula para girarla, o usa las flechas para girarlas todas."},
      steps: [{t: 0, label: {en: "Turn the shapes", es: "Gira las formas"}, text: {en: "Turn each molecule to see the angles between its bonds and lone pairs from every side.", es: "Gira cada molécula para ver desde todos los lados los ángulos entre sus enlaces y pares solitarios."}}],
      drag(dx, dy, x, y) {
        let w = mols.map((m, i) => i);
        if (x !== null) { const px = x / K, py = y / K; let best = 0, bd = 1e9; mols.forEach((m, i) => { const d = Math.hypot(m.cx - px, m.cy - py); if (d < bd) { bd = d; best = i; } }); w = [best]; }
        for (const i of w) { turn[i][0] += dx * .5; turn[i][1] += dy * .5; }
      },
      draw(g, t, say) {
        C.bg(g, 1280, this.height, "#ffffff"); g.save(); g.scale(K, K);
        if (extra && extra.under) extra.under(g, say);
        mols.forEach((m, i) => m.draw(g, [turn[i][0], turn[i][1]]));
        if (extra && extra.over) extra.over(g, say, mols, i => [turn[i][0], turn[i][1]]);
        g.restore();
      }
    });
    return say0;
  }
  const S = (en, es) => ({en, es});
  const TET = 109.4712, tet = () => [[0, 0], [TET, 0], [TET, 120], [TET, 240]].map(([a, b]) => sph(a, b));
  const EQ = [sph(90, 0), sph(90, 120), sph(90, 240)], AX = [[0, 1, 0], [0, -1, 0]];

  // ---- the five electron-domain geometries: 2, 3, 4 on top; 5 and 6 centred underneath
  {
    const CW = 210, RH = 262, LB = 66, cy = r => 40 + 88 + r * RH;
    const POS = [[CW * .5, 0], [CW * 1.5, 0], [CW * 2.5, 0], [CW * .85, 1], [CW * 2.15, 1]];
    const NAMES = [S("linear", "lineal"), S("trigonal planar", "trigonal plana"), S("tetrahedral", "tetraédrica"), S("trigonal bipyramidal", "bipiramidal trigonal"), S("octahedral", "octaédrica")];
    const ANG = [S("180°", "180°"), S("120°", "120°"), S("109.5°", "109.5°"), S("90° and 120°", "90° y 120°"), S("90°", "90°")];
    const build = () => {
      const m = [];
      let a = new Mol(POS[0][0], cy(0), {L: LB}); a.atom([1, 0, 0]).atom([-1, 0, 0]).arc([1, 0, 0], [-1, 0, 0], 28, "180°", {lr: 44}); m.push(a);
      const tp = [sph(0, 0), sph(120, 0), sph(120, 180)];
      a = new Mol(POS[1][0], cy(0) + 6, {L: LB}); tp.forEach(d => a.atom(d)); a.arc(tp[1], tp[2], 26, "120°", {lr: 40}); m.push(a);
      const td = tet(); a = new Mol(POS[2][0], cy(0) + 6, {yaw: 20, pitch: 10, L: LB + 2}); td.forEach(d => a.atom(d)); a.arc(td[0], td[1], 28, "109.5°", {lr: 44, dx: 10}); m.push(a);
      a = new Mol(POS[3][0], cy(1), {yaw: 0, pitch: 25, L: LB + 2}); [...AX, ...EQ].forEach(d => a.atom(d)); a.arc(AX[0], EQ[0], 26, "90°", {lr: 40, dx: 4}).arc(EQ[1], EQ[2], 32, "120°", {lr: 60}); m.push(a);
      const oc = [[0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
      a = new Mol(POS[4][0], cy(1), {yaw: 25, pitch: 20, L: LB + 2}); oc.forEach(d => a.atom(d)); a.arc(oc[0], oc[2], 26, "90°", {lr: 40, dx: 4}); m.push(a);
      return m;
    };
    figure("vseprdomains", CW * 3, cy(1) + 132, build, {
      under(g, say) {
        POS.forEach(([x, r], k) => {
          txt(g, say(S((k + 2) + " domains", (k + 2) + " zonas")), x, cy(r) - 98 + 5, 14, MUTED, true);
          txt(g, say(NAMES[k]), x, cy(r) + 100 + 5, 15, INK, true); txt(g, say(ANG[k]), x, cy(r) + 120 + 5, 15, INK);
        });
      },
      over(g, say, mols, turnOf) {
        const tb = mols[3], tr = turnOf(3);
        for (const d of AX) { const [x, y] = tb.P(d, tb.L, tr); txt(g, say(S("axial", "axial")), x + 18, y + 5, 15, MUTED, false, "start", true, true); }
        const [x, y] = tb.P(EQ[0], tb.L, tr); txt(g, say(S("equatorial", "ecuatorial")), x + 8, y + 32, 15, MUTED, false, "center", true, true);
      }
    });
  }

  // ---- chart helpers: column and row headings and rounded cells
  const chart = (g, say, cols, rows, CWc, CHc, HX0, HY0, empty) => {
    cols.forEach((c, j) => txt(g, say(c), HX0 + CWc * (j + .5), HY0 - 14, 15, MUTED, true));
    rows.forEach((r, i) => {
      const y = HY0 + CHc * (i + .5);
      txt(g, r[0], HX0 / 2, y - 6, 15, MUTED, true); txt(g, say(S("domains", "zonas")), HX0 / 2, y + 12, 15, MUTED, true);
      cols.forEach((c, j) => {
        g.beginPath(); g.roundRect(HX0 + CWc * j + 4, HY0 + CHc * i + 4, CWc - 8, CHc - 8, 8);
        if (empty.some(([a, b]) => a === i && b === j)) { g.globalAlpha = .5; g.fillStyle = SOFT; g.fill(); g.globalAlpha = 1; }
        else { g.strokeStyle = RULE; g.lineWidth = 1.5; g.stroke(); }
      });
    });
  };
  const LP = [S("0 lone pairs", "0 pares solitarios"), S("1 lone pair", "1 par solitario"), S("2 lone pairs", "2 pares solitarios"), S("3 lone pairs", "3 pares solitarios")];
  // a formula with its digits written as subscripts, such as (BF3)
  const formula = (g, s, x, y, size) => {
    const parts = s.split(/(\d+)/).filter(Boolean);
    g.font = size + "px Arial"; const sm = (size * .7) + "px Arial";
    let w = 0; for (const p of parts) { g.font = /\d/.test(p) ? sm : size + "px Arial"; w += g.measureText(p).width; }
    let cx = x - w / 2; g.textAlign = "left"; g.fillStyle = INK;
    for (const p of parts) { const sub = /\d/.test(p); g.font = sub ? sm : size + "px Arial"; g.fillText(p, cx, y + (sub ? size * .25 : 0)); cx += g.measureText(p).width; }
  };

  // ---- shapes from 3 and 4 domains (real molecules)
  {
    const CWc = 178, CHc = 196, HX0 = 96, HY0 = 38, cell = (i, j) => [HX0 + CWc * (j + .5), HY0 + CHc * i];
    const HOH = 104.5, LPA = 114.0, HNH = 107.0, th = Math.asin(2 / Math.sqrt(3) * Math.sin(HNH / 2 * R)) / R;
    const LAB = [[0, 0, S("trigonal planar", "trigonal plana"), "(BF3)"], [0, 1, S("bent", "angular"), "(SO2)"],
      [1, 0, S("tetrahedral", "tetraédrica"), "(CH4)"], [1, 1, S("trigonal pyramidal", "piramidal trigonal"), "(NH3)"], [1, 2, S("bent", "angular"), "(H2O)"]];
    const build = () => {
      const m = []; let [x, y] = cell(0, 0);
      let a = new Mol(x, y + 80, {central: "B", L: 50}); [sph(0, 0), sph(120, 0), sph(120, 180)].forEach(d => a.atom(d, "F")); m.push(a);
      [x, y] = cell(0, 1); a = new Mol(x, y + 76, {central: "S", L: 52, lobeL: 46}); a.lone([0, 1, 0]).atom(sph(180 - 59.5, 0), "O", 2).atom(sph(180 - 59.5, 180), "O", 2); m.push(a);
      [x, y] = cell(1, 0); a = new Mol(x, y + 82, {central: "C", yaw: 20, pitch: 10, L: 50}); tet().forEach(d => a.atom(d, "H")); m.push(a);
      [x, y] = cell(1, 1); a = new Mol(x, y + 76, {central: "N", yaw: 20, pitch: 10, L: 50}); a.lone([0, 1, 0]); [0, 120, 240].forEach(p => a.atom(sph(180 - th, p), "H")); m.push(a);
      [x, y] = cell(1, 2); a = new Mol(x, y + 76, {central: "O", yaw: 30, pitch: 10, L: 50, lobeL: 46});
      a.atom(sph(180 - HOH / 2, 0), "H").atom(sph(180 - HOH / 2, 180), "H").lone(sph(LPA / 2, 90)).lone(sph(LPA / 2, 270)); m.push(a);
      return m;
    };
    figure("vsepr34", HX0 + CWc * 3 + 6, HY0 + CHc * 2 + 6, build, {
      under(g, say) {
        chart(g, say, LP.slice(0, 3), [["3"], ["4"]], CWc, CHc, HX0, HY0, [[0, 2]]);
        for (const [i, j, nm, f] of LAB) { const [x, y] = cell(i, j); txt(g, say(nm), x, y + CHc - 38, 16, INK, true); formula(g, f, x, y + CHc - 17, 15); }
      }
    });
  }

  // ---- shapes from 5 and 6 domains
  {
    const CWc = 158, CHc = 200, HX0 = 92, HY0 = 38, cell = (i, j) => [HX0 + CWc * (j + .5), HY0 + CHc * i];
    const N5 = [S("trigonal bipyramidal", "bipiramidal trigonal"), S("seesaw", "balancín"), S("T-shaped", "en forma de T"), S("linear", "lineal")];
    const N6 = [S("octahedral", "octaédrica"), S("square pyramidal", "piramidal cuadrada"), S("square planar", "cuadrada plana")];
    const LP5 = [[], [0], [1, 2], [0, 1, 2]], OEQ = [[1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1]];
    const build = () => {
      const m = [];
      for (let j = 0; j < 4; j++) {
        const [x, y] = cell(0, j), a = new Mol(x, y + 84, {pitch: 25, L: 50, ro: 12, rc: 15, lobeL: 46, lobeW: 15});
        AX.forEach(d => a.atom(d)); EQ.forEach((d, k) => LP5[j].includes(k) ? a.lone(d) : a.atom(d)); m.push(a);
      }
      for (let j = 0; j < 3; j++) {
        const [x, y] = cell(1, j), a = new Mol(x, y + 86, {yaw: 25, pitch: 20, L: 50, ro: 12, rc: 15, lobeL: 46, lobeW: 15});
        OEQ.forEach(d => a.atom(d));
        if (j === 0) a.atom(AX[0]).atom(AX[1]); else if (j === 1) a.atom(AX[0]).lone(AX[1]); else a.lone(AX[0]).lone(AX[1]);
        m.push(a);
      }
      return m;
    };
    figure("vsepr56", HX0 + CWc * 4 + 6, HY0 + CHc * 2 + 6, build, {
      under(g, say) {
        chart(g, say, LP, [["5"], ["6"]], CWc, CHc, HX0, HY0, [[1, 3]]);
        N5.forEach((n, j) => { const [x, y] = cell(0, j); txt(g, say(n), x, y + CHc - 22, 15, INK, true); });
        N6.forEach((n, j) => { const [x, y] = cell(1, j); txt(g, say(n), x, y + CHc - 22, 15, INK, true); });
      }
    });
  }
})();
