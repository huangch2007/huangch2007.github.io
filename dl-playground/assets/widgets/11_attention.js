(() => {
  const T = P.slider("溫度", 0.1, 5, 0.1, 1), scaled = P.check("除以 √d（d = 2）", true);
  const s = P.stage({ title: "Query 與 key。每個點都能拖曳", x: [-3, 3], y: [-3, 3] }), b = P.stage({ title: "注意力權重", x: [0, 1], y: [0, 4] });
  const q = { x: 1.6, y: 1.1 }, k = [{ x: 2, y: 0.4 }, { x: 0.3, y: 1.9 }, { x: -1.8, y: 0.7 }, { x: -0.4, y: -1.8 }], V = [10, 20, 30, 40];
  s.drag([q, ...k]); s.legend([["query", "s2"], ["key", "s1"]]);
  P.start(() => {
    const e = k.map((p) => (p.x * q.x + p.y * q.y) / (scaled.v ? Math.SQRT2 : 1) / T.v), top = Math.max(...e), x = e.map((v) => Math.exp(v - top)), z = x.reduce((p, r) => p + r), w = x.map((v) => v / z);
    s.grid(); k.forEach((p, i) => { s.arrow(0, 0, p.x, p.y, P.color("s1"), 1.5 + 7 * w[i]); s.text(`k${i + 1}`, p.x, p.y, { dx: 12 }); });
    s.arrow(0, 0, q.x, q.y, P.color("s2"), 4); s.text("q", q.x, q.y, { dx: 12, dy: -8 });
    w.forEach((v, i) => { const y = b.Y(4 - i) + 12, h = b.h / 4 - 34, W = b.w - 170; b.ctx.fillStyle = P.color("grid"); b.ctx.fillRect(100, y, W, h); b.ctx.fillStyle = P.color("s1"); b.ctx.fillRect(100, y, W * v, h); b.text(`k${i + 1}，值 ${V[i]}`, 0, 0, { dy: y + h / 2 - b.h }); b.text(P.f(v, 3), 0, 0, { dx: b.w - 60, dy: y + h / 2 - b.h }); });
    P.say(`輸出 = ${w.map((v, i) => `${P.f(v)} × ${V[i]}`).join(" + ")} = <b>${P.f(w.reduce((a, v, i) => a + v * V[i], 0))}</b>`);
  });
})();
