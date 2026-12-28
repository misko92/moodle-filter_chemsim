// Thermal equilibrium: a hotter object A (80 °C) and a colder object B (20 °C) of the same material and mass start apart, slide
// together and touch. Heat flows from A to B (the particles stay in their own object) until both are at 50 °C, then it stops.
// The particles vibrate around fixed places; how far and how fast depends on the temperature. Their phase is the integral of the
// speed factor (a table), so the picture depends on t only.
"use strict";
(() => {
  const C = ChemAnim, MOVE = 5, TOUCH = 8.5, T0 = 9, END = 23, TAU = 5, D = 34;
  const BW = 380, BH = 260, BY = 110, COLS = 6, ROWS = 4;
  const e1 = Math.exp(-(END - T0) / TAU);
  const f = t => t < T0 ? 1 : t >= END ? 0 : (Math.exp(-(t - T0) / TAU) - e1) / (1 - e1);   // 1 -> 0: how far from equal
  const TA = t => 50 + 30 * f(t), TB = t => 50 - 30 * f(t);
  const speed = T => .4 + 1.8 * (T - 20) / 60, amp = T => 5 + 10 * (T - 20) / 60;            // 20 °C: slow and small; 80 °C: fast and wide
  // phase(t) = integral of speed(T(t)) dt, from a table at 1/120 s
  const table = fn => { const k = 120, n = (D + 2) * k, S = new Float64Array(n + 1); for (let i = 1; i <= n; i++) S[i] = S[i - 1] + speed(fn((i - .5) / k)) / k;
    return t => { if (t <= 0) return speed(fn(0)) * t; const x = Math.min(n - 1, t * k), i = Math.floor(x); return S[i] + (S[i + 1] - S[i]) * (x - i); }; };
  const SA = table(TA), SB = table(TB);
  // home places in a box (jittered grid) and each particle's own wobble
  const parts = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const n = r * COLS + c, h = k => C.hash(7 * n + k + 401);
    parts.push({x: 32 + c * (BW - 64) / (COLS - 1) + 10 * (h(0) - .5), y: 34 + r * (BH - 68) / (ROWS - 1) + 10 * (h(1) - .5),
      w1: 5.5 + 2 * h(2), w2: 6 + 2 * h(3), p1: 6.283 * h(4), p2: 6.283 * h(5), p3: 6.283 * h(6)});
  }
  const off = (p, ph, a) => ({x: a * (.65 * Math.sin(p.w1 * ph + p.p1) + .35 * Math.sin(1.7 * p.w1 * ph + p.p3)), y: a * (.65 * Math.cos(p.w2 * ph + p.p2) + .35 * Math.sin(1.3 * p.w2 * ph + p.p1))});
  const lerp = (a, b, u) => "rgb(" + a.map((v, i) => Math.round(v + (b[i] - v) * u)) + ")";
  const FILL = {A: [253, 232, 235], B: [227, 240, 250], M: [240, 236, 243]}, EDGE = {A: [209, 73, 91], B: [29, 111, 165], M: [128, 92, 140]};
  const say2 = (say, en, es) => say({en, es});

  ChemAnim.define("thermaleq", {
    width: 1280, height: 580, duration: D, poster: 13,
    note: {en: "A and B are the same material with the same mass, so they meet halfway, at 50 °C. No heat is lost to the air. Real particles are far smaller and more numerous.",
      es: "A y B son del mismo material y tienen la misma masa, así que se encuentran a medio camino, a 50 °C. No se pierde calor hacia el aire. Las partículas reales son mucho más pequeñas y numerosas."},
    steps: [
      {t: 0, label: {en: "Hot and cold", es: "Caliente y frío"}, text: {en: "Object A is at 80 °C and object B is at 20 °C. <b>Temperature</b> measures the average kinetic energy of the particles, so the particles in A move faster than the particles in B.", es: "El objeto A está a 80 °C y el objeto B a 20 °C. La <b>temperatura</b> mide la energía cinética promedio de las partículas, así que las partículas de A se mueven más rápido que las de B."}},
      {t: MOVE, label: {en: "Into contact", es: "En contacto"}, text: {en: "Now A and B are put in contact. The particles stay in their own object; only <b>energy</b> can pass from one to the other.", es: "Ahora A y B se ponen en contacto. Las partículas se quedan en su propio objeto; solo la <b>energía</b> puede pasar de uno a otro."}},
      {t: T0, label: {en: "Heat flows", es: "El calor fluye"}, text: {en: "Where they touch, fast particles of A bump slower particles of B and pass on energy. <b>Heat flows from hotter to colder</b>: A cools down and B warms up.", es: "Donde se tocan, las partículas rápidas de A chocan con las partículas más lentas de B y les pasan energía. <b>El calor fluye de lo más caliente a lo más frío</b>: A se enfría y B se calienta."}},
      {t: END, label: {en: "Thermal equilibrium", es: "Equilibrio térmico"}, text: {en: "Both are at 50 °C, the <b>same temperature</b>. This is <b>thermal equilibrium</b>: heat stops flowing. Heat never flows the other way, from colder to hotter.", es: "Los dos están a 50 °C, la <b>misma temperatura</b>. Esto es el <b>equilibrio térmico</b>: el calor deja de fluir. El calor nunca fluye al revés, de lo más frío a lo más caliente."}}
    ],
    draw(g, t, say, fig) {
      const ease = C.ease, go = ease(t, MOVE + .3, TOUCH), F = f(t), mix = 1 - F;
      const ax = 110 + 150 * go, bx = 790 - 150 * go;           // left edges: apart (gap 300) -> touching at x = 640
      C.bg(g, 1280, 580, "#fff");
      g.save(); g.translate(0, 22);   // everything but the bottom line sits a little low, clear of the small pause button at the top right
      const obj = (X, key, T, S, thx, side) => {
        C.box(g, X, BY, BW, BH, lerp(FILL[key], FILL.M, mix), lerp(EDGE[key], EDGE.M, mix * .85));
        const a = amp(T);
        g.lineCap = "round";
        for (const p of parts) {
          const at = tt => { const o = off(p, (key === "A" ? SA : SB)(tt), a); return [X + p.x + o.x, BY + p.y + o.y]; };
          const [x, y] = at(t);
          let [px, py] = [x, y];
          for (let k = 1; k <= 4; k++) { const [qx, qy] = at(t - .045 * k); g.strokeStyle = "rgba(71,85,105," + (.9 - .17 * k) + ")"; g.lineWidth = 5 - .7 * k; g.beginPath(); g.moveTo(px, py); g.lineTo(qx, qy); g.stroke(); px = qx; py = qy; }
          C.ball(g, x, y, 8, "#7f8b96", "#5b6770");
        }
        g.lineCap = "butt";
        // a thermometer against the outside wall, 0 to 100 °C
        const Y = v => 340 - 210 * v / 100;
        g.fillStyle = "#fff"; g.strokeStyle = "#64748b"; g.lineWidth = 2.5; g.beginPath(); g.roundRect(thx - 10, 118, 20, 240, 10); g.fill(); g.stroke();
        for (let v = 0; v <= 100; v += 20) { g.fillStyle = "#64748b"; g.fillRect(side < 0 ? thx - 22 : thx + 10, Y(v) - 1.5, 12, 3); }
        g.fillStyle = "#dc2626"; g.fillRect(thx - 5, Y(T), 10, 362 - Y(T));
        C.ball(g, thx, 364, 17, "#dc2626", "#7f1d1d");
        C.text(g, Math.round(T) + " °C", thx, 82, 32, "#1f2937");
        C.text(g, key, X + BW / 2, 80, 42, key === "A" ? "#d1495b" : "#1d6fa5");
      };
      obj(ax, "A", TA(t), SA, ax - 40, -1);
      obj(bx, "B", TB(t), SB, bx + BW + 40, 1);
      // bumps at the contact wall while heat flows: when an edge particle of A swings into the wall, the wall glows orange there
      const flow = ease(t, T0 - .5, T0 + .5) * Math.min(1, 2.2 * F);
      if (go >= 1 && flow > .01) for (let r = 0; r < ROWS; r++) {
        const p = parts[r * COLS + COLS - 1], a = amp(TA(t)), o = off(p, SA(t), a), hit = flow * Math.max(0, Math.min(1, (o.x / a - .45) / .4));
        if (hit < .02) continue;
        const y = BY + p.y + o.y;
        g.strokeStyle = "rgba(234,88,12," + hit + ")"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(640, Math.max(BY + 6, y - 20)); g.lineTo(640, Math.min(BY + BH - 6, y + 20)); g.stroke(); g.lineCap = "butt";
      }
      // the heat arrow (as in the book's figure) above the contact, A -> B, fading as the temperatures meet
      C.fade(g, ease(t, T0 - .3, T0 + .7) * (1 - ease(t, END - 3, END)), () => {
        const x0 = 548, x1 = 732, hx = 686, y = 80;
        g.beginPath(); g.moveTo(x0, y - 17); g.lineTo(hx, y - 17); g.lineTo(hx, y - 33); g.lineTo(x1, y); g.lineTo(hx, y + 33); g.lineTo(hx, y + 17); g.lineTo(x0, y + 17); g.closePath();
        g.fillStyle = "#f59f00"; g.fill(); g.strokeStyle = "#e67700"; g.lineWidth = 2.5; g.stroke();
        C.text(g, say2(say, "heat", "calor"), 616, y + 1, 25, "#5c3d00");
      });
      // under each object: what its particles are doing
      const under = (cx, l1, l2, col, a) => C.fade(g, a, () => { C.text(g, l1, cx, 406, 28, col, "center", 370); C.text(g, l2, cx, 438, 24, "#5b6770", "center", 370); });
      const p1 = 1 - ease(t, T0 - .4, T0 + .3), p2 = ease(t, T0, T0 + .7) * (1 - ease(t, END - .6, END)), p3 = ease(t, END - .2, END + .6);
      under(ax + BW / 2, say2(say, "hotter", "más caliente"), say2(say, "fast particles", "partículas rápidas"), "#d1495b", p1);
      under(bx + BW / 2, say2(say, "colder", "más frío"), say2(say, "slow particles", "partículas lentas"), "#1d6fa5", p1);
      under(ax + BW / 2, say2(say, "cooling down", "se enfría"), say2(say, "particles slow down", "las partículas se frenan"), "#d1495b", p2);
      under(bx + BW / 2, say2(say, "warming up", "se calienta"), say2(say, "particles speed up", "las partículas se aceleran"), "#1d6fa5", p2);
      C.fade(g, p3, () => C.text(g, say2(say, "same average kinetic energy of the particles", "misma energía cinética promedio de las partículas"), 640, 422, 27, "#805c8c", "center", 820));
      g.restore();
      // the line at the bottom: what is happening now
      C.box(g, 130, 492, 1020, 70, "#f8fafc", "#e2e8f0");
      C.cap(g, t, -1, MOVE + .2, say2(say, "Two objects at different temperatures", "Dos objetos a temperaturas distintas"), 640, 527, 29, "#1f2937", 980);
      C.cap(g, t, MOVE + .2, T0, say2(say, "Put them in contact", "Se ponen en contacto"), 640, 527, 29, "#1f2937", 980);
      C.cap(g, t, T0, END, say2(say, "Heat flows from hotter A to colder B", "El calor fluye de A (más caliente) a B (más frío)"), 640, 527, 29, "#c2410c", 980);
      C.cap(g, t, END, D + 5, say2(say, "Thermal equilibrium: same temperature, heat stops flowing", "Equilibrio térmico: misma temperatura, el calor deja de fluir"), 640, 527, 29, "#166534", 980);
      if (fig) C.fade(g, ease(t, D - .9, D - .05) * .9, () => { g.fillStyle = "#fff"; g.fillRect(0, 0, 1280, 580); });
    }
  });
})();
