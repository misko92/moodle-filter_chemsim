// Short book version of leadiodide: 2 KI(aq) + Pb(NO3)2(aq) -> 2 KNO3(aq) + PbI2(s). It stops once the yellow solid has formed
// and is labelled (no spectator ions, no ionic equations). Same recording (leadiodide.bin) and the same drawing as leadiodide.js;
// a copy, because the player loads one file per animation. Change both if the drawing changes.
"use strict";
Object.assign(ChemAnim.IONS, {
  Pb: {q: 2, r: 17, d: 38, label: "Pb²⁺", col: "#475569", size: 11},
  I: {q: -1, r: 30, d: 51, label: "I⁻", col: "#7c3aed", size: 18},
  K: {q: 1, r: 19, d: 39, label: "K⁺", col: "#0e7490", size: 13}
});
ChemAnim.define("leadiodideshort", {
  width: 1280, height: 592, duration: 47, poster: 44,
  data: "leadiodide.bin",
  MIX: 7, MEET: 13.5, TOUCH: 15.5, GROW: 19, DONE: 39.4, PREC: 41,
  note: {
    en: "Water molecules are left out of the big picture so the ions are easy to follow; the close-up shows them. The ions in solution are colorless: the ball colors only tell them apart, and the yellow shows the color of solid PbI₂. In the solid each Pb²⁺ sits between I⁻ ions, in layers. A real precipitate is a huge number of tiny crystals, and a very small amount of PbI₂ stays dissolved.",
    es: "En la imagen grande no se muestran las moléculas de agua para poder seguir los iones; el acercamiento sí las muestra. Los iones disueltos son incoloros: los colores de las esferas solo sirven para distinguirlos, y el amarillo muestra el color del PbI₂ sólido. En el sólido, cada Pb²⁺ queda entre iones I⁻, en capas. Un precipitado real son muchísimos cristales diminutos, y una cantidad muy pequeña de PbI₂ queda disuelta."
  },
  steps: [
    {t: 0, label: {en: "Two solutions", es: "Dos soluciones"}, text: {
      en: "Both compounds are already <b>dissolved</b>, so their ions are separated: K⁺ and I⁻ on the left, Pb²⁺ and NO₃⁻ on the right (two NO₃⁻ for every Pb²⁺).",
      es: "Los dos compuestos ya están <b>disueltos</b>, así que sus iones están separados: K⁺ y I⁻ a la izquierda, Pb²⁺ y NO₃⁻ a la derecha (dos NO₃⁻ por cada Pb²⁺)."}},
    {t: 7, label: {en: "Mix them", es: "Mezclarlas"}, text: {
      en: "The solutions are mixed. Now all four kinds of ions move around in the same water and bump into each other.",
      es: "Las soluciones se mezclan. Ahora los cuatro tipos de iones se mueven en la misma agua y chocan entre sí."}},
    {t: 13.5, label: {en: "Pb²⁺ meets I⁻", es: "Pb²⁺ se une a I⁻"}, text: {
      en: "Pb²⁺ and I⁻ have <b>opposite charges</b>, and they attract each other so strongly that water cannot keep them apart. The water between them moves away and they stick together. One Pb²⁺ (charge 2+) takes two I⁻ (1− each).",
      es: "El Pb²⁺ y el I⁻ tienen <b>cargas opuestas</b> y se atraen con tanta fuerza que el agua no puede mantenerlos separados. El agua que está entre ellos se aparta y los iones se unen. Un Pb²⁺ (carga 2+) toma dos I⁻ (1− cada uno)."}},
    {t: 19, label: {en: "A solid forms", es: "Se forma un sólido"}, text: {
      en: "More Pb²⁺ and I⁻ ions join, always next to the opposite charge and always two I⁻ for every Pb²⁺. The solid that forms from two solutions is a <b>precipitate</b>: yellow PbI₂(s). It sinks to the bottom.",
      es: "Se unen más iones Pb²⁺ y I⁻, siempre junto a la carga opuesta y siempre dos I⁻ por cada Pb²⁺. El sólido que se forma a partir de dos soluciones es un <b>precipitado</b>: PbI₂(s), de color amarillo. Se hunde hasta el fondo."}},
    {t: 41, label: {en: "The precipitate"}, text: {
      en: "The yellow solid at the bottom is the <b>precipitate</b>, PbI₂(s). K⁺ and NO₃⁻ did not join it: they are still dissolved in the water, so the other product is written KNO₃(aq)."}}
  ],

  // per frame: 42 ions x,y; 12 nitrate angles; 6 bytes "in the solid" bits; 1 byte count
  setup(buffer) { this.view = new DataView(buffer); this.size = 42 * 4 + 12 * 2 + 7; this.frames = Math.floor(buffer.byteLength / this.size); },
  at(t) {
    const v = this.view, last = this.frames - 1, f = Math.max(0, Math.min(last, t * 10)), k = Math.min(last - 1, Math.floor(f)), u = f - k;
    const F = [Math.max(0, k - 1), k, k + 1, Math.min(last, k + 2)].map(i => i * this.size);
    const smooth = o => { const [a, b, c, d] = F.map(p => v.getUint16(p + o, true) / 50); return b + u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a))) / 2; };
    const bit = (p, i) => (v.getUint8(p + 192 + (i >> 3)) >> (i & 7)) & 1;
    return Array.from({length: 42}, (_, i) => {
      const ion = {type: i < 6 ? "Pb" : i < 18 ? "NO3" : i < 30 ? "K" : "I", x: smooth(i * 4), y: smooth(i * 4 + 2)};
      if (ion.type === "NO3") {
        const a = v.getInt16(F[1] + 168 + (i - 6) * 2, true) / 1e4, b = v.getInt16(F[2] + 168 + (i - 6) * 2, true) / 1e4;
        ion.a = a + u * Math.atan2(Math.sin(b - a), Math.cos(b - a));
      }
      ion.solid = bit(F[1], i) + u * (bit(F[2], i) - bit(F[1], i));
      return ion;
    });
  },
  nitrate(g, i) {
    for (let k = 0; k < 3; k++) { const a = i.a + k * 2 * Math.PI / 3; ChemAnim.ball(g, i.x + 16 * Math.cos(a), i.y + 16 * Math.sin(a), 10.5, "#ef4444", "#7f1d1d"); }
    ChemAnim.ball(g, i.x, i.y, 10, "#2563eb", "#1e3a8a");
    g.font = "bold 14px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 3.5; g.strokeStyle = "#1e3a8a";
    g.strokeText("NO₃⁻", i.x, i.y); g.fillStyle = "#fff"; g.fillText("NO₃⁻", i.x, i.y);
  },
  // the yellow of the solid: one outline round all its ions, then one fill, so the inside has no lines
  yellow(g, list) {
    for (const [pass, col] of [[0, "#ca8a04"], [1, "#fde047"]]) for (const i of list) {
      g.globalAlpha = i.solid; g.beginPath(); g.arc(i.x, i.y, ChemAnim.IONS[i.type].r + 7, 0, 7);
      if (pass) { g.fillStyle = col; g.fill(); } else { g.strokeStyle = col; g.lineWidth = 5; g.stroke(); }
    }
    g.globalAlpha = 1;
  },

  draw(g, t, say, fig) {
    const ease = (a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
    ChemAnim.panel(g, 0, 0, 760, 592, () => {
      g.scale(760 / 720, 592 / 560);
      g.fillStyle = "#e0f2fe"; g.fillRect(0, 0, 720, 560); g.fillStyle = "#94a3b8"; g.fillRect(0, 552, 720, 8);
      const up = ease(this.MIX, this.MIX + 1.2);
      if (up < 1) {
        g.fillStyle = "#475569"; g.fillRect(356, -560 * up, 8, 552);
        g.globalAlpha = 1 - up; g.font = "bold 20px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#1f2937";
        g.fillText("KI(aq)", 178, 20); g.fillText("Pb(NO₃)₂(aq)", 542, 20); g.globalAlpha = 1;
      }
      const ions = this.at(t);
      this.yellow(g, ions.filter(i => i.solid > 0));
      for (const i of ions) i.type === "NO3" ? this.nitrate(g, i) : ChemAnim.ion(g, i);
      const lab = ease(this.DONE, this.DONE + 1);
      if (lab) {
        g.globalAlpha = lab; g.font = "bold 18px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 5; g.strokeStyle = "#e0f2fe"; g.fillStyle = "#1f2937";
        const s = say({en: "PbI₂(s), the yellow precipitate", es: "PbI₂(s), el precipitado amarillo"}); g.strokeText(s, 360, 270); g.fillText(s, 360, 270); g.globalAlpha = 1;
      }
    });
    const head = (s, y) => { g.font = "bold 21px Arial"; g.fillStyle = "#1f2937"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(s, 784, y, 496); };
    head(say({en: "Close-up: Pb²⁺ and I⁻", es: "Acercamiento: Pb²⁺ y I⁻"}), 14);
    ChemAnim.panel(g, 784, 30, 496, 262, () => { g.fillStyle = "#e0f2fe"; g.fillRect(0, 0, 496, 262); g.translate(248, 131); g.scale(this.SC, this.SC); this.closeup(g, t, ease); });
    head(say({en: "Writing the equation", es: "Escribir la ecuación"}), 314);
    ChemAnim.panel(g, 784, 330, 496, 262, () => this.equations(g, t, say, ease));
    // figure mode loops: a quick fade to white so the jump back to the start is not a jolt
    if (fig) ChemAnim.fade(g, ease(this.duration - .9, this.duration - .05) * .9, () => { g.fillStyle = "#fff"; g.fillRect(0, 0, 1280, 592); });
  },

  // One Pb2+ (right-hand solution) and an I- (left); after mixing a second I- comes in. The water between them moves away,
  // the three lock together (an I- above-left and below-right of the Pb2+, as in the solid), then more ions build a layer round them.
  SC: 1.1,
  closeup(g, t, ease) {
    const near = ease(this.MEET - .5, this.TOUCH), wob = (s, k) => 1.6 * Math.sin(t * s + k), HV = 34.4, lerp = (a, b) => a + (b - a) * near;
    const in2 = ease(this.MIX + .4, this.MIX + 3.2);
    const I1 = {type: "I", x: lerp(-125, -32), y: -HV}, Pb = {type: "Pb", x: lerp(35, 0), y: 0}, I2 = {type: "I", x: lerp(155 + 140 * (1 - in2), 32), y: HV};
    const waters = [], ions = [I1, Pb, I2];
    // each ion's water: six molecules, set so that one (two for Pb2+) points straight at the partner it will meet
    const pb = Math.atan2(I2.y - Pb.y, I2.x - Pb.x), PX = -Math.sin(pb), PY = Math.cos(pb);   // across the line of the three ions
    const shell = (i, toward, facing, side) => {
      const k = ChemAnim.IONS[i.type], base = Math.atan2(toward.y - i.y, toward.x - i.x);
      for (let n = 0; n < 6; n++) {
        // Pb2+ ends up between the two I-: its molecules next to them leave (1, 4); two shift into the gaps either side (2, 5)
        const face = facing.includes(n), leave = i === Pb && (n === 1 || n === 4), turn = i === Pb && (n === 2 || n === 5) ? -Math.PI / 6 * near : 0;
        const a0 = base + n * Math.PI / 3 + turn + .06 * Math.sin(t * 1.3 + n * 2 + side), r = k.d + (leave ? 60 * near : 0);
        const w = {x: i.x + r * Math.cos(a0) + wob(1.7, n + side), y: i.y + r * Math.sin(a0) + wob(2.1, n + 3 + side), ion: i, leave, alpha: leave ? 1 - ease(this.MEET - .5, this.MEET + .9) : 1};
        if (face) {                                     // moves out sideways, away from the line: one of each pair to either side
          const s = (i === I1 || (i === Pb && n === 0) ? 1 : -1) * 80 * near;
          w.x += PX * s; w.y += PY * s;
        }
        const gone = ease(this.GROW + n * .15 + side * .1, this.GROW + 2 + n * .15 + side * .1);
        const ox = w.x - i.x, oy = w.y - i.y, od = Math.hypot(ox, oy) || 1;
        w.x += 210 * gone * ox / od; w.y += 210 * gone * oy / od;
        w.held = !face && !leave && gone < .1 || face && near < .12; w.out = gone;
        if (w.alpha > 0) waters.push(w);
      }
    };
    shell(I1, Pb, [0], 0); shell(Pb, I2, [0, 3], 1); shell(I2, Pb, [0], 2);
    // the rest of the layer: [x, y, kind] in the order they arrive; Pb2+ slide in along their row, I- come down or up to theirs
    const more = [[64, 0, "Pb"], [32, -HV, "I"], [-32, HV, "I"], [-64, 0, "Pb"], [96, -HV, "I"], [96, HV, "I"], [128, 0, "Pb"], [160, HV, "I"], [-128, 0, "Pb"], [-96, -HV, "I"], [-96, HV, "I"], [-160, -HV, "I"]];
    more.forEach(([x, y, type], n) => {
      const u = ease(this.GROW + 1.6 + n * 1.25, this.GROW + 3.8 + n * 1.25); if (!u) return;
      ions.push(y ? {type, x, y: y * (1 + 4 * (1 - u))} : {type, x: x * (1 + 2.6 * (1 - u)), y});
    });
    // no overlaps: the water molecules give way to every ion and to each other (same steps every time, so the same t gives the same picture)
    const keep = () => { for (const w of waters) for (const i of ions) {
      const m = ChemAnim.IONS[i.type].d + (i === w.ion ? -1 : 2), dx = w.x - i.x, dy = w.y - i.y, d = Math.hypot(dx, dy) || 1;
      if (d < m) { w.x += (m - d) * dx / d; w.y += (m - d) * dy / d; }
    } };
    for (let it = 0; it < 20; it++) {
      keep();
      for (let a = 0; a < waters.length; a++) for (let b = a + 1; b < waters.length; b++) {
        const A = waters[a], B = waters[b]; if (A.leave || B.leave) continue;
        const dx = A.x - B.x, dy = A.y - B.y, d = Math.hypot(dx, dy) || 1;
        if (d < 37) { const s = (37 - d) / 2; A.x += s * dx / d; A.y += s * dy / d; B.x -= s * dx / d; B.y -= s * dy / d; }
      }
    }
    keep();
    for (const w of waters) {
      const q = ChemAnim.IONS[w.ion.type].q, out = Math.atan2(w.y - w.ion.y, w.x - w.ion.x), n = waters.indexOf(w);
      w.a = (q > 0 ? out : out + Math.PI + (n % 2 ? .3 : -.3)) + .12 * Math.sin(t * 1.9 + n);
    }
    const line = 1 - ease(this.MIX, this.MIX + 1.2);
    if (line) { g.globalAlpha = line; g.fillStyle = "#475569"; g.fillRect(-47, -120, 4, 240); g.globalAlpha = 1; }
    for (const w of waters) if (w.out < 1) ChemAnim.fade(g, w.alpha, () => ChemAnim.water(g, w, true));
    for (const i of ions) ChemAnim.ion(g, i);
    for (const w of waters) if (w.held && Math.hypot(w.x - w.ion.x, w.y - w.ion.y) < ChemAnim.IONS[w.ion.type].d + 5) ChemAnim.attraction(g, w.ion, w, true);
    if (near > .02 && near < 1) for (const i of [I1, I2]) {   // the pull between Pb2+ and each I-
      const dx = i.x - Pb.x, dy = i.y - Pb.y, d = Math.hypot(dx, dy);
      if (d > 56) { g.strokeStyle = "#dc2626"; g.lineWidth = 3; g.setLineDash([5, 3]); g.beginPath(); g.moveTo(Pb.x + 19 * dx / d, Pb.y + 19 * dy / d); g.lineTo(i.x - 32 * dx / d, i.y - 32 * dy / d); g.stroke(); g.setLineDash([]); }
    }
  },

  // only the molecular equation; at the last step, what (s) and (aq) mean for the two products
  equations(g, t, say, ease) {
    g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 496, 262);
    g.font = "15px Arial"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#475569"; g.fillText(say({en: "Molecular equation", es: "Ecuación molecular"}), 14, 22);
    const L = "2 KI(aq) + Pb(NO₃)₂(aq) → ", P1 = "2 KNO₃(aq)", P2 = " + ", P3 = "PbI₂(s)";
    g.font = "bold 24px Arial"; const W = g.measureText(L + P1 + P2 + P3).width, size = W > 452 ? Math.floor(24 * 452 / W) : 24;
    g.font = "bold " + size + "px Arial"; const w = s => g.measureText(s).width, x0 = 14, x1 = x0 + w(L), y = 132, p = ease(this.PREC, this.PREC + .8), x3 = x1 + w(P1 + P2) + 4 * p;
    g.fillStyle = "#1f2937"; g.fillText(L, x0, y);
    const r = ease(this.GROW, this.GROW + .8);
    if (p) {                                            // a yellow box behind PbI2(s)
      g.globalAlpha = p; ChemAnim.box(g, x3 - 4, y - size * .8, w(P3) + 8, size * 1.6, "#fde047", "#ca8a04"); g.globalAlpha = 1;
    }
    if (r) { g.globalAlpha = r; g.font = "bold " + size + "px Arial"; g.fillStyle = "#1f2937"; g.fillText(P1 + P2, x1, y); g.fillText(P3, x3, y); g.globalAlpha = 1; }
    if (p) {
      g.globalAlpha = p;
      // (aq) above the equation, arrow down to KNO3(aq); (s) below it, arrow up to PbI2(s)
      const note = (cx, s1, s2, above) => {
        const e = size * .9 + 4;
        if (above) ChemAnim.arrow(g, cx, 76, cx, y - e, "#475569", 2.5); else ChemAnim.arrow(g, cx, 186, cx, y + e, "#475569", 2.5);
        g.font = "bold 17px Arial"; g.textAlign = "center"; g.textBaseline = "middle";
        const a = Math.max(g.measureText(s1).width, g.measureText(s2).width) / 2 + 4, c = Math.max(14 + a, Math.min(482 - a, cx)), y1 = above ? 42 : 204;
        g.fillStyle = "#1f2937"; g.fillText(s1, c, y1); g.font = "16px Arial"; g.fillStyle = "#475569"; g.fillText(s2, c, y1 + 22);
      };
      note(x1 + w(P1) / 2, say({en: "(aq): stays dissolved"}), say({en: "K⁺ and NO₃⁻ in the water"}), true);
      note(x3 + w(P3) / 2, say({en: "(s): the precipitate"}), say({en: "the yellow solid"}), false);
      g.globalAlpha = 1;
    }
  }
});
