// The animation player: play/pause, scrub bar, steps, speed, captions (English/Spanish), and the gallery.
//
// An animation is one file that calls ChemAnim.define(name, {...}) (several animations can share a file: file: "<name>" in index.js):
//   width, height, duration (s), poster (s, shown in the gallery picture)
//   steps: [{t, label: {en, es}, text: {en, es}}]   the first step is at t = 0
//   draw(g, t, say)   draws the picture at time t on a canvas context of width × height; the same t must always give the same picture
//   (ChemAnim has shared drawing tools: panel, water, ion, attraction, atoms, pill, text, arrow, dash, box, ease, fade, drift ...)
//   optional: note {en, es}; data "file.bin" with setup(arrayBuffer)
//   optional: drag(dx, dy, x, y) for a model the reader can turn: called with how far the pointer moved (in picture units) and where
//     the drag started (x, y, or null for the arrow keys, which turn everything); a drag is not a tap, so it does not play or pause
//   optional: still: true for a model that only turns when dragged (no play button; a tap does nothing)
//   optional: loop: true when draw works for any t (figure mode then runs on and on instead of starting over)
//
// Dark mode: inside a Moodle page in dark mode (or with theme=dark) the picture is drawn through a colour map, so every
// animation gets it: backgrounds and panels turn dark, dark text and lines turn light; atoms, orbitals and other coloured
// shapes, and every gradient (shading), keep their colours.
// figure=1 shows only the picture with a play button, then a small pause button while it runs: a moving figure for a book page.
// draw then gets a fourth argument, true, so it can leave out step focus. It starts paused, loops once started,
// and pauses whenever it is off screen.
"use strict";
const ChemAnim = (() => {
  const $ = id => document.getElementById(id), q = new URLSearchParams(location.search), ver = q.get("v") || "";
  const fig = q.get("figure") === "1", lang = /^es/i.test(q.get("lang") || "") ? "es" : "en", say = s => s[lang] || s.en;
  const UI = {
    play: {en: "Play", es: "Reproducir"}, pause: {en: "Pause", es: "Pausa"}, replay: {en: "Play again", es: "Repetir"},
    prev: {en: "Previous step", es: "Paso anterior"}, next: {en: "Next step", es: "Paso siguiente"},
    slow: {en: "Slow motion", es: "Cámara lenta"}, stop: {en: "Pause after each step", es: "Pausar después de cada paso"},
    pos: {en: "Position in the animation", es: "Posición en la animación"}, steps: {en: "Steps", es: "Pasos"},
    all: {en: "All animations", es: "Todas las animaciones"}, gallery: {en: "Chemistry animations", es: "Animaciones de química"},
    pausefig: {en: "Pause the animation", es: "Pausar la animación"}, playfig: {en: "Play the animation", es: "Reproducir la animación"},
    drag: {en: "Drag a model, or use the arrow keys, to turn it.", es: "Arrastra un modelo, o usa las flechas, para girarlo."},
    fail: {en: "This animation could not be loaded. Check the internet connection and open the page again.", es: "No se pudo cargar la animación. Revisa la conexión a internet y vuelve a abrir la página."}
  };
  const defs = {}, S = {t: 0, playing: false, slow: false, stop: false, last: 0, step: -1};
  // ---- dark mode
  const pageDark = () => {
    if (q.get("theme")) return q.get("theme") === "dark";
    try { return window.parent !== window && window.parent.document.documentElement.getAttribute("data-bs-theme") === "dark"; } catch (e) { return false; }
  };
  let dark = pageDark();
  const hsl = str => {                                  // "#rgb", "#rrggbb(aa)", "rgb(a)(...)" → [h, s, l, a] or null
    let r, gg, b, a = 1, m;
    if ((m = /^#([0-9a-f]{3,8})$/i.exec(str))) {
      let h = m[1]; if (h.length <= 4) h = [...h].map(c => c + c).join("");
      [r, gg, b] = [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16)); if (h.length === 8) a = parseInt(h.slice(6, 8), 16) / 255;
    } else if ((m = /^rgba?\(([^)]+)\)$/i.exec(str))) { const v = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat); [r, gg, b] = v; if (v.length > 3) a = v[3]; }
    else if (/^white$/i.test(str)) { r = gg = b = 255; } else if (/^black$/i.test(str)) { r = gg = b = 0; } else return null;
    r /= 255; gg /= 255; b /= 255; const mx = Math.max(r, gg, b), mn = Math.min(r, gg, b), l = (mx + mn) / 2; let h = 0, sat = 0;
    if (mx !== mn) { const d = mx - mn; sat = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (gg - b) / d + (gg < b ? 6 : 0) : mx === gg ? (b - r) / d + 2 : (r - gg) / d + 4; h /= 6; }
    return [h, sat, l, a];
  };
  const css = (h, sat, l, a) => "hsla(" + Math.round(h * 360) + "," + Math.round(sat * 100) + "%," + Math.round(l * 100) + "%," + a + ")";
  const memo = {};
  // kind: "bg" (panels, boxes and other large pale areas), "ink" (text and lines), "shape" (atoms, lobes, particles)
  function darken(str, kind) {
    if (typeof str !== "string") return str;
    const key = kind + str; if (key in memo) return memo[key];
    const c = hsl(str.trim()); let out = str;
    if (c) {
      let [h, sat, l, a] = c;
      if (sat < .08) { h = 210 / 360; sat = Math.max(sat, .12); }   // greys take the page's cool grey
      if (kind === "bg" && l >= .86) out = css(h, Math.min(sat, .35), .13 + (1 - l) * .9, a);
      else if (kind === "halo" && l >= .8 && sat < .5) out = css(h, Math.min(sat, .3), .13 + (1 - l) * .9, a);
      else if ((kind === "ink" || kind === "halo") && l < .58) out = css(h, sat, .92 - l * .45, a);
      else if (kind === "shape" && l < .35 && sat < .3) out = css(h, sat, .8, a);    // near-black dots and nuclei
    }
    return (memo[key] = out);
  }
  const lightness = v => { const c = typeof v === "string" && hsl(v.trim()); return c ? c[2] : .5; };
  // A stand-in for the canvas context that maps colours as they are used. It keeps track of the filled areas drawn so
  // far, so text keeps its own dark colour when it sits on something light (a pale atom, a light card) and turns light
  // on the dark page. g.raw is the real context, for anything that must keep its colours.
  function darkContext(g) {
    let fill = "#000", stroke = "#000", boxy = false, box = null;
    const surfaces = [], W = g.canvas.width;
    const at = (x, y) => { const m = g.getTransform(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; };
    const grow = (x, y, r = 0) => { const [px, py] = at(x, y), m = g.getTransform(), k = r * Math.sqrt(Math.abs(m.a * m.d - m.b * m.c));
      if (!box) box = [px - k, py - k, px + k, py + k]; else { box[0] = Math.min(box[0], px - k); box[1] = Math.min(box[1], py - k); box[2] = Math.max(box[2], px + k); box[3] = Math.max(box[3], py + k); } };
    const large = b => b && b[2] - b[0] > W * .09 && b[3] - b[1] > W * .06;
    const special = {
      beginPath() { boxy = false; box = null; g.beginPath(); },
      moveTo(x, y) { grow(x, y); g.moveTo(x, y); }, lineTo(x, y) { grow(x, y); g.lineTo(x, y); },
      bezierCurveTo(a, b, c, d, x, y) { grow(a, b); grow(c, d); grow(x, y); g.bezierCurveTo(a, b, c, d, x, y); },
      quadraticCurveTo(a, b, x, y) { grow(a, b); grow(x, y); g.quadraticCurveTo(a, b, x, y); },
      arc(x, y, r, ...rest) { grow(x, y, r); g.arc(x, y, r, ...rest); },
      ellipse(x, y, rx, ry, ...rest) { grow(x, y, Math.max(rx, ry)); g.ellipse(x, y, rx, ry, ...rest); },
      rect(x, y, w, h) { boxy = true; grow(x, y); grow(x + w, y + h); g.rect(x, y, w, h); },
      roundRect(x, y, w, h, ...rest) { boxy = true; grow(x, y); grow(x + w, y + h); g.roundRect(x, y, w, h, ...rest); },
      fillRect(x, y, w, h) {
        const c = darken(fill, "bg"); g.fillStyle = c; g.fillRect(x, y, w, h);
        const [ax, ay] = at(x, y), [bx, by] = at(x + w, y + h);
        surfaces.push([Math.min(ax, bx), Math.min(ay, by), Math.max(ax, bx), Math.max(ay, by), g.globalAlpha > .5 ? lightness(c) : -1]);
      },
      fill(...a) {
        const c = darken(fill, boxy || large(box) ? "bg" : "shape"); g.fillStyle = c; g.fill(...a);
        if (box && g.globalAlpha > .5) surfaces.push([...box, typeof c === "string" ? lightness(c) : .6]);
      },
      fillText(t, x, y, ...rest) {
        const [px, py] = at(x, y); let under = .13;
        for (let i = surfaces.length - 1; i >= 0; i--) { const b = surfaces[i]; if (b[4] >= 0 && px >= b[0] && px <= b[2] && py >= b[1] && py <= b[3]) { under = b[4]; break; } }
        g.fillStyle = under > .6 ? fill : darken(fill, "ink"); g.fillText(t, x, y, ...rest);
      },
      stroke(...a) { g.strokeStyle = darken(stroke, "halo"); g.stroke(...a); },
      strokeRect(...a) { g.strokeStyle = darken(stroke, "halo"); g.strokeRect(...a); },
      strokeText(...a) { g.strokeStyle = darken(stroke, "halo"); g.strokeText(...a); }
    };
    return new Proxy(g, {
      get(t, k) { if (k === "raw") return t; if (k in special) return special[k]; if (k === "fillStyle") return fill; if (k === "strokeStyle") return stroke; const v = t[k]; return typeof v === "function" ? v.bind(t) : v; },
      set(t, k, v) { if (k === "fillStyle") fill = v; else if (k === "strokeStyle") stroke = v; else t[k] = v; return true; }
    });
  }

  let A = null, item = null, dirty = true, hold = false;   // hold = stopped at the end of a step

  const file = f => f + (ver ? "?v=" + encodeURIComponent(ver) : "");
  const script = f => new Promise((ok, bad) => { const s = document.createElement("script"); s.src = file(f); s.onload = ok; s.onerror = bad; document.head.appendChild(s); });
  const stepAt = t => { let k = 0; A.steps.forEach((s, i) => { if (t >= s.t - 1e-6) k = i; }); return k; };
  const clock = t => Math.floor(t / 60) + ":" + String(Math.floor(t % 60)).padStart(2, "0");

  function render() {
    const c = $("stage"), r = Math.min(2, Math.max(.75, c.getBoundingClientRect().width * (window.devicePixelRatio || 1) / A.width));
    const w = Math.round(A.width * r), h = Math.round(A.height * r);
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    const g = c.getContext("2d");
    g.setTransform(w / A.width, 0, 0, h / A.height, 0, 0);
    const d = dark ? darkContext(g) : g;
    d.fillStyle = "#fff"; d.fillRect(0, 0, A.width, A.height);
    A.draw(d, S.t, say, fig);
  }
  function controls() {
    const end = S.t >= A.duration, name = say(S.playing ? UI.pause : end ? UI.replay : UI.play);
    $("play").textContent = (S.playing ? "❚❚\uFE0E " : end ? "↺\uFE0E " : "▶\uFE0E ") + name;
    $("big").hidden = S.playing || S.t > 0 || !!A.still;
    if (fig) { const b = $("figbtn"), n = say(S.playing ? UI.pausefig : UI.playfig); b.textContent = S.playing ? "❚❚\uFE0E" : "▶\uFE0E"; b.title = n; b.setAttribute("aria-label", n); b.hidden = !$("big").hidden || !!A.still; }
    $("bar").value = S.t; $("bar").setAttribute("aria-valuetext", clock(S.t) + " / " + clock(A.duration));
    $("bar").style.setProperty("--done", 100 * S.t / A.duration + "%");
    $("time").textContent = clock(S.t) + " / " + clock(A.duration);
    const k = stepAt(S.t);
    $("prev").disabled = S.t <= 0; $("next").disabled = k === A.steps.length - 1;
    if (k !== S.step) {
      S.step = k; $("text").innerHTML = say(A.steps[k].text);
      [...$("steps").children].forEach((b, i) => { b.classList.toggle("on", i === k); if (i === k) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
    }
  }
  function seek(t) { hold = false; S.t = Math.max(0, Math.min(A.duration, t)); dirty = true; controls(); }
  function play(on) {
    if (on && S.t >= A.duration && !fig) S.t = 0;
    if (on && hold) S.t += .002;                       // step over the boundary it stopped at
    hold = false; S.playing = on; dirty = true; controls();
  }
  function jump(d) {                                   // back goes to the start of this step first, then to the one before
    const k = stepAt(S.t), to = d > 0 ? k + 1 : S.t - A.steps[k].t > 1 ? k : k - 1;
    seek(A.steps[Math.max(0, Math.min(A.steps.length - 1, to))].t);
  }
  function frame(now) {
    const dt = Math.min(.1, (now - S.last) / 1000 || 0); S.last = now;
    if (S.playing && fig) {
      S.t += dt; if (!A.loop && S.t >= A.duration) S.t = 0; dirty = true; controls();
    } else if (S.playing) {
      const next = A.steps[stepAt(S.t) + 1];
      S.t += dt * (S.slow ? .4 : 1); dirty = true;
      if (S.stop && next && S.t >= next.t) { S.t = next.t - .001; S.playing = false; hold = true; }
      if (S.t >= A.duration) { S.t = A.duration; S.playing = false; }
      controls();
    }
    if (dirty) { dirty = false; render(); }
    requestAnimationFrame(frame);
  }

  // Inside Moodle: tell the page how tall this is. Only once everything is in place, and more than once,
  // because Safari does not reliably report later size changes of a frame.
  const embedded = window.parent !== window;
  const send = () => window.parent.postMessage({chemsim: "height", h: Math.ceil(document.body.getBoundingClientRect().bottom + window.scrollY)}, "*");
  // The picture takes the height that is left, so the controls and steps are on screen with it.
  // Full screen on a big display also enlarges everything. Inside Moodle the visible height is the page's, less its header.
  function fit() {
    const st = $("stage").parentNode, body = document.body, iw = window.innerWidth; let ih = window.innerHeight;
    if (embedded) { try { ih = window.parent.innerHeight - 80; } catch (e) { return; } }
    body.style.zoom = ""; st.style.width = "";
    if (!A || iw < 600 || fig) return;
    const rest = $(embedded || !A.note ? "foot" : "note").getBoundingClientRect().bottom + window.scrollY - st.getBoundingClientRect().height + 6, ratio = A.width / A.height;
    let z = Math.min(iw / 1180, ih / (rest + 1148 / ratio), 2); if (z < 1.05 || embedded) z = 1;
    if (z > 1) body.style.zoom = z;
    st.style.width = Math.max(420, Math.min(st.parentNode.offsetWidth, (ih / z - rest) * ratio)) + "px";
    dirty = true;
  }
  function size() {
    fit(); window.addEventListener("load", fit);
    let wide = 0; window.addEventListener("resize", () => { if (!embedded || window.innerWidth !== wide) { wide = window.innerWidth; fit(); } });
    if (!embedded) return;
    send(); new ResizeObserver(send).observe(document.body);
    for (const ms of [100, 400, 1000, 2500, 5000]) setTimeout(send, ms);
    for (const e of ["load", "resize", "orientationchange", "pageshow"]) window.addEventListener(e, () => { send(); setTimeout(send, 300); });
  }

  async function open(name) {
    item = window.CHEMANIMS.find(a => a.name === name);
    await script((item.file || name) + ".js"); A = defs[name];
    if (A.data) { const r = await fetch(file(A.data)); if (!r.ok) throw new Error(r.status); A.setup(await r.arrayBuffer()); }
    document.title = $("title").textContent = say(item.title); $("title").hidden = q.get("title") === "0";
    $("stage").setAttribute("aria-label", say(item.title) + ". " + say(item.about));
    $("stage").style.aspectRatio = A.width + " / " + A.height;
    $("bar").max = A.duration; $("bar").setAttribute("aria-label", say(UI.pos));
    $("big").setAttribute("aria-label", say(UI.play)); $("steps").setAttribute("aria-label", say(UI.steps));
    for (const b of ["prev", "next"]) { $(b).title = say(UI[b]); $(b).setAttribute("aria-label", say(UI[b])); }
    $("slow").textContent = say(UI.slow); $("stoplabel").textContent = say(UI.stop);
    $("note").textContent = A.note ? say(A.note) : "";
    A.steps.forEach((s, i) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = (i + 1) + ". " + say(s.label);
      b.onclick = () => seek(s.t); $("steps").appendChild(b);
      if (i) { const m = document.createElement("i"); m.style.left = 100 * s.t / A.duration + "%"; $("marks").appendChild(m); }
    });
    // room for the longest caption, so the page does not jump
    const room = () => { const p = $("text"), now = p.innerHTML; let h = 0; p.style.minHeight = ""; for (const s of A.steps) { p.innerHTML = say(s.text); h = Math.max(h, p.offsetHeight); } p.innerHTML = now; p.style.minHeight = h + "px"; };
    $("play").onclick = $("big").onclick = () => play(!S.playing); $("stage").onclick = tap(() => play(!S.playing));
    $("prev").onclick = () => jump(-1); $("next").onclick = () => jump(1);
    $("bar").oninput = () => seek(+$("bar").value);
    $("slow").onclick = () => { S.slow = !S.slow; $("slow").classList.toggle("on", S.slow); $("slow").setAttribute("aria-pressed", S.slow); };
    $("stop").onchange = () => { S.stop = $("stop").checked; };
    if (A.drag) dragging();
    const theme = () => { document.body.classList.toggle("dark", dark); document.documentElement.style.colorScheme = dark ? "dark" : "light"; };
    theme();
    try {   // follow the page when the reader switches between light and dark
      if (window.parent !== window && !q.get("theme")) new window.parent.MutationObserver(() => { const now = pageDark(); if (now !== dark) { dark = now; theme(); dirty = true; } })
        .observe(window.parent.document.documentElement, {attributes: true, attributeFilter: ["data-bs-theme"]});
    } catch (e) { /* not allowed to look at the page: stay light */ }
    document.addEventListener("keydown", e => {
      if (/^(BUTTON|INPUT|A)$/.test(e.target.tagName)) return;
      if (A.drag && /^Arrow/.test(e.key)) {
        e.preventDefault(); const k = {ArrowLeft: [-25, 0], ArrowRight: [25, 0], ArrowUp: [0, -15], ArrowDown: [0, 15]}[e.key];
        A.drag(k[0], k[1], null, null); dirty = true; return;
      }
      if (e.key === " " && !A.still) { e.preventDefault(); play(!S.playing); }
      if (e.key === "ArrowRight") jump(1);
      if (e.key === "ArrowLeft") jump(-1);
    });
    document.addEventListener("visibilitychange", () => { if (document.hidden) play(false); });
    if (fig) figure();
    $("player").hidden = false; controls(); room();
    let wide = window.innerWidth;
    window.addEventListener("resize", () => { dirty = true; if (window.innerWidth !== wide) { wide = window.innerWidth; room(); } });
    requestAnimationFrame(frame);
  }
  // a model the reader turns: drag on the picture (a horizontal swipe on a touch screen; vertical swipes still scroll the page)
  let dragged = false;
  function dragging() {
    const c = $("stage"); let last = null, moved = 0;
    c.style.touchAction = "pan-y"; c.style.cursor = "grab"; c.tabIndex = 0;
    c.setAttribute("aria-label", c.getAttribute("aria-label") + " " + say(UI.drag));
    const pos = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * A.width / r.width, (e.clientY - r.top) * A.height / r.height]; };
    c.addEventListener("pointerdown", e => { last = pos(e); last.push(last[0], last[1]); moved = 0; dragged = false; c.style.cursor = "grabbing"; try { c.setPointerCapture(e.pointerId); } catch (x) {} });
    c.addEventListener("pointermove", e => {
      if (!last) return; const p = pos(e), dx = p[0] - last[0], dy = e.pointerType === "touch" ? 0 : p[1] - last[1];
      moved += Math.abs(dx) + Math.abs(dy); if (moved > 8) dragged = true;
      A.drag(dx, dy, last[2], last[3]); last = [p[0], p[1], last[2], last[3]]; dirty = true;
    });
    const end = () => { last = null; c.style.cursor = "grab"; };
    c.addEventListener("pointerup", end); c.addEventListener("pointercancel", end);
  }
  const tap = f => () => { if (dragged) { dragged = false; return; } f(); };
  // figure mode: plays while wanted, on screen and in a visible tab
  function figure() {
    document.body.classList.add("fig");
    if (A.still) { $("stage").onclick = null; $("stage").style.cursor = "grab"; return; }
    let want = false, seen = true;   // starts paused: the reader chooses when to watch
    const sync = () => { const on = want && seen && !document.hidden; if (on !== S.playing) play(on); };
    const toggle = () => { want = !S.playing; if (want) seen = true; sync(); };
    $("play").onclick = $("big").onclick = $("figbtn").onclick = toggle; $("stage").onclick = tap(toggle);
    document.addEventListener("visibilitychange", sync);
    if (window.IntersectionObserver) new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; sync(); }).observe($("stage"));
    sync();
  }
  function gallery() {
    document.title = $("title").textContent = say(UI.gallery); $("title").hidden = q.get("title") === "0";
    for (const a of window.CHEMANIMS) {
      const p = new URLSearchParams(q); p.set("anim", a.name); p.set("gallery", "1"); p.delete("title");
      const card = document.createElement("a"); card.href = "?" + p;
      const img = document.createElement("img"); img.src = file(a.name + ".jpg"); img.alt = "";
      const b = document.createElement("b"); b.textContent = say(a.title);
      const s = document.createElement("span"); s.textContent = say(a.about);
      card.append(img, b, s); $("gallery").appendChild(card);
    }
    $("gallery").hidden = false;
  }

  // ---- shared particles: 14 px = 1 angstrom; d = distance from an ion to the oxygen of its water
  const IONS = {
    Na: {q: 1, r: 14, d: 34, label: "Na⁺", col: "#8b5cf6", size: 12}, Ag: {q: 1, r: 15, d: 36, label: "Ag⁺", col: "#64748b", size: 12},
    Cl: {q: -1, r: 25, d: 46, label: "Cl⁻", col: "#22c55e", size: 16}
  };
  const RO = 11, RH = 7.5, HALF = 52.25 * Math.PI / 180;
  const ball = (g, x, y, r, fill, edge) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fill; g.fill(); if (edge) { g.strokeStyle = edge; g.lineWidth = 1; g.stroke(); } };
  const mark = (g, s, x, y, size, col) => { g = g.raw || g; g.textAlign = "center"; g.textBaseline = "middle"; g.font = "bold " + size + "px Arial"; g.fillStyle = col; g.fillText(s, x, y + size * .04); };
  const hyd = (w, s) => ({x: w.x + 13.5 * Math.cos(w.a + s * HALF), y: w.y + 13.5 * Math.sin(w.a + s * HALF)});

  return {
    IONS, ball, mark,
    // one water molecule {x, y, a}: a = direction from the oxygen to the hydrogen side; zoom also labels the hydrogens
    water(g, w, zoom) {
      const h = [hyd(w, -1), hyd(w, 1)];
      for (const p of h) ball(g, p.x, p.y, RH, "#fff", "#64748b");
      ball(g, w.x, w.y, RO, "#ef4444", "#7f1d1d");
      if (zoom) for (const p of h) mark(g, "δ+", w.x + (p.x - w.x) * 1.18, w.y + (p.y - w.y) * 1.18, 7, "#1e3a8a");
      mark(g, "δ−", w.x, w.y, zoom ? 9 : 10, "#fff");
    },
    ion(g, i) { const k = IONS[i.type]; ball(g, i.x, i.y, k.r, k.col, "#1f2937"); mark(g, k.label, i.x, i.y, k.size, "#fff"); },
    // dashed attraction lines between an ion {type, x, y} and the side of a water molecule that faces it
    attraction(g, i, w, zoom) {
      const k = IONS[i.type]; g.strokeStyle = "#ea580c"; g.lineWidth = zoom ? 1.6 : 2; g.setLineDash([3, 2.5]);
      for (const [p, r] of k.q > 0 ? [[w, RO]] : [[hyd(w, -1), RH], [hyd(w, 1), RH]]) {
        const d = Math.hypot(p.x - i.x, p.y - i.y), x = (p.x - i.x) / d, y = (p.y - i.y) / d;
        g.beginPath(); g.moveTo(i.x + x * (k.r - 2), i.y + y * (k.r - 2)); g.lineTo(p.x - x * (r - 2), p.y - y * (r - 2)); g.stroke();
      }
      g.setLineDash([]);
    },
    define(name, def) { defs[name] = def; },
    // ---- small kit: everything here depends only on its arguments, so a picture is the same every time
    // 0 before a, 1 after b, smooth in between
    ease(t, a, b) { const u = Math.max(0, Math.min(1, (t - a) / (b - a))); return u * u * (3 - 2 * u); },
    // a fixed "random" number 0..1 for a whole number n
    hash(n) { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); },
    // gentle wandering around a home position
    drift(n, t, amp) { const p = n * 2.399; return {x: amp * (.6 * Math.sin(t * (.7 + n % 5 * .09) + p) + .4 * Math.sin(t * (1.3 + n % 3 * .15) + 2 * p)), y: amp * (.6 * Math.cos(t * (.8 + n % 4 * .1) + 1.7 * p) + .4 * Math.sin(t * (1.1 + n % 7 * .07) + p))}; },
    fade(g, a, draw) { if (a <= 0) return; const old = g.globalAlpha; g.globalAlpha = old * Math.min(1, a); draw(); g.globalAlpha = old; },
    // text: align left/center/right, w = widest it may be
    text(g, s, x, y, size = 22, col = "#1f2937", align = "center", w) { g.textAlign = align; g.textBaseline = "middle"; g.font = "bold " + size + "px Arial"; g.fillStyle = col; if (w) g.fillText(s, x, y, w); else g.fillText(s, x, y); },
    arrow(g, x1, y1, x2, y2, col = "#1f2937", w = 4) {
      const a = Math.atan2(y2 - y1, x2 - x1), h = w * 3.2; if (Math.hypot(x2 - x1, y2 - y1) < h) return;
      g.strokeStyle = g.fillStyle = col; g.lineWidth = w; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2 - h * .8 * Math.cos(a), y2 - h * .8 * Math.sin(a)); g.stroke();
      g.beginPath(); g.moveTo(x2, y2); for (const s of [-1, 1]) g.lineTo(x2 - h * Math.cos(a + s * .45), y2 - h * Math.sin(a + s * .45)); g.fill();
    },
    dash(g, x1, y1, x2, y2, col = "#ea580c", w = 3, d = [6, 5]) { g.strokeStyle = col; g.lineWidth = w; g.setLineDash(d); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.setLineDash([]); },
    box(g, x, y, w, h, fill, edge) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 10) : g.rect(x, y, w, h); g.fillStyle = fill; g.fill(); if (edge) { g.strokeStyle = edge; g.lineWidth = 2.5; g.stroke(); } },
    // space-filling atoms: [element, x, y] around (x, y), turned by a, enlarged by k
    ELEMENTS: {H: ["#ffffff", "#64748b", "#1f2937", 12], O: ["#ef4444", "#7f1d1d", "#fff", 18], C: ["#475569", "#0f172a", "#fff", 19], N: ["#2563eb", "#1e3a8a", "#fff", 18], Cl: ["#22c55e", "#166534", "#fff", 25], F: ["#bef264", "#4d7c0f", "#1f2937", 17]},
    atoms(g, list, x = 0, y = 0, a = 0, k = 1) {
      const c = Math.cos(a), s = Math.sin(a), P = list.map(([e, dx, dy]) => [this.ELEMENTS[e], x + k * (dx * c - dy * s), y + k * (dx * s + dy * c), e]);
      for (const [E, px, py] of P) ball(g, px, py, E[3] * k, E[0], E[1]);
      for (const [E, px, py, e] of P) mark(g, e, px, py, E[3] * k * (e.length > 1 ? 1 : 1.15), E[2]);
    },
    // a named particle in a rounded label, such as CH3COOH
    pill(g, s, x, y, fill, col = "#fff", size = 15) { g.font = "bold " + size + "px Arial"; const w = g.measureText(s).width + size; this.box(g, x - w / 2, y - size * .85, w, size * 1.7, fill, "#1f2937"); mark(g, s, x, y, size, col); },
    bg(g, w, h, col = "#f8fafc") { g.fillStyle = col; g.fillRect(0, 0, w, h); },
    // a named ball, such as Zn2+
    chip(g, s, x, y, r, fill, edge = "#1f2937", col = "#fff") { ball(g, x, y, r, fill, edge); mark(g, s, x, y, r * (s.length > 3 ? .7 : s.length > 2 ? .82 : .95), col); },
    // a colored box with a heading and one or two lines, fading in
    card(g, a, x, y, w, h, fill, col, head, line, sub) { this.fade(g, a, () => { this.box(g, x, y, w, h, fill); const n = 1 + !!line + !!sub, at = i => y + h * (i + .75) / (n + .5); this.text(g, head, x + w / 2, at(0), 22, col, "center", w - 20); if (line) this.text(g, line, x + w / 2, at(1), 25, "#1f2937", "center", w - 20); if (sub) this.text(g, sub, x + w / 2, at(2), 21, "#475569", "center", w - 20); }); },
    // text shown only from time a to time b
    cap(g, t, a, b, s, x, y, size = 25, col = "#1f2937", w = 600) { this.fade(g, this.ease(t, a, a + .7) * (1 - this.ease(t, b - .6, b)), () => this.text(g, s, x, y, size, col, "center", w)); },
    beaker(g, x, y, w, h, level, fill) { g.fillStyle = fill; g.fillRect(x, level, w, y + h - level); g.strokeStyle = "#64748b"; g.lineWidth = 6; g.lineJoin = "round"; g.beginPath(); g.moveTo(x - 3, y); g.lineTo(x - 3, y + h + 3); g.lineTo(x + w + 3, y + h + 3); g.lineTo(x + w + 3, y); g.stroke(); },
    // position along [[time, x, y], ...], easing from each point to the next
    key(t, K) { let i = 0; while (i < K.length - 1 && t >= K[i + 1][0]) i++; if (i === K.length - 1 || t <= K[0][0]) return [K[i][1], K[i][2]]; const s = this.ease(t, K[i][0], K[i + 1][0]); return [K[i][1] + (K[i + 1][1] - K[i][1]) * s, K[i][2] + (K[i + 1][2] - K[i][2]) * s]; },
    // an orbital lobe that starts at x, y and points along angle a
    lobe(g, x, y, a, len, wide, fill, edge) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(len * .4, -wide * .9, len, -wide * 1.7, len, 0); g.bezierCurveTo(len, wide * 1.7, len * .4, wide * .9, 0, 0); g.fillStyle = fill; g.fill(); g.strokeStyle = edge; g.lineWidth = 2; g.stroke(); g.restore(); },
    // ---- 3D-looking orbitals: shaded so they read as solid shapes
    mix(hex, f) { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)).map(v => f > 0 ? v + (255 - v) * f : v * (1 + f)); return "rgb(" + c.map(Math.round) + ")"; },
    // a shaded sphere (an s orbital, a nucleus)
    orb(g, x, y, r, col, edge) {
      const gr = g.createRadialGradient(x - r * .35, y - r * .4, r * .05, x - r * .1, y - r * .1, r * 1.15);
      gr.addColorStop(0, this.mix(col, .7)); gr.addColorStop(.5, col); gr.addColorStop(1, this.mix(col, -.35));
      g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = gr; g.fill(); if (edge) { g.strokeStyle = edge; g.lineWidth = 1.5; g.stroke(); }
    },
    // an orbital lobe from (x, y) along the screen direction (ux, uy); pl = how much of it lies across the screen
    // (1 = side on, 0 = pointing straight at the viewer), so a lobe turned toward you gets shorter and rounder, as a real one does
    lobe3d(g, x, y, ux, uy, pl, len, wide, col, edge) {
      const n = Math.hypot(ux, uy); if (n > 1e-6) { ux /= n; uy /= n; } else { ux = 1; uy = 0; }
      pl = Math.max(0, Math.min(1, pl));
      const back = wide * (1 - pl) * .9, L = len * pl + back + wide * .9 * (1 - pl), w = wide * (1 + .12 * (1 - pl));
      g.save(); g.translate(x - ux * back, y - uy * back); g.rotate(Math.atan2(uy, ux));
      g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(L * .4 * pl + L * .05, -w * (.9 + .5 * (1 - pl)), L, -w * 1.7, L, 0); g.bezierCurveTo(L, w * 1.7, L * .4 * pl + L * .05, w * (.9 + .5 * (1 - pl)), 0, 0);
      const bx = L * .68, gr = g.createRadialGradient(bx - w * .1, -w * .55, w * .1, bx - L * .08, -w * .15, Math.max(L * .62, w * 1.5));
      gr.addColorStop(0, this.mix(col, .72)); gr.addColorStop(.45, col); gr.addColorStop(1, this.mix(col, -.3));
      g.fillStyle = gr; g.fill(); g.strokeStyle = edge; g.lineWidth = 1.8; g.stroke(); g.restore();
    },
    // a clipped, rounded picture area with its own origin
    panel(g, x, y, w, h, draw) { g.save(); g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, 10) : g.rect(x, y, w, h); g.clip(); g.translate(x, y); draw(); g.restore(); },
    async start() {
      document.documentElement.lang = lang;
      const bar = document.body.firstElementChild;     // full screen: the title goes into the "Back to FHSChem" bar, to save height
      if (bar.style.position === "sticky") { bar.appendChild($("title")); $("title").style.cssText = "color:#fff;margin:0;font-size:18px"; }
      try {
        await script("index.js");
        const name = q.get("anim") || "";
        if (q.get("gallery") === "1") {
          const p = new URLSearchParams(q); p.delete("anim"); p.delete("gallery");
          $("all").href = "?" + p; $("all").textContent = "← " + say(UI.all); $("all").hidden = false;
        }
        if (window.CHEMANIMS.some(a => a.name === name)) await open(name); else gallery();
      } catch (e) { $("title").textContent = say(UI.fail); $("title").hidden = false; }
      size();
    }
  };
})();
