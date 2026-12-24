// 互動圖共用的小工具：控制項、座標軸、拖曳與表格。
const P = (() => {
  const root = document.getElementById("widget");
  const make = (tag, cls, parent) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (parent) parent.append(el);
    return el;
  };
  const controls = make("div", "controls", root);
  const stages = make("div", "stages", root);
  const info = make("div", "readout", root);
  info.setAttribute("aria-live", "polite");
  let draw = () => {};
  const all = [];
  let palette = {};  // 每次重畫前清空，深淺色切換時才會更新
  const color = (name) => (palette[name] ??= getComputedStyle(document.documentElement).getPropertyValue(`--${name}`).trim());
  const redraw = () => { palette = {}; all.forEach((s) => s.reset()); draw(); };
  const digits = (step) => (String(step).split(".")[1] || "").length;

  function slider(label, min, max, step, value, onInput) {
    const box = make("label", "", controls), row = make("span", "", box);
    row.textContent = `${label} `;
    const out = make("output", "", row), input = make("input", "", box);
    Object.assign(input, { type: "range", min, max, step, value });
    const show = () => { out.textContent = (+input.value).toFixed(digits(step)); };
    show();
    input.addEventListener("input", () => { show(); if (onInput) onInput(+input.value); redraw(); });
    return { get v() { return +input.value; }, set v(x) { input.value = x; show(); }, input };
  }
  function select(label, options, onChange) {
    const box = make("label", "", controls);
    box.append(label);
    const el = make("select", "", box);
    options.forEach(([value, text]) => { const o = make("option", "", el); o.value = value; o.textContent = text; });
    el.addEventListener("change", () => { if (onChange) onChange(el.value); redraw(); });
    return { get v() { return el.value; }, set v(x) { el.value = x; } };
  }
  function check(label, value, onChange) {
    const box = make("label", "inline", controls), el = make("input", "", box);
    el.type = "checkbox"; el.checked = value;
    box.append(label);
    el.addEventListener("change", () => { if (onChange) onChange(el.checked); redraw(); });
    return { get v() { return el.checked; } };
  }
  function button(label, onClick) {
    const el = make("button", "", controls);
    el.type = "button"; el.textContent = label;
    el.addEventListener("click", () => { onClick(); redraw(); });
    return el;
  }

  // 一張有數學座標的畫布。equal 為 true 時，兩軸比例相同。
  function stage({ title, x = [-5, 5], y = [-5, 5], ratio = 1, equal = false, pad = 0, label }) {
    const box = make("div", "stage", stages);
    if (title) make("h4", "", box).textContent = title;
    const canvas = make("canvas", "", box), ctx = canvas.getContext("2d");
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", label || title);
    const s = { canvas, ctx, x, y, w: 0, h: 0 };
    s.reset = () => {
      const scale = devicePixelRatio || 1;
      s.w = canvas.clientWidth || 300; s.h = Math.round(s.w * ratio);
      canvas.style.height = `${s.h}px`;
      canvas.width = Math.round(s.w * scale); canvas.height = Math.round(s.h * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.fillStyle = color("bg"); ctx.fillRect(0, 0, s.w, s.h);
      ctx.font = "13px system-ui, sans-serif"; ctx.lineJoin = "round"; ctx.lineCap = "round";
    };
    const left = pad ? 44 : 0, bottom = pad ? 28 : 0, top = pad ? 10 : 0, right = pad ? 12 : 0;
    s.X = (v) => left + ((v - s.x[0]) / (s.x[1] - s.x[0])) * (s.w - left - right);
    s.Y = (v) => s.h - bottom - ((v - s.y[0]) / (s.y[1] - s.y[0])) * (s.h - bottom - top);
    s.inv = (px, py) => [
      s.x[0] + ((px - left) / (s.w - left - right)) * (s.x[1] - s.x[0]),
      s.y[0] + ((s.h - bottom - py) / (s.h - bottom - top)) * (s.y[1] - s.y[0]),
    ];
    s.line = (points, stroke, width = 2, dash = []) => {
      ctx.beginPath();
      let pen = false;
      points.forEach(([a, b]) => {
        if (!Number.isFinite(a) || !Number.isFinite(b)) { pen = false; return; }
        const px = Math.max(-1e4, Math.min(1e4, s.X(a))), py = Math.max(-1e4, Math.min(1e4, s.Y(b)));
        if (pen) ctx.lineTo(px, py); else ctx.moveTo(px, py);
        pen = true;
      });
      ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.setLineDash(dash); ctx.stroke(); ctx.setLineDash([]);
    };
    s.fill = (points, fill, alpha = 0.2) => {
      ctx.beginPath(); points.forEach(([a, b]) => ctx.lineTo(s.X(a), s.Y(b)));
      ctx.globalAlpha = alpha; ctx.fillStyle = fill; ctx.fill(); ctx.globalAlpha = 1;
    };
    s.dot = (a, b, fill, r = 5) => {
      ctx.beginPath(); ctx.arc(s.X(a), s.Y(b), r, 0, 7);
      ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = color("bg"); ctx.lineWidth = 2; ctx.stroke();
    };
    s.arrow = (a, b, c, d, stroke, width = 3) => {
      const x1 = s.X(a), y1 = s.Y(b), x2 = s.X(c), y2 = s.Y(d), t = Math.atan2(y2 - y1, x2 - x1);
      if (Math.hypot(x2 - x1, y2 - y1) < 2) return;
      ctx.strokeStyle = ctx.fillStyle = stroke; ctx.lineWidth = width;
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - 8 * Math.cos(t), y2 - 8 * Math.sin(t)); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - 12 * Math.cos(t - 0.42), y2 - 12 * Math.sin(t - 0.42));
      ctx.lineTo(x2 - 12 * Math.cos(t + 0.42), y2 - 12 * Math.sin(t + 0.42)); ctx.fill();
    };
    s.text = (value, a, b, { dx = 0, dy = 0, align = "left", ink = "ink", font } = {}) => {
      ctx.save(); if (font) ctx.font = font;
      ctx.fillStyle = color(ink); ctx.textAlign = align; ctx.textBaseline = "middle";
      ctx.fillText(value, s.X(a) + dx, s.Y(b) + dy); ctx.restore();
    };
    s.grid = (step = 1) => {
      for (let v = Math.ceil(s.x[0] / step) * step; v <= s.x[1]; v += step)
        s.line([[v, s.y[0]], [v, s.y[1]]], color(Math.abs(v) < 1e-9 ? "line" : "grid"), Math.abs(v) < 1e-9 ? 1.5 : 1);
      for (let v = Math.ceil(s.y[0] / step) * step; v <= s.y[1]; v += step)
        s.line([[s.x[0], v], [s.x[1], v]], color(Math.abs(v) < 1e-9 ? "line" : "grid"), Math.abs(v) < 1e-9 ? 1.5 : 1);
    };
    s.axes = (xs, ys, xName = "", fy = (v) => v, fx = (v) => v) => {
      xs.forEach((v) => { s.line([[v, s.y[0]], [v, s.y[1]]], color("grid"), 1); s.text(fx(v), v, s.y[0], { dy: 14, align: "center", ink: "muted" }); });
      ys.forEach((v) => { s.line([[s.x[0], v], [s.x[1], v]], color("grid"), 1); s.text(fy(v), s.x[0], v, { dx: -6, align: "right", ink: "muted" }); });
      if (xName) s.text(xName, s.x[1], s.y[0], { dy: -10, dx: -2, align: "right", ink: "muted" });
    };
    s.legend = (items) => {
      if (!s.key) s.key = make("div", "legend", box);
      s.key.replaceChildren(...items.map(([name, c]) => {
        const span = make("span"), i = make("i", "", span); i.style.background = color(c); span.append(name); return span;
      }));
    };
    // points：[{x, y}]。可用滑鼠、觸控，或方向鍵移動；Enter 換下一個點。
    s.drag = (points, onMove) => {
      canvas.classList.add("live"); canvas.tabIndex = 0;
      canvas.setAttribute("aria-label", `${label || title}。可拖曳，或用方向鍵移動，按 Enter 換下一個點。`);
      let active = 0, down = false;
      const move = (p, a, b) => {
        p.x = Math.min(s.x[1], Math.max(s.x[0], a)); p.y = Math.min(s.y[1], Math.max(s.y[0], b));
        if (onMove) onMove(p); redraw();
      };
      const at = (e) => { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
      canvas.addEventListener("pointerdown", (e) => {
        const [px, py] = at(e);
        const far = points.map((p) => Math.hypot(s.X(p.x) - px, s.Y(p.y) - py));
        active = far.indexOf(Math.min(...far));
        down = true; canvas.setPointerCapture(e.pointerId); move(points[active], ...s.inv(px, py));
      });
      canvas.addEventListener("pointermove", (e) => { if (down) move(points[active], ...s.inv(...at(e))); });
      ["pointerup", "pointercancel"].forEach((n) => canvas.addEventListener(n, () => { down = false; }));
      canvas.addEventListener("keydown", (e) => {
        const step = (s.x[1] - s.x[0]) / 50, d = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[e.key];
        if (e.key === "Enter") active = (active + 1) % points.length;
        else if (d) { e.preventDefault(); const p = points[active]; move(p, p.x + d[0], p.y + d[1]); }
      });
    };
    all.push(s);
    return s;
  }

  // 固定種子的亂數，重新整理後結果相同
  function random(seed) {
    let a = seed >>> 0;
    const u = () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
    const n = () => Math.sqrt(-2 * Math.log(1 - u())) * Math.cos(2 * Math.PI * u());
    return { u, n };
  }
  const f = (v, d = 2) => (Number.isFinite(v) ? (Math.abs(v) < 0.5 * 10 ** -d ? 0 : v).toFixed(d) : "∞");
  const say = (html) => { info.innerHTML = html; };
  const start = (fn) => {
    draw = fn; redraw();
    let timer; addEventListener("resize", () => { clearTimeout(timer); timer = setTimeout(redraw, 60); });
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", redraw);
  };
  const range = (n, fn) => Array.from({ length: n }, (_, i) => fn(i));
  return { root, controls, stages, make, slider, select, check, button, stage, color, redraw, random, f, say, start, range };
})();
