// Water dissolving a sodium chloride crystal. The motion was recorded once (dissolving.bin), so it is the same on every device.
"use strict";
ChemAnim.define("dissolving", {
  width: 1280, height: 592, duration: 63, poster: 34,
  data: "dissolving.bin",
  note: {
    en: "This is a flat slice of a tiny crystal: real crystals and water are three-dimensional, with far more water packed closer together. Both hydrogens lean toward Cl⁻ here so the δ+ side is easy to see; usually just one hydrogen points straight at it.",
    es: "Este es un corte plano de un cristal diminuto: los cristales y el agua reales son tridimensionales, con mucha más agua y más junta. Aquí los dos hidrógenos se inclinan hacia el Cl⁻ para que el lado δ+ se vea bien; normalmente solo un hidrógeno apunta directo hacia él."
  },
  steps: [
    {t: 0, label: {en: "Water is polar", es: "El agua es polar"}, text: {
      en: "Water molecules are <b>polar</b>: the oxygen side is slightly negative (δ−) and the hydrogen side is slightly positive (δ+). Watch which side turns toward each ion.",
      es: "Las moléculas de agua son <b>polares</b>: el lado del oxígeno es ligeramente negativo (δ−) y el lado del hidrógeno es ligeramente positivo (δ+). Observa qué lado gira hacia cada ion."}},
    {t: 6, label: {en: "Water turns to Na⁺", es: "El agua gira hacia Na⁺"}, text: {
      en: "Na⁺ is <b>positive</b>. The nearby water molecules turn so their <b>oxygen side (δ−)</b> faces it. Opposite charges attract.",
      es: "El Na⁺ es <b>positivo</b>. Las moléculas de agua cercanas giran para que su <b>lado del oxígeno (δ−)</b> quede frente a él. Las cargas opuestas se atraen."}},
    {t: 10.1, label: {en: "Na⁺ leaves", es: "El Na⁺ se separa"}, text: {
      en: "Several water molecules pull on the Na⁺ at once. Together they overcome the attraction holding it in the crystal, and it <b>leaves</b>.",
      es: "Varias moléculas de agua tiran del Na⁺ a la vez. Juntas vencen la atracción que lo mantiene en el cristal, y el ion <b>se separa</b>."}},
    {t: 14.1, label: {en: "Water turns to Cl⁻", es: "El agua gira hacia Cl⁻"}, text: {
      en: "Cl⁻ is <b>negative</b>. Now the water molecules turn the other way: their <b>hydrogen side (δ+)</b> faces it. Opposite charges attract.",
      es: "El Cl⁻ es <b>negativo</b>. Ahora las moléculas de agua giran al revés: su <b>lado del hidrógeno (δ+)</b> queda frente a él. Las cargas opuestas se atraen."}},
    {t: 18.2, label: {en: "Cl⁻ leaves", es: "El Cl⁻ se separa"}, text: {
      en: "Several water molecules pull on the Cl⁻ at once. Together they overcome the attraction holding it in the crystal, and it <b>leaves</b>.",
      es: "Varias moléculas de agua tiran del Cl⁻ a la vez. Juntas vencen la atracción que lo mantiene en el cristal, y el ion <b>se separa</b>."}},
    {t: 24.3, label: {en: "Ion after ion", es: "Ion tras ion"}, text: {
      en: "The same thing happens to ion after ion: <b>δ− oxygen toward Na⁺</b>, <b>δ+ hydrogen toward Cl⁻</b>.",
      es: "Lo mismo ocurre con un ion tras otro: <b>oxígeno δ− hacia el Na⁺</b>, <b>hidrógeno δ+ hacia el Cl⁻</b>."}},
    {t: 55.1, label: {en: "Dissolved", es: "Disuelto"}, text: {
      en: "<b>Dissolved.</b> Every ion is now surrounded by water molecules. That is what <b>(aq)</b> means. The water molecules themselves stay whole.",
      es: "<b>Disuelto.</b> Cada ion está ahora rodeado de moléculas de agua. Eso es lo que significa <b>(aq)</b>. Las moléculas de agua siguen enteras."}}
  ],

  setup(buffer) {
    this.types = "Na Cl Na Cl Cl Na Cl Na Na Cl Na Cl Cl Na Cl Na".split(" ");
    this.nw = 114; this.fps = 10;
    this.size = this.types.length * 4 + this.nw * 7;
    this.view = new DataView(buffer);
    this.frames = Math.floor(buffer.byteLength / this.size);
  },

  // Everything's position at time t, smoothly between the recorded frames.
  at(t) {
    const v = this.view, last = this.frames - 1, f = Math.max(0, Math.min(last, t * this.fps)), k = Math.min(last - 1, Math.floor(f)), u = f - k;
    const F = [Math.max(0, k - 1), k, k + 1, Math.min(last, k + 2)].map(i => i * this.size), NI = this.types.length;
    const smooth = o => {
      const [a, b, c, d] = F.map(p => v.getUint16(p + o, true) / 50);
      return b + u * (c - a + u * (2 * a - 5 * b + 4 * c - d + u * (3 * (b - c) + d - a))) / 2;
    };
    const ions = this.types.map((type, i) => ({type, x: smooth(i * 4), y: smooth(i * 4 + 2)})), waters = [];
    for (let i = 0; i < this.nw; i++) {
      const o = NI * 4 + i * 6, a = v.getInt16(F[1] + o + 4, true) / 1e4, b = v.getInt16(F[2] + o + 4, true) / 1e4;
      waters.push({x: smooth(o), y: smooth(o + 2), a: a + u * Math.atan2(Math.sin(b - a), Math.cos(b - a)),
        ion: v.getUint8(F[u < .5 ? 1 : 2] + NI * 4 + this.nw * 6 + i) - 1});
    }
    return {ions, waters};
  },
  // A close-up follows its ion's average position over about a second, so it does not shake.
  centre(i, t) {
    const f = t * this.fps, k = Math.floor(f), u = f - k, get = (n, o) => this.view.getUint16(Math.max(0, Math.min(this.frames - 1, n)) * this.size + i * 4 + o, true) / 50;
    const mean = o => { let s = 0; for (let j = -6; j <= 6; j++) s += get(k + j, o) * (1 - u) + get(k + j + 1, o) * u; return s / 13; };
    return {x: mean(0), y: mean(2)};
  },

  draw(g, t, say) {
    const world = this.at(t), views = [
      {i: 0, y: 0, ring: "#6d28d9", title: say({en: "Na⁺ attracts the oxygen side (δ−)", es: "El Na⁺ atrae el lado del oxígeno (δ−)"})},
      {i: 1, y: 300, ring: "#15803d", title: say({en: "Cl⁻ attracts the hydrogen side (δ+)", es: "El Cl⁻ atrae el lado del hidrógeno (δ+)"})}];
    // the whole crystal
    ChemAnim.panel(g, 0, 0, 760, 592, () => {
      g.scale(760 / 720, 592 / 560);
      this.water(g, 720);
      for (const v of views) {
        const p = world.ions[v.i];
        g.beginPath(); g.arc(p.x, p.y, 62, 0, 7); g.lineWidth = 2; g.strokeStyle = v.ring; g.setLineDash([8, 6]); g.stroke(); g.setLineDash([]);
      }
      this.scene(g, world, false);
    });
    // the two close-ups
    for (const v of views) {
      g.font = "bold 21px Arial"; g.fillStyle = v.ring; g.textAlign = "left"; g.textBaseline = "middle";
      g.fillText(v.title, 784, v.y + 14, 496);
      ChemAnim.panel(g, 784, v.y + 30, 496, 262, () => {
        const c = this.centre(v.i, t);
        g.translate(248, 131); g.scale(2, 2); g.translate(-c.x, -c.y);
        this.water(g, 720); this.scene(g, world, true);
      });
    }
  },
  water(g, w) {
    g.fillStyle = "#e0f2fe"; g.fillRect(-400, -400, w + 800, 1400);
    g.fillStyle = "#94a3b8"; g.fillRect(-400, 552, w + 800, 400);
  },
  scene(g, {ions, waters}, zoom) {
    for (const w of waters) ChemAnim.water(g, w, zoom);
    for (const i of ions) ChemAnim.ion(g, i);
    for (const w of waters) {
      const i = ions[w.ion];
      if (i && Math.hypot(w.x - i.x, w.y - i.y) <= ChemAnim.IONS[i.type].d + 9) ChemAnim.attraction(g, i, w, zoom);
    }
  }
});
