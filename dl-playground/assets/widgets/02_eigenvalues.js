(() => {
  const m = [["a", 2], ["b", 1], ["c", 1], ["d", 2]].map(([n, v]) => P.slider(n, -3, 3, 0.1, v));
  const s = P.stage({ title: "拖曳向量 x", x: [-5, 5], y: [-5, 5] });
  const x = { x: 1, y: -0.4 };
  let count = 0;
  const apply = () => [m[0].v * x.x + m[1].v * x.y, m[2].v * x.x + m[3].v * x.y];
  P.button("迭代一次", () => { const [p, q] = apply(), n = Math.hypot(p, q); if (n > 1e-9) { x.x = p / n; x.y = q / n; count++; } });
  s.drag([x], () => { count = 0; });
  s.legend([["x", "s1"], ["Ax", "s2"]]);
  P.start(() => {
    const [a, b, c, d] = m.map((k) => k.v), tr = a + d, det = a * d - b * c, D = tr * tr - 4 * det;
    s.grid();
    let text = "特徵值是複數，沒有實數特徵向量。";
    if (D >= 0) {
      const values = [(tr + Math.sqrt(D)) / 2, (tr - Math.sqrt(D)) / 2];
      text = `特徵值：${values.map((v) => P.f(v)).join("、")}（虛線是特徵向量的方向）`;
      values.forEach((v) => {
        let u = Math.abs(b) > 1e-9 ? [b, v - a] : Math.abs(c) > 1e-9 ? [v - d, c] : (Math.abs(v - a) < 1e-9 ? [1, 0] : [0, 1]);
        const n = Math.hypot(...u); if (n > 1e-9) s.line([[-9 * u[0] / n, -9 * u[1] / n], [9 * u[0] / n, 9 * u[1] / n]], P.color("muted"), 1.5, [6, 6]);
      });
      if (Math.abs(b) < 1e-9 && Math.abs(c) < 1e-9 && a === d) text += "。每個方向都是特徵向量";
    }
    const [p, q] = apply();
    s.arrow(0, 0, p, q, P.color("s2")); s.arrow(0, 0, x.x, x.y, P.color("s1"));
    s.text("x", x.x, x.y, { dx: 10 }); s.text("Ax", p, q, { dx: 10 });
    const angle = Math.atan2(Math.abs(x.x * q - x.y * p), x.x * p + x.y * q) * 180 / Math.PI;
    P.say(`${text}<br>x 與 Ax 的夾角 ${P.f(angle, 1)} 度，長度比 ${P.f(Math.hypot(p, q) / Math.hypot(x.x, x.y))}。已迭代 ${count} 次。`);
  });
})();
