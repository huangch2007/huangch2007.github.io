(() => {
  const lr = P.slider("學習率", 0.01, 1, 0.01, 0.12), k = P.slider("曲率比", 1, 20, 1, 8);
  const s = P.stage({ title: "等高線與路徑。拖曳起點", x: [-5, 5], y: [-3.5, 3.5], ratio: 0.7 });
  const c = P.stage({ title: "損失（對數刻度）", x: [0, 60], y: [-8, 4], ratio: 0.7, pad: 1 });
  const p = { x: -4, y: 2 };
  s.drag([p]);
  P.start(() => {
    const K = k.v, path = [[p.x, p.y]], loss = ([x, y]) => 0.5 * (x * x + K * y * y);
    for (let i = 0; i < 60; i++) { const [x, y] = path[i]; path.push([x - lr.v * x, y - lr.v * K * y]); }
    [0.5, 2, 5, 10, 18, 30, 50].forEach((L) => s.line(P.range(81, (i) => [Math.sqrt(2 * L) * Math.cos(i * Math.PI / 40), Math.sqrt(2 * L / K) * Math.sin(i * Math.PI / 40)]), P.color("line"), 1));
    s.line(path, P.color("s1"), 2); path.slice(1, 30).forEach(([x, y]) => { if (Math.abs(x) < 6 && Math.abs(y) < 6) s.dot(x, y, P.color("s1"), 3.5); });
    s.dot(p.x, p.y, P.color("s2"), 8); s.text("起點", p.x, p.y, { dx: 12 }); s.dot(0, 0, P.color("ink"), 4);
    c.axes([0, 20, 40, 60], [-8, -4, 0, 4], "步數", (v) => `1e${v}`);
    c.line(path.map((q, i) => [i, Math.max(-9, Math.log10(loss(q) + 1e-99))]).filter((q) => q[1] >= -8 && q[1] <= 4), P.color("s1"));
    const end = loss(path[60]), begin = loss(path[0]), flip = path[1][1] * path[0][1] < 0;
    const state = end > begin * 1.001 ? "發散" : flip ? "左右震盪，但仍在收斂" : "平穩下降";
    P.say(`60 步後的損失：${end.toExponential(2)}。目前狀態：${state}。`);
  });
})();
