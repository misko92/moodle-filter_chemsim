// Le Chatelier and temperature: 2 NO2 (brown) <=> N2O4 (colorless) + heat. Two sealed flasks of the same mixture go into ice water
// and hot water; a third stays at room temperature. A zoom circle over each flask counts the molecules (always 8 N atoms).
// The molecules are drawn like reachequil.js. One cycle: in, shift, out, back to room temperature, so it repeats without a seam.
"use strict";
ChemAnim.define("no2temp", {
  width: 1280, height: 592, duration: 24, poster: 11, loop: true,
  note: {en: "Each molecule drawn stands for a huge number of real ones. The flasks are sealed, so no gas gets in or out.",
    es: "Cada molécula dibujada representa una cantidad enorme de moléculas reales. Los matraces están sellados, así que ningún gas entra ni sale."},
  steps: [
    {t: 0, label: {en: "Same mixture", es: "La misma mezcla"}, text: {en: "Three sealed flasks hold the same equilibrium mixture of brown NO₂ and colorless N₂O₄. Making N₂O₄ <b>releases heat</b>: 2 NO₂ ⇌ N₂O₄ + heat.", es: "Tres matraces sellados tienen la misma mezcla en equilibrio de NO₂ café y N₂O₄ incoloro. Formar N₂O₄ <b>libera calor</b>: 2 NO₂ ⇌ N₂O₄ + calor."}},
    {t: 2, label: {en: "Into the baths", es: "A los baños"}, text: {en: "One flask goes into an <b>ice bath</b>, one into <b>hot water</b>. The middle one stays at room temperature to compare.", es: "Un matraz va a un <b>baño de hielo</b> y otro a <b>agua caliente</b>. El del centro se queda a temperatura ambiente para comparar."}},
    {t: 5, label: {en: "The shift", es: "El desplazamiento"}, text: {en: "Cold: the <b>forward</b> reaction is favored, because it releases heat. Two NO₂ join into one N₂O₄, so the gas turns <b>pale</b>. Hot: the <b>reverse</b> reaction is favored, because it absorbs heat. N₂O₄ splits into NO₂, so the gas turns <b>dark brown</b>.", es: "Frío: se favorece la reacción <b>directa</b>, porque libera calor. Dos NO₂ se unen en un N₂O₄, así que el gas se vuelve <b>pálido</b>. Caliente: se favorece la reacción <b>inversa</b>, porque absorbe calor. El N₂O₄ se separa en NO₂, así que el gas se vuelve <b>café oscuro</b>."}},
    {t: 9, label: {en: "Count the atoms", es: "Cuenta los átomos"}, text: {en: "Every flask still has the same atoms: each N₂O₄ that splits gives two NO₂. Only the <b>position of the equilibrium</b> moved.", es: "Cada matraz sigue teniendo los mismos átomos: cada N₂O₄ que se separa da dos NO₂. Solo se movió la <b>posición del equilibrio</b>."}},
    {t: 14, label: {en: "Back to room temperature", es: "De vuelta a temperatura ambiente"}, text: {en: "Out of the baths, both flasks return to room temperature, and the equilibrium shifts back to the starting color.", es: "Fuera de los baños, los dos matraces vuelven a temperatura ambiente y el equilibrio regresa al color inicial."}}
  ],
  // [flask x offset in its column, beaker bottom (0 = no beaker), flask bottom when lowered]
  COLS: [{c: 213, bath: "ice", base: 490, low: 482, sign: -1}, {c: 640, bath: null, base: 490, low: 488, sign: 0}, {c: 1067, bath: "hot", base: 474, low: 466, sign: 1}],
  BENCH: 490, UP: 375, ZR: 110, K: .45,
  // pair p of each flask: 0 = joined (N2O4), 1 = split (2 NO2), at room temperature; ice joins pair 1, heat splits pair 0
  ROOM: [0, 1, 0, 1],
  no2(g, x, y, a) { ChemAnim.atoms(g, [["O", -7, -21], ["O", -7, 21], ["N", 4, 0]], x, y, a, this.K); },
  // flask outline from its bottom center: body 86 high, neck 28, half-widths 58 and 14
  flask(g, x, B) {
    g.beginPath(); g.moveTo(x - 14, B - 114); g.lineTo(x - 14, B - 86); g.lineTo(x - 54, B - 8); g.quadraticCurveTo(x - 58, B, x - 48, B);
    g.lineTo(x + 48, B); g.quadraticCurveTo(x + 58, B, x + 54, B - 8); g.lineTo(x + 14, B - 86); g.lineTo(x + 14, B - 114);
  },
  draw(g, t, say, fig) {
    const C = ChemAnim, ease = C.ease, T = ((t % 24) + 24) % 24, ZR = this.ZR, K = this.K;
    const down = ease(T, 2, 4) - ease(T, 14, 16), shift = ease(T, 5, 7.5) - ease(T, 17.5, 20), why = ease(T, 6.5, 7.3) - ease(T, 14, 14.8);
    const tint = n => n <= 4 ? .1 + (n - 2) * .14 : .38 + (n - 4) * .16;          // how brown, from the number of NO2 in the circle
    C.bg(g, 1280, 592, "#fff");
    // equation
    const parts = [["2 NO₂", 27, "#9a3412"], [say({en: " (brown)", es: " (café)"}), 23, "#9a3412"], ["  ⇌  ", 27, "#1f2937"], ["N₂O₄", 27, "#1f2937"], [say({en: " (colorless)", es: " (incoloro)"}), 23, "#64748b"], [say({en: " + heat", es: " + calor"}), 27, "#b91c1c"]];
    let wsum = 0; for (const [s, z] of parts) { g.font = "bold " + z + "px Arial"; wsum += g.measureText(s).width; }
    let ex = 640 - wsum / 2; for (const [s, z, col] of parts) { C.text(g, s, ex, 24, z, col, "left"); g.font = "bold " + z + "px Arial"; ex += g.measureText(s).width; }
    g.strokeStyle = "#94a3b8"; g.lineWidth = 3; g.beginPath(); g.moveTo(10, this.BENCH + 1.5); g.lineTo(1270, this.BENCH + 1.5); g.stroke();
    this.COLS.forEach((L, i) => {
      const c = L.c, fx = c + 30, B = L.bath ? this.UP + (L.low - this.UP) * down : L.low, S = this.ROOM.slice();
      if (L.sign < 0) S[1] = 1 - shift; if (L.sign > 0) S[0] = shift;
      const no2 = 2 * S.reduce((a, b) => a + b, 0), a = tint(no2), gas = `rgba(150,62,12,${a})`;
      const rim = L.base - 90, level = L.base - 52;
      // the bath: hot plate, beaker, water, ice or bubbles
      if (L.bath === "hot") {
        g.fillStyle = "#475569"; g.beginPath(); g.roundRect ? g.roundRect(fx - 100, L.base, 200, this.BENCH - L.base, 4) : g.rect(fx - 100, L.base, 200, this.BENCH - L.base); g.fill();
        C.ball(g, fx + 80, L.base + 8, 4, "#ef4444");
      }
      if (L.bath) { g.fillStyle = L.bath === "ice" ? "rgba(186,230,253,.75)" : "rgba(254,215,170,.7)"; g.fillRect(fx - 88, level, 176, L.base - 3 - level); }
      if (L.bath === "hot") for (let k = 0; k < 6; k++) {                     // bubbles rising beside the flask
        const side = k % 2 ? 1 : -1, ph = ((T * .5 + k * .37) % 1), y = L.base - 8 - ph * (L.base - 14 - level), x = fx + side * (72 + 6 * Math.sin(ph * 9 + k));
        C.fade(g, 1 - ease(ph, .85, 1), () => { g.strokeStyle = "#ea580c"; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 3 + k % 3, 0, 7); g.stroke(); });
      }
      // the flask: gas, the water in front of its lower part, then the glass
      g.save(); this.flask(g, fx, B); g.closePath(); g.fillStyle = gas; g.fill();
      if (L.bath) { g.clip(); g.fillStyle = L.bath === "ice" ? "rgba(186,230,253,.45)" : "rgba(254,215,170,.4)"; g.fillRect(fx - 60, level, 120, 200); }
      g.restore();
      if (L.bath) { g.strokeStyle = "rgba(14,116,144,.55)"; g.lineWidth = 2; g.beginPath(); g.moveTo(fx - 88, level); g.lineTo(fx + 88, level); g.stroke(); }
      g.strokeStyle = "#64748b"; g.lineWidth = 4; g.lineJoin = "round"; this.flask(g, fx, B); g.stroke();
      g.fillStyle = "#374151"; g.beginPath(); g.moveTo(fx - 17, B - 126); g.lineTo(fx + 17, B - 126); g.lineTo(fx + 13, B - 108); g.lineTo(fx - 13, B - 108); g.closePath(); g.fill();
      if (L.bath === "ice") for (const [dx, dy, r] of [[-75, -8, .2], [-71, 9, -.3], [75, -8, -.25], [71, 9, .3]]) {   // ice cubes floating at the surface
        g.save(); g.translate(fx + dx, level + dy); g.rotate(r); g.fillStyle = "rgba(240,249,255,.95)"; g.strokeStyle = "#7dd3fc"; g.lineWidth = 2; g.beginPath(); g.roundRect ? g.roundRect(-8, -8, 16, 16, 3) : g.rect(-8, -8, 16, 16); g.fill(); g.stroke(); g.restore();
      }
      if (L.bath) {
        g.strokeStyle = "#64748b"; g.lineWidth = 5; g.lineJoin = "round"; g.beginPath(); g.moveTo(fx - 96, rim - 3); g.lineTo(fx - 91, rim); g.lineTo(fx - 91, L.base - 2); g.lineTo(fx + 91, L.base - 2); g.lineTo(fx + 91, rim); g.stroke();
        // ring stand and clamp on the right
        const cy = B - 100, rx = c + 176;
        g.fillStyle = "#475569"; g.fillRect(c + 140, this.BENCH - 9, 70, 9);
        g.fillStyle = "#94a3b8"; g.fillRect(rx - 4, this.UP - 114, 8, this.BENCH - 9 - (this.UP - 114));
        g.fillStyle = "#64748b"; g.fillRect(fx + 18, cy - 4, rx - fx - 18, 8); g.fillRect(rx - 9, cy - 9, 18, 18);
        g.strokeStyle = "#475569"; g.lineWidth = 4; g.strokeRect(fx - 18, cy - 8, 36, 16);
      }
      // zoom circle with a callout to a spot in the flask, from the lower left of the circle so it stays clear of the clamp
      const zx = c - 100, zy = 162, tx = fx - 18, ty = B - 56, tr = 8;
      const ends = [95, 155].map(deg => { const r = deg * Math.PI / 180, px = zx + ZR * Math.cos(r), py = zy + ZR * Math.sin(r), d = Math.hypot(px - tx, py - ty); return [px, py, tx + tr * (px - tx) / d, ty + tr * (py - ty) / d]; });
      g.fillStyle = "rgba(148,163,184,.13)"; g.beginPath(); g.moveTo(ends[0][0], ends[0][1]); g.lineTo(ends[0][2], ends[0][3]); g.lineTo(ends[1][2], ends[1][3]); g.lineTo(ends[1][0], ends[1][1]); g.arc(zx, zy, ZR, 155 * Math.PI / 180, 95 * Math.PI / 180, true); g.fill();
      g.strokeStyle = "#94a3b8"; g.lineWidth = 2; for (const [x1, y1, x2, y2] of ends) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
      g.strokeStyle = "#475569"; g.lineWidth = 2; g.beginPath(); g.arc(tx, ty, tr, 0, 7); g.stroke();
      C.panel(g, zx - ZR, zy - ZR, 2 * ZR, 2 * ZR, () => {
        g.beginPath(); g.arc(ZR, ZR, ZR, 0, 7); g.clip(); g.fillStyle = "#fff"; g.fillRect(0, 0, 2 * ZR, 2 * ZR); g.fillStyle = `rgba(150,62,12,${a * .5})`; g.fillRect(0, 0, 2 * ZR, 2 * ZR);
        [[-44, -44], [44, -44], [44, 44], [-44, 44]].forEach(([px, py], p) => {
          const n = i * 4 + p, s = S[p], dd = C.drift(n, t, 3), e = C.drift(n + 40, t, 2), q = 8.3 + 14.7 * s, an = [.5, 2.1, -.9, 1.3][p] + .3 * Math.sin(t * .45 + n), cs = Math.cos(an), sn = Math.sin(an), X = ZR + px + dd.x, Y = ZR + py + dd.y;
          this.no2(g, X - q * cs + e.x * s, Y - q * sn + e.y * s, an + s * .6 * Math.sin(t * .8 + n));
          this.no2(g, X + q * cs - e.x * s, Y + q * sn - e.y * s, an + Math.PI - s * .6 * Math.sin(t * .7 + n));
        });
      });
      g.strokeStyle = "#475569"; g.lineWidth = 3; g.beginPath(); g.arc(zx, zy, ZR, 0, 7); g.stroke();
      const joined = S.filter(s => s < .5).length;
      C.text(g, "N₂O₄: " + joined, c + 95, 98, 25, "#475569"); C.text(g, "NO₂: " + (8 - 2 * joined), c + 95, 130, 25, "#9a3412");
      // labels under the bench
      const H = [{en: "ice water", es: "agua con hielo"}, {en: "room temperature", es: "temperatura ambiente"}, {en: "hot water", es: "agua caliente"}][i];
      C.text(g, say(H), c, 518, 27, ["#0369a1", "#1f2937", "#b91c1c"][i], "center", 410);
      if (L.bath) C.fade(g, why, () => {
        C.text(g, say(L.sign < 0 ? {en: "favors the forward reaction", es: "favorece la reacción directa"} : {en: "favors the reverse reaction", es: "favorece la reacción inversa"}), c, 546, 24, "#1f2937", "center", 410);
        C.text(g, say(L.sign < 0 ? {en: "(releases heat)", es: "(libera calor)"} : {en: "(absorbs heat)", es: "(absorbe calor)"}), c, 572, 24, "#475569", "center", 410);
      });
    });
  }
});
