// 2 KI(aq) + Pb(NO3)2(aq): the ions mix, Pb2+ and I- lock into yellow PbI2(s) (1 : 2), K+ and NO3- stay in solution.
// The big picture is recorded (leadiodide.bin, made by moodle-scripts/sims/leadiodide/record.mjs); the close-up is worked out from the time.
"use strict";
Object.assign(ChemAnim.IONS, {
  Pb: {q: 2, r: 17, d: 38, label: "Pb²⁺", col: "#475569", size: 11},
  I: {q: -1, r: 30, d: 51, label: "I⁻", col: "#7c3aed", size: 18},
  K: {q: 1, r: 19, d: 39, label: "K⁺", col: "#0e7490", size: 13}
});
ChemAnim.define("leadiodide", {
  width: 1280, height: 592, duration: 62,
  data: "leadiodide.bin",
  MIX: 7, MEET: 13.5, TOUCH: 15.5, GROW: 19, DONE: 39.4, SPECT: 42, NET: 51,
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
    {t: 42, label: {en: "Spectator ions", es: "Iones espectadores"}, text: {
      en: "K⁺ and NO₃⁻ (green rings) are still floating freely. They did not change, so they are <b>spectator ions</b>, and we cross them out.",
      es: "K⁺ y NO₃⁻ (anillos verdes) siguen flotando libremente. No cambiaron, así que son <b>iones espectadores</b>, y los tachamos."}},
    {t: 51, label: {en: "Net ionic equation", es: "Ecuación iónica neta"}, text: {
      en: "What is left is the <b>net ionic equation</b>. It shows only the particles that reacted: one Pb²⁺ and two I⁻ became PbI₂(s).",
      es: "Lo que queda es la <b>ecuación iónica neta</b>. Muestra solo las partículas que reaccionaron: un Pb²⁺ y dos I⁻ formaron PbI₂(s)."}}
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
      const ions = this.at(t), ring = ease(this.SPECT, this.SPECT + 1);
      if (ring) for (const i of ions) if (i.type === "K" || i.type === "NO3") {
        g.globalAlpha = ring; g.beginPath(); g.arc(i.x, i.y, i.type === "K" ? 26 : 32, 0, 7); g.fillStyle = "#bbf7d0"; g.fill(); g.strokeStyle = "#16a34a"; g.lineWidth = 3; g.stroke(); g.globalAlpha = 1;
      }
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

  equations(g, t, say, ease) {
    g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 496, 262);
    const fit = (s, size) => { g.font = "bold " + size + "px Arial"; const w = g.measureText(s).width; return w > 468 ? Math.floor(size * 468 / w) : size; };
    const row = (parts, y, size, from, x = 14) => {      // parts: [text, spectator?]
      const show = ease(from, from + .8); if (!show) return;
      g.globalAlpha = show; g.font = "bold " + size + "px Arial"; g.textAlign = "left"; g.textBaseline = "middle";
      for (const [s, spect] of parts) {
        const w = g.measureText(s).width, cut = spect ? ease(this.SPECT + 3, this.SPECT + 4.5) : 0;
        g.fillStyle = cut > .5 ? "#94a3b8" : "#1f2937"; g.fillText(s, x, y);
        if (cut) { g.strokeStyle = "#dc2626"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y + 7); g.lineTo(x + w * cut, y + 7 - 14 * cut); g.stroke(); }
        x += w;
      }
      g.globalAlpha = 1;
    };
    const title = (s, y, from) => { const a = ease(from, from + .8); if (a) { g.globalAlpha = a; g.font = "15px Arial"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillStyle = "#475569"; g.fillText(s, 14, y); g.globalAlpha = 1; } };
    title(say({en: "Molecular equation", es: "Ecuación molecular"}), 20, -1);
    const L = "2 KI(aq) + Pb(NO₃)₂(aq) → ", R = "2 KNO₃(aq) + PbI₂(s)", m = fit(L + R, 20);
    row([[L]], 46, m, -1);
    g.font = "bold " + m + "px Arial"; row([[R]], 46, m, this.GROW, 14 + g.measureText(L).width);
    title(say({en: "Complete ionic equation", es: "Ecuación iónica completa"}), 86, this.SPECT);
    const c1 = [["2 K⁺(aq)", 1], [" + 2 I⁻(aq) + Pb²⁺(aq) + "], ["2 NO₃⁻(aq)", 1]], c2 = [["→ "], ["2 K⁺(aq)", 1], [" + "], ["2 NO₃⁻(aq)", 1], [" + PbI₂(s)"]];
    const c = Math.min(fit(c1.map(p => p[0]).join(""), 20), fit(c2.map(p => p[0]).join(""), 20));
    row(c1, 112, c, this.SPECT); row(c2, 142, c, this.SPECT);
    const box = ease(this.NET, this.NET + .8);
    if (box) { g.globalAlpha = box; g.fillStyle = "#dbeafe"; g.beginPath(); g.rect(0, 172, 496, 90); g.fill(); g.globalAlpha = 1; }
    title(say({en: "Net ionic equation", es: "Ecuación iónica neta"}), 194, this.NET);
    const N = "Pb²⁺(aq) + 2 I⁻(aq) → PbI₂(s)";
    row([[N]], 226, fit(N, 28), this.NET);
  }
});
