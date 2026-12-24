(() => {
  const w1 = P.slider("w₁", -3, 3, 0.1, 1.2), x1 = P.slider("x₁", -3, 3, 0.1, 1), w2 = P.slider("w₂", -3, 3, 0.1, -0.8), x2 = P.slider("x₂", -3, 3, 0.1, 0.5), t = P.slider("目標 t", -1, 1, 0.1, -0.5);
  const N = { w1: ["w₁", 0, 5.2], x1: ["x₁", 0, 3.7], w2: ["w₂", 0, 2.1], x2: ["x₂", 0, 0.6], a: ["a", 1.5, 4.45], b: ["b", 1.5, 1.35], s: ["s", 3, 2.9], y: ["y", 4.4, 2.9], L: ["L", 5.8, 2.9] };
  const E = [["w1", "a"], ["x1", "a"], ["w2", "b"], ["x2", "b"], ["a", "s"], ["b", "s"], ["s", "y"], ["y", "L"]];
  const pick = P.select("查看節點", Object.entries(N).map(([k, v]) => [k, v[0]]));
  pick.v = "s";
  const s = P.stage({ title: "計算圖。上方是數值，下方是梯度，點選節點看算式", x: [-0.6, 6.4], y: [0, 5.8], ratio: 0.8, label: "計算圖，也可以用上方選單選擇節點" });
  s.canvas.style.cursor = "pointer";
  s.canvas.addEventListener("click", (e) => {
    const r = s.canvas.getBoundingClientRect();
    const [k] = Object.entries(N).map(([key, [, x, y]]) => [key, Math.hypot(s.X(x) - e.clientX + r.left, s.Y(y) - e.clientY + r.top)]).sort((p, q) => p[1] - q[1])[0];
    pick.v = k; P.redraw();
  });
  P.start(() => {
    const v = { w1: w1.v, x1: x1.v, w2: w2.v, x2: x2.v }; v.a = v.w1 * v.x1; v.b = v.w2 * v.x2; v.s = v.a + v.b; v.y = Math.tanh(v.s); v.L = (v.y - t.v) ** 2;
    const g = { L: 1 }; g.y = 2 * (v.y - t.v); g.s = g.y * (1 - v.y ** 2); g.a = g.b = g.s; g.w1 = g.a * v.x1; g.x1 = g.a * v.w1; g.w2 = g.b * v.x2; g.x2 = g.b * v.w2;
    E.forEach(([p, q]) => s.line([[N[p][1], N[p][2]], [N[q][1], N[q][2]]], P.color("line"), 2));
    const r = s.w < 420 ? 14 : 19;
    Object.entries(N).forEach(([k, [name, x, y]]) => {
      s.dot(x, y, P.color(k === pick.v ? "s2" : "s1"), r);
      s.ctx.save(); s.ctx.fillStyle = "#fff"; s.ctx.textAlign = "center"; s.ctx.textBaseline = "middle"; s.ctx.font = "600 14px system-ui"; s.ctx.fillText(name, s.X(x), s.Y(y)); s.ctx.restore();
      s.text(P.f(v[k], 3), x, y, { dy: -r - 9, align: "center" }); s.text(P.f(g[k], 3), x, y, { dy: r + 10, align: "center", ink: "muted" });
    });
    const why = {
      L: "L 對自己的微分是 1。", y: `2(y − t) = 2 × (${P.f(v.y, 3)} − ${P.f(t.v, 1)})`, s: `y 的梯度 × (1 − y²) = ${P.f(g.y, 3)} × ${P.f(1 - v.y ** 2, 3)}`,
      a: "加法把 s 的梯度原樣傳下來。", b: "加法把 s 的梯度原樣傳下來。", w1: `a 的梯度 × x₁ = ${P.f(g.a, 3)} × ${P.f(v.x1, 1)}`, x1: `a 的梯度 × w₁ = ${P.f(g.a, 3)} × ${P.f(v.w1, 1)}`, w2: `b 的梯度 × x₂ = ${P.f(g.b, 3)} × ${P.f(v.x2, 1)}`, x2: `b 的梯度 × w₂ = ${P.f(g.b, 3)} × ${P.f(v.w2, 1)}`,
    };
    P.say(`${N[pick.v][0]} 的數值 ${P.f(v[pick.v], 4)}，梯度 ${P.f(g[pick.v], 4)}。<br>${why[pick.v]}`);
  });
})();
