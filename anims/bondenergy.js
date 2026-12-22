// H2 + Cl2 -> 2 HCl: breaking bonds takes energy in, forming bonds gives energy off.
"use strict";
ChemAnim.define("bondenergy", {
  width: 1280, height: 592, duration: 46, BR: 8, FO: 20, SUM: 33,
  note: {en: "Energies are for 1 mol of H₂ and 1 mol of Cl₂. Real molecules do not come completely apart first, but the energy totals work out the same (Hess's law).", es: "Las energías son para 1 mol de H₂ y 1 mol de Cl₂. Las moléculas reales no se separan por completo primero, pero la energía total es la misma (ley de Hess)."},
  steps: [
    {t: 0, label: {en: "Before", es: "Antes"}, text: {en: "One H₂ and one Cl₂ are about to become two HCl. To get there, the <b>old bonds have to break</b> and <b>new bonds have to form</b>.", es: "Un H₂ y un Cl₂ van a formar dos HCl. Para eso, los <b>enlaces viejos tienen que romperse</b> y <b>formarse enlaces nuevos</b>."}},
    {t: 8, label: {en: "Break: energy in", es: "Romper: entra energía"}, text: {en: "The atoms in a bond attract each other. Pulling them apart <b>always takes energy</b>. Breaking bonds is <b>endothermic</b>, so the energy goes up.", es: "Los átomos de un enlace se atraen. Separarlos <b>siempre requiere energía</b>. Romper enlaces es <b>endotérmico</b>, así que la energía sube."}},
    {t: 20, label: {en: "Form: energy out", es: "Formar: sale energía"}, text: {en: "When H and Cl come together and bond, energy is <b>given off</b>. Forming bonds is always <b>exothermic</b>, so the energy goes down.", es: "Cuando H y Cl se juntan y se enlazan, se <b>libera</b> energía. Formar enlaces siempre es <b>exotérmico</b>, así que la energía baja."}},
    {t: 33, label: {en: "Total", es: "Total"}, text: {en: "More energy came out (862 kJ) than went in (678 kJ), so the reaction is <b>exothermic</b> overall. Bonds do <b>not</b> store energy that comes out when they break.", es: "Salió más energía (862 kJ) de la que entró (678 kJ), así que la reacción es <b>exotérmica</b> en total. Los enlaces <b>no</b> guardan energía que sale al romperse."}}
  ],
  draw(g, t, say) {
    const C = ChemAnim, ease = C.ease, a = ease(t, this.BR + 1.5, this.BR + 4), b = ease(t, this.BR + 6, this.BR + 8.5), c = ease(t, this.FO + 1.5, this.FO + 4), d = ease(t, this.FO + 6, this.FO + 8.5), mix = (p, q, s) => p + (q - p) * s, w = n => C.drift(n, t, 5);
    C.panel(g, 0, 0, 640, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 640, 592); C.text(g, "H₂ + Cl₂ → 2 HCl", 320, 38, 34);
      const h1 = [mix(mix(299, 150, a), 172, c), mix(mix(180, 180, a), 262, c)], h2 = [mix(mix(343, 490, a), 468, d), mix(180, 262, d)], l1 = [mix(mix(278, 160, b), 172, c), mix(mix(400, 410, b), 324, c)], l2 = [mix(mix(362, 480, b), 468, d), mix(mix(400, 410, b), 324, d)];
      const glow = (s, x, y, col) => { const q = Math.sin(Math.PI * s); if (q > .05) C.fade(g, q * .9, () => C.ball(g, x, y, 105, col)); }; glow(a, 320, 180, "#fed7aa"); glow(b, 320, 400, "#fed7aa"); glow(c, 172, 300, "#bbf7d0"); glow(d, 468, 300, "#bbf7d0");
      const A = [["Cl", ...l1, 1], ["Cl", ...l2, b < .5 ? 1 : 2], ["H", ...h1, c > .5 ? 1 : 3], ["H", ...h2, d > .5 ? 2 : a < .5 ? 3 : 4]]; for (const [e, x, y, n] of A) { const v = w(n); C.atoms(g, [[e, 0, 0]], x + v.x, y + v.y, 0, 2); }
      const tag = (s, on, x, y, col) => C.fade(g, on, () => C.text(g, s, x, y, 25, col, "center", 300)), win = (s0, s1) => ease(t, s0, s0 + .6) * (1 - ease(t, s1, s1 + .6));
      tag("H₂", 1 - a, 320, 122, "#475569"); tag("Cl₂", 1 - b, 320, 480, "#475569"); tag("HCl", c, 172, 412, "#166534"); tag("HCl", d, 468, 412, "#166534");
      tag(say({en: "+436 kJ in", es: "+436 kJ entran"}), win(this.BR + 1.5, this.BR + 5.5), 320, 244, "#c2410c"); tag(say({en: "+242 kJ in", es: "+242 kJ entran"}), win(this.BR + 6, this.FO), 320, 330, "#c2410c");
      tag(say({en: "431 kJ out", es: "431 kJ salen"}), win(this.FO + 2.5, 99), 172, 196, "#166534"); tag(say({en: "431 kJ out", es: "431 kJ salen"}), win(this.FO + 7, 99), 468, 196, "#166534");
      C.fade(g, ease(t, this.SUM, this.SUM + 1), () => { C.box(g, 30, 480, 580, 90, "#dcfce7"); C.text(g, "ΔH = 436 + 242 − 2(431)", 320, 506, 27); C.text(g, "ΔH = −184 kJ", 320, 544, 30, "#166534"); });
    });
    C.panel(g, 660, 0, 620, 592, () => {
      g.fillStyle = "#f8fafc"; g.fillRect(0, 0, 620, 592); C.text(g, say({en: "Energy", es: "Energía"}), 310, 30, 27); C.arrow(g, 34, 565, 34, 50, "#475569", 4);
      const k = .46, base = 420, Y = E => base - E * k, L = [0, 436, 678, 247, -184], P = [a, b, c, d], bar = (x, y, s, al) => C.fade(g, al, () => { g.fillStyle = "#1f2937"; g.fillRect(x, y - 3, 100, 6); if (s) C.text(g, s, x + 50, y + 26, 22); });
      bar(54, Y(0), "H₂ + Cl₂", 1); for (let i = 0; i < 4; i++) { const x = 118 + (i + 1) * 92 - 30, s = P[i], y = Y(L[i]) + (Y(L[i + 1]) - Y(L[i])) * s, up = i < 2; if (s > .02) { C.dash(g, 154 + i * 98, Y(L[i]), x + 70, Y(L[i]), "#94a3b8", 2); C.arrow(g, x + 8, Y(L[i]), x + 8, y, up ? "#ea580c" : "#16a34a", 13); C.fade(g, ease(s, .5, 1), () => C.text(g, (up ? "+" : "−") + [436, 242, 431, 431][i], x + 48, (Y(L[i]) + Y(L[i + 1])) / 2 - (i === 3 ? 35 : 0), 23, up ? "#c2410c" : "#166534")); } }
      C.fade(g, ease(b, .8, 1), () => C.text(g, say({en: "4 separate atoms: 2 H + 2 Cl", es: "4 átomos separados: 2 H + 2 Cl"}), 330, 82, 23, "#475569", "center", 480)); bar(500, Y(-184), "2 HCl", ease(d, .8, 1));
      C.fade(g, ease(t, this.SUM, this.SUM + 1), () => { C.dash(g, 154, Y(0), 590, Y(0), "#1f2937", 2); C.arrow(g, 578, Y(0), 578, Y(-184) - 5, "#166534", 7); C.text(g, "ΔH", 540, Y(-92), 28, "#166534"); C.text(g, say({en: "more out than in", es: "sale más de lo que entra"}), 250, 545, 25, "#166534", "center", 400); });
    });
  }
});
