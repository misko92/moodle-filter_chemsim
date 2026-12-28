// Diamond and graphite as ball-and-stick models that turn slowly, or by hand: drag either model (or use the arrow keys).
// Diamond: every C bonded to 4 others in a 3D network. Graphite: flat sheets of C bonded to 3 others, London forces between the sheets.
"use strict";
(() => {
  const C = ChemAnim;
  // ---- diamond: the atoms of a diamond-cubic lattice near one atom, joined where they are one bond length apart
  const fcc = [[0, 0, 0], [0, .5, .5], [.5, 0, .5], [.5, .5, 0]], D = [];
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) for (let k = -1; k <= 1; k++) {
    for (const [x, y, z] of fcc) for (const s of [0, .25]) D.push([x + s + i, y + s + j, z + s + k]);
  }
  const mid = [.25, .25, .25], R = .9;     // keep the atoms within R lattice units of a central atom
  let dia = D.filter(p => Math.hypot(p[0] - mid[0], p[1] - mid[1], p[2] - mid[2]) < R + 1e-6);
  const close = (a, b, d) => Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) - d) < 1e-3;
  let diaB = [];
  const link = () => { diaB = []; dia.forEach((a, i) => dia.forEach((b, j) => { if (j > i && close(a, b, Math.sqrt(3) / 4)) diaB.push([i, j]); })); };
  link();
  dia = dia.filter((p, i) => diaB.filter(b => b.includes(i)).length >= 2); link();   // drop atoms that would hang by one bond
  const centre = dia.findIndex(p => close(p, mid, 0));
  const diaS = 1 / .433;                        // lattice units → bond lengths
  const diaP = dia.map(p => p.map((v, k) => (v - mid[k]) * diaS));
  // ---- graphite: three hexagonal sheets (AB stacking), C–C = 1, sheets 2.36 apart (3.35 Å / 1.42 Å)
  const GAP = 2.36, sq3 = Math.sqrt(3), gra = [], graB = [], sheet = [];
  for (let L = 0; L < 3; L++) {
    const off = L % 2 ? 1 : 0, start = gra.length, here = [];
    for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) for (const s of [0, 1]) {
      let x = (a + b / 2) * sq3, z = b * 1.5 + s;      // two atoms per hexagonal cell
      z += off;                                        // B sheet: shifted by one bond
      if (Math.abs(x) <= 3.7 && Math.abs(z - .5) <= 2.6) here.push([x, (1 - L) * GAP, z - .5]);
    }
    let keep = here; for (let n = 0; n < 3; n++) keep = keep.filter(a => keep.filter(b => close(a, b, 1)).length >= 2);   // no atom hangs by one bond
    gra.push(...keep); sheet.push([start, gra.length]);
    for (let i = start; i < gra.length; i++) for (let j = i + 1; j < gra.length; j++) if (close(gra[i], gra[j], 1)) graB.push([i, j]);
  }
  // London forces: dashed lines between atoms that sit right above each other in neighbouring sheets
  const lon = [];
  for (let i = 0; i < gra.length; i++) for (let j = 0; j < gra.length; j++) {
    const a = gra[i], b = gra[j];
    if (Math.abs(a[1] - b[1] - GAP) < 1e-3 && Math.hypot(a[0] - b[0], a[2] - b[2]) < 1e-3 && Math.abs(a[0]) < 2 && Math.abs(a[2]) < 1.6) lon.push([i, j]);
  }

  const user = {yaw: [0, 0], tilt: [0, 0]};      // what the reader has turned each model by
  const view = (p, yaw, tilt) => {
    const [x, y, z] = p, a = x * Math.cos(yaw) + z * Math.sin(yaw), b = -x * Math.sin(yaw) + z * Math.cos(yaw);
    return [a, y * Math.cos(tilt) - b * Math.sin(tilt), y * Math.sin(tilt) + b * Math.cos(tilt)];
  };
  const shade = (g, x, y, r, far) => {
    const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r);
    const k = Math.round(far * 40);
    gr.addColorStop(0, `rgb(${235 - k},${238 - k},${242 - k})`); gr.addColorStop(.55, `rgb(${128 + k},${136 + k},${148 + k})`); gr.addColorStop(1, `rgb(${70 + k},${78 + k},${90 + k})`);
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gr; g.fill();
  };
  const BOND = "#556270", HI = "#1d6fa5", LONC = "#475569";

  // one model: points P, bonds B, centre (cx, cy), scale s, highlight = bonds to colour blue, extra = more things to sort in
  function model(g, P, B, cx, cy, s, yaw, tilt, r, hi, extra) {
    const V = P.map(p => view(p, yaw, tilt)), persp = z => 1 + z * .035;
    const at = v => [cx + v[0] * s * persp(v[2]), cy - v[1] * s * persp(v[2])];
    const zs = V.map(v => v[2]), zmin = Math.min(...zs), zmax = Math.max(...zs), far = z => (zmax - z) / (zmax - zmin || 1);
    const items = [];
    V.forEach((v, i) => items.push([v[2] + .001, () => { const [x, y] = at(v); shade(g, x, y, r * persp(v[2]), far(v[2])); }]));
    B.forEach(([i, j]) => items.push([(V[i][2] + V[j][2]) / 2 - .002, () => {
      const [x1, y1] = at(V[i]), [x2, y2] = at(V[j]), on = hi && hi(i, j);
      g.strokeStyle = on ? HI : BOND; g.globalAlpha = 1 - far((V[i][2] + V[j][2]) / 2) * .35; g.lineWidth = (on ? 9 : 7) * persp((V[i][2] + V[j][2]) / 2); g.lineCap = "round";
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.globalAlpha = 1;
    }]));
    if (extra) extra(V, at, items);
    items.sort((a, b) => a[0] - b[0]).forEach(it => it[1]());
    return {V, at};
  }

  C.define("carbonforms", {
    width: 1280, height: 680, duration: 60, loop: true, still: true,
    note: {en: "Drag either model to turn it, or use the arrow keys. Both models are made of carbon atoms only; what differs is how they are bonded.", es: "Arrastra cualquiera de los modelos para girarlo, o usa las flechas del teclado. Los dos modelos son solo de átomos de carbono; lo que cambia es cómo están unidos."},
    steps: [
      {t: 0, label: {en: "Diamond and graphite", es: "Diamante y grafito"}, text: {en: "In <b>diamond</b> every C atom is covalently bonded to 4 others in a 3D network, so it is very hard. In <b>graphite</b> each C is bonded to 3 others in flat sheets; only London forces hold the sheets together, so they slide.", es: "En el <b>diamante</b> cada átomo de C está unido por enlaces covalentes a otros 4 en una red 3D, por eso es muy duro. En el <b>grafito</b> cada C está unido a otros 3 en capas planas; solo las fuerzas de London unen las capas, por eso se deslizan."}}
    ],
    drag(dx, dy, x) {
      const w = x === null ? [0, 1] : [x < 640 ? 0 : 1];
      for (const i of w) { user.yaw[i] += dx * .01; user.tilt[i] = Math.max(-1.2, Math.min(1.2, user.tilt[i] + dy * .01)); }
    },
    draw(g, t, say) {
      C.bg(g, 1280, 680, "#ffffff");
      const spin = 0;   // turns only when dragged
      // diamond, left
      model(g, diaP, diaB, 320, 320, 90, .5 + spin + user.yaw[0], .32 + user.tilt[0], 15, (i, j) => i === centre || j === centre);
      // graphite, right: the sheets, the London forces, and a cloud of delocalized electrons over the top sheet
      const [top0, top1] = sheet[0];
      const m = model(g, gra, graB, 900, 330, 52, .35 + spin + user.yaw[1], .3 + user.tilt[1], 9, null, (V, at, items) => {
        lon.forEach(([i, j]) => items.push([(V[i][2] + V[j][2]) / 2 - .003, () => { const [x1, y1] = at(V[i]), [x2, y2] = at(V[j]); C.dash(g, x1, y1, x2, y2, LONC, 2.5, [5, 5]); }]));
        // the electron cloud: a soft see-through sheet just above the top layer, drawn in its place in depth
        const xs = gra.slice(top0, top1).map(p => p[0]), zs = gra.slice(top0, top1).map(p => p[2]);
        const x0 = Math.min(...xs) - .6, x1 = Math.max(...xs) + .6, z0 = Math.min(...zs) - .6, z1 = Math.max(...zs) + .6;
        const ring = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].map(([x, z]) => view([x, GAP + .35, z], .35 + spin + user.yaw[1], .3 + user.tilt[1]));
        const zc = ring.reduce((s, v) => s + v[2], 0) / 4;
        items.push([zc, () => { g.beginPath(); ring.forEach((v, k) => { const [x, y] = at(v); if (k) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.fillStyle = "rgba(96,165,250,.22)"; g.fill(); g.strokeStyle = "rgba(29,111,165,.55)"; g.lineWidth = 2; g.setLineDash([6, 5]); g.stroke(); g.setLineDash([]); }]);
      });
      // labels that follow the model: the cloud and one London-force line
      const V = m.V, at = m.at;
      let top = V.slice(top0, top1).reduce((b, v) => (at(v)[1] < at(b)[1] ? v : b));
      const [cxl, cyl] = at(top);
      C.text(g, say({en: "delocalized electrons", es: "electrones deslocalizados"}), Math.min(1150, cxl + 40), Math.max(30, cyl - 42), 24, HI, "center");
      if (lon.length) {
        const best = lon.reduce((b, l) => (at(V[l[0]])[0] + at(V[l[1]])[0] > at(V[b[0]])[0] + at(V[b[1]])[0] ? l : b));
        const [x1, y1] = at(V[best[0]]), [x2, y2] = at(V[best[1]]), lx = (x1 + x2) / 2, ly = (y1 + y2) / 2;
        const tx = 1190;
        g.strokeStyle = "#1f2937"; g.lineWidth = 2; g.beginPath(); g.moveTo(lx + 6, ly); g.lineTo(tx - 52, ly); g.stroke();
        C.text(g, say({en: "London", es: "fuerzas de"}), tx, ly - 14, 24, "#1f2937", "center");
        C.text(g, say({en: "forces", es: "London"}), tx, ly + 14, 24, "#1f2937", "center");
      }
      // the fixed labels, as in the book's picture
      const T = (s, x, y, size, col) => { if (size > 30) C.text(g, s, x, y, size, col, "center", 600); else { g.font = size + "px Arial"; g.fillStyle = col; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, x, y, 600); } };
      T(say({en: "Diamond", es: "Diamante"}), 320, 575, 32, "#1f2937");
      T(say({en: "each C bonded to 4 others;", es: "cada C unido a otros 4;"}), 320, 613, 25, "#475569");
      T(say({en: "every line is a covalent bond", es: "cada línea es un enlace covalente"}), 320, 645, 25, "#475569");
      T(say({en: "Graphite", es: "Grafito"}), 900, 575, 32, "#1f2937");
      T(say({en: "flat sheets, each C bonded to 3 others;", es: "capas planas, cada C unido a otros 3;"}), 900, 613, 25, "#475569");
      T(say({en: "London forces between the sheets", es: "fuerzas de London entre las capas"}), 900, 645, 25, "#475569");
    }
  });
})();
