// Solid, liquid and gas: the same 36 particles packed in place, sliding past each other, and filling the container.
// With figure=1 (a figure in a book page) it just keeps running: no step focus, no squeezing.
"use strict";
ChemAnim.define("states", {
  width: 1280, height: 600, duration: 50, poster: 5, loop: true, SOLID: 8, LIQUID: 18, GAS: 28, SQUEEZE: 38,
  note: {en: "A flat picture: real particles move in 3-D, and a real sample has far more than 36.", es: "Una imagen plana: las partículas reales se mueven en 3D, y una muestra real tiene muchas más de 36."},
  steps: [
    {t: 0, label: {en: "Three states", es: "Tres estados"}, text: {en: "The same 36 particles as a <b>solid</b>, a <b>liquid</b> and a <b>gas</b>. Only how close they are and how they move changes.", es: "Las mismas 36 partículas como <b>sólido</b>, <b>líquido</b> y <b>gas</b>. Solo cambia qué tan juntas están y cómo se mueven."}},
    {t: 8, label: {en: "Solid", es: "Sólido"}, text: {en: "The particles are packed tightly in <b>fixed positions</b>. They only vibrate in place, so a solid keeps its own <b>shape</b> and <b>volume</b>.", es: "Las partículas están muy juntas en <b>posiciones fijas</b>. Solo vibran en su lugar, así que un sólido mantiene su propia <b>forma</b> y su <b>volumen</b>."}},
    {t: 18, label: {en: "Liquid", es: "Líquido"}, text: {en: "The particles are still close together, but they <b>slide past each other</b>. A liquid has a fixed <b>volume</b> but takes the <b>shape of its container</b>.", es: "Las partículas siguen juntas, pero <b>se deslizan unas sobre otras</b>. Un líquido tiene un <b>volumen</b> fijo, pero toma la <b>forma del recipiente</b>."}},
    {t: 28, label: {en: "Gas", es: "Gas"}, text: {en: "The particles are <b>far apart</b> and move fast in straight lines until they hit something. A gas fills the <b>whole container</b>: no fixed shape and no fixed volume.", es: "Las partículas están <b>muy separadas</b> y se mueven rápido en línea recta hasta chocar con algo. Un gas llena <b>todo el recipiente</b>: no tiene forma ni volumen fijos."}},
    {t: 38, label: {en: "Squeeze", es: "Comprimir"}, text: {en: "Push down on each one. Solid and liquid particles are already touching, so they hardly squeeze at all. A gas is mostly <b>empty space</b>, so it is easily <b>compressed</b>.", es: "Empuja cada uno hacia abajo. Las partículas del sólido y del líquido ya se tocan, así que casi no se comprimen. Un gas es sobre todo <b>espacio vacío</b>, así que se <b>comprime</b> fácilmente."}}
  ],
  // container inside: 330 wide, from y = 90 to 470; particles r = 15
  R: 15, IN: 330, TOP: 90, BOT: 467,
  draw(g, t, say, fig) {
    const C = ChemAnim, ease = C.ease, R = this.R, IN = this.IN, TOP = this.TOP, BOT = this.BOT;
    const focus = fig ? -1 : t < this.SOLID ? -1 : t < this.LIQUID ? 0 : t < this.GAS ? 1 : t < this.SQUEEZE ? 2 : -1;
    const push = fig ? 0 : ease(t, this.SQUEEZE + 1, this.SQUEEZE + 5);
    const ball = (x, y) => { C.ball(g, x, y, R, "#3b82f6", "#1e3a8a"); C.ball(g, x - 5, y - 5, 4.5, "rgba(255,255,255,.55)"); };
    const fold = (p, span) => { const u = ((p % (2 * span)) + 2 * span) % (2 * span); return u < span ? u : 2 * span - u; };
    const panel = (i, name, l1, l2, col, inner) => {
      const px = 20 + i * 420, L = px + 35, dim = focus >= 0 && focus !== i ? .28 : 1;
      C.fade(g, dim, () => {
        C.text(g, say(name), px + 200, 44, 40, col);
        const lid = inner(L);
        g.strokeStyle = "#64748b"; g.lineWidth = 6; g.lineJoin = "round"; g.beginPath(); g.moveTo(L - 3, TOP - 3); g.lineTo(L - 3, BOT + 3); g.lineTo(L + IN + 3, BOT + 3); g.lineTo(L + IN + 3, TOP - 3); g.stroke();
        // the lid, which becomes a piston when squeezing
        g.fillStyle = "#94a3b8"; g.fillRect(L - 1, lid - 12, IN + 2, 12); if (lid > TOP + 1) g.fillRect(L + IN / 2 - 7, TOP - 14, 14, lid - TOP + 2);
        C.text(g, say(l1), px + 200, 517, 30, "#1f2937", "center", 400); C.text(g, say(l2), px + 200, 560, 30, "#475569", "center", 400);
      });
    };
    C.bg(g, 1280, 600, "#fff");
    // solid: a 6 x 6 block resting on the bottom, vibrating in place
    panel(0, {en: "Solid", es: "Sólido"}, {en: "fixed shape", es: "forma fija"}, {en: "fixed volume", es: "volumen fijo"}, "#1d4ed8", L => {
      const s = 2 * R + 1, x0 = L + IN / 2 - 2.5 * s, top = BOT - 6 * s;
      for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const n = r * 6 + c; ball(x0 + c * s + 2.2 * Math.sin(t * 9 + n * 1.7), BOT - R - 1 - r * s + 2.2 * Math.cos(t * 10.3 + n * 2.3)); }
      return TOP + (top - 2 - TOP) * push;
    });
    // liquid: two "belts" of 18 particles each, rolling in opposite directions, so the particles slide past each other
    panel(1, {en: "Liquid", es: "Líquido"}, {en: "takes the container's shape", es: "toma la forma del recipiente"}, {en: "fixed volume", es: "volumen fijo"}, "#0369a1", L => {
      const rr = 16.5, xa = L + R + rr + 1, xb = L + IN - R - rr - 1, len = xb - xa, per = 2 * len + 2 * Math.PI * rr;
      const at = (s, yc) => { s = ((s % per) + per) % per; if (s < len) return [xa + s, yc + rr]; s -= len;
        if (s < Math.PI * rr) { const a = s / rr; return [xb + rr * Math.sin(a), yc + rr * Math.cos(a)]; } s -= Math.PI * rr;
        if (s < len) return [xb - s, yc - rr]; s -= len; const a = s / rr; return [xa - rr * Math.sin(a), yc - rr * Math.cos(a)]; };
      [[BOT - R - 1 - rr, 17], [BOT - R - 1 - 5 * rr, -13]].forEach(([yc, v], b) => {
        for (let k = 0; k < 18; k++) { const n = b * 18 + k, d = C.drift(n, t * 1.6, 2.4), [x, y] = at(k * per / 18 + v * t, yc); ball(x + d.x, Math.min(BOT - R, y + d.y)); }
      });
      return TOP + (BOT - 6 * rr - 2 * R - 4 - TOP) * push;
    });
    // gas: 36 particles bouncing off the walls; squeezing shrinks the space they bounce in
    panel(2, {en: "Gas", es: "Gas"}, {en: "fills the whole container", es: "llena todo el recipiente"}, {en: "no fixed shape or volume", es: "sin forma ni volumen fijos"}, "#b45309", L => {
      const lid = TOP + 175 * push, w = IN - 2 * R - 2, h = BOT - lid - 2 * R - 2;
      for (let n = 0; n < 36; n++) { const a = C.hash(n) * 6.283, v = 75 + 80 * C.hash(n + 99), x0 = C.hash(n + 7) * 2 * w, y0 = C.hash(n + 31) * 2;
        ball(L + R + 1 + fold(x0 + v * Math.cos(a) * t, w), BOT - R - 1 - h * fold(y0 + v * Math.sin(a) * t / 330, 1)); }
      return lid;
    });
  }
});
