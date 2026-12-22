// AgNO3(aq) + NaCl(aq): the ions mix, Ag+ and Cl- lock into a solid, Na+ and NO3- stay in solution.
// The big picture is recorded (precipitation.bin); the close-up is worked out from the time.
"use strict";
ChemAnim.define("precipitation", {
  width: 1280, height: 592, duration: 57,
  data: "precipitation.bin",
  MIX: 7, MEET: 13.5, TOUCH: 15.5, GROW: 19, SPECT: 37, NET: 46,
  note: {
    en: "Water molecules are left out of the big picture so the ions are easy to follow; the close-up shows them. A real precipitate is a huge number of tiny crystals, and a very small amount of AgCl stays dissolved.",
    es: "En la imagen grande no se muestran las moléculas de agua para poder seguir los iones; el acercamiento sí las muestra. Un precipitado real son muchísimos cristales diminutos, y una cantidad muy pequeña de AgCl queda disuelta."
  },
  steps: [
    {t: 0, label: {en: "Two solutions", es: "Dos soluciones"}, text: {
      en: "Both compounds are already <b>dissolved</b>, so their ions are separated: Ag⁺ and NO₃⁻ on the left, Na⁺ and Cl⁻ on the right.",
      es: "Los dos compuestos ya están <b>disueltos</b>, así que sus iones están separados: Ag⁺ y NO₃⁻ a la izquierda, Na⁺ y Cl⁻ a la derecha."}},
    {t: 7, label: {en: "Mix them", es: "Mezclarlas"}, text: {
      en: "The solutions are mixed. Now all four kinds of ions move around in the same water and bump into each other.",
      es: "Las soluciones se mezclan. Ahora los cuatro tipos de iones se mueven en la misma agua y chocan entre sí."}},
    {t: 13.5, label: {en: "Ag⁺ meets Cl⁻", es: "Ag⁺ se une a Cl⁻"}, text: {
      en: "Ag⁺ and Cl⁻ have <b>opposite charges</b>, and they attract each other so strongly that water cannot keep them apart. The water between them moves away and they stick together.",
      es: "Ag⁺ y Cl⁻ tienen <b>cargas opuestas</b> y se atraen con tanta fuerza que el agua no puede mantenerlos separados. El agua que está entre ellos se aparta y los iones se unen."}},
    {t: 19, label: {en: "A solid forms", es: "Se forma un sólido"}, text: {
      en: "More Ag⁺ and Cl⁻ ions join, always next to the opposite charge. The solid that forms from two solutions is a <b>precipitate</b>: AgCl(s). It sinks to the bottom.",
      es: "Se unen más iones Ag⁺ y Cl⁻, siempre junto a la carga opuesta. El sólido que se forma a partir de dos soluciones es un <b>precipitado</b>: AgCl(s). Se hunde hasta el fondo."}},
    {t: 37, label: {en: "Spectator ions", es: "Iones espectadores"}, text: {
      en: "Na⁺ and NO₃⁻ (yellow rings) are still floating freely. They did not change, so they are <b>spectator ions</b>, and we cross them out.",
      es: "Na⁺ y NO₃⁻ (anillos amarillos) siguen flotando libremente. No cambiaron, así que son <b>iones espectadores</b>, y los tachamos."}},
    {t: 46, label: {en: "Net ionic equation", es: "Ecuación iónica neta"}, text: {
      en: "What is left is the <b>net ionic equation</b>. It shows only the particles that reacted: Ag⁺ and Cl⁻ became AgCl(s).",
      es: "Lo que queda es la <b>ecuación iónica neta</b>. Muestra solo las partículas que reaccionaron: Ag⁺ y Cl⁻ formaron AgCl(s)."}}
  ],

  setup(buffer) { this.view = new DataView(buffer); this.size = 32 * 4 + 17; this.frames = Math.floor(buffer.byteLength / this.size); },
  at(t) {
    const v = this.view, last = this.frames - 1, f = Math.max(0, Math.min(last, t * 10)), k = Math.min(last - 1, Math.floor(f)), u = f - k;
    const F = [Math.max(0, k - 1), k, k + 1, Math.min(last, k + 2)].map(i => i * this.size), TYPES = ["Ag", "NO3", "Na", "Cl"];
    const smooth = o => { const [a, b, c, d] = F.map(p => v.getUint16(p + o, true) / 50); return b + u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a))) / 2; };
    return Array.from({length: 32}, (_, i) => {
      const ion = {type: TYPES[i >> 3], x: smooth(i * 4), y: smooth(i * 4 + 2)};
      if (ion.type === "NO3") {
        const a = v.getInt16(F[1] + 128 + (i - 8) * 2, true) / 1e4, b = v.getInt16(F[2] + 128 + (i - 8) * 2, true) / 1e4;
        ion.a = a + u * Math.atan2(Math.sin(b - a), Math.cos(b - a));
      }
      return ion;
    });
  },
  nitrate(g, i) {
    for (let k = 0; k < 3; k++) { const a = i.a + k * 2 * Math.PI / 3; ChemAnim.ball(g, i.x + 16 * Math.cos(a), i.y + 16 * Math.sin(a), 10.5, "#ef4444", "#7f1d1d"); }
    ChemAnim.ball(g, i.x, i.y, 10, "#2563eb", "#1e3a8a");
    g.font = "bold 14px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round"; g.lineWidth = 3.5; g.strokeStyle = "#1e3a8a";
    g.strokeText("NO₃⁻", i.x, i.y); g.fillStyle = "#fff"; g.fillText("NO₃⁻", i.x, i.y);
  },

  draw(g, t, say) {
    const ease = (a, b) => { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
    ChemAnim.panel(g, 0, 0, 760, 592, () => {
      g.scale(760 / 720, 592 / 560);
      g.fillStyle = "#e0f2fe"; g.fillRect(0, 0, 720, 560); g.fillStyle = "#94a3b8"; g.fillRect(0, 552, 720, 8);
      const up = ease(this.MIX, this.MIX + 1.2);
      if (up < 1) {
        g.fillStyle = "#475569"; g.fillRect(356, -560 * up, 8, 552);
        g.globalAlpha = 1 - up; g.font = "bold 20px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#1f2937";
        g.fillText("AgNO₃(aq)", 178, 20); g.fillText("NaCl(aq)", 542, 20); g.globalAlpha = 1;
      }
      const ions = this.at(t), ring = ease(this.SPECT, this.SPECT + 1);
      if (ring) for (const i of ions) if (i.type === "Na" || i.type === "NO3") {
        g.globalAlpha = ring; g.beginPath(); g.arc(i.x, i.y, i.type === "Na" ? 21 : 32, 0, 7); g.fillStyle = "#fef08a"; g.fill(); g.strokeStyle = "#ca8a04"; g.lineWidth = 3; g.stroke(); g.globalAlpha = 1;
      }
      for (const i of ions) i.type === "NO3" ? this.nitrate(g, i) : ChemAnim.ion(g, i);
      const lab = ease(33.5, 34.5);
      if (lab) {
        g.globalAlpha = lab; g.font = "bold 18px Arial"; g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = 5; g.strokeStyle = "#e0f2fe"; g.fillStyle = "#1f2937";
        const s = say({en: "AgCl(s), the precipitate", es: "AgCl(s), el precipitado"}); g.strokeText(s, 360, 364); g.fillText(s, 360, 364); g.globalAlpha = 1;
      }
    });
    const head = (s, y) => { g.font = "bold 21px Arial"; g.fillStyle = "#1f2937"; g.textAlign = "left"; g.textBaseline = "middle"; g.fillText(s, 784, y, 496); };
    head(say({en: "Close-up: Ag⁺ and Cl⁻", es: "Acercamiento: Ag⁺ y Cl⁻"}), 14);
    ChemAnim.panel(g, 784, 30, 496, 262, () => { g.fillStyle = "#e0f2fe"; g.fillRect(0, 0, 496, 262); g.translate(248, 131); g.scale(1.9, 1.9); this.closeup(g, t, ease); });
    head(say({en: "Writing the equation", es: "Escribir la ecuación"}), 314);
    ChemAnim.panel(g, 784, 330, 496, 262, () => this.equations(g, t, say, ease));
  },

  // One Ag+ and one Cl-, each with its water; then they meet, and more ions build the solid around them.
  closeup(g, t, ease) {
    const near = ease(this.MEET - .5, this.TOUCH), apart = 65 - 45 * near, wob = (s, k) => 1.6 * Math.sin(t * s + k), SP = 40;
    const Ag = {type: "Ag", x: -apart, y: 0}, Cl = {type: "Cl", x: apart, y: 0}, waters = [];
    for (const i of [Ag, Cl]) {
      const k = ChemAnim.IONS[i.type], side = i === Ag ? 1 : -1;
      for (let n = 0; n < 6; n++) {
        const a0 = Math.PI / 6 + n * Math.PI / 3, facing = Math.cos(a0) * side > .8, vert = Math.sin(a0) >= 0 ? 1 : -1;
        const gone = facing ? near : ease(this.GROW + n * .15, this.GROW + 1.8 + n * .15);
        const a = a0 + .06 * Math.sin(t * 1.3 + n * 2 + side);
        const w = {x: i.x + k.d * Math.cos(a) + wob(1.7, n), y: k.d * Math.sin(a) + wob(2.1, n + 3)};
        if (facing) { w.x -= side * 6 * gone; w.y += vert * 95 * gone; } else { w.x += 130 * gone * Math.cos(a); w.y += 130 * gone * (Math.sin(a) || .2); }
        const out = Math.atan2(w.y, w.x - i.x);
        w.a = (k.q > 0 ? out : out + Math.PI + (n % 2 ? .3 : -.3)) + .12 * Math.sin(t * 1.9 + n);
        w.ion = i; w.held = gone < .12; waters.push(w);
      }
    }
    const line = 1 - ease(this.MIX, this.MIX + 1.2);
    if (line) { g.globalAlpha = line; g.fillStyle = "#475569"; g.fillRect(-2, -80, 4, 160); g.globalAlpha = 1; }
    const crystal = [];
    [[-1, 0], [2, 0], [0, -1], [1, -1], [0, 1], [1, 1], [-1, -1], [2, 1], [-1, 1], [2, -1], [-2, 0], [3, 0], [-2, -1], [3, 1], [-2, 1], [3, -1]].forEach(([c, r], n) => {
      const u = ease(this.GROW + 1.5 + n * .85, this.GROW + 3.7 + n * .85); if (!u) return;
      const x = -20 + c * SP, y = r * SP, far = 1 + 2.4 * (1 - u);
      crystal.push({type: (c + r) % 2 ? "Cl" : "Ag", x: x * (r ? 1 : far), y: r ? y * far : y});
    });
    for (const w of waters) ChemAnim.water(g, w, true);
    for (const i of [Ag, Cl, ...crystal]) ChemAnim.ion(g, i);
    for (const w of waters) if (w.held) ChemAnim.attraction(g, w.ion, w, true);
    if (near > .02 && near < 1) {                        // the pull between the two ions
      g.strokeStyle = "#dc2626"; g.lineWidth = 3; g.setLineDash([5, 3]); g.beginPath(); g.moveTo(Ag.x + 15, 0); g.lineTo(Cl.x - 25, 0); if (Cl.x - Ag.x > 44) g.stroke(); g.setLineDash([]);
    }
  },

  equations(g, t, say, ease) {
    g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 496, 262);
    const row = (parts, y, size, from) => {              // parts: [text, spectator?]
      const show = ease(from, from + .8); if (!show) return;
      g.globalAlpha = show; g.font = "bold " + size + "px Arial"; g.textAlign = "left"; g.textBaseline = "middle";
      let x = 14;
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
    row([["AgNO₃(aq) + NaCl(aq) →"]], 46, 20, -1);
    g.font = "bold 20px Arial"; const w = g.measureText("AgNO₃(aq) + NaCl(aq) → ").width;
    g.save(); g.translate(w, 0); row([["AgCl(s) + NaNO₃(aq)"]], 46, 20, this.GROW); g.restore();
    title(say({en: "Complete ionic equation", es: "Ecuación iónica completa"}), 86, this.SPECT);
    row([["Ag⁺(aq) + "], ["NO₃⁻(aq)", 1], [" + "], ["Na⁺(aq)", 1], [" + Cl⁻(aq)"]], 112, 20, this.SPECT);
    row([["→ AgCl(s) + "], ["Na⁺(aq)", 1], [" + "], ["NO₃⁻(aq)", 1]], 142, 20, this.SPECT);
    const box = ease(this.NET, this.NET + .8);
    if (box) { g.globalAlpha = box; g.fillStyle = "#dbeafe"; g.beginPath(); g.rect(0, 172, 496, 90); g.fill(); g.globalAlpha = 1; }
    title(say({en: "Net ionic equation", es: "Ecuación iónica neta"}), 194, this.NET);
    row([["Ag⁺(aq) + Cl⁻(aq) → AgCl(s)"]], 226, 28, this.NET);
  }
});
