// Exothermic and endothermic: a hand warmer and a cold pack held in a hand. The pack is the system (dashed line); the hand and
// the air are the surroundings. Heat (the same orange arrows on both sides) flows out of the hand warmer and into the cold pack,
// and the thermometer in the surroundings goes up or down.
"use strict";
ChemAnim.define("exoendo", {
  width: 1280, height: 592, duration: 40, poster: 22, GO: 4, FLOW: 8,
  note: {en: "Round numbers for the picture: how warm or cold the surroundings get depends on the size of the pack and the room.",
    es: "Números redondos para la imagen: cuánto se calienta o se enfría el entorno depende del tamaño del paquete y de la habitación."},
  steps: [
    {t: 0, label: {en: "System and surroundings", es: "Sistema y entorno"}, text: {en: "The <b>system</b> is the part we study: here, the chemicals inside each pack (inside the dashed line). Everything else, your hand and the air, is the <b>surroundings</b>. At the start everything is at 20 °C.", es: "El <b>sistema</b> es la parte que estudiamos: aquí, las sustancias dentro de cada paquete (dentro de la línea punteada). Todo lo demás, tu mano y el aire, es el <b>entorno</b>. Al principio todo está a 20 °C."}},
    {t: 4, label: {en: "Start the packs", es: "Activar los paquetes"}, text: {en: "Start both packs. In the hand warmer, iron powder reacts with oxygen from the air. In the cold pack, an inner bag breaks and ammonium nitrate dissolves in water.", es: "Activa los dos paquetes. En el calentador de manos, el hierro en polvo reacciona con el oxígeno del aire. En la compresa fría se rompe una bolsa interior y el nitrato de amonio se disuelve en agua."}},
    {t: 8, label: {en: "Heat flows", es: "El calor fluye"}, text: {en: "<b>Exothermic</b>: heat flows <b>out of</b> the system into the surroundings, so the thermometer goes up. <b>Endothermic</b>: heat flows <b>into</b> the system from the surroundings, so the thermometer goes down. It is the same heat; only the direction is different.", es: "<b>Exotérmico</b>: el calor sale <b>del</b> sistema hacia el entorno, así que el termómetro sube. <b>Endotérmico</b>: el calor <b>entra</b> al sistema desde el entorno, así que el termómetro baja. Es el mismo calor; solo cambia la dirección."}},
    {t: 20, label: {en: "Warm and cold", es: "Caliente y frío"}, text: {en: "The hand warmer feels hot because your hand receives the heat it releases. The cold pack does not \"make cold\": it takes heat from your hand quickly, so your hand feels cold.", es: "El calentador se siente caliente porque tu mano recibe el calor que libera. La compresa fría no \"produce frío\": toma calor de tu mano rápidamente, así que tu mano se siente fría."}},
    {t: 30, label: {en: "Out of and into", es: "Hacia fuera y hacia dentro"}, text: {en: "<b>exo-</b> means \"out of\" and <b>endo-</b> means \"into\". The words describe which way heat flows for the <b>system</b>, not how the things nearby feel.", es: "<b>exo-</b> significa \"hacia fuera\" y <b>endo-</b> significa \"hacia dentro\". Las palabras describen hacia dónde fluye el calor para el <b>sistema</b>, no cómo se sienten las cosas cercanas."}}
  ],
  HEAT: "#ea580c",
  draw(g, t, say, fig) {
    const C = ChemAnim, ease = C.ease, go = ease(t, this.GO, this.GO + 2), flow = ease(t, this.FLOW - 1, this.FLOW + 1);
    const dT = t < this.FLOW ? 0 : (1 - Math.exp(-(t - this.FLOW) / 4.5)) / (1 - Math.exp(-14 / 4.5)), d = Math.min(1, dT);   // 0 -> 1 by t = 22
    C.bg(g, 1280, 592, "#fff");
    [[0, 1, {en: "Exothermic", es: "Exotérmico"}, "#c2410c", {en: "hand", es: "calentador"}, {en: "warmer", es: "de manos"},
      {en: "Heat flows OUT of the system", es: "El calor SALE del sistema"}, {en: "feels warm", es: "se siente caliente"}],
     [640, -1, {en: "Endothermic", es: "Endotérmico"}, "#1d4ed8", {en: "cold", es: "compresa"}, {en: "pack", es: "fría"},
      {en: "Heat flows INTO the system", es: "El calor ENTRA al sistema"}, {en: "feels cold", es: "se siente fría"}]
    ].forEach(([X0, s, title, col, n1, n2, sub, feel]) => C.panel(g, X0, 0, 640, 592, () => {
      g.fillStyle = s > 0 ? "#fffaf5" : "#f7faff"; g.fillRect(0, 0, 640, 592);
      const T = 20 + 15 * s * d, CX = 220, CY = 330;
      C.text(g, say(title), 320, 34, 36, col);
      // the line under the title: before / start / which way heat goes
      C.cap(g, t, -1, this.GO, say({en: "Before: everything at 20 °C", es: "Antes: todo a 20 °C"}), 320, 78, 26, "#475569", 600);
      C.cap(g, t, this.GO, this.FLOW, say({en: "Start the pack", es: "Activa el paquete"}), 320, 78, 26, "#475569", 600);
      C.fade(g, ease(t, this.FLOW, this.FLOW + .7), () => C.text(g, say(sub), 320, 78, 28, col, "center", 610));
      // surroundings label
      C.text(g, say({en: "surroundings", es: "entorno"}), 20, 126, 26, "#15803d", "left");
      C.text(g, say({en: "(your hand + the air)", es: "(tu mano + el aire)"}), 20, 156, 22, "#15803d", "left");
      g.save(); g.translate(18, 0);   // the hand, pack and arrows sit a little right of x = 220, so the arrows going left stay in the picture
      // the hand: fingers behind the pack, palm and wrist, thumb over the pack's edge; it flushes when warm, goes pale when cold
      const skin = this.mix([242, 198, 160], s > 0 ? [247, 160, 130] : [205, 215, 235], d * (s > 0 ? .8 : .55)), edge = "#a8714f";
      g.fillStyle = skin; g.strokeStyle = edge; g.lineWidth = 2.5;
      for (let k = 0; k < 4; k++) { const fx = 133 + k * 46, top = 214 - [0, 14, 10, -6][k]; g.beginPath(); g.roundRect(fx, top, 40, 120, 20); g.fill(); g.stroke(); }
      g.beginPath(); g.roundRect(150, 440, 140, 170, 20); g.fill(); g.stroke();
      g.beginPath(); g.roundRect(118, 288, 210, 186, 60); g.fill(); g.stroke();
      // the pack (system): warms up or chills once started, and shakes while being started
      const jig = (t > this.GO && t < this.GO + 2 ? 5 * Math.sin(t * 40) * Math.sin(Math.PI * (t - this.GO) / 2) : 0);
      const px = CX + jig, packFill = s > 0 ? this.mix([231, 229, 228], [253, 186, 116], d * .9) : this.mix([241, 245, 249], [191, 219, 254], d * .9);
      C.box(g, px - 110, CY - 62, 220, 124, packFill, "#57534e");
      g.strokeStyle = "rgba(87,83,78,.45)"; g.lineWidth = 2; g.setLineDash([4, 6]); g.strokeRect(px - 100, CY - 52, 200, 104); g.setLineDash([]);
      if (s < 0) for (let k = 0; k < 7; k++) C.fade(g, d, () => this.flake(g, px - 90 + k * 30, CY + (k % 2 ? -36 : 38), 7));
      C.text(g, say(n1), px, CY - 16, 26, "#292524"); C.text(g, say(n2), px, CY + 16, 26, "#292524");
      g.fillStyle = skin; g.strokeStyle = edge; g.lineWidth = 2.5; g.save(); g.translate(112, 360); g.rotate(-.35); g.beginPath(); g.ellipse(0, 0, 24, 54, 0, 0, 7); g.fill(); g.stroke(); g.restore();
      // the system boundary
      C.dash(g, 90, 248, 350, 248, "#7c3aed", 3.5, [12, 8]); C.dash(g, 90, 412, 350, 412, "#7c3aed", 3.5, [12, 8]);
      C.dash(g, 90, 248, 90, 412, "#7c3aed", 3.5, [12, 8]); C.dash(g, 350, 248, 350, 412, "#7c3aed", 3.5, [12, 8]);
      C.pill(g, say({en: "system", es: "sistema"}), 380, 248, "#ede9fe", "#6d28d9", 23);
      // a burst when the pack is started
      C.fade(g, ease(t, this.GO, this.GO + .3) * (1 - ease(t, this.GO + 1.6, this.GO + 2.4)), () => { g.strokeStyle = "#f59e0b"; g.lineWidth = 4; for (let k = 0; k < 8; k++) { const a = k * .785 + .39, r = 140 + 10 * Math.sin(t * 8); g.beginPath(); g.moveTo(CX + Math.cos(a) * r, CY + Math.sin(a) * r * .72); g.lineTo(CX + Math.cos(a) * (r + 22), CY + Math.sin(a) * (r + 22) * .72); g.stroke(); } });
      // heat arrows (none toward the "system" label): the same colour on both sides, out of the boundary (exo) or into it (endo), moving along their rays
      C.fade(g, flow, () => {
        [-90, -142, 0, 180, 38, 142, 90].forEach((deg, k) => {
          const a = deg * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ph = ((t * .55 + k * .37) % 1 + 1) % 1, u = s > 0 ? ph : 1 - ph;
          const b = .7 + .55 * u, r0 = s > 0 ? b : b + .42, r1 = s > 0 ? b + .42 : b, P = r => [CX + ca * r * 140, CY + sa * r * 98];
          const [x0, y0] = P(r0), [x1, y1] = P(r1);
          C.fade(g, Math.sin(Math.PI * ph), () => { C.arrow(g, x0, y0, x1, y1, "#fff", 14); C.arrow(g, x0, y0, x1, y1, this.HEAT, 8); });
        });
        C.pill(g, say({en: "heat", es: "calor"}), 438, 186, "#fff7ed", "#c2410c", 26);
      });
      g.restore();
      // the thermometer in the surroundings, 0 to 40 °C
      const TX = 575, TY0 = 172, TY1 = 432, Y = v => TY1 - (TY1 - TY0) * v / 40;
      g.fillStyle = "#fff"; g.strokeStyle = "#64748b"; g.lineWidth = 3; g.beginPath(); g.roundRect(TX - 11, TY0 - 14, 22, TY1 - TY0 + 30, 11); g.fill(); g.stroke();
      for (let v = 0; v <= 40; v += 10) { g.fillStyle = "#475569"; g.fillRect(TX - 24, Y(v) - 1.5, 13, 3); C.text(g, String(v), TX - 30, Y(v), 22, "#475569", "right"); }
      g.fillStyle = "#dc2626"; g.fillRect(TX - 5, Y(T), 10, TY1 + 16 - Y(T));
      C.ball(g, TX, TY1 + 30, 22, "#dc2626", "#7f1d1d");
      C.text(g, Math.round(T) + " °C", TX, 130, 30, "#1f2937");
      // the hand: label, then how it feels
      C.text(g, say({en: "your hand", es: "tu mano"}), 330, 526, 24, "#57534e", "left");
      C.fade(g, ease(t, 16, 17.5), () => C.text(g, say(feel), 330, 560, 26, col, "left", 300));
    }));
    g.strokeStyle = "#cbd5e1"; g.lineWidth = 3; g.beginPath(); g.moveTo(640, 0); g.lineTo(640, 592); g.stroke();
    if (fig) C.fade(g, ease(t, this.duration - .9, this.duration - .05) * .9, () => { g.fillStyle = "#fff"; g.fillRect(0, 0, 1280, 592); });
  },
  // the colour a fraction f of the way from a to b ([r, g, b])
  mix(a, b, f) { return "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * f)) + ")"; },
  flake(g, x, y, r) { g.strokeStyle = "#60a5fa"; g.lineWidth = 2.5; for (let k = 0; k < 3; k++) { const a = k * 1.047; g.beginPath(); g.moveTo(x - Math.cos(a) * r, y - Math.sin(a) * r); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.stroke(); } }
});
