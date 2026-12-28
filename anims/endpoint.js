// HCl in the flask (with phenolphthalein) titrated with NaOH from a buret. Each drop brings one OH- and one Na+; each OH- meets
// one H+ (H3O+) and they become water. 6 H+ need 6 drops; the 7th drop leaves extra OH-, so the solution turns faint pink: the end point.
// With figure=1 (a figure in a book page) it loops: no step focus.
"use strict";
ChemAnim.define("endpoint", {
  width: 1280, height: 640, duration: 50, poster: 44, loop: true, T0: 2.5, GAP: 5.8,
  note: {en: "A model: each particle stands for a very large number, and one drop is drawn as one OH⁻. The phenolphthalein molecules and most water molecules are left out.", es: "Un modelo: cada partícula representa un número muy grande y una gota se dibuja como un OH⁻. No se muestran las moléculas de fenolftaleína ni la mayoría de las moléculas de agua."},
  steps: [
    {t: 0, label: {en: "Acid and indicator", es: "Ácido e indicador"}, text: {en: "The flask holds HCl and a few drops of <b>phenolphthalein</b>. In the close-up there are 6 H⁺ (as H₃O⁺) and 6 Cl⁻. The solution is <b>colorless</b>.", es: "El matraz tiene HCl y unas gotas de <b>fenolftaleína</b>. En el acercamiento hay 6 H⁺ (como H₃O⁺) y 6 Cl⁻. La solución es <b>incolora</b>."}},
    {t: 2.5, label: {en: "Each drop of NaOH", es: "Cada gota de NaOH"}, text: {en: "Each drop from the <b>buret</b> brings OH⁻ and Na⁺. The OH⁻ meets an H⁺ and they become <b>water</b>: H⁺ + OH⁻ → H₂O. Na⁺ and Cl⁻ are spectator ions. While H⁺ is left, the solution stays colorless.", es: "Cada gota de la <b>bureta</b> trae OH⁻ y Na⁺. El OH⁻ se encuentra con un H⁺ y forman <b>agua</b>: H⁺ + OH⁻ → H₂O. El Na⁺ y el Cl⁻ son iones espectadores. Mientras quede H⁺, la solución sigue incolora."}},
    {t: 31.5, label: {en: "The last H⁺", es: "El último H⁺"}, text: {en: "The 6th drop uses up the <b>last H⁺</b>. The moles of OH⁻ added equal the moles of H⁺ at the start: the <b>equivalence point</b>. It is still colorless.", es: "La 6.ª gota gasta el <b>último H⁺</b>. Los moles de OH⁻ agregados son iguales a los moles de H⁺ del principio: el <b>punto de equivalencia</b>. Sigue incolora."}},
    {t: 39.3, label: {en: "End point", es: "Punto final"}, text: {en: "The next drop has no H⁺ to react with, so <b>extra OH⁻</b> stays in the solution. The phenolphthalein turns a <b>faint pink</b> that stays: the <b>end point</b>.", es: "La siguiente gota no tiene H⁺ con qué reaccionar, así que queda <b>OH⁻ en exceso</b> en la solución. La fenolftaleína se vuelve <b>rosa pálido</b> y el color se queda: el <b>punto final</b>."}}
  ],
  // close-up, around its centre: H3O+ sites (inner ring), Cl- sites (outer ring); the lane from the top down to the middle stays clear
  ring(r, deg) { const a = deg * Math.PI / 180; return [r * Math.sin(a), -r * Math.cos(a)]; },
  draw(g, t, say, fig) {
    const C = ChemAnim, ease = C.ease, D = this.duration, tt = fig ? t % D : Math.min(t, D - .001);
    const T = [0, 1, 2, 3, 4, 5, 6].map(k => this.T0 + k * this.GAP);
    const H3O = [65, 295, 112, 248, 158, 202].map(d => this.ring(125, d)), CL = [42, 90, 135, 225, 270, 318].map(d => this.ring(182, d)), K = 1.2;
    const MH = [0, 52], MO = [0, -26], EO = [-6, -176], EN = [52, -172], WAY = [30, -60], NA7 = [10, -100], OH7 = [0, 30];
    const lerp = (a, b, s) => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s];
    const reacted = T.slice(0, 6).filter(x => tt > x + 3.25).length, drops = T.filter(x => tt > x + .8).length, extra = tt > T[6] + 3 ? 1 : 0;
    const pink = ease(tt, T[6] + 3, T[6] + 4.2), mix = (a, b, s) => "rgb(" + [0, 2, 4].map(i => Math.round(parseInt(a.substr(i + 1, 2), 16) * (1 - s) + parseInt(b.substr(i + 1, 2), 16) * s)).join(",") + ")";
    const ROD = "#868e96", GLASS = "#5b6770", INK = "#1f2933", BASE = "rgba(165,216,255,.55)";
    let alpha = 1;
    if (fig) alpha = (t >= D ? ease(tt, 0, 1) : 1) * (1 - ease(tt, D - 1.5, D - .2));
    C.bg(g, 1280, 640, "#fff");
    C.fade(g, alpha, () => {
      // ---------------- the apparatus (as in the page's drawing)
      const BX = 200, level = 66 + 7 * T.reduce((n, x) => n + ease(tt, x, x + .35), 0);
      g.fillStyle = ROD; g.beginPath(); g.roundRect(20, 556, 270, 18, 3); g.fill();                 // base
      g.fillRect(52, 22, 11, 536);                                                                  // rod
      g.fillRect(58, 126, 125, 10);                                                                 // clamp arm
      // buret: base solution, glass, marks, taper, stopcock, tip
      g.fillStyle = BASE; g.fillRect(BX - 14, level, 28, 360 - level);
      g.beginPath(); g.moveTo(BX - 14, 360); g.lineTo(BX - 5, 380); g.lineTo(BX - 5, 440); g.lineTo(BX + 5, 440); g.lineTo(BX + 5, 380); g.lineTo(BX + 14, 360); g.closePath(); g.fill();
      g.strokeStyle = "#4dabf7"; g.lineWidth = 2; g.beginPath(); g.moveTo(BX - 13, level); g.lineTo(BX + 13, level); g.stroke();
      g.strokeStyle = INK; g.lineWidth = 1.4; for (let k = 0; k < 15; k++) { const y = 62 + k * 19; g.beginPath(); g.moveTo(BX - 14, y); g.lineTo(BX - (k % 2 ? 8 : 2), y); g.stroke(); }
      g.strokeStyle = GLASS; g.lineWidth = 3; g.lineJoin = "round";
      g.beginPath(); g.moveTo(BX - 14, 40); g.lineTo(BX - 14, 360); g.lineTo(BX - 5, 380); g.lineTo(BX - 5, 440); g.moveTo(BX + 14, 40); g.lineTo(BX + 14, 360); g.lineTo(BX + 5, 380); g.lineTo(BX + 5, 440); g.stroke();
      g.strokeStyle = ROD; g.lineWidth = 4; g.beginPath(); g.roundRect(BX - 18, 115, 36, 32, 5); g.stroke();   // clamp jaws around the buret
      g.fillStyle = ROD; g.beginPath(); g.roundRect(BX - 19, 394, 38, 12, 3); g.fill(); g.beginPath(); g.roundRect(BX + 19, 389, 9, 22, 2); g.fill();   // stopcock, open
      // flask: colorless acid, turning faint pink
      const wall = y => 14 + (y - 462) * 54 / 92, top = 485;
      g.fillStyle = mix("#eaf4fb", "#f7c6d9", pink); g.beginPath(); g.moveTo(BX - wall(top), top); g.lineTo(BX + wall(top), top); g.lineTo(BX + 68, 554); g.lineTo(BX - 68, 554); g.closePath(); g.fill();
      g.strokeStyle = GLASS; g.lineWidth = 3; g.beginPath(); g.moveTo(BX - 17, 423); g.lineTo(BX - 14, 427); g.lineTo(BX - 14, 462); g.lineTo(BX - 68, 554); g.lineTo(BX + 68, 554); g.lineTo(BX + 14, 462); g.lineTo(BX + 14, 427); g.lineTo(BX + 17, 423); g.stroke();
      // drops: form at the tip, fall, ripple
      for (const x of T) {
        const u = tt - x; if (u < 0 || u > 1.3) continue;
        if (u < .8) { const r = 4.5 * ease(u, 0, .3), y = u < .35 ? 444 : 444 + 41 * ((u - .35) / .45) ** 2; g.fillStyle = "#4dabf7"; g.beginPath(); g.arc(BX, y, r, 0, 7); g.fill(); }
        else C.fade(g, 1 - ease(u, .8, 1.3), () => { g.strokeStyle = "#4dabf7"; g.lineWidth = 2; g.beginPath(); g.ellipse(BX, top + 1, 6 + 20 * (u - .8), 2 + 3 * (u - .8), 0, 0, 7); g.stroke(); });
      }
      C.text(g, "NaOH", BX + 28, 74, 28, "#1d4ed8", "left");
      C.text(g, say({en: "HCl + phenolphthalein", es: "HCl + fenolftaleína"}), 155, 608, 25, "#1f2937", "center", 290);
      // ---------------- zoom lines and circle
      const c1 = [BX + 20, 530], r1 = 16,   // the zoom spot sits to the right, so its lines leave the flask below the liquid surface
       c2 = [650, 300], R = 228, dx = c2[0] - c1[0], dy = c2[1] - c1[1], dd = Math.hypot(dx, dy), ph = Math.atan2(dy, dx), th = Math.acos((r1 - R) / dd);
      g.strokeStyle = "#94a3b8"; g.lineWidth = 2;
      for (const s of [-1, 1]) { const a = ph + s * th; g.beginPath(); g.moveTo(c1[0] + r1 * Math.cos(a), c1[1] + r1 * Math.sin(a)); g.lineTo(c2[0] + R * Math.cos(a), c2[1] + R * Math.sin(a)); g.stroke(); }
      g.strokeStyle = "#475569"; g.lineWidth = 2.5; g.beginPath(); g.arc(c1[0], c1[1], r1, 0, 7); g.stroke();
      g.save(); g.beginPath(); g.arc(c2[0], c2[1], R, 0, 7); g.fillStyle = mix("#f3f8fc", "#fce4ee", pink); g.fill(); g.clip(); g.translate(c2[0], c2[1]);
      // particles
      const hyd = (x, y, k, hop, bend, ch, side = 1) => {       // H3O+; hop = the top H leaving (0..1), bend = the rest settling into water; side of the + sign
        const sp = 14.4 + (12.6 - 14.4) * bend, dn = 7.2 + (9.8 - 7.2) * bend;
        for (const s of [-1, 1]) C.ball(g, x + s * sp * k, y + dn * k, 9.6 * k, "#fff", "#64748b");
        C.ball(g, x, y, 14.4 * k, "#ef4444", "#7f1d1d");
        if (hop <= 0) C.ball(g, x, y - 16 * k, 9.6 * k, "#fff", "#64748b");
        C.fade(g, ch, () => C.text(g, "+", x + side * 23 * k, y - 22 * k, 24 * k, "#1d4ed8"));
      };
      const oh = (x, y, k, ch) => { C.ball(g, x + 12.6 * k, y + 9.8 * k, 9.6 * k, "#fff", "#64748b"); C.ball(g, x, y, 14.4 * k, "#ef4444", "#7f1d1d"); C.fade(g, ch, () => C.text(g, "−", x - 2 * k, y - 26 * k, 26 * k, "#b91c1c")); };
      const na = (x, y, r = 20) => C.chip(g, "Na⁺", x, y, r, "#8b5cf6"), cl = (x, y, r = 30) => C.chip(g, "Cl⁻", x, y, r, "#22c55e");
      CL.forEach(([x, y], i) => { const d = C.drift(i + 10, t, 3); cl(x + d.x, y + d.y); });
      for (let k = 0; k < 7; k++) {
        const u = tt - T[k], dN = C.drift(k + 30, t, 3), dO = C.drift(k + 50, t, 3);
        // Na+: comes in with the drop, waits, then takes the place the H3O+ left
        if (u > .85) { const p = k < 6 ? (u < 5 ? lerp(EN, WAY, ease(u, 4.5, 5)) : lerp(WAY, H3O[k], ease(u, 5, 5.6))) : lerp(EN, NA7, ease(u, 4.5, 5.4)); C.fade(g, ease(u, .85, 1.35), () => na(p[0] + dN.x, p[1] + dN.y)); }
        if (k === 6) { if (u > .85) { const p = lerp(EO, OH7, ease(u, 2, 3)); C.fade(g, ease(u, .85, 1.35), () => oh(p[0] + dO.x, p[1] + dO.y, K, 1)); } continue; }
        const dH = C.drift(k + 70, t, 3), hp = lerp(H3O[k], MH, ease(u, 1, 2.2)), hop = ease(u, 3, 3.5), bend = ease(u, 3.3, 3.8), gone = ease(u, 3.9, 4.6);
        if (u < 4.6) {
          const w = ease(u, 1, 2.2), hx = hp[0] + dH.x * (1 - w), hy = hp[1] + dH.y * (1 - w);
          if (u > 2.9 && u < 3.9) C.fade(g, Math.sin(Math.PI * ease(u, 2.9, 3.9)) * .8, () => C.ball(g, 0, 13, 76, "#fef08a"));
          C.fade(g, 1 - gone, () => hyd(hx, hy, K, hop, bend, 1 - hop, H3O[k][0] > 0 ? -1 : 1));
          if (u > .85) {
            const op = lerp(EO, MO, ease(u, 2, 3));
            C.fade(g, ease(u, .85, 1.35) * (1 - gone), () => {
              oh(op[0], op[1], K, 1 - hop);
              if (hop > 0) { const a = lerp([hx, hy - 16 * K], [op[0] - 12.6 * K, op[1] + 9.8 * K], hop); C.ball(g, a[0], a[1], 9.6 * K, "#fff", "#64748b"); }
            });
          }
        }
      }
      g.restore();
      g.strokeStyle = "#475569"; g.lineWidth = 3; g.beginPath(); g.arc(c2[0], c2[1], R, 0, 7); g.stroke();
      C.text(g, say({en: "Zoom in on the flask", es: "Acercamiento al matraz"}), 650, 40, 26, "#475569");
      // status under the close-up
      const eq = ease(tt, T[5] + 3.4, T[5] + 4) * (1 - ease(tt, T[6] + 2.8, T[6] + 3.2));
      C.fade(g, 1 - Math.max(eq, pink), () => C.text(g, say({en: "colorless: H⁺ still left", es: "incolora: aún queda H⁺"}), 650, 584, 30, "#475569", "center", 560));
      C.fade(g, eq, () => C.text(g, say({en: "all the H⁺ is used up: equivalence point", es: "se acabó el H⁺: punto de equivalencia"}), 650, 584, 28, "#166534", "center", 600));
      C.fade(g, pink, () => { C.box(g, 440, 556, 420, 56, "#fce4ee", "#be185d"); C.text(g, say({en: "end point: faint pink", es: "punto final: rosa pálido"}), 650, 585, 32, "#9d174d", "center", 400); });
      // ---------------- key and counts
      C.box(g, 904, 24, 282, 60, "#f1f5f9", "#94a3b8"); C.text(g, "H⁺ + OH⁻ → H₂O", 1045, 55, 30, "#1f2937", "center", 266);   // the top right corner stays clear for the play button
      const KX = 950, LX = 994, row = i => 134 + i * 56;
      hyd(KX - 2, row(0) + 5, .9, 0, 0, 1); C.text(g, "H⁺ (H₃O⁺)", LX, row(0), 26, "#1f2937", "left");
      oh(KX - 6, row(1) + 1, .9, 1); C.text(g, "OH⁻", LX, row(1), 26, "#1f2937", "left");
      hyd(KX, row(2) - 3, .9, 1, 1, 0); C.text(g, "H₂O", LX, row(2), 26, "#1f2937", "left");
      cl(KX, row(3), 22); C.text(g, say({en: "Cl⁻ (spectator)", es: "Cl⁻ (espectador)"}), LX, row(3), 26, "#1f2937", "left", 270);
      na(KX, row(4), 17); C.text(g, say({en: "Na⁺ (spectator)", es: "Na⁺ (espectador)"}), LX, row(4), 26, "#1f2937", "left", 270);
      g.strokeStyle = "#e2e8f0"; g.lineWidth = 2; g.beginPath(); g.moveTo(912, 418); g.lineTo(1262, 418); g.stroke();
      C.text(g, say({en: "drops of NaOH: ", es: "gotas de NaOH: "}) + drops, 922, 452, 26, "#1d4ed8", "left", 340);
      C.text(g, say({en: "H⁺ left: ", es: "H⁺ restantes: "}) + (6 - reacted), 922, 496, 26, "#b91c1c", "left", 340);
      C.text(g, say({en: "extra OH⁻: ", es: "OH⁻ en exceso: "}) + extra, 922, 540, 26, "#6d28d9", "left", 340);
    });
  }
});
